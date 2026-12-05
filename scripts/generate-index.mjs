import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const start = '<!-- knowledge-index:start -->';
const end = '<!-- knowledge-index:end -->';
const check = process.argv.includes('--check');
if (process.argv.slice(2).some((arg) => arg !== '--check')) {
  throw new Error('Usage: node scripts/generate-index.mjs [--check]');
}
async function entries(folder) {
  return (await readdir(folder, { withFileTypes: true })).sort((a, b) =>
    a.name.localeCompare(b.name, 'en', { numeric: true }));
}
async function notes(folder) {
  const result = [];
  for (const entry of await entries(folder)) {
    const full = path.join(folder, entry.name);
    if (entry.isDirectory()) result.push(...await notes(full));
    else if (entry.isFile() && entry.name.endsWith('.md')) result.push(full);
  }
  return result;
}
const lines = [];
for (const topic of await entries(path.join(root, 'src'))) {
  if (!topic.isDirectory()) continue;
  lines.push(`### ${topic.name}`, '');
  for (const file of await notes(path.join(root, 'src', topic.name))) {
    const content = await readFile(file, 'utf8');
    const title = content.match(/^#\s+(.+)$/m)?.[1]?.trim() || path.basename(file, '.md');
    const label = title.replace(/[\\[\]]/g, '\\$&');
    const href = path.relative(root, file).split(path.sep).map(encodeURIComponent).join('/');
    lines.push(`- [${label}](${href})`);
  }
  lines.push('');
}
const file = path.join(root, 'README.md');
const original = await readFile(file, 'utf8');
if (original.split(start).length !== 2 || original.split(end).length !== 2 || original.indexOf(start) > original.indexOf(end)) {
  throw new Error('README must contain exactly one ordered pair of knowledge-index markers.');
}
const updated = original.slice(0, original.indexOf(start) + start.length)
  + '\n\n' + lines.join('\n') + '\n' + original.slice(original.indexOf(end));
if (check && updated !== original) {
  console.error('README index is out of date. Run npm run docs:index.');
  process.exitCode = 1;
} else if (!check && updated !== original) {
  await writeFile(file, updated);
  console.log('Updated only the marked README index.');
} else {
  console.log('README index is up to date.');
}
