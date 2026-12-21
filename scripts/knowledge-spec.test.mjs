import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const topics = ['aws', 'aws-cdk', 'bash', 'choco', 'docker', 'git', 'nano', 'prisma', 'scoop', 'serverless'];
const navigation = prefix => topics.map(t => `[${t}](${prefix}${t}/note.md)`).join('\n');
const note = topic => `# About ${topic}\r\n`;
function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'knowledge-spec-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const name of ['package.json', '.prettierrc.json', '.markdownlint-cli2.jsonc']) {
    copyFileSync(new URL(`../${name}`, import.meta.url), join(dir, name));
  }
  mkdirSync(join(dir, 'scripts'));
  for (const file of ['migrate-knowledge.mjs', 'check-links.mjs', 'generate-index.mjs']) {
    copyFileSync(new URL(file, import.meta.url), join(dir, 'scripts', file));
  }
  for (const topic of topics) {
    mkdirSync(join(dir, topic));
    writeFileSync(join(dir, topic, 'note.md'), note(topic));
  }
  writeFileSync(join(dir, 'README.md'), navigation(''));
  return dir;
}
function run(dir, script, args = [], expected = 0) {
  const command = {
    'migrate-knowledge': 'docs:migrate',
    'check-links': 'docs:links',
    'generate-index': 'docs:index',
    'check-index': 'docs:index:check',
    check: 'check',
  }[script];
  assert.ok(command, script);
  const npmArgs = ['run', command, ...(args.length ? ['--', ...args] : [])];
  // npm test provides the CLI path and adds the project's local tools to PATH.
  const cli = process.env.npm_execpath;
  const win = process.platform === 'win32';
  const executable = cli ? process.execPath : win ? 'cmd.exe' : 'npm';
  const argv = cli ? [cli, ...npmArgs] : win ? ['/d', '/c', 'npm.cmd', ...npmArgs] : npmArgs;
  const env = { ...process.env, npm_config_loglevel: 'notice', npm_config_color: 'false' };
  const pathKey = Object.keys(env).find(key => key.toUpperCase() === 'PATH') ?? 'PATH';
  const bin = fileURLToPath(new URL('../node_modules/.bin', import.meta.url));
  env[pathKey] = [bin, env[pathKey]].join(delimiter);
  const p = spawnSync(executable, argv, {
    cwd: dir, env, encoding: 'utf8', timeout: 60000,
  });
  if (p.error) throw p.error;
  assert.equal(p.status, expected, p.stdout + p.stderr);
  return p.stdout + p.stderr;
}
function snapshot(dir) {
  return readdirSync(dir).sort().map(name => {
    const file = join(dir, name);
    const info = statSync(file, { bigint: true });
    return [name, info.mtimeNs, info.ctimeNs, info.isDirectory() ? snapshot(file) : readFileSync(file)];
  });
}

test('preview lists every move without changing the tree', t => {
  const dir = fixture(t);
  const before = snapshot(dir);
  const output = run(dir, 'migrate-knowledge');
  for (const topic of topics) assert.ok(output.includes(`${topic}/ -> src/${topic}/`));
  assert.deepEqual(snapshot(dir), before);
});
for (const conflict of ['missing source', 'existing target']) {
  test(`${conflict} on last topic stops all moves`, t => {
    const dir = fixture(t);
    if (conflict === 'missing source') rmSync(join(dir, 'serverless'), { recursive: true });
    else mkdirSync(join(dir, 'src', 'serverless'), { recursive: true });
    const before = snapshot(dir);
    assert.match(run(dir, 'migrate-knowledge', ['--apply'], 1), /partially migrated layout at serverless/);
    assert.deepEqual(snapshot(dir), before);
  });
}
test('Apply migration: move all topics, preserve note bytes and update links', t => {
  const dir = fixture(t);
  run(dir, 'migrate-knowledge', ['--apply']);
  for (const topic of topics) {
    assert.ok(!readdirSync(dir).includes(topic));
    assert.deepEqual(readFileSync(join(dir, 'src', topic, 'note.md')), Buffer.from(note(topic)));
  }
  assert.equal(readFileSync(join(dir, 'README.md'), 'utf8'), navigation('src/'));
});
function migrated(t) {
  const dir = fixture(t);
  run(dir, 'migrate-knowledge', ['--apply']);
  return dir;
}
test('Migration already completed: reports completion and changes nothing', t => {
  const dir = migrated(t);
  const before = snapshot(dir);
  assert.match(run(dir, 'migrate-knowledge', ['--apply']), /already in src/);
  assert.deepEqual(snapshot(dir), before);
});
test('Review migrated links: resolve all targets and report a removed note', t => {
  const dir = migrated(t);
  assert.match(run(dir, 'check-links'), /Checked 10 local link targets; 0 failure/);
  rmSync(join(dir, 'src/aws/note.md'));
  assert.match(run(dir, 'check-links', [], 1), /README\.md:1: src\/aws\/note\.md \(ENOENT\)/);
});
test('index uses heading titles, sorted filenames and unique ordered markers', t => {
  const dir = fixture(t);
  run(dir, 'migrate-knowledge', ['--apply']);
  const readme = join(dir, 'README.md');
  const start = '<!-- knowledge-index:start -->';
  const end = '<!-- knowledge-index:end -->';
  for (const invalid of [start, end + start, start + start + end, start + end + end]) {
    writeFileSync(readme, invalid);
    assert.match(run(dir, 'generate-index', [], 1), /exactly one ordered pair/);
    assert.equal(readFileSync(readme, 'utf8'), invalid);
  }
  writeFileSync(readme, `Before\r\n${start}\nold\n${end}\r\nAfter`);
  writeFileSync(join(dir, 'src', 'git', 'a.md'), '# First title\n');
  run(dir, 'generate-index');
  const text = readFileSync(readme, 'utf8');
  assert.ok(text.startsWith(`Before\r\n${start}`) && text.endsWith(`${end}\r\nAfter`));
  assert.deepEqual(text.match(/^### .+$/gm), topics.map(topic => `### ${topic}`));
  const expected = topics.flatMap(topic => [
    ...(topic === 'git' ? ['- [First title](src/git/a.md)'] : []),
    `- [About ${topic}](src/${topic}/note.md)`,
  ]);
  assert.deepEqual(text.split('\n').filter(line => line.startsWith('- ')), expected);
  for (const topic of topics) {
    const section = text.split(`### ${topic}\n`)[1].split('### ')[0];
    assert.ok(section.includes(`- [About ${topic}](src/${topic}/note.md)`));
  }
  assert.match(run(dir, 'check-links'), /Checked 11 local link targets; 0 failure/);
  const before = snapshot(dir);
  run(dir, 'generate-index');
  assert.deepEqual(snapshot(dir), before);
});

function indexed(t) {
  const dir = migrated(t);
  writeFileSync(join(dir, 'README.md'), [
    '# Knowledge', '', '## Topics', '', '<!-- knowledge-index:start -->', '',
    '<!-- knowledge-index:end -->', '',
  ].join('\n'));
  run(dir, 'generate-index');
  return dir;
}

test('Stale navigation: reject without modifying the fixture', t => {
  const dir = indexed(t);
  run(dir, 'check-index');
  writeFileSync(join(dir, 'src/git/new.md'), '# New note\n');
  const before = snapshot(dir);
  assert.match(run(dir, 'check-index', [], 1), /README index is out of date\./);
  assert.deepEqual(snapshot(dir), before);
});

test('Missing local target: report document, line and target; ignore code and URLs', t => {
  const dir = migrated(t);
  const file = join(dir, 'src/git/note.md');
  writeFileSync(file, [
    '# Links', '', '[external](https://example.invalid/)',
    '```sh', '[example](ignored.md)', '```', '`[inline](ignored.md)`',
    '[broken](./missing.md)', '[ref]: ./note.md', '',
  ].join('\n'));
  const output = run(dir, 'check-links', [], 1).replaceAll('\\', '/');
  assert.ok(output.includes('src/git/note.md:8: ./missing.md (ENOENT)'));
  assert.match(output, /Checked 11 local link targets; 1 failure/);
  assert.match(output, /Does not validate anchors, external URLs, HTML links, or complex Markdown syntax/);
});

test('Maintain knowledge: add a note, regenerate, check and require explicit reporting', t => {
  const guide = readFileSync(new URL('../skills/knowledge-maintenance/SKILL.md', import.meta.url), 'utf8');
  const workflow = guide.split('## Workflow')[1].split('## ')[0].replace(/\s+/g, ' ');
  const commands = ['docs:index', 'docs:links', 'docs:index:check', 'format:check', 'lint:md', 'check'];
  for (const name of commands) assert.ok(workflow.includes('`npm run ' + name + '`'), name);
  assert.match(workflow, /report command outcomes and list checks not executed/i);
  const dir = indexed(t);
  // Migration tests preserve CRLF bytes; the format check requires LF notes.
  for (const topic of topics) {
    writeFileSync(join(dir, 'src', topic, 'note.md'), note(topic).replace('\r\n', '\n'));
  }
  writeFileSync(join(dir, 'src/git/new.md'), '# New note\n\n[Related](note.md)\n');
  run(dir, 'generate-index');
  assert.ok(readFileSync(join(dir, 'README.md'), 'utf8').includes('[New note](src/git/new.md)'));
  const output = run(dir, 'check');
  for (const name of ['format:check', 'lint:md', 'docs:links', 'docs:index:check']) {
    assert.match(output, new RegExp(`^> (?:\\S+ )?${name}\\s*$`, 'm'));
  }
  assert.match(output, /Checked 12 local link targets; 0 failure/);
  assert.match(output, /README index is up to date/);
  t.diagnostic(output);
});
