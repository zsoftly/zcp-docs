/* global URL */
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { renderMarkdown } from './ai-readable-renderer.mjs';

const exportOrigin = 'http://export.invalid';
const contentTypes = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

const pagePath = (output, file) => {
  const directory = path.dirname(path.relative(output, file));
  return directory === '.' ? '/' : `/${directory}/`;
};

export const markdownFile = (output, route) => {
  const root = path.resolve(output);
  const relative = route === '/' ? 'index.md' : `${route.replace(/^\/+|\/+$/g, '')}.md`;
  const file = path.resolve(root, relative);
  if (file !== root && !file.startsWith(`${root}${path.sep}`)) {
    throw new Error(`Markdown output path escapes the build directory: ${route}`);
  }
  return file;
};

const listHtml = async (directory) => {
  const files = await Promise.all(
    (await readdir(directory, { withFileTypes: true })).map(async (entry) => {
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) return listHtml(file);
      return entry.name === 'index.html' ? [file] : [];
    })
  );
  return files.flat();
};

const hasNoindex = (html) =>
  /<meta\b(?=[^>]*\bname\s*=\s*["']robots["'])(?=[^>]*\bcontent\s*=\s*["'][^"']*\bnoindex\b)[^>]*>/i.test(
    html
  );

const hasPagefindDisabled = (html) =>
  /<meta\b(?=[^>]*\bname\s*=\s*["']zcp-pagefind["'])(?=[^>]*\bcontent\s*=\s*["']false["'])[^>]*>/i.test(
    html
  );

export const isExcludedFromAiIndex = (route, html = '') => {
  if (
    route === '/v1/' ||
    route.startsWith('/v1/') ||
    route === '/fr/v1/' ||
    route.startsWith('/fr/v1/')
  ) {
    return true;
  }
  if (/^\/(?:fr\/)?changelog\/hub-/.test(route)) {
    return true;
  }
  if (route === '/sitemap/' || route === '/fr/sitemap/') {
    return true;
  }
  if (hasNoindex(html) || hasPagefindDisabled(html)) {
    return true;
  }
  return false;
};

export const isZstraV1ArchivePage = (route, html = '') => {
  const isV1Route =
    route === '/v1/' ||
    route.startsWith('/v1/') ||
    route === '/fr/v1/' ||
    route.startsWith('/fr/v1/');
  if (!isV1Route) return false;
  if (hasPagefindDisabled(html)) return false;
  if (/<meta\b[^>]*http-equiv\s*=\s*["']refresh["']/i.test(html)) return false;
  return html.includes('<main') && html.includes('sl-markdown-content');
};

const isIncludedPage = (route, html) =>
  !isExcludedFromAiIndex(route, html) &&
  /<link\b(?=[^>]*\brel\s*=\s*["'][^"']*\balternate\b)(?=[^>]*\btype\s*=\s*["']text\/markdown["'])[^>]*>/i.test(
    html
  ) &&
  !/<meta\b[^>]*http-equiv\s*=\s*["']refresh["']/i.test(html);

export const outputFileForRequest = (output, requestUrl) => {
  let requested;
  try {
    requested = new URL(requestUrl);
  } catch {
    return undefined;
  }
  if (requested.origin !== exportOrigin) return undefined;
  const rawPath = requestUrl.slice(exportOrigin.length).split(/[?#]/, 1)[0];
  if (/(?:^|\/)(?:\.{1,2}|%2e(?:%2e)?)(?:\/|$)/i.test(rawPath)) return undefined;
  let pathname;
  try {
    pathname = decodeURIComponent(requested.pathname);
  } catch {
    return undefined;
  }
  if (!pathname.startsWith('/') || pathname.includes('\0')) return undefined;
  const root = path.resolve(output);
  const relative = pathname.endsWith('/') ? `${pathname}index.html` : pathname;
  const file = path.resolve(root, `.${relative}`);
  return file === root || file.startsWith(`${root}${path.sep}`) ? file : undefined;
};

const extractMarkdown = async (page, route, canonicalUrl) => {
  await page.goto(new URL(route, exportOrigin).href);
  const content = page.locator('.sl-markdown-content');
  if ((await content.count()) !== 1) {
    throw new Error(`Expected one .sl-markdown-content element while exporting ${route}.`);
  }
  return content.evaluate(renderMarkdown, canonicalUrl);
};

export const SECTION_ORDER = [
  'Getting Started',
  'Products',
  'Developers & API',
  'Architecture',
  'Tutorials',
  'Troubleshooting',
  'Release Notes',
];

const FR_SECTION_LABELS = {
  'Getting Started': 'Premiers pas',
  Products: 'Produits',
  'Developers & API': 'Développeurs et API',
  Architecture: 'Architecture',
  Tutorials: 'Tutoriels',
  Troubleshooting: 'Dépannage',
  'Release Notes': 'Notes de version',
};

export const sectionFor = (route) => {
  const unprefixed = (route.startsWith('/fr/') ? route.slice(3) : route).replace(
    /^\/v1(?=\/|$)/,
    ''
  );
  if (unprefixed.startsWith('/public-cloud/getting-started/')) return 'Getting Started';
  if (unprefixed.startsWith('/public-cloud/api/') || unprefixed.startsWith('/public-cloud/cli/')) {
    return 'Developers & API';
  }
  if (unprefixed.startsWith('/architecture/')) return 'Architecture';
  if (unprefixed.startsWith('/tutorials/')) return 'Tutorials';
  if (unprefixed.startsWith('/troubleshooting/')) return 'Troubleshooting';
  if (unprefixed.startsWith('/changelog/')) return 'Release Notes';
  return 'Products';
};

export function chunkMarkdownForZstra(markdown, fallbackHeading) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const headings = [];
  const chunks = [];

  let currentHeading = fallbackHeading;
  let textLines = [];
  let codeBlocks = [];
  let inFence = false;
  let fenceMarker = '';
  let currentCode = [];

  const flushChunk = () => {
    // Preserve intact Markdown blocks (paragraphs, lists, pipe tables with real newlines)
    const text = textLines
      .join('\n')
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    if (text || codeBlocks.length > 0) {
      chunks.push({
        heading: currentHeading,
        text,
        codeBlocks,
      });
    }
    textLines = [];
    codeBlocks = [];
  };

  for (const line of lines) {
    const fenceMatch = line.match(/^(`{3,}|~{3,})(.*)$/);
    if (!inFence && fenceMatch) {
      inFence = true;
      fenceMarker = fenceMatch[1][0].repeat(fenceMatch[1].length);
      currentCode = [line];
      continue;
    }
    if (inFence) {
      currentCode.push(line);
      if (line.startsWith(fenceMarker) && line.trim() === fenceMarker) {
        inFence = false;
        codeBlocks.push(currentCode.join('\n'));
        currentCode = [];
        fenceMarker = '';
      }
      continue;
    }

    const headingMatch = line.match(/^(#{1,4})\s+(.+?)\s*$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const headingText = headingMatch[2].trim();
      if (level >= 2) {
        flushChunk();
        currentHeading = headingText;
        headings.push(headingText);
      } else if (!fallbackHeading) {
        currentHeading = headingText;
      }
      continue;
    }

    textLines.push(line);
  }

  if (inFence && currentCode.length > 0) {
    codeBlocks.push(currentCode.join('\n'));
  }
  flushChunk();

  return { headings, chunks };
}

function buildLlmsIndex({ items, site, lang }) {
  const isFr = lang === 'fr';
  const groups = new Map();
  for (const item of items) {
    const group = sectionFor(item.route);
    groups.set(group, [...(groups.get(group) ?? []), item]);
  }

  const sections = SECTION_ORDER.flatMap((group) => {
    const entries = groups.get(group);
    if (!entries?.length) return [];
    const heading = isFr ? (FR_SECTION_LABELS[group] ?? group) : group;
    const sorted = entries.slice().sort((a, b) => a.route.localeCompare(b.route));
    return [
      `## ${heading}`,
      '',
      ...sorted.map(
        (item) =>
          `- [${item.title.replaceAll('[', '\\[').replaceAll(']', '\\]')}](${site}${item.route.replace(/\/$/, '')}.md): ${(item.description || item.summary || (isFr ? `Documentation pour ${item.title}.` : `Documentation for ${item.title}.`)).replace(/\s+/g, ' ').trim()}`
      ),
      '',
    ];
  }).join('\n');

  if (isFr) {
    return [
      '# Documentation de ZSoftly Cloud Platform (fr-CA)',
      '',
      '> Documentation officielle en français canadien pour ZSoftly Cloud Platform (ZCP), couvrant le nuage public, le nuage privé, le stockage infonuagique, l’architecture et les API.',
      '',
      'Utilisez ces pages courantes (V2) comme source de vérité. Les archives héritées V1 (`/fr/v1/`) et les journaux internes Hub sont exclus.',
      '',
      '## Ressources développeurs et IA',
      '',
      `- [Référence de l’API ZSoftly Cloud](${site}/fr/public-cloud/api/reference/): Guide de l’API client /v1/*, authentification, pagination et répertoire des services.`,
      '- [Explorateur d’API interactif (Scalar)](https://api.zcp.zsoftly.ca/v1/docs?lang=fr): Explorateur interactif OpenAPI 3.1 autonome pour toutes les routes client /v1/*.',
      `- [Serveur MCP de documentation (lecture seule)](${site}/mcp): Serveur MCP public en lecture seule pour rechercher et lire la documentation ZCP sans identifiants.`,
      '- [Contrat OpenAPI 3.1 client](https://api.zcp.zsoftly.ca/v1/openapi.json): Spécification JSON faisant autorité pour l’API ZSoftly Cloud.',
      `- [Index anglais (llms.txt)](${site}/llms.txt): Index complet de découverte en anglais.`,
      `- [Export complet en anglais (llms-full.txt)](${site}/llms-full.txt): Documentation courante ZCP en un seul fichier Markdown.`,
      '',
      sections,
    ].join('\n');
  }

  return [
    '# ZSoftly Cloud Platform Documentation',
    '',
    '> Current V2 documentation for ZSoftly Cloud Platform (ZCP), covering Canadian public cloud, private cloud, dedicated cloud storage, architecture, CLI, Terraform, and the /v1/* customer API.',
    '',
    'Use these current V2 pages as the source of truth for ZCP workflows. Legacy V1 archive pages (`/v1/`) and internal Hub release notes are excluded. API requests use `https://api.zcp.zsoftly.ca` with `/v1/*` paths; personal API tokens (`zcp_pat_*`) provide single-account read-only access on approved routes.',
    '',
    '## Developer and AI Endpoints',
    '',
    `- [ZSoftly Cloud API Reference](${site}/public-cloud/api/reference/): Customer /v1/* API overview, authentication matrix, pagination, error codes, and service directory.`,
    '- [Interactive API Explorer (Scalar)](https://api.zcp.zsoftly.ca/v1/docs): Standalone interactive OpenAPI 3.1 explorer covering all customer /v1/* routes.',
    `- [Read-Only Documentation MCP](${site}/mcp): Public read-only Model Context Protocol server for grounded ZCP documentation lookup with no credentials required.`,
    '- [Customer OpenAPI 3.1 Specification](https://api.zcp.zsoftly.ca/v1/openapi.json): Machine-readable OpenAPI 3.1.0 contract.',
    `- [Canadian French Discovery Index (fr-CA)](${site}/fr/llms.txt): French documentation index.`,
    `- [Complete English Documentation Export (llms-full.txt)](${site}/llms-full.txt): All current English ZCP documentation in one Markdown file.`,
    '',
    sections,
  ].join('\n');
}

export default function aiReadableContent() {
  let site;
  return {
    name: 'zcp-ai-readable-content',
    hooks: {
      'astro:config:done': ({ config }) => {
        site = config.site.toString().replace(/\/$/, '');
      },
      'astro:build:done': async ({ dir }) => {
        const output = fileURLToPath(dir);
        if (!site) throw new Error('Astro site URL was unavailable while exporting Markdown.');
        const browser = await chromium.launch({ headless: true });
        try {
          const page = await browser.newPage({ javaScriptEnabled: false });
          await page.route('**/*', async (route) => {
            const file = outputFileForRequest(output, route.request().url());
            if (!file) return route.abort();
            try {
              await route.fulfill({
                body: await readFile(file),
                contentType: contentTypes[path.extname(file)] ?? 'application/octet-stream',
              });
            } catch {
              await route.abort();
            }
          });
          const pages = [];
          const v1ArchivePages = [];
          for (const file of await listHtml(output)) {
            const html = await readFile(file, 'utf8');
            const route = pagePath(output, file);
            if (isIncludedPage(route, html)) {
              if (!html.includes('<main')) {
                throw new Error(`Public page ${route} has no <main> element to export.`);
              }
              if (!html.includes('sl-markdown-content')) {
                throw new Error(`Public page ${route} has no documentation content to export.`);
              }
              const extracted = await extractMarkdown(page, route, new URL(route, site).href);
              if (!extracted.hasHeading) {
                extracted.markdown = `# ${extracted.title}\n\n${extracted.markdown}`;
              }
              const markdownPath = markdownFile(output, route);
              await mkdir(path.dirname(markdownPath), { recursive: true });
              await writeFile(markdownPath, `${extracted.markdown}\n`);
              pages.push({
                ...extracted,
                route,
                lang: route.startsWith('/fr/') ? 'fr' : 'en',
                version: 'current',
                section: sectionFor(route),
              });
              continue;
            }

            // Index /v1/ and /fr/v1/ archive pages into zstra-index.json tagged `version: 'v1'`
            // so explicit V1 queries work in Zstra, while keeping V1 excluded from llms.txt and .md exports.
            if (isZstraV1ArchivePage(route, html)) {
              const extracted = await extractMarkdown(page, route, new URL(route, site).href);
              if (!extracted.hasHeading) {
                extracted.markdown = `# ${extracted.title}\n\n${extracted.markdown}`;
              }
              v1ArchivePages.push({
                ...extracted,
                route,
                lang: route.startsWith('/fr/') ? 'fr' : 'en',
                version: 'v1',
                section: sectionFor(route),
              });
            }
          }

          const englishPages = pages
            .filter((item) => item.lang === 'en')
            .sort((a, b) => a.route.localeCompare(b.route));
          const frenchPages = pages
            .filter((item) => item.lang === 'fr')
            .sort((a, b) => a.route.localeCompare(b.route));

          await writeFile(
            path.join(output, 'llms.txt'),
            `${buildLlmsIndex({ items: englishPages, site, lang: 'en' }).trimEnd()}\n`
          );

          await mkdir(path.join(output, 'fr'), { recursive: true });
          await writeFile(
            path.join(output, 'fr', 'llms.txt'),
            `${buildLlmsIndex({ items: frenchPages, site, lang: 'fr' }).trimEnd()}\n`
          );

          await writeFile(
            path.join(output, 'llms-full.txt'),
            `# ZSoftly Cloud Platform Documentation\n\n> Complete export of current V2 English ZSoftly Cloud Platform documentation. Legacy V1 archives and internal Hub changelogs are excluded.\n\n${englishPages
              .map((item) => `## Source: [${item.title}](${site}${item.route})\n\n${item.markdown}`)
              .join('\n\n---\n\n')}\n`
          );

          const zstraPages = [...pages, ...v1ArchivePages]
            .sort((a, b) => a.route.localeCompare(b.route))
            .map((item) => {
              const { headings, chunks } = chunkMarkdownForZstra(item.markdown, item.title);
              return {
                route: item.route,
                url: `${site}${item.route}`,
                lang: item.lang,
                version: item.version,
                section: item.section,
                title: item.title,
                description: (item.description || item.summary || '').replace(/\s+/g, ' ').trim(),
                headings,
                chunks,
              };
            });

          await writeFile(
            path.join(output, 'zstra-index.json'),
            `${JSON.stringify(
              {
                generatedAt: new Date().toISOString(),
                site,
                version: 'current',
                versions: ['current', 'v1'],
                pageCount: zstraPages.length,
                currentPageCount: pages.length,
                v1PageCount: v1ArchivePages.length,
                pages: zstraPages,
              },
              null,
              2
            )}\n`
          );
        } finally {
          await browser.close();
        }
      },
    },
  };
}
