import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { buildTrackScripts } from './generate-audio.mjs';

const execFileAsync = promisify(execFile);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const AUDIO_OUT_DIR = path.join(ROOT_DIR, 'public', 'media', 'audio');

const CONCURRENCY = 6;
const MIN_BYTES = 8192;
const MIN_DURATION_SEC = 2.0;
const MIN_MEAN_VOLUME_DB = -40;
const MIN_MAX_VOLUME_DB = -15;

async function probeMp3(filePath) {
  const { stdout } = await execFileAsync(
    'ffprobe',
    [
      '-v',
      'error',
      '-show_entries',
      'format=duration,size:stream=codec_type,codec_name',
      '-of',
      'json',
      filePath,
    ],
    { encoding: 'utf8', timeout: 15000, windowsHide: true }
  );

  const info = JSON.parse(stdout);
  const streams = Array.isArray(info?.streams) ? info.streams : [];
  const mp3Stream = streams.find(
    (s) => s.codec_type === 'audio' && s.codec_name === 'mp3'
  );
  if (!mp3Stream) {
    throw new Error('No valid mp3 audio stream found');
  }

  const durationSec = Number.parseFloat(info?.format?.duration);
  if (!Number.isFinite(durationSec) || durationSec <= MIN_DURATION_SEC) {
    throw new Error(`Duration too short or invalid (${durationSec}s <= ${MIN_DURATION_SEC}s)`);
  }

  const stat = fs.statSync(filePath);
  if (stat.size <= MIN_BYTES) {
    throw new Error(`File size too small (${stat.size} bytes <= ${MIN_BYTES} bytes)`);
  }

  return { durationSec, size: stat.size };
}

async function detectVolume(filePath) {
  const { stdout, stderr } = await execFileAsync(
    'ffmpeg',
    ['-nostdin', '-hide_banner', '-i', filePath, '-af', 'volumedetect', '-f', 'null', '-'],
    { encoding: 'utf8', timeout: 20000, windowsHide: true }
  );

  const combined = `${stderr ?? ''}\n${stdout ?? ''}`;
  const meanMatch = combined.match(/mean_volume:\s*([-\d.]+)\s*dB/i);
  const maxMatch = combined.match(/max_volume:\s*([-\d.]+)\s*dB/i);

  if (!meanMatch || !maxMatch) {
    throw new Error('Could not parse volumedetect output');
  }

  const meanVolumeDb = Number.parseFloat(meanMatch[1]);
  const maxVolumeDb = Number.parseFloat(maxMatch[1]);

  if (!Number.isFinite(meanVolumeDb) || meanVolumeDb <= MIN_MEAN_VOLUME_DB) {
    throw new Error(`Silent/low mean_volume (${meanVolumeDb} dB <= ${MIN_MEAN_VOLUME_DB} dB)`);
  }
  if (!Number.isFinite(maxVolumeDb) || maxVolumeDb <= MIN_MAX_VOLUME_DB) {
    throw new Error(`Silent/low max_volume (${maxVolumeDb} dB <= ${MIN_MAX_VOLUME_DB} dB)`);
  }

  return { meanVolumeDb, maxVolumeDb };
}

async function auditFile(expected) {
  const { filename, filePath } = expected;
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing file: ${filename}`);
  }
  const probe = await probeMp3(filePath);
  const vol = await detectVolume(filePath);
  return {
    filename,
    ...probe,
    ...vol,
  };
}

async function runPool(items, concurrency, fn) {
  const results = [];
  const errors = [];
  let cursor = 0;

  async function worker() {
    while (true) {
      const idx = cursor++;
      if (idx >= items.length) break;
      const item = items[idx];
      try {
        const res = await fn(item);
        results.push(res);
      } catch (err) {
        errors.push({ filename: item.filename, error: err?.message ?? String(err) });
      }
      const done = results.length + errors.length;
      if (done % 50 === 0 || done === items.length) {
        console.log(`[audit] Checked ${done}/${items.length} MP3s (failures: ${errors.length})`);
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return { results, errors };
}

async function main() {
  const tracks = buildTrackScripts();
  const uniqueIds = new Set(tracks.map((t) => t.id));
  if (tracks.length !== 196 || uniqueIds.size !== 196) {
    throw new Error(
      `Expected 196 unique track IDs, got total=${tracks.length}, unique=${uniqueIds.size}`
    );
  }

  const expectedFiles = [];
  for (const t of tracks) {
    for (const lang of ['en', 'bm']) {
      const filename = `${t.id}-${lang}.mp3`;
      expectedFiles.push({
        filename,
        filePath: path.join(AUDIO_OUT_DIR, filename),
      });
    }
  }

  if (expectedFiles.length !== 392) {
    throw new Error(`Expected 392 MP3 targets, got ${expectedFiles.length}`);
  }

  const actualMp3s = fs
    .readdirSync(AUDIO_OUT_DIR)
    .filter((f) => f.toLowerCase().endsWith('.mp3'));
  const expectedSet = new Set(expectedFiles.map((e) => e.filename));
  const extraFiles = actualMp3s.filter((f) => !expectedSet.has(f));
  const missingFiles = expectedFiles.filter((e) => !fs.existsSync(e.filePath)).map((e) => e.filename);

  if (missingFiles.length > 0) {
    throw new Error(
      `Missing ${missingFiles.length} MP3(s): ${missingFiles.slice(0, 10).join(', ')}`
    );
  }
  if (extraFiles.length > 0) {
    throw new Error(
      `Unexpected ${extraFiles.length} extra MP3(s) in ${AUDIO_OUT_DIR}: ${extraFiles.slice(0, 10).join(', ')}`
    );
  }

  console.log(
    `[audit] Verified 196 track IDs -> 392 MP3 files present in ${AUDIO_OUT_DIR}. Running ffprobe + volumedetect (concurrency=${CONCURRENCY})...`
  );

  const { results, errors } = await runPool(expectedFiles, CONCURRENCY, auditFile);

  if (errors.length > 0) {
    console.error(`[audit] FAILED with ${errors.length} error(s):`);
    for (const e of errors.slice(0, 20)) {
      console.error(`  - ${e.filename}: ${e.error}`);
    }
    process.exit(1);
  }

  const minDuration = Math.min(...results.map((r) => r.durationSec));
  const maxDuration = Math.max(...results.map((r) => r.durationSec));
  const minMeanVol = Math.min(...results.map((r) => r.meanVolumeDb));
  const minMaxVol = Math.min(...results.map((r) => r.maxVolumeDb));
  const minSize = Math.min(...results.map((r) => r.size));
  const maxSize = Math.max(...results.map((r) => r.size));
  const totalBytes = results.reduce((sum, r) => sum + r.size, 0);

  console.log(
    `[audit] PASS: count=${results.length}/392, ` +
      `duration=${minDuration.toFixed(2)}s..${maxDuration.toFixed(2)}s, ` +
      `min_mean_volume=${minMeanVol.toFixed(1)} dB, ` +
      `min_max_volume=${minMaxVol.toFixed(1)} dB, ` +
      `size=${(minSize / 1024).toFixed(1)}..${(maxSize / 1024).toFixed(1)} KB, ` +
      `total=${(totalBytes / (1024 * 1024)).toFixed(2)} MB`
  );
}

main().catch((err) => {
  console.error('[audit] Fatal error:', err?.message ?? err);
  process.exit(1);
});
