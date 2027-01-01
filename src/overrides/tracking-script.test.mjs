import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

/* global window, document, localStorage, Navigator -- page.evaluate and addInitScript run in the browser */

// Guards for the Matomo tracking script in Head.astro and the Privacy choices panel.
// Matomo must stay cookieless, skip Do Not Track and Global Privacy Control, and honour
// the stored opt-out. The Reddit pixel must not come back.

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const head = readFileSync(path.join(here, 'Head.astro'), 'utf8');
const panel = readFileSync(path.join(here, 'PrivacyChoices.astro'), 'utf8');

function inlineScript(source, marker) {
  const scripts = [...source.matchAll(/<script is:inline>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const script = scripts.find((s) => s.includes(marker));
  assert.ok(script, `no inline script containing ${marker}`);
  return script;
}

const trackingScript = inlineScript(head, '__zsoftlyApplyPrivacyChoice');

function sourceFiles(dir) {
  return readdirSync(path.join(root, dir), { encoding: 'utf8', recursive: true })
    .filter(
      (file) =>
        /\.(astro|ts|tsx|js|mjs)$/.test(file) &&
        !file.endsWith('.test.mjs') &&
        !file.startsWith(`vendor${path.sep}`) &&
        !file.startsWith('vendor/')
    )
    .map((file) => path.join(root, dir, file));
}

test('Matomo turns cookies off before any other tracker call', () => {
  const calls = [...head.matchAll(/paq\.push\(\['(\w+)'/g)].map((m) => m[1]);
  assert.equal(calls[0], 'disableCookies');
  assert.ok(calls.includes('setDoNotTrack'));
  assert.ok(calls.includes('trackPageView'));
});

test('Matomo is never asked for consent cookies or a User ID', () => {
  for (const call of [
    'setConsentGiven',
    'rememberConsentGiven',
    'forgetConsentGiven',
    'setUserId',
    'optUserOut',
  ]) {
    assert.ok(!head.includes(`'${call}'`), `Head.astro calls ${call}`);
    assert.ok(!panel.includes(`'${call}'`), `PrivacyChoices.astro calls ${call}`);
  }
});

test('no Reddit pixel or consent banner is left in the site source', () => {
  const removed = /redditstatic\.com|redditPixelId|rdt\(|zsoftly-consent-banner/;
  const offenders = [...sourceFiles('src'), ...sourceFiles('public')].filter((file) =>
    removed.test(readFileSync(file, 'utf8'))
  );
  assert.deepEqual(offenders, []);
});

// Runs the real inline script on a stub page and reports the Matomo queue, the
// matomo.js request and the cookies left afterwards.
async function runTracking(browser, { dnt, gpc, stored, cookies = [] } = {}) {
  const context = await browser.newContext();
  const origin = 'http://docs.zsoftly.test';
  if (cookies.length) {
    await context.addCookies(cookies.map((name) => ({ name, value: '1', url: origin })));
  }
  await context.addInitScript(
    ({ dnt, gpc, stored }) => {
      if (dnt) Object.defineProperty(Navigator.prototype, 'doNotTrack', { get: () => '1' });
      if (gpc)
        Object.defineProperty(Navigator.prototype, 'globalPrivacyControl', { get: () => true });
      if (stored) localStorage.setItem('zsoftly-optional-consent-v2', stored);
      window.__ZCP_ENV = { matomoUrl: 'https://analytics.zsoftly.test', matomoSiteId: '2' };
    },
    { dnt, gpc, stored }
  );
  const matomoRequests = [];
  await context.route('https://analytics.zsoftly.test/**', (route) => {
    matomoRequests.push(route.request().url());
    return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
  });
  await context.route(`${origin}/**`, (route) =>
    route.fulfill({
      status: 200,
      contentType: 'text/html',
      body: `<!doctype html><html><head><script>${trackingScript}</script></head><body></body></html>`,
    })
  );
  const page = await context.newPage();
  await page.goto(`${origin}/`);
  await page.waitForLoadState('networkidle');
  const result = await page.evaluate(() => ({
    paq: (window._paq || []).map((call) => call[0]),
    cookies: document.cookie,
  }));
  await context.close();
  return { ...result, matomoRequests };
}

test('the tracking script behaves in a browser', async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());

  await t.test('loads cookieless Matomo by default and clears old cookies', async () => {
    const run = await runTracking(browser, {
      cookies: ['_pk_id.2.abcd', 'mtm_consent', '_rdt_uuid', 'keep'],
    });
    assert.deepEqual(run.paq.slice(0, 2), ['disableCookies', 'setDoNotTrack']);
    assert.ok(run.paq.includes('trackPageView'));
    assert.ok(run.matomoRequests.some((url) => url.endsWith('/matomo.js')));
    assert.equal(run.cookies, 'keep=1');
  });

  await t.test('skips Matomo when the browser sends Do Not Track', async () => {
    const run = await runTracking(browser, { dnt: true });
    assert.deepEqual(run.paq, []);
    assert.deepEqual(run.matomoRequests, []);
  });

  await t.test('skips Matomo when the browser sends Global Privacy Control', async () => {
    const run = await runTracking(browser, { gpc: true });
    assert.deepEqual(run.paq, []);
    assert.deepEqual(run.matomoRequests, []);
  });

  await t.test('skips Matomo after the visitor turned analytics off', async () => {
    const run = await runTracking(browser, { stored: '{"analytics":false}' });
    assert.deepEqual(run.paq, []);
    assert.deepEqual(run.matomoRequests, []);
  });

  await t.test('survives an unreadable stored choice', async () => {
    const run = await runTracking(browser, { stored: '{not json' });
    assert.ok(run.paq.includes('trackPageView'));
  });
});
