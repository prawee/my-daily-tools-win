import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const log = [];
const results = [];
function run(cwd, script) {
  // Only fixed script names below are passed to cmd.exe on Windows.
  const win = process.platform === 'win32';
  const args = win ? ['/d', '/c', `npm run ${script}`] : ['run', script];
  const p = spawnSync(win ? 'cmd.exe' : 'npm', args, { cwd, encoding: 'utf8', timeout: 120000 });
  const text = [p.stdout, p.stderr, p.error?.message].filter(Boolean).join('\n');
  log.push(`[${cwd === root ? 'repo' : 'fixture'}] npm run ${script} (exit ${p.status})`, text);
  return { code: p.status, text };
}
function report(name, status) {
  results.push(`${results.length + 1}. ${status}: ${name}`);
  if (status !== 'PASS') process.exitCode = 1;
}
function outside(text) {
  const parts = text.split(/<!-- knowledge-index:(?:start|end) -->/);
  if (parts.length !== 3 || text.indexOf('<!-- knowledge-index:start -->') >= text.indexOf('<!-- knowledge-index:end -->')) throw Error('Invalid index markers');
  return JSON.stringify([parts[0], parts[2]]);
}
const temp = mkdtempSync(join(tmpdir(), 'knowledge-check-'));
try {
  for (const path of ['README.md', 'src', 'scripts/generate-index.mjs', 'scripts/check-links.mjs']) {
    cpSync(join(root, path), join(temp, path), { recursive: true });
  }
  const { scripts } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  writeFileSync(join(temp, 'package.json'), JSON.stringify({ private: true, scripts }));
  const read = () => readFileSync(join(temp, 'README.md'), 'utf8');
  const before = read();
  const first = run(temp, 'docs:index');
  const once = read();
  const second = run(temp, 'docs:index');
  const twice = read();
  const generated = first.code === 0 && second.code === 0;
  report('Index repeatability (copy)', generated && once === twice ? 'PASS' : 'FAIL');
  report('README outside markers (copy)', generated && [once, twice].every(t => outside(t) === outside(before)) ? 'PASS' : 'FAIL');
  const links = run(root, 'docs:links');
  const index = run(root, 'docs:index:check');
  report('Current links and index', links.code === 0 && index.code === 0 ? 'PASS' : 'FAIL');
  const baseline = run(temp, 'docs:index:check');
  const note = join(temp, 'src', 'git', 'knowledge-negative-test.md');
  writeFileSync(note, '# Test\n\n[broken](./missing-test-target.md)\n', { flag: 'wx' });
  const broken = run(temp, 'docs:links');
  const stale = run(temp, 'docs:index:check');
  const unchanged = read() === twice;
  rmSync(note);
  const restored = run(temp, 'docs:index:check');
  const detected = broken.code === 1 && broken.text.includes('knowledge-negative-test.md:3: ./missing-test-target.md (ENOENT)') && stale.code === 1 && stale.text.includes('README index is out of date.');
  report('Broken link, stale index, read-only check and cleanup', baseline.code === 0 && detected && unchanged && restored.code === 0 ? 'PASS' : 'FAIL');
  const check = run(root, 'check');
  if (check.code !== 0) {
    for (const step of ['format:check', 'lint:md']) if (!check.text.includes(`> ${step}\n`) && !check.text.includes(`> ${step}\r\n`)) run(root, step);
  }
  report('npm run check', check.code === 0 ? 'PASS' : 'FAIL (compare failures with pre-migration baseline)');
  const installed = ['.agents', '.claude', '.opencode'].filter(dir => existsSync(join(root, dir, 'skills/knowledge-maintenance/SKILL.md')));
  report('Skill discovery', installed.length ? `VERIFY IN TOOL (${installed.join(', ')})` : 'NOT FOUND IN LOCAL SKILL FOLDERS');
  const changes = join(root, 'openspec/changes');
  const archive = readdirSync(join(changes, 'archive'));
  for (const name of ['add-knowledge-workflow', 'restructure-knowledge']) {
    const archived = archive.some(d => d.endsWith(`-${name}`) && existsSync(join(changes, 'archive', d, 'tasks.md')));
    report(`Review and archive ${name}`, existsSync(join(changes, name)) ? 'PENDING' : archived ? 'ARCHIVED (verify review)' : 'UNKNOWN');
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
  console.log([...results, ...log].join('\n'));
}
