import { lstat, mkdir, readFile, rename, rmdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const topics = ['aws', 'aws-cdk', 'bash', 'choco', 'docker', 'git', 'nano', 'prisma', 'scoop', 'serverless'];
const args = process.argv.slice(2);
if (args.some((arg) => arg !== '--apply') || args.length > 1) {
  throw new Error('Usage: node scripts/migrate-knowledge.mjs [--apply]');
}
const apply = args.includes('--apply');
async function stat(relative) {
  try {
    return await lstat(path.join(root, relative));
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

const states = await Promise.all(topics.map(async (topic) => ({
  topic,
  source: await stat(topic),
  target: await stat(`src/${topic}`),
})));
if (states.every(({ source, target }) => !source && target?.isDirectory())) {
  console.log('Knowledge folders are already in src/. No files changed.');
  process.exit(0);
}
for (const { topic, source, target } of states) {
  if (!source?.isDirectory() || source.isSymbolicLink() || target) {
    throw new Error(`Unsafe or partially migrated layout at ${topic}; resolve manually before retrying.`);
  }
}
const src = await stat('src');
if (src && (!src.isDirectory() || src.isSymbolicLink())) {
  throw new Error('src must be a real directory.');
}
const readmePath = path.join(root, 'README.md');
const original = await readFile(readmePath, 'utf8');
const pattern = new RegExp(`(\\]\\()(${topics.join('|')})(/[^) ]*\\))`, 'g');
const updated = original.replace(pattern, '$1src/$2$3');
for (const topic of topics) console.log(`${topic}/ -> src/${topic}/`);
if (!apply) {
  console.log('Preview only. Run npm run docs:migrate -- --apply to move folders and update README links.');
  process.exit(0);
}

const moved = [];
try {
  if (!src) await mkdir(path.join(root, 'src'));
  for (const topic of topics) {
    await rename(path.join(root, topic), path.join(root, 'src', topic));
    moved.push(topic);
  }
  await writeFile(readmePath, updated);
} catch (error) {
  // Attempt to restore the original layout if a move or README write fails.
  await writeFile(readmePath, original);
  for (const topic of moved.reverse()) {
    await rename(path.join(root, 'src', topic), path.join(root, topic));
  }
  if (!src) await rmdir(path.join(root, 'src'));
  throw error;
}
console.log('Migration complete. Note contents were not modified. Run npm run docs:links.');
