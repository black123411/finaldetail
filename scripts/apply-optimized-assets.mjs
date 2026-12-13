import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';

// Decodes assets-optimized/**/*.b64 into dist/ at the same relative path.
const SOURCE_DIR = join(process.cwd(), 'assets-optimized');
const DIST_DIR = join(process.cwd(), 'dist');

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (entry.name.endsWith('.b64')) yield full;
  }
}

try {
  await stat(SOURCE_DIR);
} catch {
  console.log('No assets-optimized directory; skipping.');
  process.exit(0);
}

let count = 0;
let bytes = 0;
for await (const file of walk(SOURCE_DIR)) {
  const target = join(DIST_DIR, relative(SOURCE_DIR, file).replace(/\.b64$/, ''));
  const data = Buffer.from((await readFile(file, 'utf8')).trim(), 'base64');
  if (!data.length) throw new Error(`Empty optimized asset: ${file}`);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, data);
  count += 1;
  bytes += data.length;
}
console.log(`Applied ${count} optimized assets (${Math.round(bytes / 1024)} KB) to dist/.`);
