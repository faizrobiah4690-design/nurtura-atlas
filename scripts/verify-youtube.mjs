import { setDefaultResultOrder } from 'node:dns';
import { setDefaultAutoSelectFamily } from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

setDefaultResultOrder('ipv4first');
setDefaultAutoSelectFamily(false);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const REQUIRED_PILLARS = ['science', 'practice', 'islamic'];
const YT_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithTimeout(url, options = {}) {
  const maxAttempts = 3;
  let lastErr;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await fetch(url, {
        ...options,
        headers: {
          'User-Agent': USER_AGENT,
          'Accept-Language': 'en-US,en;q=0.9',
          ...(options.headers || {}),
        },
        signal: AbortSignal.timeout(15000),
      });
    } catch (err) {
      lastErr = err;
      if (attempt < maxAttempts - 1) {
        await sleep(500 * (attempt + 1));
      }
    }
  }
  throw lastErr;
}

async function checkOEmbed(youtubeId) {
  const target = `https://www.youtube.com/watch?v=${youtubeId}`;
  const url = `https://www.youtube.com/oembed?url=${encodeURIComponent(target)}&format=json`;
  let resp;
  try {
    resp = await fetchWithTimeout(url);
  } catch (err) {
    return { ok: false, reason: `oEmbed fetch failed (${err?.message || err})` };
  }
  if (resp.status !== 200) {
    return { ok: false, reason: `oEmbed HTTP ${resp.status}` };
  }
  try {
    const data = await resp.json();
    if (!data || typeof data.title !== 'string' || !data.title.trim()) {
      return { ok: false, reason: 'oEmbed JSON missing title' };
    }
    return { ok: true, title: data.title };
  } catch (err) {
    return { ok: false, reason: `oEmbed invalid JSON (${err.message})` };
  }
}

async function checkEmbedFallback(youtubeId) {
  const embedUrl = `https://www.youtube.com/embed/${youtubeId}`;
  let resp;
  try {
    resp = await fetchWithTimeout(embedUrl);
  } catch (err) {
    return { ok: false, reason: `embed fallback fetch failed (${err?.message || err})` };
  }
  if (resp.status !== 200) {
    return { ok: false, reason: `embed fallback HTTP ${resp.status}` };
  }
  const html = await resp.text();
  if (/"status":"UNPLAYABLE"|"status":"ERROR"|"status":"LOGIN_REQUIRED"/i.test(html)) {
    return { ok: false, reason: 'embed HTML reports UNPLAYABLE/ERROR/LOGIN_REQUIRED' };
  }
  const hasPlayableFlag = /"playableInEmbed"\s*:\s*true/.test(html);
  const hasPreviewOk = /"previewPlayabilityStatus"\s*:\s*\{\s*"status"\s*:\s*"OK"/.test(html);
  const hasPlayerConfig = /ytcfg\.set\(/.test(html) && /"VIDEO_ID"\s*:\s*"/.test(html);
  if (!hasPlayableFlag && !hasPreviewOk && !hasPlayerConfig) {
    return { ok: false, reason: 'embed HTML missing playability markers' };
  }
  return {
    ok: true,
    source: hasPlayableFlag || hasPreviewOk ? 'embed-json' : 'embed-config',
  };
}

async function checkWatchOrEmbed(youtubeId) {
  const watchUrl = `https://www.youtube.com/watch?v=${youtubeId}`;
  try {
    const resp = await fetchWithTimeout(watchUrl);
    if (resp.status === 200) {
      const html = await resp.text();
      const match = html.match(/ytInitialPlayerResponse\s*=\s*(\{.+?\})\s*;\s*(?:var|<\/script>)/s);
      if (match) {
        try {
          const parsed = JSON.parse(match[1]);
          const status = parsed?.playabilityStatus?.status;
          const playableInEmbed = parsed?.playabilityStatus?.playableInEmbed;
          if (status === 'OK' && playableInEmbed === true) {
            return { ok: true, source: 'watch-html' };
          }
          if (status && status !== 'OK') {
            return {
              ok: false,
              reason: `watch playabilityStatus.status=${status}, playableInEmbed=${playableInEmbed}`,
            };
          }
          if (playableInEmbed === false) {
            return { ok: false, reason: 'watch playableInEmbed=false' };
          }
        } catch {
          // Fall through to embed check if watch JSON parse fails
        }
      }
    }
  } catch {
    // Fall through to embed check on network hiccup
  }

  return checkEmbedFallback(youtubeId);
}

async function checkThumbnail(youtubeId) {
  const thumbUrl = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
  let resp;
  try {
    resp = await fetchWithTimeout(thumbUrl);
  } catch (err) {
    return { ok: false, reason: `thumbnail fetch failed (${err?.message || err})` };
  }
  if (resp.status !== 200) {
    return { ok: false, reason: `thumbnail HTTP ${resp.status}` };
  }
  const ctype = (resp.headers.get('content-type') || '').toLowerCase();
  if (!ctype.startsWith('image/')) {
    return { ok: false, reason: `thumbnail unexpected content-type: ${ctype}` };
  }
  return { ok: true };
}

async function verifyVideoEntry(entry) {
  const { slotLabel, video } = entry;
  const id = video.youtubeId;
  const [oembed, playability, thumb] = await Promise.all([
    checkOEmbed(id),
    checkWatchOrEmbed(id),
    checkThumbnail(id),
  ]);

  const failures = [];
  if (!oembed.ok) failures.push(oembed.reason);
  if (!playability.ok) failures.push(playability.reason);
  if (!thumb.ok) failures.push(thumb.reason);

  return {
    slotLabel,
    youtubeId: id,
    pillar: video.pillar,
    title: video.title,
    ok: failures.length === 0,
    source: playability.source || 'n/a',
    failures,
  };
}

async function main() {
  const vite = await createServer({
    root: ROOT,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  const catalogEntries = [];
  const structuralErrors = [];

  try {
    const { CURRICULUM_VIDEOS, STAGE_VIDEOS, PLAYBOOK_VIDEOS } = await vite.ssrLoadModule('/src/data/videoCatalog.ts');
    const { CURRICULUM_MODULES } = await vite.ssrLoadModule('/src/data/curriculum.ts');
    const { AGE_STAGES } = await vite.ssrLoadModule('/src/data/stages.ts');
    const { CRISIS_PLAYBOOKS } = await vite.ssrLoadModule('/src/data/playbooks.ts');

    if (!Array.isArray(CURRICULUM_MODULES) || CURRICULUM_MODULES.length !== 7) {
      structuralErrors.push(`Expected 7 CURRICULUM_MODULES, got ${CURRICULUM_MODULES?.length}`);
    } else {
      for (const mod of CURRICULUM_MODULES) {
        const list = CURRICULUM_VIDEOS?.[mod.id];
        if (!Array.isArray(list) || list.length !== 3) {
          structuralErrors.push(`CURRICULUM_VIDEOS['${mod.id}']: expected 3 videos, got ${list?.length}`);
          continue;
        }
        const pillars = new Set(list.map((v) => v?.pillar));
        for (const p of REQUIRED_PILLARS) {
          if (!pillars.has(p)) {
            structuralErrors.push(`CURRICULUM_VIDEOS['${mod.id}']: missing pillar '${p}'`);
          }
        }
        for (const v of list) {
          catalogEntries.push({ slotLabel: `curriculum:${mod.id}`, video: v });
        }
      }
    }

    if (!Array.isArray(AGE_STAGES) || AGE_STAGES.length !== 6) {
      structuralErrors.push(`Expected 6 AGE_STAGES, got ${AGE_STAGES?.length}`);
    } else {
      for (const st of AGE_STAGES) {
        const list = STAGE_VIDEOS?.[st.id];
        if (!Array.isArray(list) || list.length !== 3) {
          structuralErrors.push(`STAGE_VIDEOS['${st.id}']: expected 3 videos, got ${list?.length}`);
          continue;
        }
        const pillars = new Set(list.map((v) => v?.pillar));
        for (const p of REQUIRED_PILLARS) {
          if (!pillars.has(p)) {
            structuralErrors.push(`STAGE_VIDEOS['${st.id}']: missing pillar '${p}'`);
          }
        }
        for (const v of list) {
          catalogEntries.push({ slotLabel: `stage:${st.id}`, video: v });
        }
      }
    }

    if (!Array.isArray(CRISIS_PLAYBOOKS) || CRISIS_PLAYBOOKS.length !== 18) {
      structuralErrors.push(`Expected 18 CRISIS_PLAYBOOKS, got ${CRISIS_PLAYBOOKS?.length}`);
    } else {
      for (const pb of CRISIS_PLAYBOOKS) {
        const list = PLAYBOOK_VIDEOS?.[pb.id];
        if (!Array.isArray(list) || list.length !== 3) {
          structuralErrors.push(`PLAYBOOK_VIDEOS['${pb.id}']: expected 3 videos, got ${list?.length}`);
          continue;
        }
        const pillars = new Set(list.map((v) => v?.pillar));
        for (const p of REQUIRED_PILLARS) {
          if (!pillars.has(p)) {
            structuralErrors.push(`PLAYBOOK_VIDEOS['${pb.id}']: missing pillar '${p}'`);
          }
        }
        for (const v of list) {
          catalogEntries.push({ slotLabel: `playbook:${pb.id}`, video: v });
        }
      }
    }
  } finally {
    await vite.close();
  }

  const seenIds = new Set();
  for (const { slotLabel, video } of catalogEntries) {
    if (!YT_ID_REGEX.test(video?.youtubeId || '')) {
      structuralErrors.push(`${slotLabel} (${video?.pillar}): invalid youtubeId '${video?.youtubeId}'`);
    } else if (seenIds.has(video.youtubeId)) {
      structuralErrors.push(`${slotLabel} (${video?.pillar}): duplicate youtubeId '${video.youtubeId}'`);
    } else {
      seenIds.add(video.youtubeId);
    }
  }

  if (catalogEntries.length !== 93 || seenIds.size !== 93) {
    structuralErrors.push(
      `Expected 93 unique videos across 7 modules + 6 stages + 18 playbooks, got ${catalogEntries.length} entries and ${seenIds.size} unique IDs`
    );
  }

  if (structuralErrors.length > 0) {
    for (const err of structuralErrors) {
      console.error(`[FAIL] ${err}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(`[PASS] Structural check: 7 modules + 6 stages + 18 playbooks = 93 unique 11-char YouTube IDs`);
  console.log('Running live YouTube verification (oEmbed + playability + hqdefault.jpg) with concurrency=2...');

  const CONCURRENCY = 2;
  const results = new Array(catalogEntries.length);
  let cursor = 0;

  async function worker() {
    while (true) {
      const idx = cursor++;
      if (idx >= catalogEntries.length) return;
      const result = await verifyVideoEntry(catalogEntries[idx]);
      results[idx] = result;
      if (result.ok) {
        console.log(
          `[PASS] (${idx + 1}/93) ${result.slotLabel} [${result.pillar}] ${result.youtubeId} (${result.source})`
        );
      } else {
        console.error(
          `[FAIL] (${idx + 1}/93) ${result.slotLabel} [${result.pillar}] ${result.youtubeId}: ${result.failures.join('; ')}`
        );
      }
      await sleep(250);
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  const failed = results.filter((r) => !r.ok);
  console.log(`\n=== YouTube Verification Summary ===`);
  console.log(`Passed: ${results.length - failed.length}/93, Failed: ${failed.length}/93`);
  if (failed.length > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(`[FAIL] Unhandled verify-youtube error: ${err?.stack || err}`);
  process.exitCode = 1;
});
