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
  isExcluded,
  parseFrontmatter,
  run,
  titleCase,
  titleCaseHeadings,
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

test('acknowledgements files are excluded in any folder and letter case', () => {
  assert.ok(isExcluded('users/ACKNOWLEDGEMENTS.md', 'users'));
  assert.ok(isExcluded('Acknowledgements.md'));
  assert.ok(!isExcluded('users/10-acknowledge-a-page.md', 'users'));
});

test('private addresses and internal host names are refused', () => {
  assert.throws(() => checkForbidden('Connect to 10.16.4.20', 'x.md'), /private IPv4/);
  assert.throws(() => checkForbidden('Open db1.corp.internal', 'x.md'), /internal host/);
  assert.throws(() => checkForbidden('Sign in at auth.zcp first.', 'x.md'), /internal host/);
  assert.throws(() => checkForbidden('See https://plt-np.yow.zcp/login', 'x.md'), /internal host/);
  assert.throws(() => checkForbidden('Logs go to `SIEM.ZCP`', 'x.md'), /internal host/);
  assert.doesNotThrow(() => checkForbidden('Read https://docs.zcp.zsoftly.ca/software/', 'x.md'));
  assert.doesNotThrow(() => checkForbidden('Run `zcp support` or open the ZCP console.', 'x.md'));
  assert.doesNotThrow(() => checkForbidden('Open https://ntfy.example.ca', 'x.md'));
});

test('title case keeps product names, acronyms, code and hyphenated words right', () => {
  const cases = [
    ['Getting started with NorthStar ITSM', 'Getting Started With NorthStar ITSM'],
    ['Service requests and SLAs', 'Service Requests and SLAs'],
    ['Keep within the SLA', 'Keep Within the SLA'],
    ['See who is on call', 'See Who Is on Call'],
    ['On-call rotations and escalation', 'On-Call Rotations and Escalation'],
    ['Pages for the on-call responder', 'Pages for the On-Call Responder'],
    ['Connect to Wi-Fi', 'Connect to Wi-Fi'],
    ['Use `zcp support` from the CLI', 'Use `zcp support` From the CLI'],
    ['`bench` commands for a site', '`bench` Commands for a Site'],
    ['Organisation: everyone can view', 'Organisation: Everyone Can View'],
    ['Who may use @channel and @here', 'Who May Use @channel and @here'],
    ['Sign in to the help center', 'Sign In to the Help Center'],
    ['Turn it on for a board', 'Turn It On for a Board'],
    ['Check in and out', 'Check In and Out'],
    ['What a board role is', 'What a Board Role Is'],
    ['Upgrade, back up and restore', 'Upgrade, Back Up and Restore'],
    ['My Work and To Do', 'My Work and To Do'],
    ['Post-incident reviews', 'Post-Incident Reviews'],
    [
      'Teams, release trains and program increments',
      'Teams, Release Trains and Program Increments',
    ],
    ['Press ⌘K to search', 'Press ⌘K to Search'],
    ['What NorthStar tells you about', 'What NorthStar Tells You About'],
    ['Links (and what they open)', 'Links (and What They Open)'],
    ['Explicit id {#keep-me}', 'Explicit Id {#keep-me}'],
  ];
  for (const [input, expected] of cases) assert.equal(titleCase(input), expected, input);
});

test('only body headings change case, prose and code stay', () => {
  const out = titleCaseHeadings('## Work the queue\n\nwork the queue\n### Saved queues');
  assert.equal(out, '## Work the Queue\n\nwork the queue\n### Saved Queues');
  const body = transformBody('## Open a ticket\n\n```md\n## keep this\n```\n', {
    from: 'agents/20-work.md',
    resolveLink: () => undefined,
    addImage: () => '',
  });
  assert.match(body, /^## Open a Ticket$/m);
  assert.match(body, /^## keep this$/m);
});

test('framework names are refused on public pages, service desk is not', () => {
  assert.throws(
    () => checkForbidden('Runs on Frappe Framework 16', 'x.md'),
    /framework product name/
  );
  assert.throws(() => checkForbidden('Install ERPNext first', 'x.md'), /framework product name/);
  assert.throws(
    () => checkForbidden('Open the Desk to change it', 'x.md'),
    /framework product name/
  );
  assert.doesNotThrow(() => checkForbidden('Run a service desk. The Service Desk queue.', 'x.md'));
  assert.doesNotThrow(() => checkForbidden('The old help desk and the Help Desk page.', 'x.md'));
});

test('a sync writes pages and markers, and --check catches a hand edit', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'software-guides-test-'));
  try {
    const northstar = path.join(root, 'src-northstar');
    const crm = path.join(root, 'src-crm');
    const translations = path.join(northstar, 'docs/fr-CA/guides/users');
    await mkdir(translations, { recursive: true });
    await writeFile(
      path.join(translations, '00-overview.md'),
      guide(
        { title: 'Premiers pas', product: 'northstar', audience: 'users', order: 0 },
        'Lisez [Créer un ticket](10-create-an-issue.md).'
      )
    );
    await writeFile(
      path.join(translations, '10-create-an-issue.md'),
      guide(
        { title: 'Créer un ticket', product: 'northstar', audience: 'users', order: 10 },
        '## Créer un ticket\n\nVoir [le guide](00-overview.md).'
      )
    );
    const users = path.join(northstar, 'docs/guides/users');
    await mkdir(users, { recursive: true });
    await mkdir(path.join(northstar, 'itsm/docs/guides/admin/internal'), { recursive: true });
    await mkdir(path.join(crm, 'docs/release-notes'), { recursive: true });
    await mkdir(path.join(northstar, 'docs/guides/operators'), { recursive: true });
    await writeFile(
      path.join(northstar, 'docs/guides/operators/10-install.md'),
      guide(
        { title: 'Install', product: 'northstar', audience: 'operators', order: 10 },
        'Install Frappe and ERPNext first.'
      )
    );
    // Acknowledgements stay in the apps: never synced, whatever the folder or letter case.
    const thanks = '# Acknowledgements\n\nThanks to the open-source projects we build on.\n';
    await writeFile(path.join(northstar, 'docs/guides/users/ACKNOWLEDGEMENTS.md'), thanks);
    await writeFile(path.join(northstar, 'docs/guides/acknowledgements.md'), thanks);
    await writeFile(path.join(crm, 'docs/release-notes/ACKNOWLEDGEMENTS.md'), thanks);
    await writeFile(
      path.join(crm, 'docs/release-notes/v1.2.0.md'),
      '# v1.2.0\n\n## What changed\n\n- The home page shows open tickets.\n'
    );
    await writeFile(
      path.join(crm, 'docs/release-notes/v1.10.0.md'),
      guide(
        {
          title: 'huddle recordings',
          product: 'chat',
          date: '2026-12-20',
          summary: 'Record huddles.',
        },
        'Huddles record to the conversation.'
      )
    );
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
        'Back to [the overview](00-overview.md). Run it yourself: [Install](../operators/10-install.md).' +
          ' Credits: [thanks](ACKNOWLEDGEMENTS.md).'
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
    assert.match(marker, /## Créer un ticket/);
    assert.match(marker, /\(\/fr\/software\/northstar\/users\/\)/);

    const config = await readFile(path.join(root, 'astro.config.mjs'), 'utf8');
    assert.match(config, /slug: "software\/northstar\/users\/create-an-issue"/);
    assert.match(config, /Software: "Logiciels"/);
    assert.match(config, /"Release Notes": "Notes de version"/);
    const newest = config.indexOf('slug: "changelog/chat-v1-10-0"');
    const older = config.indexOf('slug: "changelog/hub-v1-2-0"');
    assert.ok(newest > 0 && older > newest, 'release notes are listed newest version first');
    const frBlock = config.slice(
      config.indexOf('BEGIN GENERATED software-fr-labels'),
      config.indexOf('END GENERATED software-fr-labels')
    );
    assert.doesNotMatch(frBlock, /Overview/, 'labels defined outside the block are not repeated');

    const everything = (await readdir(path.join(root, EN_DIR), { recursive: true })).join('\n');
    assert.doesNotMatch(everything, /internal|northstar-itsm|operators|acknowledgements/i);
    const changelog = (await readdir(path.join(root, 'src/content/docs/changelog'))).join('\n');
    assert.doesNotMatch(changelog, /acknowledgements/i);

    const create = await readFile(
      path.join(root, EN_DIR, 'northstar/users/create-an-issue.md'),
      'utf8'
    );
    assert.match(create, /Run it yourself: Install\./, 'link to an excluded guide keeps its text');
    assert.match(create, /Credits: thanks\./, 'link to acknowledgements keeps its text only');
    assert.doesNotMatch(create, /Thanks to the open-source projects/);
    assert.match(create, /^title: ["']Create an Issue["']$/m);

    const hub = await readFile(path.join(root, 'src/content/docs/changelog/hub-v1-2-0.md'), 'utf8');
    assert.match(hub, /^title: ["']Hub v1\.2\.0["']$/m);
    assert.match(hub, /from zsoftly\/zs-crm docs\/release-notes\/v1\.2\.0\.md/);
    assert.match(hub, /^## What Changed$/m);
    assert.doesNotMatch(hub, /^# v1\.2\.0/m);
    const chat = await readFile(
      path.join(root, 'src/content/docs/changelog/chat-v1-10-0.md'),
      'utf8'
    );
    assert.match(chat, /^title: ["']Chat v1\.10\.0: Huddle Recordings["']$/m);
    assert.match(chat, /^lastUpdated: 2026-12-20$/m);
    const chatFr = await readFile(
      path.join(root, 'src/content/docs/fr/changelog/chat-v1-10-0.md'),
      'utf8'
    );
    assert.match(chatFr, /\(\/changelog\/chat-v1-10-0\/\)/);

    await writeFile(
      path.join(root, EN_DIR, 'northstar/users/index.md'),
      `${overview}\nHand edit\n`
    );
    assert.equal(await run({ root, sourceDirs, check: true, log: quiet }), 1);

    // A published guide that names the framework stops the sync and the check.
    await writeFile(
      path.join(users, '20-boards.md'),
      guide(
        { title: 'Boards', product: 'northstar', audience: 'users', order: 20 },
        'Boards live in ERPNext.'
      )
    );
    await assert.rejects(run({ root, sourceDirs, check: true, log: quiet }), /20-boards.md/);
    await writeFile(
      path.join(translations, '20-boards.md'),
      guide(
        { title: 'Tableaux', product: 'northstar', audience: 'users', order: 20 },
        'Gérer un tableau.'
      )
    );
    await assert.rejects(
      run({ root, sourceDirs, check: true, log: quiet }),
      /framework product name/
    );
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

test('NorthStar ships matching guides with real French text and local image assets', async () => {
  const pages = async (dir) =>
    (await readdir(path.join(repoRoot, dir, 'northstar'), { recursive: true }))
      .filter((p) => p.endsWith('.md'))
      .sort();
  const english = await pages(EN_DIR);
  assert.ok(english.length > 0);
  assert.deepEqual(await pages(FR_DIR), english);
  for (const file of english) {
    const read = (dir) => readFile(path.join(repoRoot, dir, 'northstar', file), 'utf8');
    const [en, fr] = await Promise.all([read(EN_DIR), read(FR_DIR)]);
    assert.doesNotMatch(fr, /English only for now|English-only marker/, file);
    assert.notEqual(
      fr.split('---').slice(2).join('---').trim(),
      en.split('---').slice(2).join('---').trim(),
      file
    );
    for (const [, src] of (en + fr).matchAll(
      /!\[[^\]]*\]\((\/images\/software\/northstar\/[^)]+)\)/g
    )) {
      assert.ok((await readFile(path.join(repoRoot, 'public', src))).length, src);
    }
  }
});
