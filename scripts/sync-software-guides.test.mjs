import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  EN_DIR,
  FR_DIR,
  checkForbidden,
  convertAsides,
  parseFrontmatter,
  run,
  transformBody,
} from './sync-software-guides.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const quiet = () => {};

const guide = (fields, body) =>
  `---\n${Object.entries(fields)
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n')}\n---\n\n${body}\n`;

test('parseFrontmatter reads flat values, colons in values and lists', () => {
  const { data, body } = parseFrontmatter(
    guide(
      { title: 'Create an issue', summary: 'Find it: fast', help_keys: '[/a, /b]', order: 10 },
      'Body'
    )
  );
  assert.equal(data.title, 'Create an issue');
  assert.equal(data.summary, 'Find it: fast');
  assert.deepEqual(data.help_keys, ['/a', '/b']);
  assert.equal(data.order, '10');
  assert.equal(body.trim(), 'Body');
});

test('parseFrontmatter rejects nested frontmatter instead of dropping it', () => {
  assert.throws(
    () => parseFrontmatter('---\ntitle: A\nsidebar:\n  order: 1\n---\n'),
    /unsupported/
  );
});

test('Note and Warning blockquotes become asides in the blank-line block form', () => {
  const out = convertAsides('> **Note:** First line\n> second line\n\n> **Warning:** Careful');
  assert.equal(out, ':::note\n\nFirst line\nsecond line\n\n:::\n\n:::caution\n\nCareful\n\n:::');
});

test('relative links become site routes, anchors survive, code is untouched', () => {
  const routes = new Map([['users/10-create.md', '/software/demo/users/create/']]);
  const out = transformBody(
    'See [Create](10-create.md#keys).\n\n```md\n[Create](10-create.md)\n```\n',
    {
      from: 'users/00-overview.md',
      resolveLink: (rel) => routes.get(rel),
      addImage: () => assert.fail('no images'),
    }
  );
  assert.match(out, /\[Create\]\(\/software\/demo\/users\/create\/#keys\)/);
  assert.match(out, /```md\n\[Create\]\(10-create\.md\)\n```/);
});

test('links to unpublished guides keep their text, broken links fail', () => {
  const context = { from: 'admin/00-overview.md', addImage: () => '', warn: quiet };
  const dropped = transformBody('[Move agents](internal/10-move.md)', {
    ...context,
    resolveLink: () => null,
  });
  assert.equal(dropped, 'Move agents\n');
  assert.throws(
    () => transformBody('[Gone](20-gone.md)', { ...context, resolveLink: () => undefined }),
    /broken relative link/
  );
});

test('private addresses and internal host names are refused', () => {
  assert.throws(() => checkForbidden('Connect to 10.16.4.20', 'x.md'), /private IPv4/);
  assert.throws(() => checkForbidden('Open db1.corp.internal', 'x.md'), /internal host/);
  assert.doesNotThrow(() => checkForbidden('Open https://ntfy.example.ca', 'x.md'));
});

test('a sync writes pages and markers, and --check catches a hand edit', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'software-guides-test-'));
  try {
    const northstar = path.join(root, 'src-northstar');
    const crm = path.join(root, 'src-crm');
    const users = path.join(northstar, 'docs/guides/users');
    await mkdir(users, { recursive: true });
    await mkdir(path.join(northstar, 'itsm/docs/guides/admin/internal'), { recursive: true });
    await mkdir(crm, { recursive: true });
    await writeFile(
      path.join(users, '00-overview.md'),
      guide(
        { title: 'Getting started', product: 'northstar', audience: 'users', order: 0 },
        'Read [Create an issue](10-create-an-issue.md).\n\n> **Note:** Mail example.com.'
      )
    );
    await writeFile(
      path.join(users, '10-create-an-issue.md'),
      guide(
        { title: 'Create an issue', product: 'northstar', audience: 'users', order: 10 },
        'Back to [the overview](00-overview.md).'
      )
    );
    await writeFile(
      path.join(northstar, 'itsm/docs/guides/admin/internal/10-move.md'),
      guide({ title: 'Internal', product: 'itsm', audience: 'admin-internal', order: 10 }, 'Hidden')
    );
    await writeFile(
      path.join(root, 'astro.config.mjs'),
      [
        'const frSidebarLabels = {',
        '  Overview: "Vue d\'ensemble",',
        '  // BEGIN GENERATED software-fr-labels (scripts/sync-software-guides.mjs). Do not edit by hand.',
        '  // END GENERATED software-fr-labels',
        '};',
        '',
        'export const sidebar = [',
        '  // BEGIN GENERATED software-sidebar (scripts/sync-software-guides.mjs). Do not edit by hand.',
        '  // END GENERATED software-sidebar',
        '];',
        '',
      ].join('\n')
    );

    const sourceDirs = { northstar, crm };
    assert.equal(await run({ root, sourceDirs, log: quiet }), 0);
    assert.equal(await run({ root, sourceDirs, check: true, log: quiet }), 0);

    const overview = await readFile(path.join(root, EN_DIR, 'northstar/users/index.md'), 'utf8');
    assert.match(
      overview,
      /Generated by scripts\/sync-software-guides\.mjs from zsoftly\/zs-northstar/
    );
    assert.match(overview, /\(\/software\/northstar\/users\/create-an-issue\/\)/);
    assert.match(overview, /:::note\n\nMail example\.ca\.\n\n:::/);

    const marker = await readFile(
      path.join(root, FR_DIR, 'northstar/users/create-an-issue.md'),
      'utf8'
    );
    assert.match(marker, /English only for now/);
    assert.match(marker, /\(\/software\/northstar\/users\/create-an-issue\/\)/);

    const config = await readFile(path.join(root, 'astro.config.mjs'), 'utf8');
    assert.match(config, /slug: "software\/northstar\/users\/create-an-issue"/);
    assert.match(config, /Software: "Logiciels"/);
    const frBlock = config.slice(
      config.indexOf('BEGIN GENERATED software-fr-labels'),
      config.indexOf('END GENERATED software-fr-labels')
    );
    assert.doesNotMatch(frBlock, /Overview/, 'labels defined outside the block are not repeated');

    const everything = (await readdir(path.join(root, EN_DIR), { recursive: true })).join('\n');
    assert.doesNotMatch(everything, /internal|northstar-itsm/);

    await writeFile(
      path.join(root, EN_DIR, 'northstar/users/index.md'),
      `${overview}\nHand edit\n`
    );
    assert.equal(await run({ root, sourceDirs, check: true, log: quiet }), 1);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('committed Software pages all carry the generated header', async () => {
  for (const dir of [EN_DIR, FR_DIR]) {
    const files = (await readdir(path.join(repoRoot, dir), { recursive: true })).filter((file) =>
      file.endsWith('.md')
    );
    assert.ok(files.length > 0, `${dir} has pages`);
    for (const file of files) {
      const text = await readFile(path.join(repoRoot, dir, file), 'utf8');
      assert.match(
        text,
        /^---\n# Generated by scripts\/sync-software-guides\.mjs/,
        `${dir}/${file}`
      );
    }
  }
  const config = await readFile(path.join(repoRoot, 'astro.config.mjs'), 'utf8');
  for (const name of ['software-fr-labels', 'software-sidebar']) {
    assert.match(config, new RegExp(`// BEGIN GENERATED ${name} `));
    assert.match(config, new RegExp(`// END GENERATED ${name}\\n`));
  }
});
