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
  description: 'Interactive component kitchen sink, live computed color tokens, typography scale, and raw design.css preview.',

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
        .app-spec-check-row {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          font-size: 14px;
        }
        .app-spec-check-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          color: var(--ds-text-secondary);
        }
        .app-spec-range {
          width: 100%;
          accent-color: var(--ds-accent);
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
          .app-spec-gallery-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .app-spec-swatch-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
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
                <h2 class="ds-h2" style="margin:0;">Computed Color Palette</h2>
                <p style="margin:4px 0 0;font-size:13px;color:var(--ds-text-muted);">
                  Live values read from <code>.ds-stage</code> via <code>getComputedStyle</code>. Click any swatch to copy.
                </p>
              </div>
              <span class="ds-badge">${COLOR_TOKENS.length} Semantic Tokens</span>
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
                <h3 class="ds-h3" style="margin:0;">Buttons</h3>
                <div class="app-spec-row">
                  <button type="button" class="ds-btn ds-btn-primary">Primary</button>
                  <button type="button" class="ds-btn ds-btn-secondary">Secondary</button>
                  <button type="button" class="ds-btn ds-btn-ghost">Ghost</button>
                  <button type="button" class="ds-btn ds-btn-danger">Danger</button>
                </div>
                <div class="app-spec-row">
                  <button type="button" class="ds-btn ds-btn-primary ds-btn-sm">Small</button>
                  <button type="button" class="ds-btn ds-btn-secondary" disabled>Disabled</button>
                  <button type="button" class="ds-btn ds-btn-primary" data-loading-demo>Toggle Loading</button>
                </div>

                <h3 class="ds-h3" style="margin:8px 0 0;">Badges &amp; Pills</h3>
                <div class="app-spec-row">
                  <span class="ds-badge">Default</span>
                  <span class="ds-badge ds-badge-accent">Accent</span>
                  <span class="ds-badge ds-badge-success">Success</span>
                  <span class="ds-badge ds-badge-warning">Warning</span>
                  <span class="ds-badge ds-badge-danger">Danger</span>
                </div>
              </div>

              <div class="ds-card app-spec-panel">
                <h3 class="ds-h3" style="margin:0;">Form Controls</h3>
                <div class="app-spec-form-grid">
                  <label class="app-spec-field">
                    <span class="app-spec-field-label">Text Input</span>
                    <input type="text" class="ds-input" placeholder="Enter workspace name" />
                  </label>
                  <label class="app-spec-field">
                    <span class="app-spec-field-label">Focused Preview</span>
                    <input type="text" class="ds-input app-spec-focused-demo" value="Focused state ring" />
                  </label>
                  <label class="app-spec-field">
                    <span class="app-spec-field-label">Select</span>
                    <select class="ds-select">
                      <option>Production (US-East)</option>
                      <option>Staging (EU-Central)</option>
                      <option>Edge Mesh (Global)</option>
                    </select>
                  </label>
                  <label class="app-spec-field">
                    <span class="app-spec-field-label">Density Slider (<span data-range-val>100</span>%)</span>
                    <input type="range" class="app-spec-range" min="75" max="125" value="100" data-range-input />
                  </label>
                </div>

                <label class="app-spec-field">
                  <span class="app-spec-field-label">Textarea</span>
                  <textarea class="ds-textarea" rows="2" placeholder="Write release notes or token annotations..."></textarea>
                </label>

                <div class="app-spec-check-row">
                  <label class="app-spec-check-label">
                    <input type="checkbox" checked style="accent-color:var(--ds-accent);" />
                    <span>Enable tokens</span>
                  </label>
                  <label class="app-spec-check-label">
                    <input type="radio" name="spec-radio" checked style="accent-color:var(--ds-accent);" />
                    <span>Semantic</span>
                  </label>
                  <label class="app-spec-check-label">
                    <input type="radio" name="spec-radio" style="accent-color:var(--ds-accent);" />
                    <span>Strict</span>
                  </label>
                  <label class="app-spec-check-label">
                    <input type="checkbox" class="ds-toggle" checked role="switch" aria-label="Auto-sync theme" />
                    <span>Auto-sync</span>
                  </label>
                </div>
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

        const loadBtn = e.target.closest('[data-loading-demo]');
        if (loadBtn) {
          isLoadingDemo = !isLoadingDemo;
          loadBtn.innerHTML = isLoadingDemo
            ? `<span class="app-spec-spinner" aria-hidden="true"></span> Loading…`
            : 'Toggle Loading';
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
