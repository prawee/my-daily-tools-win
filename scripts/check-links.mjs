import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const ignored = new Set(['node_modules', '.git']);
async function markdownFiles(folder) {
  const result = [];
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) result.push(...await markdownFiles(file));
    else if (entry.isFile() && entry.name.endsWith('.md')) result.push(file);
  }
  return result;
}
function withoutCode(text) {
  let fence;
  return text.split('\n').map((line) => {
    const match = line.match(/^\s{0,3}(`{3,}|~{3,})/);
    if (match) {
      if (!fence) fence = match[1];
      else if (match[1][0] === fence[0] && match[1].length >= fence.length) fence = undefined;
      return '';
    }
    return fence ? '' : line.replace(/(`+)[\s\S]*?\1/g, '');
  }).join('\n');
}
let failures = 0;
let checked = 0;
for (const file of await markdownFiles(root)) {
  const text = withoutCode(await readFile(file, 'utf8'));
  // Supports ordinary inline links/images and reference definitions, not a full Markdown parser.
  const patterns = [
    /!?\[[^\]\n]*\]\(\s*(?:<([^>\n]+)>|([^\s)]+))(?:\s+["'][^\n]*?["'])?\s*\)/g,
    /^\s{0,3}\[[^\]\n]+\]:\s*(?:<([^>\n]+)>|(\S+))/gm,
  ];
  for (const pattern of patterns) {
    for (const match of text.matchAll(pattern)) {
      const href = match[1] ?? match[2];
      if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(href)) continue;
      const line = text.slice(0, match.index).split('\n').length;
      try {
        const local = decodeURIComponent(href.split(/[?#]/)[0]);
        if (!local) continue;
        const target = local.startsWith('/')
          ? path.resolve(root, `.${local}`)
          : path.resolve(path.dirname(file), local);
        const relative = path.relative(root, target);
        if (relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
          throw new Error('link escapes repository');
        }
        const info = await stat(target);
        if (!info.isFile() && !info.isDirectory()) throw new Error('not a file or directory');
        checked++;
      } catch (error) {
        console.error(`${path.relative(root, file)}:${line}: ${href} (${error.code ?? error.message})`);
        failures++;
      }
    }
  }
}
console.log(`Checked ${checked} local link targets; ${failures} failure(s).`);
console.log('Does not validate anchors, external URLs, HTML links, or complex Markdown syntax.');
if (failures) process.exitCode = 1;
