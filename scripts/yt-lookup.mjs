import { setDefaultResultOrder } from 'node:dns';
import { setDefaultAutoSelectFamily } from 'node:net';

setDefaultResultOrder('ipv4first');
setDefaultAutoSelectFamily(false);

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const YT_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;
const INDONESIAN_REGEX =
  /\b(kelekatan|perilaku|memicu|mengelola|kesadaran|berbeda|karena|orang tua|siklus|pemicu|memvalidasi)\b/gi;
const ABI_UMMI_REGEX = /\b(Abi|Ummi)\b/g;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function extractYouTubeId(input) {
  const raw = String(input || '').trim();
  if (!raw) return null;
  if (YT_ID_REGEX.test(raw)) return raw;
  try {
    const u = new URL(raw);
    if (u.hostname.includes('youtu.be')) {
      const id = u.pathname.replace(/^\/+/, '').split('/')[0];
      return YT_ID_REGEX.test(id) ? id : null;
    }
    const v = u.searchParams.get('v');
    if (v && YT_ID_REGEX.test(v)) return v;
    const pathMatch = u.pathname.match(/^\/(?:shorts|embed|live|v)\/([A-Za-z0-9_-]{11})/);
    if (pathMatch) return pathMatch[1];
  } catch {
    const fallback = raw.match(/(?:v=|youtu\.be\/|\/shorts\/|\/embed\/)([A-Za-z0-9_-]{11})/);
    if (fallback) return fallback[1];
  }
  return null;
}

function normalizeMeta(str) {
  if (typeof str !== 'string') return '';
  return str.normalize('NFC').replace(/\u2014/g, '-').trim();
}

function formatDuration(lengthSeconds) {
  if (!Number.isFinite(lengthSeconds) || lengthSeconds <= 0) return '';
  const total = Math.round(lengthSeconds);
  if (total < 600) {
    const mins = Math.floor(total / 60);
    const secs = String(total % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  }
  return `${Math.round(total / 60)} min`;
}

function findBannedTokens(title, channel) {
  const found = new Set();
  const combined = `${title || ''}\n${channel || ''}`;
  for (const m of combined.matchAll(INDONESIAN_REGEX)) {
    found.add(m[0].toLowerCase());
  }
  for (const m of combined.matchAll(ABI_UMMI_REGEX)) {
    found.add(m[0]);
  }
  if (combined.includes('\u2014')) {
    found.add('em-dash');
  }
  return [...found];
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

async function fetchOEmbed(youtubeId) {
  const target = `https://www.youtube.com/watch?v=${youtubeId}`;
  const url = `https://www.youtube.com/oembed?url=${encodeURIComponent(target)}&format=json`;
  const resp = await fetchWithTimeout(url);
  if (resp.status !== 200) {
    return { ok: false, error: `oEmbed HTTP ${resp.status}` };
  }
  const data = await resp.json();
  if (!data || typeof data.title !== 'string' || !data.title.trim()) {
    return { ok: false, error: 'oEmbed missing title' };
  }
  return {
    ok: true,
    title: normalizeMeta(data.title),
    channel: normalizeMeta(data.author_name || ''),
  };
}

async function fetchWatchInfo(youtubeId) {
  const watchUrl = `https://www.youtube.com/watch?v=${youtubeId}`;
  try {
    const resp = await fetchWithTimeout(watchUrl);
    if (resp.status !== 200) {
      return { status: null, playableInEmbed: false, lengthSeconds: null, error: `watch HTTP ${resp.status}` };
    }
    const html = await resp.text();
    const match = html.match(/ytInitialPlayerResponse\s*=\s*(\{.+?\})\s*;\s*(?:var|<\/script>)/s);
    if (!match) {
      return { status: null, playableInEmbed: null, lengthSeconds: null, error: 'no ytInitialPlayerResponse' };
    }
    const parsed = JSON.parse(match[1]);
    const status = parsed?.playabilityStatus?.status ?? null;
    const playableInEmbed = parsed?.playabilityStatus?.playableInEmbed ?? null;
    const rawLen = parsed?.videoDetails?.lengthSeconds;
    const lengthSeconds = rawLen !== undefined ? Number(rawLen) : null;
    return {
      status,
      playableInEmbed: status === 'OK' && playableInEmbed === true,
      lengthSeconds: Number.isFinite(lengthSeconds) ? lengthSeconds : null,
      error: status && status !== 'OK' ? `status=${status}` : null,
    };
  } catch (err) {
    return { status: null, playableInEmbed: null, lengthSeconds: null, error: err?.message || String(err) };
  }
}

async function checkIsShort(youtubeId) {
  const shortsUrl = `https://www.youtube.com/shorts/${youtubeId}`;
  try {
    const resp = await fetchWithTimeout(shortsUrl, { redirect: 'manual' });
    return resp.status === 200;
  } catch {
    return false;
  }
}

async function lookupOne(rawInput) {
  const youtubeId = extractYouTubeId(rawInput);
  if (!youtubeId) {
    return {
      youtubeId: String(rawInput),
      ok: false,
      title: '',
      channel: '',
      lengthSeconds: null,
      durationLabel: '',
      playableInEmbed: false,
      isShort: false,
      bannedTokens: [],
      error: 'invalid YouTube ID or URL',
    };
  }

  let oembed;
  try {
    oembed = await fetchOEmbed(youtubeId);
  } catch (err) {
    oembed = { ok: false, error: err?.message || String(err) };
  }

  const [watch, isShort] = await Promise.all([
    fetchWatchInfo(youtubeId),
    checkIsShort(youtubeId),
  ]);

  const title = oembed.ok ? oembed.title : '';
  const channel = oembed.ok ? oembed.channel : '';
  const lengthSeconds = watch.lengthSeconds;
  const durationLabel = formatDuration(lengthSeconds);
  const playableInEmbed = Boolean(watch.playableInEmbed);
  const bannedTokens = findBannedTokens(title, channel);
  const ok = Boolean(oembed.ok && watch.status === 'OK' && playableInEmbed);

  const result = {
    youtubeId,
    ok,
    title,
    channel,
    lengthSeconds,
    durationLabel,
    playableInEmbed,
    isShort,
    bannedTokens,
  };
  if (!ok) {
    result.error = [oembed.error, watch.error].filter(Boolean).join('; ') || 'unavailable';
  }
  return result;
}

async function main() {
  const inputs = process.argv.slice(2).filter((a) => a.trim().length > 0);
  if (inputs.length === 0) {
    console.error('Usage: node scripts/yt-lookup.mjs <id-or-url> ...');
    process.exitCode = 1;
    return;
  }

  const CONCURRENCY = 2;
  let cursor = 0;

  async function worker() {
    while (true) {
      const idx = cursor++;
      if (idx >= inputs.length) return;
      const result = await lookupOne(inputs[idx]);
      console.log(JSON.stringify(result));
      await sleep(250);
    }
  }

  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, inputs.length) }, () => worker()));
}

main().catch((err) => {
  console.error(JSON.stringify({ ok: false, error: err?.message || String(err) }));
  process.exitCode = 1;
});
