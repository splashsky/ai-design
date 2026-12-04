function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function copyText(text) {
  const value = String(text ?? '');
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = value;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    return true;
  } catch {
    return false;
  }
}

function parseRgbString(str) {
  if (!str) return null;
  const s = str.trim();
  // rgb(r, g, b) / rgba(r, g, b, a) / rgb(r g b / a)
  const rgbMatch = s.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (rgbMatch) {
    return [Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3])];
  }
  // color(srgb r g b) where channels are 0..1
  const srgbMatch = s.match(/^color\(\s*srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/i);
  if (srgbMatch) {
    return [
      Math.round(Number(srgbMatch[1]) * 255),
      Math.round(Number(srgbMatch[2]) * 255),
      Math.round(Number(srgbMatch[3]) * 255),
    ];
  }
  return null;
}

function relativeLuminance([r, g, b]) {
  const toLinear = (c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(rgb1, rgb2) {
  if (!rgb1 || !rgb2) return null;
  const l1 = relativeLuminance(rgb1);
  const l2 = relativeLuminance(rgb2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function wcagGrade(ratio) {
  if (ratio == null) return { label: '—', badgeClass: '' };
  if (ratio >= 7) return { label: 'AAA', badgeClass: 'ds-badge-success' };
  if (ratio >= 4.5) return { label: 'AA', badgeClass: 'ds-badge-success' };
  if (ratio >= 3) return { label: 'AA Large', badgeClass: 'ds-badge-warning' };
  return { label: 'Low', badgeClass: 'ds-badge-danger' };
}

const COLOR_TOKENS = [
  { token: '--ds-bg', role: 'Page Canvas' },
  { token: '--ds-bg-subtle', role: 'Subtle Canvas' },
  { token: '--ds-surface', role: 'Card Surface' },
  { token: '--ds-surface-elevated', role: 'Elevated Surface' },
  { token: '--ds-text', role: 'Primary Text' },
  { token: '--ds-text-secondary', role: 'Secondary Text' },
  { token: '--ds-text-muted', role: 'Muted Metadata' },
  { token: '--ds-accent', role: 'Primary Accent' },
  { token: '--ds-accent-hover', role: 'Accent Hover' },
  { token: '--ds-accent-secondary', role: 'Secondary Accent' },
  { token: '--ds-border', role: 'Default Border' },
  { token: '--ds-success', role: 'Status Success' },
  { token: '--ds-warning', role: 'Status Warning' },
  { token: '--ds-danger', role: 'Status Danger' },
  { token: '--ds-info', role: 'Status Info' },
];

const CONTRAST_PAIRS = [
  { key: 'text-bg', label: 'Text on BG', fg: '--ds-text', bg: '--ds-bg' },
  { key: 'text-surface', label: 'Text on Surface', fg: '--ds-text', bg: '--ds-surface' },
  { key: 'on-accent', label: 'On-Accent on Accent', fg: '--ds-text-on-accent', bg: '--ds-accent' },
];

const RADIUS_TOKENS = [
  { token: '--ds-radius-sm', label: 'Small' },
  { token: '--ds-radius-md', label: 'Medium' },
  { token: '--ds-radius-lg', label: 'Large' },
  { token: '--ds-radius-btn', label: 'Button' },
];

const SHADOW_TOKENS = [
  { token: '--ds-shadow-sm', label: 'Elevation SM' },
  { token: '--ds-shadow-md', label: 'Elevation MD' },
  { token: '--ds-shadow-lg', label: 'Elevation LG' },
];

const TYPE_SPECIMENS = [
  { key: 'display', label: 'Display', cls: 'ds-display', sample: 'Crafted for Scale', tag: 'div' },
  { key: 'h1', label: 'Heading 1', cls: 'ds-h1', sample: 'Semantic Design Systems', tag: 'div' },
  { key: 'h2', label: 'Heading 2', cls: 'ds-h2', sample: 'Component Hierarchy & Tokens', tag: 'div' },
  { key: 'h3', label: 'Heading 3', cls: 'ds-h3', sample: 'Interactive Surface Elevation', tag: 'div' },
  { key: 'lead', label: 'Lead', cls: 'ds-lead', sample: 'A unified visual contract across three hundred distinct brand identities.', tag: 'div' },
  { key: 'body', label: 'Body', cls: 'app-spec-sample-body', sample: 'Body copy balances legibility, rhythm, and contrast across dense dashboards and editorial essays.', tag: 'div' },
  { key: 'muted', label: 'Small / Muted', cls: 'app-spec-sample-muted', sample: 'Updated 2 minutes ago • WCAG AA verified contrast', tag: 'div' },
  { key: 'label', label: 'Label', cls: 'app-spec-sample-label', sample: 'SECTION METADATA • TOKEN ROLE', tag: 'div' },
  { key: 'mono', label: 'Monospace', cls: 'app-spec-sample-mono', sample: 'var(--ds-accent) /* 4.5:1 contrast */', tag: 'div' },
];

const TAB_PANELS = {
  overview: {
    title: 'Contract Compliance',
    body: 'All interactive components inherit surface, border, radius, typography, and motion tokens directly from .ds-stage without hardcoded brand hex values.',
  },
  tokens: {
    title: 'Semantic Mapping',
    body: 'Brand primitives map cleanly to standardized --ds-* roles so switching themes re-skins marketing sites, editorial blogs, and specs instantaneously.',
  },
  accessibility: {
    title: 'Accessibility Guardrails',
    body: 'Focus rings bind to --ds-focus-ring, interactive controls preserve keyboard navigation, and status indicators pair color with explicit text labels.',
  },
};

export default {
  id: 'spec',
  label: 'Spec & CSS',
  description: 'Interactive component playground, live computed color tokens, WCAG contrast checker, elevation & radius specimen, and raw design.css.',

  mount(container, ctx = {}) {
    const controller = new AbortController();
    const { signal } = controller;
    const theme = ctx.theme || {
      name: 'Active Theme',
      category: 'Design System',
      mode: 'light',
      tagline: 'Live computed design token specification and component specimen.',
    };
    const cssText = ctx.cssText || '/* No design.css loaded */';
    const cssLines = cssText.split('\n').length;
    const cssKb = (new Blob([cssText]).size / 1024).toFixed(1);

    let activeTab = 'overview';
    let isLoadingDemo = false;
    let buttonClicks = 0;
    let activeSegmented = 'Comfortable';
    let rafId = null;

    const styles = `
      <style>
        .app-spec {
          background: var(--ds-bg);
          color: var(--ds-text);
          font-family: var(--ds-font-sans);
          font-size: var(--ds-body-size);
          line-height: var(--ds-body-line-height);
          min-height: 100%;
          padding-bottom: 56px;
        }
        .app-spec * { box-sizing: border-box; }
        .app-spec-wrap {
          max-width: 1120px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .app-spec-banner {
          padding: 32px 0 24px;
          border-bottom: var(--ds-border-width) solid var(--ds-border);
          background: var(--ds-bg-subtle);
        }
        .app-spec-banner-card {
          padding: 26px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }
        .app-spec-banner-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .app-spec-section {
          padding: 36px 0 0;
        }
        .app-spec-sec-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 16px;
        }
        .app-spec-contrast-strip {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
          margin-bottom: 16px;
        }
        .app-spec-contrast-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 14px;
        }
        .app-spec-contrast-left {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }
        .app-spec-contrast-chip {
          width: 34px;
          height: 34px;
          border-radius: var(--ds-radius-sm);
          border: var(--ds-border-width) solid var(--ds-border);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 13px;
          flex-shrink: 0;
        }
        .app-spec-swatch-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 12px;
        }
        .app-spec-swatch {
          padding: 0;
          overflow: hidden;
          text-align: left;
          cursor: pointer;
          width: 100%;
          font: inherit;
          color: var(--ds-text);
          display: flex;
          flex-direction: column;
          transition: transform 120ms ease, border-color 120ms ease;
        }
        .app-spec-swatch:hover {
          transform: translateY(-2px);
          border-color: var(--ds-accent);
        }
        .app-spec-swatch-color {
          height: 62px;
          width: 100%;
          border-bottom: var(--ds-border-width) solid var(--ds-border);
          position: relative;
        }
        .app-spec-swatch-copied {
          position: absolute;
          right: 8px;
          top: 8px;
          font-size: 11px;
          font-weight: 700;
          padding: 2px 7px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-surface);
          color: var(--ds-text);
          border: var(--ds-border-width) solid var(--ds-border);
        }
        .app-spec-swatch-meta {
          padding: 10px 12px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .app-spec-token-name {
          font-family: var(--ds-font-mono);
          font-size: 12px;
          font-weight: 600;
          color: var(--ds-text);
          word-break: break-all;
        }
        .app-spec-token-val {
          font-family: var(--ds-font-mono);
          font-size: 11px;
          color: var(--ds-text-muted);
        }
        .app-spec-shape-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }
        .app-spec-radius-row {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
        }
        .app-spec-radius-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          text-align: center;
        }
        .app-spec-radius-box {
          width: 60px;
          height: 60px;
          background: var(--ds-accent-soft);
          border: 2px solid var(--ds-accent);
        }
        .app-spec-shadow-row {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }
        .app-spec-shadow-box {
          padding: 16px 12px;
          border-radius: var(--ds-radius-md);
          background: var(--ds-surface-elevated);
          border: var(--ds-border-width) solid var(--ds-border);
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-height: 92px;
          justify-content: center;
        }
        .app-spec-type-list {
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .app-spec-type-row {
          display: grid;
          grid-template-columns: 180px minmax(0, 1fr);
          gap: 20px;
          align-items: center;
          padding: 16px 20px;
          border-bottom: var(--ds-border-width) solid var(--ds-border);
        }
        .app-spec-type-row:last-child {
          border-bottom: none;
        }
        .app-spec-type-meta {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .app-spec-type-info {
          font-family: var(--ds-font-mono);
          font-size: 11px;
          color: var(--ds-text-muted);
        }
        .app-spec-sample-body {
          font-family: var(--ds-font-sans);
          font-size: var(--ds-body-size);
          line-height: var(--ds-body-line-height);
        }
        .app-spec-sample-muted {
          font-size: 13px;
          color: var(--ds-text-muted);
        }
        .app-spec-sample-label {
          font-size: 12px;
          font-weight: 700;
          text-transform: var(--ds-label-transform);
          letter-spacing: var(--ds-label-tracking);
          color: var(--ds-text-secondary);
        }
        .app-spec-sample-mono {
          font-family: var(--ds-font-mono);
          font-size: 13px;
          background: var(--ds-surface-inset);
          padding: 6px 10px;
          border-radius: var(--ds-radius-sm);
          display: inline-block;
        }
        .app-spec-gallery-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }
        .app-spec-panel {
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .app-spec-panel-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }
        .app-spec-row {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .app-spec-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        .app-spec-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .app-spec-field-label {
          font-size: 12px;
          font-weight: 600;
          color: var(--ds-text-secondary);
        }
        .app-spec-focused-demo {
          box-shadow: var(--ds-focus-ring);
          border-color: var(--ds-accent);
        }
        .app-spec-control-block {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 12px 14px;
          border-radius: var(--ds-radius-md);
          border: var(--ds-border-width) solid var(--ds-border);
          background: var(--ds-bg-subtle);
        }
        .app-spec-control-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          flex-wrap: wrap;
        }
        .app-spec-check-row {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          font-size: 13.5px;
        }
        .app-spec-check-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          color: var(--ds-text-secondary);
          user-select: none;
        }
        .app-spec-toggle-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }
        .app-spec-alerts {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .app-spec-raw-box {
          margin: 0;
          max-height: 360px;
          overflow: auto;
          font-size: 12px;
          line-height: 1.55;
        }
        @keyframes app-spec-spin {
          to { transform: rotate(360deg); }
        }
        .app-spec-spinner {
          width: 14px;
          height: 14px;
          border: 2px solid currentColor;
          border-right-color: transparent;
          border-radius: 999px;
          display: inline-block;
          animation: app-spec-spin 650ms linear infinite;
        }
        @media (max-width: 960px) {
          .app-spec-swatch-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .app-spec-contrast-strip { grid-template-columns: 1fr; }
          .app-spec-shape-grid { grid-template-columns: 1fr; }
          .app-spec-gallery-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .app-spec-swatch-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .app-spec-radius-row { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .app-spec-shadow-row { grid-template-columns: 1fr; }
          .app-spec-type-row { grid-template-columns: 1fr; gap: 8px; }
          .app-spec-form-grid { grid-template-columns: 1fr; }
        }
      </style>
    `;

    container.innerHTML = `
      ${styles}
      <div class="app-spec">
        <header class="app-spec-banner">
          <div class="app-spec-wrap">
            <div class="ds-card ds-card-featured app-spec-banner-card">
              <div style="max-width:600px;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                  ${theme.category ? `<span class="ds-badge">${esc(theme.category)}</span>` : ''}
                  <span class="ds-badge ds-badge-accent">${esc(theme.mode || 'light')} mode</span>
                </div>
                <h1 class="ds-h1" style="margin:0 0 8px;">${esc(theme.name)} Design System</h1>
                <p style="margin:0;color:var(--ds-text-secondary);">
                  ${esc(theme.tagline || 'Live computed tokens, typography scale, and semantic component specimen.')}
                </p>
              </div>
              <div class="app-spec-banner-actions">
                <button type="button" class="ds-btn ds-btn-secondary" data-action="inspector">Open Full Inspector</button>
                <button type="button" class="ds-btn ds-btn-ghost" data-action="random">Random Style</button>
                <button type="button" class="ds-btn ds-btn-primary" data-copy-css>Copy design.css</button>
              </div>
            </div>
          </div>
        </header>

        <div class="app-spec-wrap">
          <section class="app-spec-section">
            <div class="app-spec-sec-head">
              <div>
                <h2 class="ds-h2" style="margin:0;">Computed Color Palette &amp; WCAG Contrast</h2>
                <p style="margin:4px 0 0;font-size:13px;color:var(--ds-text-muted);">
                  Live values read from <code>.ds-stage</code> via <code>getComputedStyle</code>. Click any swatch to copy.
                </p>
              </div>
              <span class="ds-badge">${COLOR_TOKENS.length} Semantic Tokens</span>
            </div>

            <div class="app-spec-contrast-strip" aria-label="Live WCAG contrast ratios">
              ${CONTRAST_PAIRS.map(
                (pair) => `
                <div class="ds-card app-spec-contrast-card" data-contrast-card="${esc(pair.key)}">
                  <div class="app-spec-contrast-left">
                    <span class="app-spec-contrast-chip" style="background:var(${esc(pair.bg)});color:var(${esc(pair.fg)});">Aa</span>
                    <div style="min-width:0;">
                      <div style="font-size:12.5px;font-weight:600;color:var(--ds-text);">${esc(pair.label)}</div>
                      <div style="font-size:11px;font-family:var(--ds-font-mono);color:var(--ds-text-muted);" data-contrast-ratio="${esc(pair.key)}">measuring…</div>
                    </div>
                  </div>
                  <span class="ds-badge" data-contrast-grade="${esc(pair.key)}">—</span>
                </div>`
              ).join('')}
            </div>

            <div class="app-spec-swatch-grid">
              ${COLOR_TOKENS.map(
                (item) => `
                <button type="button" class="ds-card app-spec-swatch" data-swatch-token="${esc(item.token)}" title="Click to copy ${esc(item.token)} value">
                  <div class="app-spec-swatch-color" style="background:var(${esc(item.token)});">
                    <span class="app-spec-swatch-copied" data-copied-badge hidden>Copied!</span>
                  </div>
                  <div class="app-spec-swatch-meta">
                    <span class="app-spec-token-name">${esc(item.token)}</span>
                    <span class="app-spec-token-val" data-token-val="${esc(item.token)}">computing…</span>
                    <span style="font-size:11px;color:var(--ds-text-muted);">${esc(item.role)}</span>
                  </div>
                </button>`
              ).join('')}
            </div>
          </section>

          <section class="app-spec-section">
            <div class="app-spec-sec-head">
              <div>
                <h2 class="ds-h2" style="margin:0;">Elevation &amp; Radius Specimen</h2>
                <p style="margin:4px 0 0;font-size:13px;color:var(--ds-text-muted);">
                  Resolved corner radii and shadow layers defining the brand's spatial feel.
                </p>
              </div>
            </div>

            <div class="app-spec-shape-grid">
              <div class="ds-card app-spec-panel">
                <div class="app-spec-panel-head">
                  <h3 class="ds-h3" style="margin:0;">Corner Radii</h3>
                  <span class="ds-badge">4 Tokens</span>
                </div>
                <div class="app-spec-radius-row">
                  ${RADIUS_TOKENS.map(
                    (r) => `
                    <div class="app-spec-radius-item">
                      <div class="app-spec-radius-box" style="border-radius:var(${esc(r.token)});" data-radius-box="${esc(r.token)}"></div>
                      <div style="font-size:12px;font-weight:600;color:var(--ds-text);">${esc(r.label)}</div>
                      <div class="app-spec-token-val" data-radius-val="${esc(r.token)}">…</div>
                    </div>`
                  ).join('')}
                </div>
              </div>

              <div class="ds-card app-spec-panel">
                <div class="app-spec-panel-head">
                  <h3 class="ds-h3" style="margin:0;">Elevation Shadows</h3>
                  <span class="ds-badge">3 Layers</span>
                </div>
                <div class="app-spec-shadow-row">
                  ${SHADOW_TOKENS.map(
                    (s) => `
                    <div class="app-spec-shadow-box" style="box-shadow:var(${esc(s.token)});" data-shadow-box="${esc(s.token)}">
                      <strong style="font-size:12.5px;color:var(--ds-text);">${esc(s.label)}</strong>
                      <span class="app-spec-token-val" style="word-break:break-word;" data-shadow-val="${esc(s.token)}">…</span>
                    </div>`
                  ).join('')}
                </div>
              </div>
            </div>
          </section>

          <section class="app-spec-section">
            <div class="app-spec-sec-head">
              <div>
                <h2 class="ds-h2" style="margin:0;">Typography Scale Specimen</h2>
                <p style="margin:4px 0 0;font-size:13px;color:var(--ds-text-muted);">
                  Resolved computed <code>font-family</code> and <code>font-size</code> for every hierarchy level.
                </p>
              </div>
            </div>

            <div class="ds-card app-spec-type-list">
              ${TYPE_SPECIMENS.map(
                (spec) => `
                <div class="app-spec-type-row">
                  <div class="app-spec-type-meta">
                    <strong style="font-size:13px;">${esc(spec.label)}</strong>
                    <span class="app-spec-type-info" data-type-meta="${esc(spec.key)}">measuring…</span>
                  </div>
                  <${spec.tag} class="${esc(spec.cls)}" style="margin:0;" data-type-sample="${esc(spec.key)}">${esc(spec.sample)}</${spec.tag}>
                </div>`
              ).join('')}
            </div>
          </section>

          <section class="app-spec-section">
            <div class="app-spec-sec-head">
              <div>
                <h2 class="ds-h2" style="margin:0;">Interactive Component Gallery</h2>
                <p style="margin:4px 0 0;font-size:13px;color:var(--ds-text-muted);">
                  Every control below is interactive and styled purely through <code>.ds-*</code> contract classes.
                </p>
              </div>
            </div>

            <div class="app-spec-gallery-grid">
              <div class="ds-card app-spec-panel">
                <div class="app-spec-panel-head">
                  <h3 class="ds-h3" style="margin:0;">Button State Matrix</h3>
                  <div style="display:flex;align-items:center;gap:6px;">
                    <span class="ds-badge ds-badge-accent" data-btn-clicks style="font-family:var(--ds-font-mono);">Clicks: 0</span>
                    <button type="button" class="ds-btn ds-btn-ghost ds-btn-sm" data-reset-clicks style="min-height:24px;padding:0 8px;font-size:11px;">Reset</button>
                  </div>
                </div>
                <div class="app-spec-row">
                  <button type="button" class="ds-btn ds-btn-primary" data-demo-click>Primary</button>
                  <button type="button" class="ds-btn ds-btn-secondary" data-demo-click>Secondary</button>
                  <button type="button" class="ds-btn ds-btn-ghost" data-demo-click>Ghost</button>
                  <button type="button" class="ds-btn ds-btn-danger" data-demo-click>Danger</button>
                </div>
                <div class="app-spec-row">
                  <button type="button" class="ds-btn ds-btn-primary ds-btn-sm" data-demo-click>Small</button>
                  <button type="button" class="ds-btn ds-btn-secondary" disabled>Disabled</button>
                  <button type="button" class="ds-btn ds-btn-primary" data-loading-demo>Loading State</button>
                </div>

                <h3 class="ds-h3" style="margin:8px 0 0;">Badges &amp; Pills</h3>
                <div class="app-spec-row">
                  <span class="ds-badge">Default</span>
                  <span class="ds-badge ds-badge-accent">Accent</span>
                  <span class="ds-badge ds-badge-success">Success</span>
                  <span class="ds-badge ds-badge-warning">Warning</span>
                  <span class="ds-badge ds-badge-danger">Danger</span>
                </div>

                <div class="app-spec-control-block" style="margin-top:4px;">
                  <div class="app-spec-control-head">
                    <span class="app-spec-field-label">Segmented Control</span>
                    <span class="ds-badge" data-seg-val>${esc(activeSegmented)}</span>
                  </div>
                  <div class="ds-segmented" role="group" aria-label="Density mode">
                    <button type="button" class="${activeSegmented === 'Compact' ? 'is-active' : ''}" data-seg-opt="Compact">Compact</button>
                    <button type="button" class="${activeSegmented === 'Comfortable' ? 'is-active' : ''}" data-seg-opt="Comfortable">Comfortable</button>
                    <button type="button" class="${activeSegmented === 'Airy' ? 'is-active' : ''}" data-seg-opt="Airy">Airy</button>
                  </div>
                </div>
              </div>

              <div class="ds-card app-spec-panel">
                <div class="app-spec-panel-head">
                  <h3 class="ds-h3" style="margin:0;">Live Form Controls Sandbox</h3>
                  <span class="ds-badge">Interactive</span>
                </div>

                <div class="app-spec-form-grid">
                  <label class="app-spec-field">
                    <span class="app-spec-field-label">Text Input</span>
                    <input type="text" class="ds-input" placeholder="Enter workspace name" />
                  </label>
                  <label class="app-spec-field">
                    <span class="app-spec-field-label">Select Dropdown</span>
                    <select class="ds-select">
                      <option>Production (US-East)</option>
                      <option>Staging (EU-Central)</option>
                      <option>Edge Mesh (Global)</option>
                    </select>
                  </label>
                </div>

                <label class="app-spec-field">
                  <span class="app-spec-field-label">Textarea</span>
                  <textarea class="ds-textarea" rows="2" placeholder="Write release notes or token annotations..." style="min-height:68px;"></textarea>
                </label>

                <div class="app-spec-control-block">
                  <div class="app-spec-control-head">
                    <span class="app-spec-field-label">Checkboxes</span>
                    <span class="ds-badge ds-badge-accent" data-check-count style="font-family:var(--ds-font-mono);">2 / 3 selected</span>
                  </div>
                  <div class="app-spec-check-row">
                    <label class="app-spec-check-label">
                      <input type="checkbox" class="ds-checkbox" data-demo-check checked />
                      <span>Semantic tokens</span>
                    </label>
                    <label class="app-spec-check-label">
                      <input type="checkbox" class="ds-checkbox" data-demo-check checked />
                      <span>Focus rings</span>
                    </label>
                    <label class="app-spec-check-label">
                      <input type="checkbox" class="ds-checkbox" data-demo-check />
                      <span>Reduced motion</span>
                    </label>
                  </div>
                </div>

                <div class="app-spec-control-block">
                  <div class="app-spec-control-head">
                    <span class="app-spec-field-label">Radio Group</span>
                    <span class="ds-badge" data-radio-val>Semantic</span>
                  </div>
                  <div class="app-spec-check-row" role="radiogroup" aria-label="Token strictness">
                    <label class="app-spec-check-label">
                      <input type="radio" class="ds-radio" name="spec-radio" value="Semantic" checked data-demo-radio />
                      <span>Semantic</span>
                    </label>
                    <label class="app-spec-check-label">
                      <input type="radio" class="ds-radio" name="spec-radio" value="Strict" data-demo-radio />
                      <span>Strict</span>
                    </label>
                    <label class="app-spec-check-label">
                      <input type="radio" class="ds-radio" name="spec-radio" value="Adaptive" data-demo-radio />
                      <span>Adaptive</span>
                    </label>
                  </div>
                </div>

                <div class="app-spec-control-block">
                  <div class="app-spec-toggle-row">
                    <div style="display:flex;align-items:center;gap:10px;">
                      <button type="button" role="switch" class="ds-toggle is-on" aria-checked="true" aria-label="Auto-sync theme" data-demo-toggle="sync"></button>
                      <span style="font-size:13.5px;color:var(--ds-text-secondary);">Auto-sync theme</span>
                      <span class="ds-badge ds-badge-success" data-toggle-status="sync">On</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <button type="button" role="switch" class="ds-toggle" aria-checked="false" aria-label="High contrast" data-demo-toggle="contrast"></button>
                      <span style="font-size:13.5px;color:var(--ds-text-secondary);">High contrast</span>
                      <span class="ds-badge" data-toggle-status="contrast">Off</span>
                    </div>
                  </div>
                </div>

                <label class="app-spec-field">
                  <div class="app-spec-control-head">
                    <span class="app-spec-field-label">Range Slider</span>
                    <span class="ds-badge ds-badge-accent" style="font-family:var(--ds-font-mono);"><span data-range-val>100</span>%</span>
                  </div>
                  <input type="range" class="ds-slider" min="75" max="125" value="100" data-range-input />
                </label>
              </div>

              <div class="ds-card app-spec-panel">
                <h3 class="ds-h3" style="margin:0;">Interactive Tabs</h3>
                <div class="ds-tabs" role="tablist" aria-label="Specimen tabs">
                  <button type="button" class="ds-tab is-active" data-spec-tab="overview" role="tab" aria-selected="true">Overview</button>
                  <button type="button" class="ds-tab" data-spec-tab="tokens" role="tab" aria-selected="false">Tokens</button>
                  <button type="button" class="ds-tab" data-spec-tab="accessibility" role="tab" aria-selected="false">Accessibility</button>
                </div>
                <div class="ds-well" data-spec-tab-panel>
                  <strong>${esc(TAB_PANELS.overview.title)}</strong>
                  <p style="margin:6px 0 0;font-size:14px;color:var(--ds-text-secondary);">${esc(TAB_PANELS.overview.body)}</p>
                </div>
              </div>

              <div class="ds-card app-spec-panel">
                <h3 class="ds-h3" style="margin:0;">Alerts &amp; Feedback</h3>
                <div class="app-spec-alerts">
                  <div class="ds-alert" style="border-left:3px solid var(--ds-info);"><strong>Info:</strong> Theme variables inherit from <code>.ds-stage</code>.</div>
                  <div class="ds-alert" style="border-left:3px solid var(--ds-success);"><strong>Success:</strong> All 15 semantic color tokens resolved.</div>
                  <div class="ds-alert" style="border-left:3px solid var(--ds-warning);"><strong>Warning:</strong> Custom overrides should stay scoped to <code>.ds-stage</code>.</div>
                  <div class="ds-alert" style="border-left:3px solid var(--ds-danger);"><strong>Danger:</strong> Never hardcode hex values inside showcase apps.</div>
                </div>
              </div>
            </div>
          </section>

          <section class="app-spec-section">
            <div class="app-spec-sec-head">
              <h2 class="ds-h2" style="margin:0;">Cards &amp; Surface Hierarchy</h2>
            </div>
            <div class="ds-grid-3">
              <div class="ds-card" style="padding:20px;">
                <span class="ds-badge" style="margin-bottom:10px;">.ds-card</span>
                <h3 class="ds-h3" style="margin:0 0 6px;">Standard Surface</h3>
                <p style="margin:0;font-size:14px;color:var(--ds-text-secondary);">Default container using <code>--ds-surface</code>, standard border width, and subtle elevation.</p>
              </div>
              <div class="ds-card ds-card-featured" style="padding:20px;">
                <span class="ds-badge ds-badge-accent" style="margin-bottom:10px;">.ds-card-featured</span>
                <h3 class="ds-h3" style="margin:0 0 6px;">Featured Elevation</h3>
                <p style="margin:0;font-size:14px;color:var(--ds-text-secondary);">Highlighted tier for primary CTAs, pricing plans, and focal preview panels.</p>
              </div>
              <div class="ds-well" style="padding:20px;">
                <span class="ds-badge" style="margin-bottom:10px;">.ds-well</span>
                <h3 class="ds-h3" style="margin:0 0 6px;">Inset Well</h3>
                <p style="margin:0;font-size:14px;color:var(--ds-text-secondary);">Recessed callout region using <code>--ds-surface-inset</code> for notes and secondary metadata.</p>
              </div>
            </div>
          </section>

          <section class="app-spec-section">
            <div class="app-spec-sec-head">
              <h2 class="ds-h2" style="margin:0;">Design System Metrics Table</h2>
            </div>
            <div class="ds-card" style="overflow-x:auto;">
              <table class="ds-table">
                <thead>
                  <tr>
                    <th>Token Group</th>
                    <th>Variables</th>
                    <th>Contract Target</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Surface &amp; Canvas</td>
                    <td>6</td>
                    <td>Layered elevation separation</td>
                    <td><span class="ds-badge ds-badge-success">Verified</span></td>
                  </tr>
                  <tr>
                    <td>Text Hierarchy</td>
                    <td>5</td>
                    <td>WCAG AA ≥ 4.5:1 contrast</td>
                    <td><span class="ds-badge ds-badge-success">Verified</span></td>
                  </tr>
                  <tr>
                    <td>Brand &amp; Semantic Accents</td>
                    <td>9</td>
                    <td>Accessible hover &amp; focus states</td>
                    <td><span class="ds-badge ds-badge-accent">Active</span></td>
                  </tr>
                  <tr>
                    <td>Typography &amp; Radii</td>
                    <td>15</td>
                    <td>Responsive scale &amp; shape language</td>
                    <td><span class="ds-badge ds-badge-success">Verified</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="app-spec-section">
            <div class="app-spec-sec-head">
              <div>
                <h2 class="ds-h2" style="margin:0;">Raw <code>design.css</code></h2>
                <p style="margin:4px 0 0;font-size:13px;color:var(--ds-text-muted);">
                  ${cssLines} lines • ${cssKb} KB
                </p>
              </div>
              <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-copy-css>Copy CSS</button>
            </div>
            <pre class="ds-code app-spec-raw-box"><code>${esc(cssText)}</code></pre>
          </section>
        </div>
      </div>
    `;

    const resolvedColors = new Map();

    const measureLiveTokens = () => {
      const stageEl = container.closest('.ds-stage') || container;
      const computed = getComputedStyle(stageEl);

      COLOR_TOKENS.forEach(({ token }) => {
        const raw = computed.getPropertyValue(token).trim() || 'unset';
        resolvedColors.set(token, raw);
        const valEl = container.querySelector(`[data-token-val="${CSS.escape(token)}"]`);
        if (valEl) valEl.textContent = raw;
      });

      // Live WCAG Contrast Checker via getComputedStyle on probe elements
      const probe = document.createElement('span');
      probe.style.position = 'absolute';
      probe.style.visibility = 'hidden';
      probe.style.pointerEvents = 'none';
      container.appendChild(probe);

      const resolveTokenRgb = (token) => {
        probe.style.color = '';
        probe.style.color = `var(${token})`;
        return parseRgbString(getComputedStyle(probe).color);
      };

      CONTRAST_PAIRS.forEach((pair) => {
        const fgRgb = resolveTokenRgb(pair.fg);
        const bgRgb = resolveTokenRgb(pair.bg);
        const ratio = contrastRatio(fgRgb, bgRgb);
        const grade = wcagGrade(ratio);

        const ratioEl = container.querySelector(`[data-contrast-ratio="${CSS.escape(pair.key)}"]`);
        const gradeEl = container.querySelector(`[data-contrast-grade="${CSS.escape(pair.key)}"]`);
        if (ratioEl) {
          ratioEl.textContent = ratio != null ? `${ratio.toFixed(1)}:1` : 'n/a';
        }
        if (gradeEl) {
          gradeEl.textContent = grade.label;
          gradeEl.className = `ds-badge ${grade.badgeClass}`.trim();
        }
      });

      probe.remove();

      // Elevation & Radius Specimens
      RADIUS_TOKENS.forEach((r) => {
        const box = container.querySelector(`[data-radius-box="${CSS.escape(r.token)}"]`);
        const valEl = container.querySelector(`[data-radius-val="${CSS.escape(r.token)}"]`);
        if (valEl) {
          const raw = computed.getPropertyValue(r.token).trim();
          const resolved = box ? getComputedStyle(box).borderTopLeftRadius : raw;
          valEl.textContent = raw || resolved || '0px';
        }
      });

      SHADOW_TOKENS.forEach((s) => {
        const box = container.querySelector(`[data-shadow-box="${CSS.escape(s.token)}"]`);
        const valEl = container.querySelector(`[data-shadow-val="${CSS.escape(s.token)}"]`);
        if (valEl) {
          const raw = computed.getPropertyValue(s.token).trim();
          const resolved = box ? getComputedStyle(box).boxShadow : raw;
          const display = raw || resolved || 'none';
          valEl.textContent = display.length > 42 ? `${display.slice(0, 42)}…` : display;
          valEl.title = display;
        }
      });

      TYPE_SPECIMENS.forEach((spec) => {
        const sampleEl = container.querySelector(`[data-type-sample="${CSS.escape(spec.key)}"]`);
        const metaEl = container.querySelector(`[data-type-meta="${CSS.escape(spec.key)}"]`);
        if (sampleEl && metaEl) {
          const cs = getComputedStyle(sampleEl);
          const primaryFont = (cs.fontFamily || '').split(',')[0].replace(/['"]/g, '').trim();
          metaEl.textContent = `${primaryFont} • ${cs.fontSize} / ${cs.fontWeight}`;
        }
      });
    };

    measureLiveTokens();
    rafId = requestAnimationFrame(measureLiveTokens);

    const rangeInput = container.querySelector('[data-range-input]');
    if (rangeInput) {
      rangeInput.addEventListener(
        'input',
        () => {
          const readout = container.querySelector('[data-range-val]');
          if (readout) readout.textContent = rangeInput.value;
        },
        { signal }
      );
    }

    container.addEventListener(
      'keydown',
      (e) => {
        if (e.target && e.target.closest('input, textarea, select')) {
          e.stopPropagation();
        }
      },
      { signal }
    );

    container.addEventListener(
      'change',
      (e) => {
        if (e.target.matches('[data-demo-check]')) {
          const checks = Array.from(container.querySelectorAll('[data-demo-check]'));
          const checked = checks.filter((c) => c.checked).length;
          const badge = container.querySelector('[data-check-count]');
          if (badge) badge.textContent = `${checked} / ${checks.length} selected`;
          return;
        }
        if (e.target.matches('[data-demo-radio]')) {
          const badge = container.querySelector('[data-radio-val]');
          if (badge) badge.textContent = e.target.value;
        }
      },
      { signal }
    );

    container.addEventListener(
      'click',
      async (e) => {
        const swatch = e.target.closest('[data-swatch-token]');
        if (swatch) {
          const token = swatch.dataset.swatchToken;
          const val = resolvedColors.get(token) || token;
          await copyText(val);
          const badge = swatch.querySelector('[data-copied-badge]');
          if (badge) {
            badge.hidden = false;
            setTimeout(() => {
              if (badge.isConnected) badge.hidden = true;
            }, 1200);
          }
          return;
        }

        const copyBtn = e.target.closest('[data-copy-css]');
        if (copyBtn) {
          const original = copyBtn.textContent;
          await copyText(cssText);
          copyBtn.textContent = '✓ Copied CSS';
          setTimeout(() => {
            if (copyBtn.isConnected) copyBtn.textContent = original;
          }, 1400);
          return;
        }

        const actionBtn = e.target.closest('[data-action]');
        if (actionBtn) {
          if (actionBtn.dataset.action === 'inspector') ctx.openInspector?.();
          if (actionBtn.dataset.action === 'random') ctx.randomTheme?.();
          return;
        }

        if (e.target.closest('[data-demo-click]')) {
          buttonClicks += 1;
          const counter = container.querySelector('[data-btn-clicks]');
          if (counter) counter.textContent = `Clicks: ${buttonClicks}`;
          return;
        }

        if (e.target.closest('[data-reset-clicks]')) {
          buttonClicks = 0;
          const counter = container.querySelector('[data-btn-clicks]');
          if (counter) counter.textContent = 'Clicks: 0';
          return;
        }

        const loadBtn = e.target.closest('[data-loading-demo]');
        if (loadBtn) {
          isLoadingDemo = !isLoadingDemo;
          buttonClicks += 1;
          const counter = container.querySelector('[data-btn-clicks]');
          if (counter) counter.textContent = `Clicks: ${buttonClicks}`;
          loadBtn.innerHTML = isLoadingDemo
            ? `<span class="app-spec-spinner" aria-hidden="true"></span> Loading…`
            : 'Loading State';
          return;
        }

        const segBtn = e.target.closest('[data-seg-opt]');
        if (segBtn) {
          activeSegmented = segBtn.dataset.segOpt;
          container.querySelectorAll('[data-seg-opt]').forEach((b) => {
            b.classList.toggle('is-active', b.dataset.segOpt === activeSegmented);
          });
          const readout = container.querySelector('[data-seg-val]');
          if (readout) readout.textContent = activeSegmented;
          return;
        }

        const toggleBtn = e.target.closest('[data-demo-toggle]');
        if (toggleBtn) {
          const key = toggleBtn.dataset.demoToggle;
          const next = toggleBtn.getAttribute('aria-checked') !== 'true';
          toggleBtn.setAttribute('aria-checked', String(next));
          toggleBtn.classList.toggle('is-on', next);
          const statusEl = container.querySelector(`[data-toggle-status="${CSS.escape(key)}"]`);
          if (statusEl) {
            statusEl.textContent = next ? 'On' : 'Off';
            statusEl.className = next ? 'ds-badge ds-badge-success' : 'ds-badge';
          }
          return;
        }

        const tabBtn = e.target.closest('[data-spec-tab]');
        if (tabBtn) {
          activeTab = tabBtn.dataset.specTab;
          container.querySelectorAll('[data-spec-tab]').forEach((b) => {
            const active = b.dataset.specTab === activeTab;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-selected', String(active));
          });
          const panel = container.querySelector('[data-spec-tab-panel]');
          const data = TAB_PANELS[activeTab] || TAB_PANELS.overview;
          if (panel) {
            panel.innerHTML = `
              <strong>${esc(data.title)}</strong>
              <p style="margin:6px 0 0;font-size:14px;color:var(--ds-text-secondary);">${esc(data.body)}</p>
            `;
          }
        }
      },
      { signal }
    );

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      controller.abort();
    };
  },
};
