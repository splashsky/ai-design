/**
 * Design AI Studio — Core Shell, Router, Theme Loader, Command Palette & Inspector
 * Zero external runtime dependencies.
 */

const APPS = [
  { id: 'website', label: 'Website', module: './apps/website.js', desc: 'Landing page, hero, features & pricing', key: '1' },
  { id: 'blog', label: 'Blog', module: './apps/blog.js', desc: 'Editorial article, typography & pull quotes', key: '2' },
  { id: 'settings', label: 'macOS Settings', module: './apps/settings.js', desc: 'Desktop preferences, toggles & forms', key: '3' },
  { id: 'terminal', label: 'Terminal', module: './apps/terminal.js', desc: 'Interactive themed CLI emulator', key: '4' },
  { id: 'dashboard', label: 'Dashboard', module: './apps/dashboard.js', desc: 'KPIs, data table & workspace widgets', key: '5' },
  { id: 'chat', label: 'Team Chat', module: './apps/chat.js', desc: 'Channels, threads & real-time messaging', key: '6' },
  { id: 'music', label: 'Music Player', module: './apps/music.js', desc: 'Now playing, queue, waveform & controls', key: '7' },
  { id: 'mail', label: 'Mail Client', module: './apps/mail.js', desc: 'Inbox list, message reader & quick compose', key: '8' },
  { id: 'canvas', label: 'Design Tool', module: './apps/canvas.js', desc: 'Layers, artboard inspector & vector controls', key: '9' },
  { id: 'spec', label: 'Spec & CSS', module: './apps/spec.js', desc: 'Live token palette, type scale & CSS spec', key: '0' },
];

const KNOWN_GOOGLE_FONTS = new Map([
  // Single-weight display/mono fonts
  ['Instrument Serif', ''],
  ['DM Serif Display', ''],
  ['Bebas Neue', ''],
  ['Archivo Black', ''],
  ['VT323', ''],
  ['Anton', ''],
  // Two-weight fonts
  ['Space Mono', ':wght@400;700'],
  ['Silkscreen', ':wght@400;700'],
  ['PT Sans', ':wght@400;700'],
  ['PT Serif', ':wght@400;700'],
  ['PT Mono', ':wght@400;700'],
  ['Share Tech Mono', ':wght@400;700'],
  ['Lato', ':wght@400;700'],
  // Multi-weight fonts
  ['Inter', ':wght@400;500;600;700'],
  ['Plus Jakarta Sans', ':wght@400;500;600;700'],
  ['Space Grotesk', ':wght@400;500;600;700'],
  ['JetBrains Mono', ':wght@400;500;600;700'],
  ['Fira Code', ':wght@400;500;600;700'],
  ['DM Sans', ':wght@400;500;600;700'],
  ['DM Mono', ':wght@400;500;600;700'],
  ['Playfair Display', ':wght@400;500;600;700'],
  ['Merriweather', ':wght@400;500;600;700'],
  ['Fraunces', ':wght@400;500;600;700'],
  ['Lora', ':wght@400;500;600;700'],
  ['IBM Plex Sans', ':wght@400;500;600;700'],
  ['IBM Plex Mono', ':wght@400;500;600;700'],
  ['IBM Plex Serif', ':wght@400;500;600;700'],
  ['Outfit', ':wght@400;500;600;700'],
  ['Manrope', ':wght@400;500;600;700'],
  ['Sora', ':wght@400;500;600;700'],
  ['Syne', ':wght@400;500;600;700'],
  ['Archivo', ':wght@400;500;600;700'],
  ['Work Sans', ':wght@400;500;600;700'],
  ['Rubik', ':wght@400;500;600;700'],
  ['Poppins', ':wght@400;500;600;700'],
  ['Montserrat', ':wght@400;500;600;700'],
  ['Open Sans', ':wght@400;500;600;700'],
  ['Roboto', ':wght@400;500;600;700'],
  ['Roboto Mono', ':wght@400;500;600;700'],
  ['Roboto Condensed', ':wght@400;500;600;700'],
  ['Source Sans 3', ':wght@400;500;600;700'],
  ['Source Code Pro', ':wght@400;500;600;700'],
  ['Source Serif 4', ':wght@400;500;600;700'],
  ['Geist', ':wght@400;500;600;700'],
  ['Geist Mono', ':wght@400;500;600;700'],
  ['Instrument Sans', ':wght@400;500;600;700'],
  ['Bricolage Grotesque', ':wght@400;500;600;700'],
  ['Nunito', ':wght@400;500;600;700'],
  ['Fredoka', ':wght@400;500;600;700'],
  ['Quicksand', ':wght@400;500;600;700'],
  ['Barlow', ':wght@400;500;600;700'],
  ['Barlow Condensed', ':wght@400;500;600;700'],
  ['Public Sans', ':wght@400;500;600;700'],
  ['Red Hat Display', ':wght@400;500;600;700'],
  ['Red Hat Text', ':wght@400;500;600;700'],
  ['Red Hat Mono', ':wght@400;500;600;700'],
  ['Figtree', ':wght@400;500;600;700'],
  ['Epilogue', ':wght@400;500;600;700'],
  ['Newsreader', ':wght@400;500;600;700'],
  ['Bitter', ':wght@400;500;600;700'],
  ['Libre Baskerville', ':wght@400;500;600;700'],
  ['Cormorant Garamond', ':wght@400;500;600;700'],
  ['Oswald', ':wght@400;500;600;700'],
  ['Inconsolata', ':wght@400;500;600;700'],
  ['Karla', ':wght@400;500;600;700'],
  ['Cabin', ':wght@400;500;600;700'],
  ['Mulish', ':wght@400;500;600;700'],
  ['Raleway', ':wght@400;500;600;700'],
  ['Lexend', ':wght@400;500;600;700'],
  ['Lexend Deca', ':wght@400;500;600;700'],
  ['Urbanist', ':wght@400;500;600;700'],
  ['Chakra Petch', ':wght@400;500;600;700'],
  ['Ubuntu', ':wght@400;500;600;700'],
  ['Ubuntu Mono', ':wght@400;500;600;700'],
  ['Noto Sans', ':wght@400;500;600;700'],
  ['Noto Serif', ':wght@400;500;600;700'],
  ['Inter Tight', ':wght@400;500;600;700'],
  ['Fira Sans', ':wght@400;500;600;700'],
  ['Doto', ':wght@400;500;600;700'],
]);

const FAV_STORAGE_KEY = 'design-ai-studio:favorites';
const ERA_STORAGE_KEY = 'design-ai-studio:era';

const state = {
  catalog: [],
  filtered: [],
  activeSlug: 'stripe',
  activeAppId: 'website',
  modeOverride: null,
  era: loadEra(),
  favorites: loadFavorites(),
  viewport: 'desktop',
  drawerOpen: window.innerWidth > 900,
  inspectorOpen: false,
  inspectorTab: 'css',
  searchQuery: '',
  modeFilter: 'all',
  categoryFilter: 'all',
  cssCache: new Map(),
  mdCache: new Map(),
  appModules: new Map(),
  activeCleanup: null,
  switchToken: 0,
  paletteOpen: false,
  paletteItems: [],
  paletteIndex: 0,
};

// DOM References
const dom = {
  app: document.getElementById('shell-app'),
  themeCount: document.getElementById('shell-theme-count'),
  btnToggleDrawer: document.getElementById('btn-toggle-drawer'),
  btnPrev: document.getElementById('btn-prev-theme'),
  btnNext: document.getElementById('btn-next-theme'),
  btnRandom: document.getElementById('btn-random-theme'),
  btnFavorite: document.getElementById('btn-favorite-theme'),
  btnOpenPalette: document.getElementById('btn-open-palette'),
  pillSwatches: document.getElementById('pill-swatches'),
  pillName: document.getElementById('pill-theme-name'),
  pillMode: document.getElementById('pill-theme-mode'),
  appTabs: Array.from(document.querySelectorAll('.shell-app-tab')),
  modeToggle: document.querySelector('.shell-mode-toggle'),
  modeButtons: Array.from(document.querySelectorAll('.shell-mode-btn')),
  vpButtons: Array.from(document.querySelectorAll('.shell-vp-btn')),
  btnToggleEra: document.getElementById('btn-toggle-era'),
  btnToggleInspector: document.getElementById('btn-toggle-inspector'),
  btnCloseInspector: document.getElementById('btn-close-inspector'),
  drawerBackdrop: document.getElementById('shell-drawer-backdrop'),
  sidebarSearch: document.getElementById('sidebar-search'),
  modePills: Array.from(document.querySelectorAll('.shell-filter-pill')),
  categorySelect: document.getElementById('sidebar-category'),
  resultCount: document.getElementById('sidebar-result-count'),
  themeList: document.getElementById('sidebar-theme-list'),
  stage: document.getElementById('ds-stage'),
  designCssLink: document.getElementById('active-design-css'),
  googleFontsLink: document.getElementById('dynamic-google-fonts'),
  inspectorTabs: Array.from(document.querySelectorAll('.shell-inspector-tab')),
  inspectorFilepath: document.getElementById('inspector-filepath'),
  btnCopyCode: document.getElementById('btn-copy-code'),
  btnDownloadFile: document.getElementById('btn-download-file'),
  inspectorCssView: document.getElementById('inspector-css-view'),
  inspectorCssCode: document.getElementById('inspector-css-code'),
  inspectorMdView: document.getElementById('inspector-md-view'),
  inspectorMdContent: document.getElementById('inspector-md-content'),
  paletteOverlay: document.getElementById('shell-palette'),
  paletteSearch: document.getElementById('palette-search'),
  paletteResults: document.getElementById('palette-results'),
  toast: document.getElementById('shell-toast'),
};

/* ---------- Utilities ---------- */

function loadEra() {
  try {
    return localStorage.getItem(ERA_STORAGE_KEY) === '2010' ? '2010' : 'modern';
  } catch {
    return 'modern';
  }
}

function saveEra(era) {
  try {
    localStorage.setItem(ERA_STORAGE_KEY, era);
  } catch {
    // ignore storage errors
  }
}

function setEra(era, notify = false) {
  const next = era === '2010' ? '2010' : 'modern';
  state.era = next;
  dom.stage.setAttribute('data-era', next);
  if (dom.btnToggleEra) {
    dom.btnToggleEra.classList.toggle('is-active', next === '2010');
    dom.btnToggleEra.setAttribute('aria-pressed', String(next === '2010'));
  }
  saveEra(next);
  syncUrlParams();
  if (notify) {
    showToast(next === '2010' ? '2008–12 tactile texture layer ON' : '2008–12 layer OFF (modern)');
  }
}

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAV_STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify([...state.favorites]));
  } catch {
    // ignore storage quota / privacy mode errors
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

let toastTimer = null;
function showToast(message) {
  dom.toast.textContent = message;
  dom.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    dom.toast.hidden = true;
  }, 2200);
}

function getActiveTheme() {
  return state.catalog.find((t) => t.slug === state.activeSlug) || state.catalog[0] || null;
}

function getEffectiveMode(theme = getActiveTheme()) {
  return state.modeOverride || (theme ? theme.mode : 'light');
}

function applyStageMode(notify = false) {
  const theme = getActiveTheme();
  const nativeMode = theme ? theme.mode : 'light';
  const effectiveMode = getEffectiveMode(theme);
  const isOverride = state.modeOverride !== null;

  dom.stage.setAttribute('data-design-mode', effectiveMode);

  dom.modeButtons.forEach((btn) => {
    const active = btn.dataset.stageMode === effectiveMode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  if (dom.modeToggle) {
    dom.modeToggle.classList.toggle('is-pinned', isOverride);
  }

  if (dom.pillMode) {
    const label = effectiveMode === 'dark' ? 'Dark' : 'Light';
    dom.pillMode.textContent = effectiveMode !== nativeMode ? `${label} · Alt` : label;
  }

  dom.stage.dispatchEvent(
    new CustomEvent('ds:modechange', {
      detail: {
        mode: effectiveMode,
        nativeMode,
        isOverride,
      },
    })
  );

  if (typeof notify === 'string' && notify) {
    showToast(notify);
  }
}

function toggleStageMode() {
  const theme = getActiveTheme();
  const next = getEffectiveMode(theme) === 'dark' ? 'light' : 'dark';
  state.modeOverride = theme && next === theme.mode ? null : next;
  applyStageMode(false);
  syncUrlParams();
  const label = next === 'dark' ? 'Dark' : 'Light';
  const suffix = state.modeOverride === null ? 'Brand default' : 'Alt';
  showToast(`${label} mode (${suffix})`);
}

function resetStageMode() {
  state.modeOverride = null;
  applyStageMode(false);
  syncUrlParams();
  showToast('Reset to brand default mode');
}

function isTypingTarget(target) {
  if (!target) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (target.isContentEditable) return true;
  return false;
}

/* ---------- URL Query Sync ---------- */

function readUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const theme = params.get('theme');
  const app = params.get('app');
  const era = params.get('era');
  const rawMode = params.get('mode');
  const mode = rawMode === 'light' || rawMode === 'dark' ? rawMode : null;
  return { theme, app, era, mode };
}

function syncUrlParams() {
  const url = new URL(window.location.href);
  url.searchParams.set('theme', state.activeSlug);
  url.searchParams.set('app', state.activeAppId);
  if (state.era === '2010') {
    url.searchParams.set('era', '2010');
  } else {
    url.searchParams.delete('era');
  }
  if (state.modeOverride === 'light' || state.modeOverride === 'dark') {
    url.searchParams.set('mode', state.modeOverride);
  } else {
    url.searchParams.delete('mode');
  }
  window.history.replaceState(
    { theme: state.activeSlug, app: state.activeAppId, era: state.era, mode: state.modeOverride },
    '',
    url.toString()
  );
}

/* ---------- Dynamic Google Fonts Loader ---------- */

function updateGoogleFonts(cssText, theme) {
  const found = new Set();
  const fontPropRe = /--ds-font-(?:display|sans|serif|mono)\s*:\s*([^;]+);/gi;
  let m;
  while ((m = fontPropRe.exec(cssText || '')) !== null) {
    const families = m[1].split(',').map((f) => f.trim().replace(/^['"]|['"]$/g, ''));
    for (const fam of families) {
      if (KNOWN_GOOGLE_FONTS.has(fam)) found.add(fam);
    }
  }
  if (theme && theme.fontSummary && KNOWN_GOOGLE_FONTS.has(theme.fontSummary)) {
    found.add(theme.fontSummary);
  }

  if (found.size === 0) {
    dom.googleFontsLink.href = '';
    return;
  }

  const query = [...found]
    .slice(0, 4)
    .map((f) => {
      const encoded = encodeURIComponent(f).replace(/%20/g, '+');
      const axis = KNOWN_GOOGLE_FONTS.get(f) ?? '';
      return `family=${encoded}${axis}`;
    })
    .join('&');
  const href = `https://fonts.googleapis.com/css2?${query}&display=swap`;
  if (dom.googleFontsLink.href !== href) {
    dom.googleFontsLink.href = href;
  }
}

/* ---------- Stylesheet & File Loaders ---------- */

function loadDesignStylesheet(href) {
  return new Promise((resolve) => {
    const link = dom.designCssLink;
    if (link.getAttribute('href') === href) {
      resolve();
      return;
    }

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      link.removeEventListener('load', finish);
      link.removeEventListener('error', finish);
      resolve();
    };

    link.addEventListener('load', finish);
    link.addEventListener('error', finish);
    setTimeout(finish, 600);
    link.setAttribute('href', href);
  });
}

async function fetchCssText(theme) {
  if (!theme) return '';
  if (state.cssCache.has(theme.slug)) {
    return state.cssCache.get(theme.slug);
  }
  try {
    const res = await fetch(theme.cssPath);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    state.cssCache.set(theme.slug, text);
    return text;
  } catch {
    const fallback = `/* ${theme.cssPath} is not generated yet.\n * Run the theme generator or check DESIGN.md for ${theme.name}.\n */`;
    return fallback;
  }
}

async function fetchMdText(theme) {
  if (!theme) return '';
  if (state.mdCache.has(theme.slug)) {
    return state.mdCache.get(theme.slug);
  }
  try {
    const res = await fetch(theme.mdPath);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    state.mdCache.set(theme.slug, text);
    return text;
  } catch {
    return `# ${theme.name}\n\nUnable to load \`${theme.mdPath}\`.`;
  }
}

/* ---------- Syntax Highlighting & Lightweight Markdown Renderer ---------- */

function highlightCss(css) {
  const escaped = escapeHtml(css);
  return escaped
    .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="sh-comment">$1</span>')
    .replace(/(#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3})\b/g, (hex) => {
      return `<span class="sh-swatch" style="background:${hex}"></span><span class="sh-hex">${hex}</span>`;
    })
    .replace(/(--[a-zA-Z0-9_-]+)(\s*:)/g, '<span class="sh-var">$1</span>$2')
    .replace(/(^|\n)([ \t]*)([a-zA-Z-]+)(\s*:)/g, '$1$2<span class="sh-prop">$3</span>$4')
    .replace(/(^|\n)([.:#a-zA-Z0-9_[\]="' >,+~*()&;-]+)(\s*\{)/g, '$1<span class="sh-selector">$2</span>$3');
}

function renderInlineMarkdown(text) {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
}

function renderMarkdown(md) {
  const lines = String(md).replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      out.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      out.push('<hr>');
      i++;
      continue;
    }

    // Headings
    const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      out.push(`<h${level}>${renderInlineMarkdown(hMatch[2])}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      out.push(`<blockquote>${renderInlineMarkdown(qLines.join(' '))}</blockquote>`);
      continue;
    }

    // Markdown Table
    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|?$/.test(lines[i + 1].trim())) {
      const parseCells = (row) =>
        row
          .trim()
          .replace(/^\||\|$/g, '')
          .split('|')
          .map((c) => c.trim());

      const headers = parseCells(lines[i]);
      i += 2; // skip header + separator
      const bodyRows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        bodyRows.push(parseCells(lines[i]));
        i++;
      }

      const thead = `<thead><tr>${headers.map((h) => `<th>${renderInlineMarkdown(h)}</th>`).join('')}</tr></thead>`;
      const tbody = `<tbody>${bodyRows
        .map((r) => `<tr>${r.map((c) => `<td>${renderInlineMarkdown(c)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`;
      out.push(`<table>${thead}${tbody}</table>`);
      continue;
    }

    // Unordered list
    if (/^[-*+]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInlineMarkdown(lines[i].trim().replace(/^[-*+]\s+/, ''))}</li>`);
        i++;
      }
      out.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInlineMarkdown(lines[i].trim().replace(/^\d+\.\s+/, ''))}</li>`);
        i++;
      }
      out.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    // Paragraph
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('|') &&
      !/^[-*+]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^(-{3,}|\*{3,}|_{3,})$/.test(lines[i].trim())
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    out.push(`<p>${renderInlineMarkdown(pLines.join(' '))}</p>`);
  }

  return out.join('\n');
}

/* ---------- Sidebar Filtering & Rendering ---------- */

function populateCategorySelect() {
  const categories = [...new Set(state.catalog.map((t) => t.category))].sort((a, b) =>
    a.localeCompare(b, 'en', { sensitivity: 'base' })
  );
  dom.categorySelect.innerHTML =
    '<option value="all">All Categories (' + state.catalog.length + ')</option>' +
    categories
      .map((cat) => {
        const count = state.catalog.filter((t) => t.category === cat).length;
        return `<option value="${escapeHtml(cat)}">${escapeHtml(cat)} (${count})</option>`;
      })
      .join('');
}

function applyFilters() {
  const q = state.searchQuery.trim().toLowerCase();
  state.filtered = state.catalog.filter((t) => {
    if (state.modeFilter === 'light' && t.mode !== 'light') return false;
    if (state.modeFilter === 'dark' && t.mode !== 'dark') return false;
    if (state.modeFilter === 'favorites' && !state.favorites.has(t.slug)) return false;
    if (state.categoryFilter !== 'all' && t.category !== state.categoryFilter) return false;
    if (q) {
      const hay = `${t.name} ${t.slug} ${t.category} ${t.fontSummary} ${t.tagline}`.toLowerCase();
      return hay.includes(q);
    }
    return true;
  });

  renderThemeList();
}

function renderThemeList() {
  const list = state.filtered;
  dom.resultCount.textContent =
    list.length === state.catalog.length
      ? `${list.length} systems`
      : `${list.length} of ${state.catalog.length}`;

  if (list.length === 0) {
    dom.themeList.innerHTML =
      '<div class="shell-empty-state">No design systems match your filter.</div>';
    return;
  }

  const frag = document.createDocumentFragment();
  for (const theme of list) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'shell-theme-card' + (theme.slug === state.activeSlug ? ' is-active' : '');
    btn.dataset.slug = theme.slug;
    btn.setAttribute('role', 'option');
    btn.setAttribute('aria-selected', String(theme.slug === state.activeSlug));

    const swatches = (theme.swatches || []).slice(0, 4);
    const favMark = state.favorites.has(theme.slug)
      ? '<span class="shell-theme-card-fav" aria-label="Favorite">★</span>'
      : '';

    btn.innerHTML = `
      <div class="shell-theme-card-info">
        <div class="shell-theme-card-top">
          <span class="shell-mode-dot ${theme.mode === 'dark' ? 'is-dark' : 'is-light'}" title="${theme.mode} mode"></span>
          <span class="shell-theme-card-name">${escapeHtml(theme.name)}</span>
          ${favMark}
        </div>
        <div class="shell-theme-card-cat">${escapeHtml(theme.category)}</div>
      </div>
      <div class="shell-theme-swatches" aria-hidden="true">
        ${swatches.map((hex) => `<span class="shell-swatch-chip" style="background:${escapeHtml(hex)}"></span>`).join('')}
      </div>
    `;
    frag.appendChild(btn);
  }

  dom.themeList.innerHTML = '';
  dom.themeList.appendChild(frag);
}

function updateActiveCardInList() {
  const cards = dom.themeList.querySelectorAll('.shell-theme-card');
  let activeEl = null;
  for (const card of cards) {
    const isAct = card.dataset.slug === state.activeSlug;
    card.classList.toggle('is-active', isAct);
    card.setAttribute('aria-selected', String(isAct));
    if (isAct) activeEl = card;
  }
  if (activeEl) {
    activeEl.scrollIntoView({ block: 'nearest' });
  }
}

/* ---------- Topbar & Inspector Updates ---------- */

function updateTopbar(theme) {
  if (!theme) return;
  dom.pillName.textContent = theme.name;
  const effectiveMode = getEffectiveMode(theme);
  const modeLabel = effectiveMode === 'dark' ? 'Dark' : 'Light';
  dom.pillMode.textContent = effectiveMode !== theme.mode ? `${modeLabel} · Alt` : modeLabel;

  const dots = dom.pillSwatches.querySelectorAll('.shell-swatch-dot');
  const picks = [theme.swatches[0], theme.swatches[2], theme.swatches[3] || theme.swatches[4]];
  dots.forEach((dot, idx) => {
    dot.style.background = picks[idx] || '#6366f1';
  });

  const isFav = state.favorites.has(theme.slug);
  dom.btnFavorite.classList.toggle('is-favorite', isFav);
  dom.btnFavorite.setAttribute('aria-pressed', String(isFav));

  document.title = `${theme.name} — Design AI Studio`;
}

async function renderInspector() {
  const theme = getActiveTheme();
  if (!theme) return;

  const isCss = state.inspectorTab === 'css';
  dom.inspectorTabs.forEach((tab) => {
    const active = tab.dataset.inspectorTab === state.inspectorTab;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  dom.inspectorCssView.hidden = !isCss;
  dom.inspectorMdView.hidden = isCss;
  dom.inspectorFilepath.textContent = isCss ? theme.cssPath : theme.mdPath;

  if (isCss) {
    const cssText = await fetchCssText(theme);
    dom.inspectorCssCode.innerHTML = highlightCss(cssText);
  } else {
    const mdText = await fetchMdText(theme);
    dom.inspectorMdContent.innerHTML = renderMarkdown(mdText);
  }
}

function setDrawerOpen(open) {
  state.drawerOpen = open;
  dom.app.dataset.drawerOpen = String(open);
  dom.btnToggleDrawer.setAttribute('aria-expanded', String(open));
}

function setInspectorOpen(open, tab) {
  state.inspectorOpen = open;
  if (tab === 'css' || tab === 'md') {
    state.inspectorTab = tab;
  }
  dom.app.dataset.inspectorOpen = String(open);
  dom.btnToggleInspector.setAttribute('aria-expanded', String(open));
  if (open) {
    renderInspector();
  }
}

function setViewport(vp) {
  state.viewport = vp;
  dom.app.dataset.viewport = vp;
  dom.vpButtons.forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.viewport === vp);
  });
}

/* ---------- App Mounting ---------- */

async function loadAppModule(appId) {
  if (state.appModules.has(appId)) {
    return state.appModules.get(appId);
  }
  const appDef = APPS.find((a) => a.id === appId);
  if (!appDef) return null;
  try {
    const mod = await import(appDef.module);
    state.appModules.set(appId, mod);
    return mod;
  } catch (err) {
    console.warn(`[Design AI Studio] App "${appId}" failed to load:`, err);
    return null;
  }
}

function unmountActiveApp() {
  if (typeof state.activeCleanup === 'function') {
    try {
      state.activeCleanup();
    } catch (err) {
      console.warn('[Design AI Studio] Cleanup error:', err);
    }
  }
  state.activeCleanup = null;
}

async function mountActiveApp(cssText) {
  const theme = getActiveTheme();
  if (!theme) return;

  const mod = await loadAppModule(state.activeAppId);
  unmountActiveApp();
  dom.stage.innerHTML = '';

  const ctx = {
    theme,
    effectiveMode: getEffectiveMode(theme),
    catalog: state.catalog,
    cssText,
    switchTheme,
    randomTheme,
    switchApp,
    openInspector: (tab = 'css') => setInspectorOpen(true, tab),
  };

  if (!mod) {
    const appDef = APPS.find((a) => a.id === state.activeAppId);
    dom.stage.innerHTML = `
      <div class="ds-app">
        <div class="ds-container ds-section">
          <div class="ds-card ds-stack">
            <span class="ds-badge ds-badge-accent">${escapeHtml(theme.category)}</span>
            <h1 class="ds-h1">${escapeHtml(theme.name)} — ${escapeHtml(appDef ? appDef.label : state.activeAppId)}</h1>
            <p class="ds-lead">${escapeHtml(theme.tagline || 'Design system preview.')}</p>
            <p class="ds-muted">App module <code>${escapeHtml(appDef ? appDef.module : '')}</code> is not available yet.</p>
          </div>
        </div>
      </div>
    `;
    return;
  }

  const target = mod.default && typeof mod.default === 'object' ? mod.default : mod;
  let result = null;

  if (typeof target.mount === 'function') {
    result = target.mount(dom.stage, ctx);
  } else if (typeof target.render === 'function') {
    result = target.render(dom.stage, ctx);
  } else if (typeof mod.default === 'function') {
    result = mod.default(dom.stage, ctx);
  }

  if (typeof result === 'string') {
    dom.stage.innerHTML = result;
  } else if (result instanceof Node) {
    dom.stage.appendChild(result);
  } else if (typeof result === 'function') {
    state.activeCleanup = result;
  } else if (result && typeof result.unmount === 'function') {
    state.activeCleanup = () => result.unmount();
  }
}

/* ---------- Core Actions ---------- */

async function switchTheme(slug) {
  const theme = state.catalog.find((t) => t.slug === slug);
  if (!theme) return;

  const token = ++state.switchToken;
  state.activeSlug = theme.slug;

  updateTopbar(theme);
  updateActiveCardInList();
  syncUrlParams();

  dom.stage.setAttribute('data-design-theme', theme.slug);
  applyStageMode(false);

  const [, cssText] = await Promise.all([
    loadDesignStylesheet(theme.cssPath),
    fetchCssText(theme),
  ]);

  if (token !== state.switchToken) return;

  updateGoogleFonts(cssText, theme);
  await mountActiveApp(cssText);

  if (state.inspectorOpen) {
    renderInspector();
  }
}

async function switchApp(appId) {
  if (!APPS.some((a) => a.id === appId)) return;
  state.activeAppId = appId;

  dom.appTabs.forEach((tab) => {
    const active = tab.dataset.app === appId;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
    if (active) {
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  });

  syncUrlParams();

  const theme = getActiveTheme();
  const cssText = await fetchCssText(theme);
  await mountActiveApp(cssText);
}

function stepTheme(delta) {
  const pool = state.filtered.length > 0 ? state.filtered : state.catalog;
  if (pool.length === 0) return;
  const idx = pool.findIndex((t) => t.slug === state.activeSlug);
  const nextIdx = idx === -1 ? 0 : (idx + delta + pool.length) % pool.length;
  switchTheme(pool[nextIdx].slug);
}

function randomTheme() {
  const pool = state.filtered.length > 1 ? state.filtered : state.catalog;
  if (pool.length === 0) return;
  let pick = pool[Math.floor(Math.random() * pool.length)];
  if (pool.length > 1 && pick.slug === state.activeSlug) {
    pick = pool[(pool.indexOf(pick) + 1) % pool.length];
  }
  switchTheme(pick.slug);
}

function toggleFavorite() {
  const theme = getActiveTheme();
  if (!theme) return;
  if (state.favorites.has(theme.slug)) {
    state.favorites.delete(theme.slug);
    showToast(`Removed ${theme.name} from favorites`);
  } else {
    state.favorites.add(theme.slug);
    showToast(`Saved ${theme.name} to favorites`);
  }
  saveFavorites();
  updateTopbar(theme);
  if (state.modeFilter === 'favorites') {
    applyFilters();
  } else {
    renderThemeList();
  }
}

/* ---------- Command Palette ---------- */

function fuzzyScore(query, text) {
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  if (!q) return 1;
  if (t === q) return 100;
  if (t.startsWith(q)) return 80;
  const idx = t.indexOf(q);
  if (idx !== -1) return 60 - idx * 0.2;

  // Subsequence match
  let qi = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) qi++;
  }
  return qi === q.length ? 25 : 0;
}

function openPalette() {
  state.paletteOpen = true;
  dom.paletteOverlay.hidden = false;
  dom.paletteSearch.value = '';
  renderPaletteResults('');
  requestAnimationFrame(() => dom.paletteSearch.focus());
}

function closePalette() {
  state.paletteOpen = false;
  dom.paletteOverlay.hidden = true;
}

function renderPaletteResults(query) {
  const q = query.trim();

  const activeTheme = getActiveTheme();
  const effectiveMode = getEffectiveMode(activeTheme);
  const nativeMode = activeTheme ? activeTheme.mode : 'light';
  const modeBadge = effectiveMode === 'dark' ? 'Dark' : 'Light';

  const actions = [
    {
      type: 'action',
      action: 'toggle-mode',
      name: 'Toggle Light / Dark Mode',
      sub:
        effectiveMode === 'dark'
          ? 'Currently Dark — switch preview stage to Light mode (M)'
          : 'Currently Light — switch preview stage to Dark mode (M)',
      keywords: 'toggle light dark mode theme appearance color scheme invert switch',
      badge: modeBadge,
    },
    {
      type: 'action',
      action: 'reset-mode',
      name: 'Reset to Brand Default Mode',
      sub:
        state.modeOverride === null
          ? `Already following brand default (${nativeMode === 'dark' ? 'Dark' : 'Light'}) (Shift+M)`
          : `Unpin override and follow brand native mode (${nativeMode === 'dark' ? 'Dark' : 'Light'}) (Shift+M)`,
      keywords: 'reset brand default auto mode light dark unpin native',
      badge: state.modeOverride === null ? 'Auto' : nativeMode === 'dark' ? 'Dark' : 'Light',
    },
    {
      type: 'action',
      action: 'toggle-era',
      name: 'Toggle 2008–12 Tactile Layer',
      sub:
        state.era === '2010'
          ? 'Currently ON — switch back to modern flat layer (T)'
          : 'Currently OFF — matte paper, linen weave & brushed metal (T)',
      keywords: 'toggle 2008 2010 2012 tactile skeuomorphic era texture layer linen paper',
      badge: state.era === '2010' ? 'ON' : 'OFF',
    },
  ];

  const matchedActions = actions
    .map((act) => ({
      ...act,
      score: q
        ? Math.max(fuzzyScore(q, act.name), fuzzyScore(q, act.sub) * 0.8, fuzzyScore(q, act.keywords) * 0.9)
        : 40,
    }))
    .filter((act) => act.score > 0);

  const matchedApps = APPS.map((a) => ({
    type: 'app',
    id: a.id,
    name: a.label,
    sub: a.desc,
    key: a.key,
    score: q ? Math.max(fuzzyScore(q, a.label), fuzzyScore(q, a.desc)) : 50,
  }))
    .filter((a) => a.score > 0)
    .sort((a, b) => b.score - a.score);

  const matchedThemes = state.catalog
    .map((t) => ({
      type: 'theme',
      theme: t,
      score: q
        ? Math.max(
            fuzzyScore(q, t.name) * 1.2,
            fuzzyScore(q, t.slug),
            fuzzyScore(q, t.category) * 0.7,
            fuzzyScore(q, t.fontSummary || '') * 0.6
          )
        : 10,
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, q ? 24 : 18);

  state.paletteItems = [...matchedThemes, ...matchedApps, ...matchedActions];
  state.paletteIndex = 0;

  if (state.paletteItems.length === 0) {
    dom.paletteResults.innerHTML =
      '<div class="shell-empty-state">No matching design systems, apps, or actions.</div>';
    return;
  }

  let html = '';
  let idx = 0;

  if (matchedThemes.length > 0) {
    html += `<div class="shell-palette-group-label">Design Systems (${matchedThemes.length})</div>`;
    for (const item of matchedThemes) {
      const t = item.theme;
      const dots = (t.swatches || [])
        .slice(0, 3)
        .map((hex) => `<span class="shell-swatch-dot" style="background:${escapeHtml(hex)}"></span>`)
        .join('');
      html += `
        <button type="button" class="shell-palette-item ${idx === 0 ? 'is-selected' : ''}" data-pidx="${idx}" role="option">
          <span class="shell-palette-item-left">
            <span class="shell-pill-swatches">${dots}</span>
            <span class="shell-palette-item-name">${escapeHtml(t.name)}</span>
            <span class="shell-palette-item-sub">${escapeHtml(t.category)}</span>
          </span>
          <span class="shell-mode-badge">${t.mode}</span>
        </button>
      `;
      idx++;
    }
  }

  if (matchedApps.length > 0) {
    html += `<div class="shell-palette-group-label">Apps (${matchedApps.length})</div>`;
    for (const item of matchedApps) {
      html += `
        <button type="button" class="shell-palette-item ${idx === 0 ? 'is-selected' : ''}" data-pidx="${idx}" role="option">
          <span class="shell-palette-item-left">
            <span class="shell-palette-item-name">${escapeHtml(item.name)}</span>
            <span class="shell-palette-item-sub">${escapeHtml(item.sub)}</span>
          </span>
          <span class="shell-mode-badge">App ${escapeHtml(item.key || '')}</span>
        </button>
      `;
      idx++;
    }
  }

  if (matchedActions.length > 0) {
    html += `<div class="shell-palette-group-label">Actions</div>`;
    for (const item of matchedActions) {
      html += `
        <button type="button" class="shell-palette-item ${idx === 0 ? 'is-selected' : ''}" data-pidx="${idx}" role="option">
          <span class="shell-palette-item-left">
            <span class="shell-palette-item-name">${escapeHtml(item.name)}</span>
            <span class="shell-palette-item-sub">${escapeHtml(item.sub)}</span>
          </span>
          <span class="shell-mode-badge">${escapeHtml(item.badge)}</span>
        </button>
      `;
      idx++;
    }
  }

  dom.paletteResults.innerHTML = html;
}

function movePaletteSelection(delta) {
  if (state.paletteItems.length === 0) return;
  state.paletteIndex =
    (state.paletteIndex + delta + state.paletteItems.length) % state.paletteItems.length;
  const items = dom.paletteResults.querySelectorAll('.shell-palette-item');
  items.forEach((el, i) => {
    const sel = i === state.paletteIndex;
    el.classList.toggle('is-selected', sel);
    if (sel) el.scrollIntoView({ block: 'nearest' });
  });
}

function selectPaletteItem(index = state.paletteIndex) {
  const item = state.paletteItems[index];
  if (!item) return;
  closePalette();
  if (item.type === 'theme') {
    switchTheme(item.theme.slug);
  } else if (item.type === 'app') {
    switchApp(item.id);
  } else if (item.type === 'action' && item.action === 'toggle-mode') {
    toggleStageMode();
  } else if (item.type === 'action' && item.action === 'reset-mode') {
    resetStageMode();
  } else if (item.type === 'action' && item.action === 'toggle-era') {
    setEra(state.era === '2010' ? 'modern' : '2010', true);
  }
}

/* ---------- Event Listeners ---------- */

function bindEvents() {
  dom.btnToggleDrawer.addEventListener('click', () => setDrawerOpen(!state.drawerOpen));
  dom.drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));
  dom.btnPrev.addEventListener('click', () => stepTheme(-1));
  dom.btnNext.addEventListener('click', () => stepTheme(1));
  dom.btnRandom.addEventListener('click', () => randomTheme());
  dom.btnFavorite.addEventListener('click', () => toggleFavorite());
  dom.btnOpenPalette.addEventListener('click', () => openPalette());

  dom.appTabs.forEach((tab) => {
    tab.addEventListener('click', () => switchApp(tab.dataset.app));
  });

  dom.modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const clickedMode = btn.dataset.stageMode;
      if (clickedMode !== 'light' && clickedMode !== 'dark') return;
      if (state.modeOverride === clickedMode) {
        state.modeOverride = null;
        applyStageMode(true);
        syncUrlParams();
        showToast('Following brand default mode');
      } else {
        state.modeOverride = clickedMode;
        applyStageMode(true);
        syncUrlParams();
        const label = clickedMode === 'dark' ? 'Dark' : 'Light';
        showToast(`${label} mode (click again or Shift+M for brand default)`);
      }
    });
  });

  dom.vpButtons.forEach((btn) => {
    btn.addEventListener('click', () => setViewport(btn.dataset.viewport));
  });

  if (dom.btnToggleEra) {
    dom.btnToggleEra.addEventListener('click', () => {
      setEra(state.era === '2010' ? 'modern' : '2010', true);
    });
  }

  dom.btnToggleInspector.addEventListener('click', () => setInspectorOpen(!state.inspectorOpen));
  dom.btnCloseInspector.addEventListener('click', () => setInspectorOpen(false));

  dom.inspectorTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.inspectorTab = tab.dataset.inspectorTab;
      renderInspector();
    });
  });

  dom.btnCopyCode.addEventListener('click', async () => {
    const theme = getActiveTheme();
    if (!theme) return;
    const text = state.inspectorTab === 'css' ? await fetchCssText(theme) : await fetchMdText(theme);
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied ${state.inspectorTab === 'css' ? 'design.css' : 'DESIGN.md'} to clipboard`);
    } catch {
      showToast('Clipboard permission denied');
    }
  });

  dom.btnDownloadFile.addEventListener('click', async () => {
    const theme = getActiveTheme();
    if (!theme) return;
    const isCss = state.inspectorTab === 'css';
    const text = isCss ? await fetchCssText(theme) : await fetchMdText(theme);
    const filename = isCss ? `${theme.slug}-design.css` : `${theme.slug}-DESIGN.md`;
    const blob = new Blob([text], { type: isCss ? 'text/css;charset=utf-8' : 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${filename}`);
  });

  // Sidebar controls
  dom.sidebarSearch.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    applyFilters();
  });

  dom.modePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      state.modeFilter = pill.dataset.mode;
      dom.modePills.forEach((p) => p.classList.toggle('is-active', p === pill));
      applyFilters();
    });
  });

  dom.categorySelect.addEventListener('change', (e) => {
    state.categoryFilter = e.target.value;
    applyFilters();
  });

  dom.themeList.addEventListener('click', (e) => {
    const card = e.target.closest('.shell-theme-card');
    if (!card) return;
    switchTheme(card.dataset.slug);
    if (window.innerWidth <= 900) {
      setDrawerOpen(false);
    }
  });

  // Command Palette events
  dom.paletteOverlay.addEventListener('click', (e) => {
    if (e.target === dom.paletteOverlay) closePalette();
  });

  dom.paletteSearch.addEventListener('input', (e) => {
    renderPaletteResults(e.target.value);
  });

  dom.paletteSearch.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      movePaletteSelection(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      movePaletteSelection(-1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      selectPaletteItem();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closePalette();
    }
  });

  dom.paletteResults.addEventListener('click', (e) => {
    const btn = e.target.closest('.shell-palette-item');
    if (!btn) return;
    selectPaletteItem(Number(btn.dataset.pidx));
  });

  // Global keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    // Cmd/Ctrl + K always toggles palette
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (state.paletteOpen) closePalette();
      else openPalette();
      return;
    }

    if (e.key === 'Escape') {
      if (state.paletteOpen) {
        e.preventDefault();
        closePalette();
        return;
      }
      if (state.inspectorOpen) {
        e.preventDefault();
        setInspectorOpen(false);
        return;
      }
    }

    if (state.paletteOpen || isTypingTarget(e.target) || e.metaKey || e.ctrlKey || e.altKey) {
      return;
    }

    if (e.key === '/') {
      e.preventDefault();
      openPalette();
    } else if (e.key === '[' || e.key === 'ArrowLeft') {
      e.preventDefault();
      stepTheme(-1);
    } else if (e.key === ']' || e.key === 'ArrowRight') {
      e.preventDefault();
      stepTheme(1);
    } else if (e.key.toLowerCase() === 'r') {
      e.preventDefault();
      randomTheme();
    } else if (e.key.toLowerCase() === 'm') {
      e.preventDefault();
      if (e.shiftKey) {
        resetStageMode();
      } else {
        toggleStageMode();
      }
    } else if (e.key.toLowerCase() === 't') {
      e.preventDefault();
      setEra(state.era === '2010' ? 'modern' : '2010', true);
    } else if (e.key.toLowerCase() === 'i') {
      e.preventDefault();
      setInspectorOpen(!state.inspectorOpen);
    } else if (e.key >= '1' && e.key <= '9') {
      const appDef = APPS[Number(e.key) - 1];
      if (appDef) {
        e.preventDefault();
        switchApp(appDef.id);
      }
    } else if (e.key === '0') {
      const appDef = APPS[9];
      if (appDef) {
        e.preventDefault();
        switchApp(appDef.id);
      }
    }
  });

  window.addEventListener('popstate', () => {
    const { theme, app, era, mode } = readUrlParams();
    if (era === '2010' || era === 'modern') {
      setEra(era, false);
    }
    const nextMode = mode === 'light' || mode === 'dark' ? mode : null;
    if (nextMode !== state.modeOverride) {
      state.modeOverride = nextMode;
      applyStageMode(false);
    }
    if (app && APPS.some((a) => a.id === app) && app !== state.activeAppId) {
      switchApp(app);
    }
    if (theme && theme !== state.activeSlug) {
      switchTheme(theme);
    }
  });
}

/* ---------- Bootstrap ---------- */

async function init() {
  setDrawerOpen(state.drawerOpen);
  setInspectorOpen(false);
  setViewport('desktop');
  bindEvents();

  try {
    const res = await fetch('site/catalog.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.catalog = await res.json();
  } catch (err) {
    dom.stage.innerHTML = `
      <div class="ds-app">
        <div class="ds-container ds-section">
          <div class="ds-card ds-stack">
            <h1 class="ds-h1">Unable to load site/catalog.json</h1>
            <p class="ds-body">Run <code>node scripts/build-catalog.mjs</code> and serve this directory over HTTP.</p>
          </div>
        </div>
      </div>
    `;
    console.error(err);
    return;
  }

  dom.themeCount.textContent = String(state.catalog.length);
  populateCategorySelect();

  const { theme: urlTheme, app: urlApp, era: urlEra, mode: urlMode } = readUrlParams();
  if (urlMode === 'light' || urlMode === 'dark') {
    state.modeOverride = urlMode;
  }
  if (urlEra === '2010' || urlEra === 'modern') {
    setEra(urlEra, false);
  } else {
    setEra(state.era, false);
  }
  if (urlApp && APPS.some((a) => a.id === urlApp)) {
    state.activeAppId = urlApp;
  }
  dom.appTabs.forEach((tab) => {
    const active = tab.dataset.app === state.activeAppId;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  const initialSlug =
    (urlTheme && state.catalog.some((t) => t.slug === urlTheme) && urlTheme) ||
    (state.catalog.some((t) => t.slug === 'stripe') && 'stripe') ||
    (state.catalog[0] && state.catalog[0].slug);

  applyFilters();

  if (initialSlug) {
    await switchTheme(initialSlug);
  }
}

init();
