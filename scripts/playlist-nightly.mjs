#!/usr/bin/env node

/**
 * Nightly playlist caption pipeline.
 *
 * The actual YouTube extraction is intentionally an external step because the
 * source of truth is the visible Chrome Lyrics + Show transcript UI. Set
 * PLAYLIST_TRANSCRIPT_COMMAND to a local extractor command that writes one
 * validated JSON file per video into data/playlist-captions/<videoId>.json.
 * This runner then merges the files, appends the expansion songs only after
 * the current playlist is complete, runs checks, and commits/pushes.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const playlistPath = resolve(root, 'public/game/playlist/playlist.js');
const captionsDir = resolve(root, 'data/playlist-captions');
const logPath = resolve(root, 'output/playlist-nightly.log');
const dryRun = process.argv.includes('--dry-run');

const expansion = [
  ['MWbqDo34rSs', 'いない いない ばあ——躲猫猫'],
  ['ZDCivKXPVLw', 'セブンステップ——七步歌'],
  ['1-Ae5Deniqc', 'ようびのうた——星期歌'],
  ['FAcL1CGivx0', 'おなかすいた？——肚子饿了吗？'],
  ['FIfqUIwbP4A', 'グーチョキパー #1——石头剪刀布 #1'],
  ['wmezzTII8F0', 'おきがえのうた——换衣服之歌'],
  ['b1-Q9IS9aOY', 'あさのしたくのうた——早晨准备之歌'],
  ['XXOTxdXNL98', 'ひらいてとじて——张开、合上'],
  ['3zTnn11cQz8', 'バスのタイヤ——巴士的轮子'],
  ['8tFdX_w4fJI', 'おふろのうた——洗澡歌'],
  ['5-f3P7gWZzc', 'うれしいときは——开心的时候'],
  ['6hiiyDh9x5k', '10ぴきのきょうりゅう——十只小恐龙'],
  ['xrwxtzWHJyU', '５わのアヒル——五只小鸭'],
  ['3Ik_5vr1xpg', 'できます！——我会！'],
  ['cwW1YnKWTYQ', '５ひきのチビザル——五只小猴子'],
];

function log(message) {
  const line = `[${new Date().toISOString()}] ${message}`;
  console.log(line);
  mkdirSync(dirname(logPath), { recursive: true });
  writeFileSync(logPath, `${line}\n`, { flag: 'a' });
}

function loadPlaylist() {
  return import(`${pathToFileURL(playlistPath).href}?nightly=${Date.now()}`);
}

function validateCaptionFile(id) {
  const path = resolve(captionsDir, `${id}.json`);
  if (!existsSync(path)) return { ok: false, reason: 'missing artifact' };
  let rows;
  try {
    rows = JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    return { ok: false, reason: `invalid JSON (${error.message})` };
  }
  if (!Array.isArray(rows) || rows.length === 0) return { ok: false, reason: 'empty captions' };
  let previous = -1;
  for (const row of rows) {
    if (!Number.isFinite(row.start) || !Number.isFinite(row.end) || row.start < 0 || row.end <= row.start) {
      return { ok: false, reason: 'invalid start/end' };
    }
    if (row.start < previous || typeof row.ja !== 'string' || !row.ja.trim() || typeof row.en !== 'string' || !row.en.trim()) {
      return { ok: false, reason: 'unordered or empty bilingual line' };
    }
    previous = row.start;
  }
  return { ok: true, rows };
}

function runExtractor(ids) {
  const command = process.env.PLAYLIST_TRANSCRIPT_COMMAND;
  if (!command) {
    log('No PLAYLIST_TRANSCRIPT_COMMAND configured; Chrome transcript extraction is blocked for unattended execution.');
    return false;
  }
  const result = spawnSync('/bin/zsh', ['-lc', command], {
    cwd: root,
    env: { ...process.env, PLAYLIST_VIDEO_IDS: ids.join(','), PLAYLIST_CAPTIONS_DIR: captionsDir },
    stdio: 'inherit',
  });
  if (result.status !== 0) {
    log(`Transcript extractor failed with status ${result.status}.`);
    return false;
  }
  return true;
}

function appendExpansionSongs() {
  let source = readFileSync(playlistPath, 'utf8');
  const marker = '].map(([id, title]) => ({ id, title, url: \'https://www.youtube.com/watch?v=\' + id }));';
  const entries = expansion.map(([id, title]) => `  ['${id}', '${title}'],`).join('\n');
  if (expansion.every(([id]) => source.includes(`['${id}',`))) return false;
  if (!source.includes(marker)) throw new Error('playlist songs marker not found');
  source = source.replace(marker, `${entries}\n${marker}`);
  writeFileSync(playlistPath, source);
  return true;
}

function mergeCaptionArtifacts(ids) {
  const additions = ids
    .filter(id => !readFileSync(playlistPath, 'utf8').includes(`'${id}': [`))
    .map(id => {
      const rows = validateCaptionFile(id).rows;
      return `  ${JSON.stringify(id)}: ${JSON.stringify(rows)},`;
    });
  if (!additions.length) return false;
  let source = readFileSync(playlistPath, 'utf8');
  const marker = '\n};\nconst intervals =';
  if (!source.includes(marker)) throw new Error('playlist captions marker not found');
  source = source.replace(marker, `\n${additions.join('\n')}\n};\nconst intervals =`);
  writeFileSync(playlistPath, source);
  return true;
}

function commitAndPush(message) {
  if (dryRun) {
    log(`Dry run: would commit and push: ${message}`);
    return;
  }
  execFileSync('git', ['add', 'public/game/playlist/playlist.js', 'data/playlist-captions'], { cwd: root, stdio: 'inherit' });
  execFileSync('git', ['commit', '-m', message], { cwd: root, stdio: 'inherit' });
  execFileSync('git', ['push'], { cwd: root, stdio: 'inherit' });
}

async function main() {
  const { songs, captions } = await loadPlaylist();
  const currentIds = songs.slice(0, 15).map(song => song.id);
  const pendingCurrent = currentIds.filter(id => !captions[id]);
  if (pendingCurrent.length) {
    log(`Current playlist still has ${pendingCurrent.length} pending songs: ${pendingCurrent.join(', ')}`);
    if (!runExtractor(pendingCurrent)) return;
    const invalid = pendingCurrent.filter(id => !validateCaptionFile(id).ok);
    if (invalid.length) {
      log(`Extractor did not produce valid current captions: ${invalid.join(', ')}`);
      return;
    }
    mergeCaptionArtifacts(pendingCurrent);
  }

  const expansionIds = expansion.map(([id]) => id);
  const invalidExpansion = expansionIds.filter(id => !validateCaptionFile(id).ok);
  if (invalidExpansion.length) {
    log(`Fetching ${invalidExpansion.length} expansion songs before adding them to the playlist.`);
    if (!runExtractor(invalidExpansion)) return;
  }
  const stillInvalid = expansionIds.filter(id => !validateCaptionFile(id).ok);
  if (stillInvalid.length) {
    log(`Expansion captions remain incomplete; refusing to modify or commit playlist: ${stillInvalid.join(', ')}`);
    return;
  }
  const changed = appendExpansionSongs() || mergeCaptionArtifacts(expansionIds);
  if (changed) commitAndPush('add nightly playlist captions and expansion songs');
  else log('All expansion songs are already present; no playlist change required.');
}

main().catch(error => {
  log(`Nightly pipeline error: ${error.stack || error.message}`);
  process.exitCode = 1;
});
