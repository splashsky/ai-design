#!/usr/bin/env node
/**
 * Build site/catalog.json from README.md, design-md/<slug>/DESIGN.md,
 * and design-md/<slug>/design.css (zero external dependencies).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DESIGN_MD_DIR = path.join(ROOT, 'design-md');
const README_PATH = path.join(ROOT, 'README.md');
const OUT_PATH = path.join(ROOT, 'site', 'catalog.json');

/** Parse README.md to map slug -> { name, category } */
function parseReadme(readmeText) {
  const map = new Map();
  const lines = readmeText.split(/\r?\n/);
  let inLibrary = false;
  let currentCategory = 'Other';

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (/^##\s+Company Library/i.test(line)) {
      inLibrary = true;
      continue;
    }
    if (inLibrary && /^##\s+/.test(line)) {
      break;
    }
    if (!inLibrary) continue;

    const catMatch = line.match(/^###\s+(.+)$/);
    if (catMatch) {
      currentCategory = catMatch[1].trim();
      continue;
    }

    const linkMatch = line.match(/^-\s+\[([^\]]+)\]\(design-md\/([^/]+)\/DESIGN\.md\)/);
    if (linkMatch) {
      const name = linkMatch[1].trim();
      const slug = linkMatch[2].trim();
      map.set(slug, { name, category: currentCategory });
    }
  }
  return map;
}

/** Normalize 3-digit or 6-digit hex to uppercase #RRGGBB */
function normalizeHex(str) {
  if (!str) return null;
  const m = String(str).match(/#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/);
  if (!m) return null;
  let hex = m[1];
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  return '#' + hex.toUpperCase();
}

/** Convert hex to perceived luminance (0..255) */
function hexLuminance(hex) {
  const norm = normalizeHex(hex);
  if (!norm) return 255;
  const r = parseInt(norm.slice(1, 3), 16);
  const g = parseInt(norm.slice(3, 5), 16);
  const b = parseInt(norm.slice(5, 7), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

/** Simple saturation metric (0..1) to identify chromatic accents */
function hexSaturation(hex) {
  const norm = normalizeHex(hex);
  if (!norm) return 0;
  const r = parseInt(norm.slice(1, 3), 16) / 255;
  const g = parseInt(norm.slice(3, 5), 16) / 255;
  const b = parseInt(norm.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max === min) return 0;
  return (max - min) / (max === 0 ? 1 : max);
}

/** Parse base CSS custom properties from :root / .ds-stage blocks only
 *  (ignoring [data-design-mode="..."] alternate mode blocks and component overrides)
 *  and resolve var() references. */
function parseCssVars(cssText) {
  const raw = new Map();
  // Strip comments
  const cleaned = cssText.replace(/\/\*[\s\S]*?\*\//g, '');
  const blockRe = /([^{}]+)\{([^{}]*)\}/g;
  const propRe = /(--[a-zA-Z0-9_-]+)\s*:\s*([^;{}]+);/g;
  let bm;
  while ((bm = blockRe.exec(cleaned)) !== null) {
    const selectors = bm[1].split(',').map((s) => s.trim());
    const isBaseRoot = selectors.some(
      (s) => s === ':root' || s === '.ds-stage'
    );
    if (!isBaseRoot) continue;
    const body = bm[2];
    let pm;
    while ((pm = propRe.exec(body)) !== null) {
      raw.set(pm[1].trim(), pm[2].trim());
    }
  }

  function resolve(key, depth = 0) {
    if (depth > 8) return null;
    const val = raw.get(key);
    if (!val) return null;
    const varMatch = val.match(/^var\(\s*(--[a-zA-Z0-9_-]+)(?:\s*,\s*([^)]+))?\s*\)$/);
    if (varMatch) {
      const resolved = resolve(varMatch[1], depth + 1);
      if (resolved) return resolved;
      return varMatch[2] ? varMatch[2].trim() : null;
    }
    return val;
  }

  return { raw, resolve };
}

/** Extract clean first font family name from a CSS font-family stack */
function cleanFontName(stack) {
  if (!stack) return null;
  const first = stack.split(',')[0].trim().replace(/^['"]|['"]$/g, '');
  if (!first || /^(system-ui|-apple-system|sans-serif|serif|monospace|ui-sans-serif|ui-monospace)$/i.test(first)) {
    return first ? 'System UI' : null;
  }
  return first;
}

/** Extract tagline from top blockquote in DESIGN.md */
function extractTagline(mdText) {
  const lines = mdText.split(/\r?\n/);
  const quoteLines = [];
  for (const line of lines.slice(0, 25)) {
    const trimmed = line.trim();
    if (trimmed.startsWith('>')) {
      quoteLines.push(trimmed.replace(/^>\s*/, ''));
    } else if (quoteLines.length > 0 && trimmed === '') {
      break;
    }
  }
  let text = quoteLines
    .join(' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

  if (text.length > 180) {
    const cut = text.slice(0, 177);
    const lastSpace = cut.lastIndexOf(' ');
    text = (lastSpace > 120 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:\s-]+$/, '') + '…';
  }
  return text;
}

/** Extract display name from # Heading in DESIGN.md */
function extractMdName(mdText, slug) {
  const m = mdText.match(/^#\s+(.+)$/m);
  if (m) {
    return m[1].replace(/\s+Design\s+System\s*$/i, '').trim();
  }
  return slug.charAt(0).toUpperCase() + slug.slice(1);
}

/** Parse Section 2 color table rows from DESIGN.md */
function extractMdColors(mdText) {
  const sec2Match = mdText.match(/##\s*2\.[\s\S]*?(?=\n##\s*3\.|$)/i);
  const block = sec2Match ? sec2Match[0] : mdText;
  const rows = [];
  const rowRe = /^\|\s*`?([^|`]+)`?\s*\|\s*`?(#[0-9a-fA-F]{3,6})`?\s*\|\s*([^|\n]+)\|/gm;
  let m;
  while ((m = rowRe.exec(block)) !== null) {
    const hex = normalizeHex(m[2]);
    if (hex) {
      rows.push({
        token: m[1].trim().toLowerCase(),
        hex,
        role: m[3].trim().toLowerCase(),
      });
    }
  }
  return rows;
}

/** Infer mode, swatches, fontSummary, density from DESIGN.md as fallback */
function parseDesignMdFallbacks(mdText) {
  const rows = extractMdColors(mdText);

  // Pick bg
  const bgRow =
    rows.find((r) => /(global|main|primary|page)\s*(background|canvas)|\bcanvas\b|\bbackground\b/.test(r.role) && !/dark section|inverse|accent|button|hover|card/.test(r.role)) ||
    rows.find((r) => /bg|background|canvas|black|white/.test(r.token)) ||
    rows[0];

  const bg = bgRow ? bgRow.hex : '#FFFFFF';
  const bgLum = hexLuminance(bg);

  // Determine mode from bg luminance (with Section 1 hint if no rows)
  let mode = bgLum < 128 ? 'dark' : 'light';
  if (!bgRow) {
    const sec1 = mdText.slice(0, 1500).toLowerCase();
    if (/\b(dark mode|dark theme|black canvas|obsidian|cinematic dark|pure black)\b/.test(sec1)) {
      mode = 'dark';
    }
  }

  // Pick surface
  const surfaceRow =
    rows.find((r) => /(card|panel|surface|tile|section)/.test(r.role) && r.hex !== bg) ||
    rows.find((r) => /surface|panel|card|charcoal|mist|subtle/.test(r.token) && r.hex !== bg);
  const surface = surfaceRow ? surfaceRow.hex : mode === 'dark' ? '#18181B' : '#F5F5F7';

  // Pick text
  const textRow =
    rows.find((r) => {
      if (!/(primary|body|heading|main)?\s*text|foreground|ink/.test(r.role) && !/text|ink|white|foreground/.test(r.token)) return false;
      const lum = hexLuminance(r.hex);
      return mode === 'dark' ? lum > 160 : lum < 100;
    }) ||
    rows.find((r) => {
      const lum = hexLuminance(r.hex);
      return mode === 'dark' ? lum > 180 : lum < 80;
    });
  const text = textRow ? textRow.hex : mode === 'dark' ? '#F5F5F7' : '#111111';

  // Pick accent & accentSecondary (prefer saturated brand colors)
  const accentCandidates = rows.filter((r) => {
    if (r.hex === bg || r.hex === surface || r.hex === text) return false;
    if (/danger|error|warning|border|muted|gray|grey/.test(r.token)) return false;
    return hexSaturation(r.hex) >= 0.25;
  });

  const primaryAccentRow =
    accentCandidates.find((r) => /(primary|brand|cta|signature|canonical|accent|hero)/.test(r.role)) ||
    accentCandidates[0];
  const accent = primaryAccentRow ? primaryAccentRow.hex : mode === 'dark' ? '#6366F1' : '#0066FF';

  const secondaryAccentRow =
    accentCandidates.find((r) => r.hex !== accent && /(secondary|link|support|hover|gradient|highlight|blue|purple|green)/.test(r.role + ' ' + r.token)) ||
    accentCandidates.find((r) => r.hex !== accent);
  const accentSecondary = secondaryAccentRow ? secondaryAccentRow.hex : accent;

  // Font summary from Section 3 or top blockquote
  let fontSummary = null;
  const sec3Match = mdText.match(/##\s*3\.[\s\S]*?(?=\n##\s*4\.|$)/i);
  if (sec3Match) {
    const fontProp = sec3Match[0].match(/--(?:font-display|font-heading|font-sans|font-primary)\s*:\s*([^;\n]+)/i);
    if (fontProp) {
      fontSummary = cleanFontName(fontProp[1]);
    }
  }
  if (!fontSummary) {
    const quoteFont = mdText.slice(0, 600).match(/`([A-Z][A-Za-z0-9\s-]+)`/);
    if (quoteFont && !quoteFont[1].startsWith('#')) {
      fontSummary = quoteFont[1].trim();
    }
  }

  // Density from Section 1
  let density = 'normal';
  const densityMatch = mdText.match(/###\s*Design Density[\s\S]{0,300}/i);
  if (densityMatch) {
    const dText = densityMatch[0].toLowerCase();
    if (/\b(high density|compact|dense|tight|utilitarian)\b/.test(dText) && !/\bmedium\b/.test(dText)) {
      density = 'compact';
    } else if (/\b(low density|airy|spacious|generous whitespace|editorial breathing|minimalist)\b/.test(dText)) {
      density = 'airy';
    }
  }

  return {
    mode,
    swatches: [bg, surface, accent, accentSecondary, text],
    fontSummary: fontSummary || 'System UI',
    density,
  };
}

function buildCatalog() {
  const readmeText = fs.existsSync(README_PATH) ? fs.readFileSync(README_PATH, 'utf8') : '';
  const readmeMap = parseReadme(readmeText);

  const entries = fs
    .readdirSync(DESIGN_MD_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  const catalog = [];
  let missingCssCount = 0;
  let darkCount = 0;
  let lightCount = 0;

  for (const slug of entries) {
    const mdFile = path.join(DESIGN_MD_DIR, slug, 'DESIGN.md');
    if (!fs.existsSync(mdFile)) continue;

    const mdText = fs.readFileSync(mdFile, 'utf8');
    const cssFile = path.join(DESIGN_MD_DIR, slug, 'design.css');
    const hasCss = fs.existsSync(cssFile);
    if (!hasCss) missingCssCount++;

    const readmeInfo = readmeMap.get(slug);
    const name = readmeInfo ? readmeInfo.name : extractMdName(mdText, slug);
    const category = readmeInfo ? readmeInfo.category : 'Other';
    const tagline = extractTagline(mdText);

    const mdFallback = parseDesignMdFallbacks(mdText);

    let mode = mdFallback.mode;
    let swatches = [...mdFallback.swatches];
    let fontSummary = mdFallback.fontSummary;
    let density = mdFallback.density;
    let widgetLanguage = 'enterprise-utilitarian';

    if (hasCss) {
      const cssText = fs.readFileSync(cssFile, 'utf8');
      const { resolve } = parseCssVars(cssText);

      const cssMode = resolve('--ds-mode');
      if (cssMode && /^(dark|light)$/i.test(cssMode.trim())) {
        mode = cssMode.trim().toLowerCase();
      } else {
        const bgVal = normalizeHex(resolve('--ds-bg'));
        if (bgVal) mode = hexLuminance(bgVal) < 128 ? 'dark' : 'light';
      }

      const cssBg = normalizeHex(resolve('--ds-bg'));
      const cssSurface = normalizeHex(resolve('--ds-surface'));
      const cssAccent = normalizeHex(resolve('--ds-accent'));
      const cssAccent2 = normalizeHex(resolve('--ds-accent-secondary'));
      const cssTextColor = normalizeHex(resolve('--ds-text'));

      swatches = [
        cssBg || swatches[0],
        cssSurface || swatches[1],
        cssAccent || swatches[2],
        cssAccent2 || cssAccent || swatches[3],
        cssTextColor || swatches[4],
      ];

      const cssFont = cleanFontName(resolve('--ds-font-display')) || cleanFontName(resolve('--ds-font-sans'));
      if (cssFont) fontSummary = cssFont;

      const cssDensity = parseFloat(resolve('--ds-density'));
      if (!Number.isNaN(cssDensity)) {
        if (cssDensity <= 0.9) density = 'compact';
        else if (cssDensity >= 1.1) density = 'airy';
        else density = 'normal';
      }

      const cssWidgetLang = resolve('--ds-widget-language');
      if (cssWidgetLang) {
        widgetLanguage = cssWidgetLang.replace(/^['"]|['"]$/g, '').trim();
      }
    }

    if (mode === 'dark') darkCount++;
    else lightCount++;

    catalog.push({
      slug,
      name,
      category,
      tagline,
      mode,
      swatches,
      fontSummary,
      density,
      widgetLanguage,
      cssPath: `design-md/${slug}/design.css`,
      mdPath: `design-md/${slug}/DESIGN.md`,
    });
  }

  catalog.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(catalog, null, 2) + '\n', 'utf8');

  console.log(
    `Built site/catalog.json: ${catalog.length} design systems (${lightCount} light, ${darkCount} dark, ${missingCssCount} missing design.css)`
  );
}

buildCatalog();
