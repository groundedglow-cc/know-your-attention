import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist', import.meta.url));

function shortHash() {
  // Prefer the commit SHA injected by CI (GitHub Actions passes `github.sha`
  // through the Docker build arg), fall back to the local git repo.
  const full =
    process.env.GIT_SHA ||
    (() => {
      try {
        return execSync('git rev-parse HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
          .toString()
          .trim();
      } catch {
        return '';
      }
    })();
  return full ? full.slice(0, 8) : 'unknown';
}

function assetFiles(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) assetFiles(full, out);
    else if (name.endsWith('.html') || name.endsWith('.js')) out.push(full);
  }
  return out;
}

const hash = shortHash();
let count = 0;
for (const file of assetFiles(dist)) {
  const text = readFileSync(file, 'utf8');
  if (!text.includes('__VERSION__')) continue;
  writeFileSync(file, text.replaceAll('__VERSION__', hash));
  count++;
}
console.log(`[stamp-version] ${hash} stamped into ${count} asset file(s)`);
