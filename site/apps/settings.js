// Desktop OS Settings Showcase App
// Uses only --ds-* tokens and .ds-* semantic classes

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function readToken(el, name, fallback = '') {
  const val = getComputedStyle(el).getPropertyValue(name).trim();
  return val || fallback;
}

const PANES = [
  { id: 'appearance', label: 'Appearance', icon: '◐', keywords: 'theme accent density font motion radius chrome' },
  { id: 'network', label: 'Network & Wi-Fi', icon: '⌁', keywords: 'wifi vpn proxy dns ip diagnostics internet' },
  { id: 'notifications', label: 'Notifications', icon: '◉', keywords: 'dnd focus alerts badges mail calendar terminal messages' },
  { id: 'privacy', label: 'Privacy & Security', icon: '◈', keywords: 'filevault passkey touch id firewall telemetry sessions revoke' },
  { id: 'keyboard', label: 'Keyboard & Shortcuts', icon: '⌘', keywords: 'shortcuts keycaps repeat speed smart quotes vim' },
  { id: 'about', label: 'About This System', icon: '◎', keywords: 'hardware os storage update reset danger version' },
];

function createDefaultState() {
  return {
    // Appearance
    themeVariant: 'brand',
    density: 'Default',
    reducedMotion: false,
    translucentChrome: true,
    fontSize: 15,
    accentChoice: 'primary',

    // Network
    wifiEnabled: true,
    vpnEnabled: true,
    proxyEnabled: false,
    dnsProvider: '1.1.1.1 (Cloudflare DoH)',
    diagStatus: 'idle', // idle | running | ok
    diagLatency: '14ms',

    // Notifications
    dndEnabled: false,
    focusFrom: '22:00',
    focusTo: '07:00',
    apps: [
      { id: 'mail', name: 'Mail', desc: 'Banners, sounds, unread badge', enabled: true, badge: 4 },
      { id: 'calendar', name: 'Calendar', desc: 'Upcoming event alerts 10m before', enabled: true, badge: 1 },
      { id: 'terminal', name: 'Terminal', desc: 'Long-running build completion', enabled: true, badge: 0 },
      { id: 'messages', name: 'Messages', desc: 'Direct mentions and threads', enabled: true, badge: 2 },
      { id: 'updates', name: 'System Updates', desc: 'Security patches & OS releases', enabled: false, badge: 1 },
    ],

    // Privacy
    passkeyEnabled: true,
    firewallEnabled: true,
    telemetryCrash: true,
    telemetryUsage: false,
    telemetryBeta: false,
    sessions: [
      { id: 's1', device: 'MacBook Pro 16" (This Device)', location: 'San Francisco, US', active: 'Active now', current: true },
      { id: 's2', device: 'DesignBook Air M4', location: 'New York, US', active: '2 hours ago', current: false },
      { id: 's3', device: 'iPhone 17 Pro', location: 'San Francisco, US', active: 'Yesterday', current: false },
      { id: 's4', device: 'CI Runner — staging-eu', location: 'Frankfurt, DE', active: '3 days ago', current: false },
    ],

    // Keyboard
    keyRepeat: 75,
    smartQuotes: false,
    vimMode: true,

    // About
    updateState: 'idle', // idle | checking | latest
  };
}

export default {
  id: 'settings',
  label: 'OS Settings',
  description: 'Desktop operating system preferences app with 6 interactive panes, toggles, sliders, diagnostics, and live preview.',

  mount(container, ctx = {}) {
    const theme = ctx.theme || {};
    const themeName = theme.name || theme.slug || 'Design AI';
    const themeSlug = theme.slug || 'default';
    const stageHost = container.closest('.ds-stage') || container;

    let state = createDefaultState();
    let activePane = 'appearance';
    let navHistory = ['appearance'];
    let navIndex = 0;
    let searchQuery = '';
    let toastTimer = null;
    const timers = new Set();

    function showToast(msg) {
      const toastEl = container.querySelector('[data-toast]');
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toastEl.classList.remove('is-visible');
      }, 2000);
    }

    function navigateTo(paneId, pushHistory = true) {
      if (!PANES.some((p) => p.id === paneId)) return;
      activePane = paneId;
      if (pushHistory) {
        navHistory = navHistory.slice(0, navIndex + 1);
        if (navHistory[navHistory.length - 1] !== paneId) {
          navHistory.push(paneId);
          navIndex = navHistory.length - 1;
        }
      }
      renderAll();
    }

    function renderToggle(key, checked, extraAttr = '') {
      return `
        <button
          type="button"
          role="switch"
          aria-checked="${checked}"
          class="ds-toggle app-set-toggle ${checked ? 'is-on' : ''}"
          data-toggle="${esc(key)}"
          ${extraAttr}
        >
          <span class="app-set-toggle-knob"></span>
        </button>
      `;
    }

    function renderPaneContent() {
      const radiusLg = readToken(stageHost, '--ds-radius-lg', '16px');
      const radiusBtn = readToken(stageHost, '--ds-radius-btn', '8px');
      const modeVal = theme.mode || readToken(stageHost, '--ds-mode', 'light');

      if (activePane === 'appearance') {
        const densityPad = state.density === 'Compact' ? '8px 12px' : state.density === 'Comfortable' ? '16px 20px' : '12px 16px';
        return `
          <div class="app-set-pane-head">
            <h2 class="app-set-h2">Appearance</h2>
            <p class="app-set-sub">Customize how DesignOS renders windows, density, and typography under <strong>${esc(themeName)}</strong>.</p>
          </div>

          <div class="ds-card app-set-section">
            <div class="app-set-section-title">Theme Style</div>
            <div class="app-set-theme-cards">
              ${[
                { id: 'brand', title: themeName, sub: `${modeVal} • active system` },
                { id: 'elevated', title: 'High Contrast', sub: 'sharper borders' },
                { id: 'auto', title: 'Auto Sync', sub: 'follows OS schedule' },
              ].map((card) => `
                <button type="button" class="app-set-theme-card ${state.themeVariant === card.id ? 'is-selected' : ''}" data-theme-variant="${card.id}">
                  <div class="app-set-mini-win">
                    <div class="app-set-mini-bar">
                      <span></span><span></span><span></span>
                    </div>
                    <div class="app-set-mini-body">
                      <div class="app-set-mini-pill"></div>
                      <div class="app-set-mini-line"></div>
                      <div class="app-set-mini-line short"></div>
                    </div>
                  </div>
                  <div class="app-set-theme-card-name">${esc(card.title)}</div>
                  <div class="app-set-muted-xs">${esc(card.sub)}</div>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="ds-card app-set-section">
            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">Accent Palette</div>
                <div class="app-set-row-desc">Live semantic brand accents from <code>design-md/${esc(themeSlug)}/design.css</code></div>
              </div>
              <div class="app-set-swatches">
                ${[
                  { id: 'primary', tok: '--ds-accent', label: 'Primary Accent' },
                  { id: 'secondary', tok: '--ds-accent-secondary', label: 'Secondary' },
                  { id: 'success', tok: '--ds-success', label: 'Success' },
                  { id: 'warning', tok: '--ds-warning', label: 'Warning' },
                  { id: 'info', tok: '--ds-info', label: 'Info' },
                ].map((sw) => `
                  <button
                    type="button"
                    class="app-set-swatch ${state.accentChoice === sw.id ? 'is-active' : ''}"
                    data-accent-choice="${sw.id}"
                    title="${sw.label} (${sw.tok})"
                    style="background: var(${sw.tok});"
                  ></button>
                `).join('')}
              </div>
            </div>

            <div class="app-set-divider"></div>

            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">UI Density</div>
                <div class="app-set-row-desc">Adjust spacing rhythm across lists, tables, and chrome</div>
              </div>
              <div class="app-set-segmented" role="group" aria-label="UI Density">
                ${['Compact', 'Default', 'Comfortable'].map((d) => `
                  <button type="button" class="app-set-seg-btn ${state.density === d ? 'is-active' : ''}" data-density="${d}">${d}</button>
                `).join('')}
              </div>
            </div>

            <div class="app-set-divider"></div>

            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">Interface Font Size (<span data-font-readout>${state.fontSize}px</span>)</div>
                <div class="app-set-row-desc">Updates live preview card below</div>
              </div>
              <div class="app-set-slider-wrap">
                <span class="app-set-muted-xs">12px</span>
                <input type="range" class="ds-slider app-set-slider" min="12" max="20" step="1" value="${state.fontSize}" data-slider="fontSize" aria-label="Interface font size" />
                <span class="app-set-muted-xs">20px</span>
              </div>
            </div>

            <div class="app-set-live-preview" style="padding: ${densityPad}; font-size: ${state.fontSize}px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <strong>Live Typography &amp; Density Preview</strong>
                <span class="ds-badge ds-badge-accent">${esc(state.density)} • ${state.fontSize}px</span>
              </div>
              <p style="margin:6px 0 0;color:var(--ds-text-secondary);">
                The quick brown fox jumps over the lazy dog — rendered in ${esc(themeName)}'s type scale and spacing tokens.
              </p>
            </div>
          </div>

          <div class="ds-card app-set-section">
            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">Reduce Motion</div>
                <div class="app-set-row-desc">Minimize spring transitions and window animations</div>
              </div>
              ${renderToggle('reducedMotion', state.reducedMotion)}
            </div>
            <div class="app-set-divider"></div>
            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">Translucent Window Chrome</div>
                <div class="app-set-row-desc">Subtle backdrop blending behind sidebars and toolbars</div>
              </div>
              ${renderToggle('translucentChrome', state.translucentChrome)}
            </div>
            <div class="app-set-divider"></div>
            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">Window Corner Style</div>
                <div class="app-set-row-desc">Inherited from active design system shape language</div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <span class="ds-badge">Window: ${esc(radiusLg)}</span>
                <span class="ds-badge">Buttons: ${esc(radiusBtn)}</span>
              </div>
            </div>
          </div>
        `;
      }

      if (activePane === 'network') {
        return `
          <div class="app-set-pane-head">
            <h2 class="app-set-h2">Network &amp; Wi-Fi</h2>
            <p class="app-set-sub">Manage wireless connections, encrypted DNS, VPN tunnels, and link diagnostics.</p>
          </div>

          <div class="ds-card app-set-section">
            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">Wi-Fi</div>
                <div class="app-set-row-desc">${state.wifiEnabled ? 'Connected to Studio-5GHz-Pro' : 'Wireless adapter disabled'}</div>
              </div>
              ${renderToggle('wifiEnabled', state.wifiEnabled)}
            </div>

            ${state.wifiEnabled ? `
              <div class="app-set-divider"></div>
              <div class="app-set-net-card">
                <div style="display:flex;align-items:center;gap:12px;">
                  <div class="app-set-signal" aria-label="Strong Wi-Fi signal">
                    <span class="bar b1"></span>
                    <span class="bar b2"></span>
                    <span class="bar b3"></span>
                    <span class="bar b4"></span>
                  </div>
                  <div>
                    <div class="app-set-row-label">Studio-5GHz-Pro <span class="ds-badge ds-badge-success" style="margin-left:6px;">Connected</span></div>
                    <div class="app-set-row-desc ds-mono">IP 192.168.1.42 • Router 192.168.1.1 • WPA3-Enterprise • 866 Mbps</div>
                  </div>
                </div>
                <button type="button" class="ds-btn ds-btn-secondary" data-run-diag ${state.diagStatus === 'running' ? 'disabled' : ''}>
                  ${state.diagStatus === 'running' ? 'Running Diagnostics...' : 'Run Diagnostics'}
                </button>
              </div>
              ${state.diagStatus === 'ok' ? `
                <div class="app-set-diag-result">
                  <span class="ds-badge ds-badge-success">All Checks Passed</span>
                  <span class="ds-mono">DNS: 4ms • Gateway: 1.2ms • Edge RTT: ${esc(state.diagLatency)} • 0% packet loss</span>
                </div>
              ` : ''}
            ` : ''}
          </div>

          <div class="ds-card app-set-section">
            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">WireGuard VPN</div>
                <div class="app-set-row-desc">${state.vpnEnabled ? 'Tunnel active — us-west-2.design-ai.net' : 'Disconnected'}</div>
              </div>
              ${renderToggle('vpnEnabled', state.vpnEnabled)}
            </div>
            <div class="app-set-divider"></div>
            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">HTTP / SOCKS5 Proxy</div>
                <div class="app-set-row-desc">Route local dev traffic through corporate proxy</div>
              </div>
              ${renderToggle('proxyEnabled', state.proxyEnabled)}
            </div>
            <div class="app-set-divider"></div>
            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">Encrypted DNS Resolver</div>
                <div class="app-set-row-desc">DNS-over-HTTPS provider for all interfaces</div>
              </div>
              <select class="ds-select app-set-select" data-select="dnsProvider" aria-label="DNS Resolver">
                ${[
                  '1.1.1.1 (Cloudflare DoH)',
                  '8.8.8.8 (Google Public DNS)',
                  '9.9.9.9 (Quad9 Security)',
                  'Automatic (DHCP)',
                ].map((opt) => `<option value="${esc(opt)}" ${state.dnsProvider === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
              </select>
            </div>
          </div>
        `;
      }

      if (activePane === 'notifications') {
        return `
          <div class="app-set-pane-head">
            <h2 class="app-set-h2">Notifications</h2>
            <p class="app-set-sub">Control Do Not Disturb schedules and per-application alert permissions.</p>
          </div>

          <div class="ds-card app-set-section">
            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">Do Not Disturb</div>
                <div class="app-set-row-desc">${state.dndEnabled ? 'All banners and sounds are currently silenced' : 'Allow notifications according to app rules below'}</div>
              </div>
              ${renderToggle('dndEnabled', state.dndEnabled)}
            </div>
            <div class="app-set-divider"></div>
            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">Focus Schedule</div>
                <div class="app-set-row-desc">Automatically silence non-urgent alerts overnight</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <select class="ds-select app-set-select-sm" data-select="focusFrom" aria-label="Focus start time">
                  ${['20:00', '21:00', '22:00', '23:00', '00:00'].map((t) => `<option value="${t}" ${state.focusFrom === t ? 'selected' : ''}>${t}</option>`).join('')}
                </select>
                <span class="app-set-muted-xs">to</span>
                <select class="ds-select app-set-select-sm" data-select="focusTo" aria-label="Focus end time">
                  ${['06:00', '07:00', '08:00', '09:00'].map((t) => `<option value="${t}" ${state.focusTo === t ? 'selected' : ''}>${t}</option>`).join('')}
                </select>
              </div>
            </div>
          </div>

          <div class="ds-card app-set-section">
            <div class="app-set-section-title">Application Alerts</div>
            ${state.apps.map((app, i) => `
              ${i > 0 ? '<div class="app-set-divider"></div>' : ''}
              <div class="app-set-row" style="${state.dndEnabled ? 'opacity:0.65;' : ''}">
                <div style="display:flex;align-items:center;gap:10px;">
                  <div class="app-set-app-icon">${esc(app.name[0])}</div>
                  <div>
                    <div class="app-set-row-label">
                      ${esc(app.name)}
                      ${app.enabled && app.badge > 0 ? `<span class="ds-badge ds-badge-accent" style="margin-left:6px;">${app.badge}</span>` : ''}
                    </div>
                    <div class="app-set-row-desc">${esc(app.desc)}</div>
                  </div>
                </div>
                ${renderToggle(`app:${app.id}`, app.enabled)}
              </div>
            `).join('')}
          </div>
        `;
      }

      if (activePane === 'privacy') {
        return `
          <div class="app-set-pane-head">
            <h2 class="app-set-h2">Privacy &amp; Security</h2>
            <p class="app-set-sub">Disk encryption, hardware passkeys, firewall protection, and active device sessions.</p>
          </div>

          <div class="ds-card app-set-section">
            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">FileVault Disk Encryption</div>
                <div class="app-set-row-desc">AES-XTS-256 hardware-accelerated volume encryption</div>
              </div>
              <span class="ds-badge ds-badge-success">Encrypted &amp; Active</span>
            </div>
            <div class="app-set-divider"></div>
            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">Passkey &amp; Touch ID</div>
                <div class="app-set-row-desc">Use biometric hardware key for sudo, passwords, and SSH</div>
              </div>
              ${renderToggle('passkeyEnabled', state.passkeyEnabled)}
            </div>
            <div class="app-set-divider"></div>
            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">Application Firewall</div>
                <div class="app-set-row-desc">Block unsigned incoming network connections</div>
              </div>
              ${renderToggle('firewallEnabled', state.firewallEnabled)}
            </div>
          </div>

          <div class="ds-card app-set-section">
            <div class="app-set-section-title">Diagnostics &amp; Telemetry</div>
            <label class="app-set-check">
              <input type="checkbox" data-check="telemetryCrash" ${state.telemetryCrash ? 'checked' : ''} />
              <span>Share anonymized crash reports with system engineers</span>
            </label>
            <label class="app-set-check">
              <input type="checkbox" data-check="telemetryUsage" ${state.telemetryUsage ? 'checked' : ''} />
              <span>Share app launch latency &amp; performance telemetry</span>
            </label>
            <label class="app-set-check">
              <input type="checkbox" data-check="telemetryBeta" ${state.telemetryBeta ? 'checked' : ''} />
              <span>Opt in to developer preview token diagnostics</span>
            </label>
          </div>

          <div class="ds-card app-set-section">
            <div class="app-set-section-title">Active Sessions (${state.sessions.length})</div>
            <div style="overflow-x:auto;">
              <table class="ds-table app-set-table">
                <thead>
                  <tr>
                    <th>Device</th>
                    <th>Location</th>
                    <th>Last Active</th>
                    <th style="text-align:right;">Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${state.sessions.map((s) => `
                    <tr>
                      <td><strong>${esc(s.device)}</strong></td>
                      <td>${esc(s.location)}</td>
                      <td>${s.current ? `<span class="ds-badge ds-badge-success">${esc(s.active)}</span>` : esc(s.active)}</td>
                      <td style="text-align:right;">
                        ${s.current
                          ? '<span class="app-set-muted-xs">Current</span>'
                          : `<button type="button" class="ds-btn ds-btn-ghost app-set-btn-sm" data-revoke="${esc(s.id)}">Revoke</button>`}
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      }

      if (activePane === 'keyboard') {
        const shortcuts = [
          { action: 'Quick Theme Switcher', keys: ['⌘', 'K'], scope: 'Studio' },
          { action: 'Random Company Theme', keys: ['R'], scope: 'Studio' },
          { action: 'Switch Showcase App (1–6)', keys: ['1', '–', '6'], scope: 'Global' },
          { action: 'Toggle CSS Token Inspector', keys: ['⌘', 'I'], scope: 'Studio' },
          { action: 'Command Palette / Spotlight', keys: ['⌘', 'Space'], scope: 'System' },
          { action: 'Clear Terminal Buffer', keys: ['Ctrl', 'L'], scope: 'Terminal' },
        ];
        return `
          <div class="app-set-pane-head">
            <h2 class="app-set-h2">Keyboard &amp; Shortcuts</h2>
            <p class="app-set-sub">Configure key repeat cadence, typing ergonomics, and global shortcut bindings.</p>
          </div>

          <div class="ds-card app-set-section">
            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">Key Repeat Rate (${state.keyRepeat}%)</div>
                <div class="app-set-row-desc">Controls how fast held keys repeat in editors and terminals</div>
              </div>
              <div class="app-set-slider-wrap">
                <span class="app-set-muted-xs">Slow</span>
                <input type="range" class="ds-slider app-set-slider" min="15" max="100" step="5" value="${state.keyRepeat}" data-slider="keyRepeat" aria-label="Key repeat rate" />
                <span class="app-set-muted-xs">Fast</span>
              </div>
            </div>
            <div class="app-set-divider"></div>
            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">Smart Quotes &amp; Dashes</div>
                <div class="app-set-row-desc">Automatically convert straight quotes in rich text fields</div>
              </div>
              ${renderToggle('smartQuotes', state.smartQuotes)}
            </div>
            <div class="app-set-divider"></div>
            <div class="app-set-row">
              <div>
                <div class="app-set-row-label">System-wide Vim Navigation</div>
                <div class="app-set-row-desc">Enable <span class="ds-kbd app-set-kbd">j</span> / <span class="ds-kbd app-set-kbd">k</span> list navigation across native panels</div>
              </div>
              ${renderToggle('vimMode', state.vimMode)}
            </div>
          </div>

          <div class="ds-card app-set-section">
            <div class="app-set-section-title">Shortcut Reference</div>
            <div style="overflow-x:auto;">
              <table class="ds-table app-set-table">
                <thead>
                  <tr>
                    <th>Action</th>
                    <th>Scope</th>
                    <th style="text-align:right;">Shortcut</th>
                  </tr>
                </thead>
                <tbody>
                  ${shortcuts.map((sc) => `
                    <tr>
                      <td>${esc(sc.action)}</td>
                      <td><span class="ds-badge">${esc(sc.scope)}</span></td>
                      <td style="text-align:right;">
                        ${sc.keys.map((k) => `<kbd class="ds-kbd app-set-kbd">${esc(k)}</kbd>`).join(' ')}
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      }

      // About This System
      return `
        <div class="app-set-pane-head">
          <h2 class="app-set-h2">About This System</h2>
          <p class="app-set-sub">Hardware specifications, storage allocation, and OS build details.</p>
        </div>

        <div class="ds-card ds-card-featured app-set-section app-set-about-hero">
          <div class="app-set-os-badge">OS 15</div>
          <div style="flex:1;min-width:200px;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:19px;">DesignOS 15 — ${esc(themeName)} Edition</h3>
              <span class="ds-badge ds-badge-accent">Build 26D41</span>
            </div>
            <p class="app-set-row-desc" style="margin:6px 0 12px;">
              Neural Studio Workstation • 16-Core Silicon • 64 GB Unified Memory • Active Token Pack: <code>${esc(themeSlug)}</code>
            </p>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <button type="button" class="ds-btn ds-btn-primary" data-check-update ${state.updateState === 'checking' ? 'disabled' : ''}>
                ${state.updateState === 'checking' ? 'Checking for Updates...' : 'Check for Software Updates'}
              </button>
              ${state.updateState === 'latest' ? '<span class="ds-badge ds-badge-success">✓ DesignOS 15.4 is up to date</span>' : ''}
            </div>
          </div>
        </div>

        <div class="ds-card app-set-section">
          <div class="app-set-section-title">Storage — 642 GB of 1 TB Used</div>
          <div class="app-set-storage-list">
            ${[
              { label: 'Design Systems & Assets', used: '284 GB', pct: 64 },
              { label: 'Developer Toolchains & Containers', used: '218 GB', pct: 48 },
              { label: 'System & Cached Frameworks', used: '140 GB', pct: 30 },
            ].map((st) => `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px;">
                  <span>${esc(st.label)}</span>
                  <span class="ds-mono app-set-muted-xs">${esc(st.used)}</span>
                </div>
                <div class="ds-progress app-set-progress">
                  <div class="app-set-progress-fill" style="width:${st.pct}%;"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="ds-card app-set-section app-set-danger-card">
          <div class="app-set-row">
            <div>
              <div class="app-set-row-label" style="color:var(--ds-danger);">Danger Zone — Reset Preferences</div>
              <div class="app-set-row-desc">Restore all appearance, network, notification, and keyboard settings to factory defaults.</div>
            </div>
            <button type="button" class="ds-btn ds-btn-danger" data-reset-prefs>Reset Preferences</button>
          </div>
        </div>
      `;
    }

    function renderAll() {
      const q = searchQuery.trim().toLowerCase();
      const filteredPanes = q
        ? PANES.filter((p) => p.label.toLowerCase().includes(q) || p.keywords.includes(q))
        : PANES;

      const sidebarListEl = container.querySelector('[data-sidebar-list]');
      const contentEl = container.querySelector('[data-pane-content]');
      const backBtn = container.querySelector('[data-nav-back]');
      const fwdBtn = container.querySelector('[data-nav-fwd]');

      if (sidebarListEl) {
        sidebarListEl.innerHTML = filteredPanes.length
          ? filteredPanes.map((p) => `
              <button
                type="button"
                class="ds-sidebar-item app-set-nav-item ${activePane === p.id ? 'is-active' : ''}"
                data-pane-id="${p.id}"
              >
                <span class="app-set-nav-icon" aria-hidden="true">${p.icon}</span>
                <span>${esc(p.label)}</span>
              </button>
            `).join('')
          : `<div class="app-set-muted-xs" style="padding:10px 12px;">No settings match "${esc(searchQuery)}".</div>`;
      }

      if (contentEl) {
        contentEl.innerHTML = renderPaneContent();
      }
      if (backBtn) backBtn.disabled = navIndex <= 0;
      if (fwdBtn) fwdBtn.disabled = navIndex >= navHistory.length - 1;
    }

    container.innerHTML = `
      <style>
        .app-set-stage {
          padding: calc(20px * var(--ds-density, 1));
        }
        .app-set-window {
          background: var(--ds-surface);
          color: var(--ds-text);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          border-radius: var(--ds-radius-lg);
          box-shadow: var(--ds-shadow-lg);
          overflow: hidden;
          font-family: var(--ds-font-sans);
          font-size: var(--ds-body-size, 15px);
          position: relative;
        }
        .app-set-titlebar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          padding: 12px 16px;
          background: var(--ds-bg-subtle);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
        }
        .app-set-titlebar-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .app-set-dots {
          display: inline-flex;
          gap: 7px;
        }
        .app-set-dot {
          width: 11px;
          height: 11px;
          border-radius: var(--ds-radius-pill);
          display: inline-block;
        }
        .app-set-nav-btns {
          display: inline-flex;
          gap: 4px;
        }
        .app-set-icon-btn {
          appearance: none;
          width: 28px;
          height: 28px;
          border-radius: var(--ds-radius-sm);
          border: 1px solid var(--ds-border);
          background: var(--ds-surface);
          color: var(--ds-text);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
        }
        .app-set-icon-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        .app-set-icon-btn:not(:disabled):hover {
          background: var(--ds-surface-hover);
        }
        .app-set-titlebar-right {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .app-set-search {
          width: 210px;
          max-width: 100%;
          padding: 6px 10px;
          font-size: 13px;
          background: var(--ds-surface);
          color: var(--ds-text);
          border: 1px solid var(--ds-border-strong);
          border-radius: var(--ds-radius-input);
        }
        .app-set-profile-chip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 4px 10px 4px 5px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-surface);
          border: 1px solid var(--ds-border);
          font-size: 12.5px;
          font-weight: 600;
        }
        .app-set-avatar {
          width: 24px;
          height: 24px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-accent);
          color: var(--ds-text-on-accent);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 700;
        }
        .app-set-layout {
          display: grid;
          grid-template-columns: 248px minmax(0, 1fr);
          min-height: 560px;
        }
        @media (max-width: 780px) {
          .app-set-layout {
            grid-template-columns: 1fr;
          }
        }
        .app-set-sidebar {
          border-right: var(--ds-border-width, 1px) solid var(--ds-border);
          padding: calc(14px * var(--ds-density, 1)) calc(12px * var(--ds-density, 1));
          display: flex;
          flex-direction: column;
          gap: calc(12px * var(--ds-density, 1));
        }
        @media (max-width: 780px) {
          .app-set-sidebar {
            border-right: none;
            border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          }
        }
        .app-set-profile-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px;
          border-radius: var(--ds-radius-md);
          background: var(--ds-surface-hover);
          border: 1px solid var(--ds-border);
          color: var(--ds-text);
        }
        .app-set-nav-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .app-set-nav-item {
          width: 100%;
          text-align: left;
          appearance: none;
          border: 1px solid transparent;
          background: transparent;
          color: var(--ds-text-secondary);
          font-family: var(--ds-font-sans);
          font-size: 13.5px;
          font-weight: 500;
          padding: 9px 11px;
          border-radius: var(--ds-radius-md);
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: background 120ms ease, color 120ms ease;
        }
        .app-set-nav-item:hover {
          background: var(--ds-surface-hover);
          color: var(--ds-text);
        }
        .app-set-nav-item.is-active {
          background: var(--ds-accent-soft);
          color: var(--ds-accent);
          font-weight: 600;
          border-color: color-mix(in srgb, var(--ds-accent) 28%, transparent);
        }
        .app-set-nav-icon {
          width: 20px;
          text-align: center;
          font-size: 14px;
        }
        .app-set-main {
          padding: 22px 24px 28px;
          background: var(--ds-bg);
          display: flex;
          flex-direction: column;
          gap: 16px;
          min-width: 0;
        }
        .app-set-pane-head {
          margin-bottom: 2px;
        }
        .app-set-h2 {
          margin: 0 0 4px;
          font-family: var(--ds-font-display);
          font-weight: var(--ds-heading-weight, 700);
          letter-spacing: var(--ds-heading-tracking, -0.02em);
          font-size: 22px;
          color: var(--ds-text);
        }
        .app-set-sub {
          margin: 0;
          font-size: 13.5px;
          color: var(--ds-text-muted);
        }
        .app-set-section {
          padding: 16px 18px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .app-set-section-title {
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: var(--ds-label-tracking, 0.04em);
          color: var(--ds-text-muted);
        }
        .app-set-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }
        .app-set-row-label {
          font-weight: 600;
          font-size: 14px;
          color: var(--ds-text);
        }
        .app-set-row-desc {
          font-size: 12.5px;
          color: var(--ds-text-muted);
          margin-top: 2px;
        }
        .app-set-muted-xs {
          font-size: 12px;
          color: var(--ds-text-muted);
        }
        .app-set-divider {
          height: 1px;
          background: var(--ds-border);
          width: 100%;
        }
        .app-set-theme-cards {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }
        @media (max-width: 580px) {
          .app-set-theme-cards {
            grid-template-columns: 1fr;
          }
        }
        .app-set-theme-card {
          appearance: none;
          text-align: left;
          padding: 10px;
          border-radius: var(--ds-radius-md);
          border: 2px solid var(--ds-border);
          background: var(--ds-bg-subtle);
          color: var(--ds-text);
          cursor: pointer;
          transition: border-color 140ms ease, transform 120ms ease;
        }
        .app-set-theme-card.is-selected {
          border-color: var(--ds-accent);
          background: var(--ds-surface);
        }
        .app-set-mini-win {
          border-radius: var(--ds-radius-sm);
          border: 1px solid var(--ds-border);
          background: var(--ds-surface);
          overflow: hidden;
          margin-bottom: 8px;
        }
        .app-set-mini-bar {
          display: flex;
          gap: 4px;
          padding: 5px 7px;
          background: var(--ds-surface-inset);
          border-bottom: 1px solid var(--ds-border);
        }
        .app-set-mini-bar span {
          width: 6px;
          height: 6px;
          border-radius: 99px;
          background: var(--ds-border-strong);
        }
        .app-set-mini-body {
          padding: 8px;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .app-set-mini-pill {
          width: 34px;
          height: 8px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-accent);
        }
        .app-set-mini-line {
          height: 5px;
          border-radius: 3px;
          background: var(--ds-border);
          width: 90%;
        }
        .app-set-mini-line.short {
          width: 55%;
        }
        .app-set-theme-card-name {
          font-size: 13px;
          font-weight: 600;
        }
        .app-set-swatches {
          display: inline-flex;
          gap: 8px;
          align-items: center;
        }
        .app-set-swatch {
          width: 24px;
          height: 24px;
          border-radius: var(--ds-radius-pill);
          border: 2px solid transparent;
          cursor: pointer;
          box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.12);
        }
        .app-set-swatch.is-active {
          box-shadow: 0 0 0 2px var(--ds-surface), 0 0 0 4px var(--ds-accent);
        }
        .app-set-segmented {
          display: inline-flex;
          padding: 3px;
          border-radius: var(--ds-radius-md);
          background: var(--ds-surface-inset);
          border: 1px solid var(--ds-border);
          gap: 2px;
        }
        .app-set-seg-btn {
          appearance: none;
          border: none;
          background: transparent;
          color: var(--ds-text-secondary);
          font-family: var(--ds-font-sans);
          font-size: 12.5px;
          font-weight: 600;
          padding: 5px 11px;
          border-radius: var(--ds-radius-sm);
          cursor: pointer;
        }
        .app-set-seg-btn.is-active {
          background: var(--ds-surface);
          color: var(--ds-text);
          box-shadow: var(--ds-shadow-sm);
        }
        .app-set-slider-wrap {
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .app-set-slider {
          width: 150px;
          accent-color: var(--ds-accent);
          cursor: pointer;
        }
        .app-set-live-preview {
          border-radius: var(--ds-radius-md);
          background: var(--ds-bg-subtle);
          border: 1px dashed var(--ds-border-strong);
          transition: padding 140ms ease, font-size 120ms ease;
        }
        .app-set-toggle {
          position: relative;
          width: 44px;
          height: 24px;
          border-radius: var(--ds-toggle-radius, var(--ds-radius-pill));
          border: 1px solid var(--ds-border-strong);
          background: var(--ds-surface-inset);
          padding: 2px;
          cursor: pointer;
          transition: background 150ms ease, border-color 150ms ease;
          flex-shrink: 0;
        }
        .app-set-toggle.is-on {
          background: var(--ds-accent);
          border-color: var(--ds-accent);
        }
        .app-set-toggle-knob {
          display: block;
          width: 18px;
          height: 18px;
          border-radius: var(--ds-toggle-radius, var(--ds-radius-pill));
          background: var(--ds-surface);
          box-shadow: var(--ds-shadow-sm);
          transform: translateX(0);
          transition: transform 150ms ease;
        }
        .app-set-toggle.is-on .app-set-toggle-knob {
          transform: translateX(20px);
          background: var(--ds-text-on-accent);
        }
        .app-set-net-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          flex-wrap: wrap;
          padding: 12px 14px;
          border-radius: var(--ds-radius-md);
          background: var(--ds-bg-subtle);
          border: 1px solid var(--ds-border);
        }
        .app-set-signal {
          display: inline-flex;
          align-items: flex-end;
          gap: 3px;
          height: 20px;
        }
        .app-set-signal .bar {
          width: 4px;
          border-radius: 2px;
          background: var(--ds-success);
        }
        .app-set-signal .b1 { height: 6px; }
        .app-set-signal .b2 { height: 10px; }
        .app-set-signal .b3 { height: 15px; }
        .app-set-signal .b4 { height: 20px; }
        .app-set-diag-result {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          padding: 10px 12px;
          border-radius: var(--ds-radius-sm);
          background: var(--ds-surface-inset);
          font-size: 12.5px;
        }
        .app-set-select {
          min-width: 220px;
          padding: 7px 10px;
          font-size: 13px;
        }
        .app-set-select-sm {
          min-width: 92px;
          padding: 6px 8px;
          font-size: 13px;
        }
        .app-set-app-icon {
          width: 34px;
          height: 34px;
          border-radius: var(--ds-radius-sm);
          background: var(--ds-accent-soft);
          color: var(--ds-accent);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 14px;
          flex-shrink: 0;
        }
        .app-set-check {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13.5px;
          cursor: pointer;
          color: var(--ds-text-secondary);
        }
        .app-set-check input {
          accent-color: var(--ds-accent);
          width: 16px;
          height: 16px;
        }
        .app-set-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
        }
        .app-set-table th,
        .app-set-table td {
          padding: 9px 10px;
          text-align: left;
          border-bottom: 1px solid var(--ds-border);
        }
        .app-set-btn-sm {
          height: auto;
          padding: 4px 10px;
          font-size: 12px;
        }
        .app-set-kbd {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 24px;
          padding: 2px 7px;
          font-family: var(--ds-font-mono);
          font-size: 11.5px;
          font-weight: 600;
          background: var(--ds-surface-inset);
          color: var(--ds-text);
          border: 1px solid var(--ds-border-strong);
          border-radius: var(--ds-radius-sm);
          box-shadow: 0 1px 0 var(--ds-border-strong);
        }
        .app-set-about-hero {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 18px;
          flex-wrap: wrap;
        }
        .app-set-os-badge {
          width: 68px;
          height: 68px;
          border-radius: var(--ds-radius-lg);
          background: var(--ds-accent-gradient, var(--ds-accent));
          color: var(--ds-text-on-accent);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: var(--ds-font-display);
          font-weight: 800;
          font-size: 20px;
          flex-shrink: 0;
          box-shadow: var(--ds-shadow-md);
        }
        .app-set-storage-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .app-set-progress {
          height: 8px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-surface-inset);
          overflow: hidden;
        }
        .app-set-progress-fill {
          height: 100%;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-accent);
        }
        .app-set-danger-card {
          border-color: color-mix(in srgb, var(--ds-danger) 40%, var(--ds-border));
        }
        .app-set-toast {
          position: absolute;
          right: 18px;
          bottom: 16px;
          padding: 8px 14px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-text);
          color: var(--ds-text-inverse);
          font-size: 12.5px;
          font-weight: 600;
          box-shadow: var(--ds-shadow-md);
          opacity: 0;
          transform: translateY(8px);
          pointer-events: none;
          transition: opacity 160ms ease, transform 160ms ease;
        }
        .app-set-toast.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      </style>

      <div class="app-set-stage">
        <div class="ds-window app-set-window">
        <div class="app-set-titlebar">
          <div class="app-set-titlebar-left">
            <div class="app-set-dots" aria-hidden="true">
              <span class="app-set-dot" style="background: var(--ds-danger);"></span>
              <span class="app-set-dot" style="background: var(--ds-warning);"></span>
              <span class="app-set-dot" style="background: var(--ds-success);"></span>
            </div>
            <div class="app-set-nav-btns">
              <button type="button" class="app-set-icon-btn" data-nav-back title="Back" aria-label="Back">‹</button>
              <button type="button" class="app-set-icon-btn" data-nav-fwd title="Forward" aria-label="Forward">›</button>
            </div>
            <strong style="font-size:14px;">System Settings</strong>
          </div>
          <div class="app-set-titlebar-right">
            <input
              type="search"
              class="ds-input app-set-search"
              data-settings-search
              placeholder="Search settings..."
              aria-label="Search settings"
            />
            <div class="app-set-profile-chip">
              <span class="app-set-avatar">AR</span>
              <span>Alex Rivera • Pro</span>
            </div>
          </div>
        </div>

        <div class="app-set-layout">
          <aside class="ds-sidebar app-set-sidebar">
            <div class="app-set-profile-card">
              <span class="app-set-avatar" style="width:36px;height:36px;font-size:13px;">AR</span>
              <div style="min-width:0;">
                <div style="font-weight:700;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Alex Rivera</div>
                <div class="app-set-muted-xs">DesignOS ID • Cloud Sync</div>
              </div>
            </div>
            <nav class="app-set-nav-list" data-sidebar-list aria-label="Settings panes"></nav>
          </aside>

          <main class="app-set-main" data-pane-content></main>
        </div>

        <div class="app-set-toast" data-toast role="status" aria-live="polite"></div>
        </div>
      </div>
    `;

    const searchInput = container.querySelector('[data-settings-search]');
    searchInput.addEventListener('keydown', (e) => e.stopPropagation());
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderAll();
    });

    container.addEventListener('click', (e) => {
      const paneBtn = e.target.closest('[data-pane-id]');
      if (paneBtn) {
        navigateTo(paneBtn.dataset.paneId, true);
        return;
      }

      if (e.target.closest('[data-nav-back]') && navIndex > 0) {
        navIndex -= 1;
        navigateTo(navHistory[navIndex], false);
        return;
      }

      if (e.target.closest('[data-nav-fwd]') && navIndex < navHistory.length - 1) {
        navIndex += 1;
        navigateTo(navHistory[navIndex], false);
        return;
      }

      const variantBtn = e.target.closest('[data-theme-variant]');
      if (variantBtn) {
        state.themeVariant = variantBtn.dataset.themeVariant;
        renderAll();
        showToast('Theme style updated');
        return;
      }

      const accentBtn = e.target.closest('[data-accent-choice]');
      if (accentBtn) {
        state.accentChoice = accentBtn.dataset.accentChoice;
        renderAll();
        showToast(`Accent preview: ${state.accentChoice}`);
        return;
      }

      const densityBtn = e.target.closest('[data-density]');
      if (densityBtn) {
        state.density = densityBtn.dataset.density;
        renderAll();
        showToast(`UI density set to ${state.density}`);
        return;
      }

      const toggleBtn = e.target.closest('[data-toggle]');
      if (toggleBtn) {
        const key = toggleBtn.dataset.toggle;
        if (key.startsWith('app:')) {
          const appId = key.slice(4);
          const target = state.apps.find((a) => a.id === appId);
          if (target) {
            target.enabled = !target.enabled;
            renderAll();
            showToast(`${target.name} notifications ${target.enabled ? 'enabled' : 'muted'}`);
          }
        } else if (key in state) {
          state[key] = !state[key];
          renderAll();
          showToast('Preference saved');
        }
        return;
      }

      if (e.target.closest('[data-run-diag]')) {
        state.diagStatus = 'running';
        renderAll();
        const id = setTimeout(() => {
          timers.delete(id);
          state.diagStatus = 'ok';
          state.diagLatency = `${11 + Math.floor(Math.random() * 9)}ms`;
          renderAll();
          showToast('Network diagnostics completed');
        }, 700);
        timers.add(id);
        return;
      }

      const revokeBtn = e.target.closest('[data-revoke]');
      if (revokeBtn) {
        const sid = revokeBtn.dataset.revoke;
        state.sessions = state.sessions.filter((s) => s.id !== sid);
        renderAll();
        showToast('Device session revoked');
        return;
      }

      if (e.target.closest('[data-check-update]')) {
        state.updateState = 'checking';
        renderAll();
        const id = setTimeout(() => {
          timers.delete(id);
          state.updateState = 'latest';
          renderAll();
          showToast('DesignOS 15.4 is up to date');
        }, 750);
        timers.add(id);
        return;
      }

      if (e.target.closest('[data-reset-prefs]')) {
        state = createDefaultState();
        renderAll();
        showToast('Preferences restored to defaults');
      }
    });

    container.addEventListener('input', (e) => {
      const slider = e.target.closest('[data-slider]');
      if (slider) {
        const key = slider.dataset.slider;
        state[key] = Number(slider.value);
        renderAll();
        showToast(key === 'fontSize' ? `Font size: ${state.fontSize}px` : `Key repeat: ${state.keyRepeat}%`);
      }
    });

    container.addEventListener('change', (e) => {
      const sel = e.target.closest('[data-select]');
      if (sel) {
        state[sel.dataset.select] = sel.value;
        showToast('Setting saved');
        return;
      }
      const chk = e.target.closest('[data-check]');
      if (chk) {
        state[chk.dataset.check] = chk.checked;
        showToast('Privacy setting updated');
      }
    });

    renderAll();

    return () => {
      clearTimeout(toastTimer);
      timers.forEach((id) => clearTimeout(id));
      timers.clear();
    };
  },
};
