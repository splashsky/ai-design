// Authentic macOS System Settings Showcase App (Ventura / Sonoma / Sequoia aesthetic)
// Adapts completely to all 300 --ds-* design systems and 2008-12 tactile era mode.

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

/* ---------- Crisp Inline SVG Icons (macOS SF-Symbol inspired) ---------- */

const ICONS = {
  wifi: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.2 6.2a8.4 8.4 0 0 1 11.6 0"/><path d="M4.6 8.8a5 5 0 0 1 6.8 0"/><path d="M7 11.4a1.7 1.7 0 0 1 2 0"/><circle cx="8" cy="13.2" r="0.8" fill="currentColor" stroke="none"/></svg>`,
  bluetooth: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 5l7 6-3.5 3V2l3.5 3-7 6"/></svg>`,
  network: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="5.8"/><path d="M2.4 8h11.2"/><path d="M8 2.2c1.7 1.7 2.4 3.7 2.4 5.8S9.7 12.1 8 13.8C6.3 12.1 5.6 10.1 5.6 8S6.3 3.9 8 2.2z"/></svg>`,
  notifications: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12.2 10.2V7a4.2 4.2 0 1 0-8.4 0v3.2L2.5 12h11l-1.3-1.8z"/><path d="M6.6 13.4a1.6 1.6 0 0 0 2.8 0"/></svg>`,
  sound: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.3h2.6L8.5 3.5v9L5.1 9.7H2.5V6.3z"/><path d="M10.8 5.6a3.4 3.4 0 0 1 0 4.8"/><path d="M12.8 3.9a5.8 5.8 0 0 1 0 8.2"/></svg>`,
  focus: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12.8 9.8A5.2 5.2 0 1 1 6.2 3.2a4.2 4.2 0 0 0 6.6 6.6z"/></svg>`,
  general: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="2.3"/><path d="M8 2v1.6M8 12.4V14M2 8h1.6M12.4 8H14M3.8 3.8l1.1 1.1M11.1 11.1l1.1 1.1M12.2 3.8l-1.1 1.1M4.9 11.1l-1.1 1.1"/></svg>`,
  appearance: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="5.6"/><path d="M8 2.4v11.2a5.6 5.6 0 0 0 0-11.2z" fill="currentColor" stroke="none"/></svg>`,
  displays: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2.8" width="12" height="8.2" rx="1.5"/><path d="M5.5 13.5h5M8 11v2.5"/></svg>`,
  privacy: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.2l5 2v3.6c0 3.1-2.1 5.3-5 6.2-2.9-.9-5-3.1-5-6.2V4.2l5-2z"/><path d="M6 8.2l1.4 1.4L10.3 6.7"/></svg>`,
  keyboard: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="1.8" y="3.8" width="12.4" height="8.4" rx="1.6"/><path d="M4.2 6.6h1M7 6.6h1M9.8 6.6h1M11.8 6.6h.6M4.2 9.2h1.2M6.8 9.2h3.4M11.4 9.2h1"/></svg>`,
  search: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="7" cy="7" r="4.5"/><path d="M10.4 10.4L13.8 13.8"/></svg>`,
  lock: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7.2" width="9" height="6.3" rx="1.5"/><path d="M5.5 7.2V5.3a2.5 2.5 0 0 1 5 0v1.9"/></svg>`,
  sunSm: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="8" cy="8" r="2.4"/><path d="M8 2.8v1.2M8 12v1.2M2.8 8H4M12 8h1.2M4.4 4.4l.8.8M10.8 10.8l.8.8M11.6 4.4l-.8.8M5.2 10.8l-.8.8"/></svg>`,
  sunLg: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8" cy="8" r="3.2"/><path d="M8 1.6v1.8M8 12.6v1.8M1.6 8h1.8M12.6 8h1.8M3.4 3.4l1.3 1.3M11.3 11.3l1.3 1.3M12.6 3.4l-1.3 1.3M4.7 11.3l-1.3 1.3"/></svg>`,
  about: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="8" cy="8" r="5.8"/><path d="M8 7.4v3.4"/><circle cx="8" cy="5.2" r="0.8" fill="currentColor" stroke="none"/></svg>`,
  update: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8a5 5 0 1 1-1.3-3.4"/><path d="M13 3v2.8h-2.8"/></svg>`,
  storage: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4.5" width="12" height="7" rx="1.8"/><circle cx="11.4" cy="8" r="0.9" fill="currentColor" stroke="none"/><path d="M4.5 8h4"/></svg>`,
  airdrop: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 11.2a5.8 5.8 0 1 1 9.6 0"/><path d="M5.4 10a3.3 3.3 0 1 1 5.2 0"/><circle cx="8" cy="8.6" r="1.1" fill="currentColor" stroke="none"/><path d="M6.4 13.5L8 10.6l1.6 2.9z" fill="currentColor" stroke="none"/></svg>`,
  login: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3H3.8A1.3 1.3 0 0 0 2.5 4.3v7.4A1.3 1.3 0 0 0 3.8 13h2.7"/><path d="M9.5 11l3-3-3-3M12.5 8H6"/></svg>`,
  chevron: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5L10.5 8 6 12.5"/></svg>`,
  back: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3.5L5.5 8 10 12.5"/></svg>`,
  check: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 8.4l3 3 6.6-6.8"/></svg>`,
};

/* ---------- Sidebar Groups & Searchable Settings Index ---------- */

const SIDEBAR_GROUPS = [
  {
    id: 'connectivity',
    items: [
      { id: 'wifi', label: 'Wi-Fi', icon: 'wifi', tone: 'info' },
      { id: 'bluetooth', label: 'Bluetooth', icon: 'bluetooth', tone: 'accent' },
      { id: 'network', label: 'Network', icon: 'network', tone: 'info' },
    ],
  },
  {
    id: 'personalization',
    items: [
      { id: 'notifications', label: 'Notifications', icon: 'notifications', tone: 'danger' },
      { id: 'sound', label: 'Sound', icon: 'sound', tone: 'danger' },
      { id: 'focus', label: 'Focus', icon: 'focus', tone: 'secondary' },
    ],
  },
  {
    id: 'system',
    items: [
      { id: 'general', label: 'General', icon: 'general', tone: 'muted' },
      { id: 'appearance', label: 'Appearance', icon: 'appearance', tone: 'accent' },
      { id: 'displays', label: 'Displays', icon: 'displays', tone: 'info' },
      { id: 'privacy', label: 'Privacy & Security', icon: 'privacy', tone: 'success' },
      { id: 'keyboard', label: 'Keyboard', icon: 'keyboard', tone: 'warning' },
    ],
  },
];

const ALL_SIDEBAR_ITEMS = SIDEBAR_GROUPS.flatMap((g) => g.items);

const SETTING_INDEX = [
  // Appearance
  { label: 'Appearance Mode (Light / Dark / Auto)', pane: 'appearance', keywords: 'light dark auto mode appearance theme' },
  { label: 'Accent Color', pane: 'appearance', keywords: 'accent color dot tint brand swatch' },
  { label: 'Sidebar Icon Size', pane: 'appearance', keywords: 'sidebar icon size small medium large' },
  { label: 'Wallpaper Tinting in Windows', pane: 'appearance', keywords: 'wallpaper tinting window chrome' },
  { label: 'Show Scroll Bars', pane: 'appearance', keywords: 'scroll bars scrolling automatically always' },
  { label: 'UI Text Size', pane: 'appearance', keywords: 'font text size slider typography scale' },
  { label: 'Reduce Transparency & Motion', pane: 'appearance', keywords: 'reduce transparency motion accessibility' },
  // Wi-Fi
  { label: 'Wi-Fi Network & Details', pane: 'wifi', keywords: 'wifi wi-fi ssid ip router dns mac studio-5ghz-pro' },
  { label: 'Known Networks', pane: 'wifi', keywords: 'known networks connect hotspot designlab iphone' },
  { label: 'Ask to Join Networks', pane: 'wifi', keywords: 'ask join networks auto-join hotspot' },
  // Bluetooth
  { label: 'Bluetooth Devices', pane: 'bluetooth', keywords: 'bluetooth airpods trackpad hhkb studio display battery' },
  // Network
  { label: 'WireGuard VPN & Encrypted DNS', pane: 'network', keywords: 'vpn wireguard dns proxy diagnostics ethernet thunderbolt' },
  // Notifications
  { label: 'Notification Style (Banners / Alerts)', pane: 'notifications', keywords: 'notifications banners alerts none previews lock screen' },
  { label: 'Application Notifications', pane: 'notifications', keywords: 'mail calendar terminal messages team chat music alerts' },
  // Sound
  { label: 'Output Volume & Alert Sound', pane: 'sound', keywords: 'sound volume speakers audio alert mute output input' },
  // Focus
  { label: 'Do Not Disturb & Focus Modes', pane: 'focus', keywords: 'focus dnd do not disturb work sleep schedule' },
  // General + sub-views
  { label: 'About This Mac / DesignOS', pane: 'general:about', keywords: 'about chip memory serial number hardware specs version' },
  { label: 'Software Update', pane: 'general:update', keywords: 'software update check version patch upgrade' },
  { label: 'Storage Breakdown', pane: 'general:storage', keywords: 'storage disk space gb tb apps documents system data' },
  { label: 'AirDrop & Handoff', pane: 'general:airdrop', keywords: 'airdrop handoff universal clipboard airplay' },
  // Displays
  { label: 'Display Resolution Scaling', pane: 'displays', keywords: 'displays resolution scaling larger text more space density' },
  { label: 'Brightness & True Tone', pane: 'displays', keywords: 'brightness true tone night shift display sun' },
  { label: 'ProMotion Refresh Rate (120Hz)', pane: 'displays', keywords: 'promotion 120hz 60hz refresh rate display' },
  // Privacy & Security
  { label: 'FileVault Disk Encryption', pane: 'privacy', keywords: 'filevault encryption disk security privacy' },
  { label: 'Firewall & Touch ID / Passkeys', pane: 'privacy', keywords: 'firewall touch id passkey biometric security' },
  { label: 'Analytics & Active Sessions', pane: 'privacy', keywords: 'analytics telemetry sessions revoke devices' },
  // Keyboard
  { label: 'Key Repeat Rate & Delay', pane: 'keyboard', keywords: 'keyboard key repeat rate delay typing' },
  { label: 'Dictation & Smart Quotes', pane: 'keyboard', keywords: 'dictation smart quotes dashes typing' },
  { label: 'Keyboard Shortcuts', pane: 'keyboard', keywords: 'shortcuts keycaps hotkeys bindings spotlight' },
  // Account
  { label: 'Alex Rivera — DesignOS Account', pane: 'account', keywords: 'account profile alex rivera cloud storage devices sign out reset' },
];

const ACCENT_DOTS = [
  { id: 'brand', label: 'Brand', token: '--ds-accent' },
  { id: 'secondary', label: 'Secondary', token: '--ds-accent-secondary' },
  { id: 'info', label: 'Blue', token: '--ds-info' },
  { id: 'success', label: 'Green', token: '--ds-success' },
  { id: 'warning', label: 'Amber', token: '--ds-warning' },
  { id: 'danger', label: 'Red', token: '--ds-danger' },
  { id: 'graphite', label: 'Graphite', token: '--ds-text-muted' },
];

function createDefaultState() {
  return {
    // Appearance
    appearanceMode: 'auto', // light | dark | auto
    accentChoice: 'brand',
    sidebarIconSize: 'Medium', // Small | Medium | Large
    wallpaperTinting: true,
    scrollBars: 'auto', // auto | scrolling | always
    fontSize: 14,
    reduceTransparency: false,
    reduceMotion: false,

    // Wi-Fi
    wifiEnabled: true,
    activeNetworkId: 'studio',
    wifiDetailsOpen: false,
    askToJoin: 'Notify',
    autoJoinHotspot: 'Ask to Join',
    knownNetworks: [
      { id: 'studio', name: 'Studio-5GHz-Pro', bars: 4, locked: true, ip: '192.168.1.42', router: '192.168.1.1', dns: '1.1.1.1, 1.0.0.1', mac: 'A4:83:E7:2C:9F:10', band: '6 GHz • Wi-Fi 6E' },
      { id: 'guest', name: 'DesignLab-Guest', bars: 3, locked: true, ip: '10.0.14.88', router: '10.0.14.1', dns: '8.8.8.8', mac: 'A4:83:E7:2C:9F:10', band: '5 GHz • Wi-Fi 6' },
      { id: 'iphone', name: "Alex's iPhone", bars: 4, locked: true, ip: '172.20.10.2', router: '172.20.10.1', dns: '172.20.10.1', mac: 'A4:83:E7:2C:9F:10', band: '5G Personal Hotspot' },
    ],

    // Bluetooth
    bluetoothEnabled: true,
    btDevices: [
      { id: 'airpods', name: 'AirPods Pro', kind: 'Headphones', battery: 92, connected: true },
      { id: 'trackpad', name: 'Magic Trackpad', kind: 'Input Device', battery: 78, connected: true },
      { id: 'hhkb', name: 'HHKB Studio', kind: 'Keyboard', battery: 64, connected: true },
      { id: 'display', name: 'Studio Display', kind: 'Monitor Audio', battery: null, connected: false },
    ],

    // Network
    vpnEnabled: true,
    proxyEnabled: false,
    dnsProvider: '1.1.1.1 (Cloudflare DoH)',
    diagStatus: 'idle', // idle | running | ok
    diagLatency: '12ms',

    // Notifications
    notifStyle: 'banners', // none | banners | alerts
    notifPreviews: 'When Unlocked',
    notifSleeping: false,
    notifLockScreen: true,
    notifApps: [
      { id: 'mail', name: 'Mail', sub: 'Banners, Sounds, Badges', tone: 'info', enabled: true },
      { id: 'calendar', name: 'Calendar', sub: 'Banners, Sounds', tone: 'danger', enabled: true },
      { id: 'terminal', name: 'Terminal', sub: 'Banners, Build Alerts', tone: 'muted', enabled: true },
      { id: 'messages', name: 'Messages', sub: 'Banners, Sounds, Badges', tone: 'success', enabled: true },
      { id: 'chat', name: 'Team Chat', sub: 'Mentions & Direct Messages', tone: 'secondary', enabled: true },
      { id: 'music', name: 'Music', sub: 'Now Playing Banners', tone: 'warning', enabled: false },
    ],

    // Sound
    soundTab: 'output',
    outputDevice: 'MacBook Pro Speakers',
    outputVolume: 68,
    outputMuted: false,
    alertSound: 'Glass',
    uiSoundEffects: true,

    // Focus
    activeFocus: null, // null | dnd | work | personal | sleep
    focusShareDevices: true,
    focusFrom: '22:00',
    focusTo: '07:00',

    // General
    updateStatus: 'available', // available | checking | downloading | uptodate
    updateProgress: 0,
    airdropReceiving: 'Contacts Only',
    handoffEnabled: true,
    universalClipboard: true,
    airplayReceiver: true,

    // Displays
    displayScale: 'default', // larger | default | more | max
    brightness: 78,
    autoBrightness: true,
    trueTone: true,
    nightShift: false,
    refreshRate: 'ProMotion (Up to 120Hz)',

    // Privacy & Security
    fileVaultEnabled: true,
    firewallEnabled: true,
    touchIdPasskeys: true,
    analyticsCrash: true,
    analyticsPerf: false,
    analyticsTokens: false,
    sessions: [
      { id: 's1', device: 'MacBook Pro 16" (This Mac)', location: 'San Francisco, US', active: 'Active now', current: true },
      { id: 's2', device: 'iPhone 16 Pro', location: 'San Francisco, US', active: '12 mins ago', current: false },
      { id: 's3', device: 'iPad Pro 13" M4', location: 'San Francisco, US', active: 'Yesterday', current: false },
      { id: 's4', device: 'Design Studio CI Runner', location: 'Frankfurt, DE', active: '3 days ago', current: false },
    ],

    // Keyboard
    keyRepeat: 80,
    delayUntilRepeat: 35,
    dictationEnabled: true,
    smartQuotes: false,

    // Account
    confirmReset: false,
  };
}

function renderSignalBars(level) {
  return `
    <span class="ms-signal" aria-label="Signal strength ${level} of 4">
      ${[1, 2, 3, 4].map((n) => `<span class="ms-sig-b ms-sig-b${n} ${n <= level ? 'is-lit' : ''}"></span>`).join('')}
    </span>
  `;
}

function getPaneTitle(paneId) {
  if (paneId === 'account') return 'DesignOS Account';
  if (paneId === 'general:about') return 'About';
  if (paneId === 'general:update') return 'Software Update';
  if (paneId === 'general:storage') return 'Storage';
  if (paneId === 'general:airdrop') return 'AirDrop & Handoff';
  const item = ALL_SIDEBAR_ITEMS.find((i) => i.id === paneId);
  return item ? item.label : 'System Settings';
}

function isValidPane(paneId) {
  if (paneId === 'account') return true;
  if (paneId.startsWith('general:')) {
    return ['general:about', 'general:update', 'general:storage', 'general:airdrop'].includes(paneId);
  }
  return ALL_SIDEBAR_ITEMS.some((i) => i.id === paneId);
}

export default {
  id: 'settings',
  label: 'macOS Settings',
  description: 'Authentic macOS System Settings with grouped inset cards, live search, navigation history, and 12 interactive panes.',

  mount(container, ctx = {}) {
    const theme = ctx.theme || {};
    const themeName = theme.name || theme.slug || 'Design AI';
    const themeSlug = theme.slug || 'default';
    const themeCategory = theme.category || 'System';
    const stageHost = container.closest('.ds-stage') || container;
    const themeMode = theme.mode || readToken(stageHost, '--ds-mode', 'light');

    let state = createDefaultState();
    let activePane = 'appearance';
    let navHistory = ['appearance'];
    let navIndex = 0;
    let searchQuery = '';
    let highlightLabel = '';
    let savedTimer = null;
    const timers = new Set();
    const ac = new AbortController();
    const { signal } = ac;

    function flashSaved(msg = 'Saved') {
      const pill = container.querySelector('[data-saved-pill]');
      if (!pill) return;
      pill.textContent = msg;
      pill.classList.add('is-visible');
      clearTimeout(savedTimer);
      savedTimer = setTimeout(() => {
        pill.classList.remove('is-visible');
      }, 1700);
    }

    function navigateTo(paneId, pushHistory = true, highlight = '') {
      if (!isValidPane(paneId)) return;
      activePane = paneId;
      highlightLabel = highlight;
      if (pushHistory) {
        navHistory = navHistory.slice(0, navIndex + 1);
        if (navHistory[navHistory.length - 1] !== paneId) {
          navHistory.push(paneId);
          navIndex = navHistory.length - 1;
        }
      }
      renderAll();
      const scrollEl = container.querySelector('[data-pane-scroll]');
      if (scrollEl) scrollEl.scrollTop = 0;
    }

    function renderToggle(key, checked, label = '') {
      return `
        <button
          type="button"
          role="switch"
          aria-checked="${checked ? 'true' : 'false'}"
          aria-label="${esc(label || key)}"
          class="ds-toggle ms-toggle ${checked ? 'is-on' : ''}"
          data-toggle="${esc(key)}"
        ></button>
      `;
    }

    function renderIconBadge(iconKey, tone = 'accent', size = '') {
      return `<span class="ms-icon-badge ms-tone-${tone} ${size}" aria-hidden="true">${ICONS[iconKey] || ICONS.general}</span>`;
    }

    function getActiveAccentCss() {
      const found = ACCENT_DOTS.find((d) => d.id === state.accentChoice);
      return found ? `var(${found.token})` : 'var(--ds-accent)';
    }

    /* ---------- Pane Renderers ---------- */

    function renderAppearancePane() {
      const activeAccent = getActiveAccentCss();
      const activeDotObj = ACCENT_DOTS.find((d) => d.id === state.accentChoice) || ACCENT_DOTS[0];
      return `
        <div class="ms-group">
          <div class="ms-row ms-row-stack">
            <div class="ms-row-head">
              <div class="ms-row-title">Appearance</div>
              <div class="ms-row-sub">Choose how windows, menus, and controls look on your display.</div>
            </div>
            <div class="ms-mode-grid" role="radiogroup" aria-label="Appearance mode">
              ${[
                { id: 'light', label: 'Light' },
                { id: 'dark', label: 'Dark' },
                { id: 'auto', label: 'Auto' },
              ].map((m) => `
                <button
                  type="button"
                  role="radio"
                  aria-checked="${state.appearanceMode === m.id}"
                  class="ms-mode-tile ${state.appearanceMode === m.id ? 'is-selected' : ''}"
                  data-appearance-mode="${m.id}"
                >
                  <span class="ms-mini-desk ms-mini-${m.id}">
                    <span class="ms-mini-win">
                      <span class="ms-mini-dots"><i></i><i></i><i></i></span>
                      <span class="ms-mini-split">
                        <span class="ms-mini-side"></span>
                        <span class="ms-mini-body">
                          <span class="ms-mini-accent" style="background:${activeAccent};"></span>
                          <span class="ms-mini-bar"></span>
                          <span class="ms-mini-bar short"></span>
                        </span>
                      </span>
                    </span>
                  </span>
                  <span class="ms-mode-label">${m.label}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="ms-divider"></div>

          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Accent color</div>
              <div class="ms-row-sub">Selected: ${esc(activeDotObj.label)} (<code>${esc(activeDotObj.token)}</code>)</div>
            </div>
            <div class="ms-accent-dots" role="radiogroup" aria-label="Accent color">
              ${ACCENT_DOTS.map((d) => `
                <button
                  type="button"
                  role="radio"
                  aria-checked="${state.accentChoice === d.id}"
                  aria-label="${esc(d.label)}"
                  title="${esc(d.label)} (${esc(d.token)})"
                  class="ms-accent-dot ${state.accentChoice === d.id ? 'is-active' : ''}"
                  data-accent-choice="${d.id}"
                  style="--dot-color: var(${d.token});"
                ></button>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="ms-group ms-theme-card">
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-theme-meta">
                <span class="ms-row-title">${esc(themeName)}</span>
                <span class="ds-badge ds-badge-accent">${esc(themeCategory)}</span>
                <span class="ds-badge">${esc(themeMode)} mode</span>
              </div>
              <div class="ms-row-sub">Active Design AI stylesheet: <code>design-md/${esc(themeSlug)}/design.css</code></div>
            </div>
            <div class="ms-inline-actions">
              <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-open-inspector>Inspect CSS</button>
              <button type="button" class="ds-btn ds-btn-primary ds-btn-sm" data-shuffle-theme>Shuffle Style</button>
            </div>
          </div>
        </div>

        <div class="ms-group">
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Sidebar icon size</div>
            </div>
            <select class="ds-select ms-select" data-select="sidebarIconSize" aria-label="Sidebar icon size">
              ${['Small', 'Medium', 'Large'].map((s) => `<option value="${s}" ${state.sidebarIconSize === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>

          <div class="ms-divider"></div>

          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Allow wallpaper tinting in windows</div>
              <div class="ms-row-sub">Subtly adapts window chrome to your active design system surface.</div>
            </div>
            ${renderToggle('wallpaperTinting', state.wallpaperTinting, 'Allow wallpaper tinting in windows')}
          </div>

          <div class="ms-divider"></div>

          <div class="ms-row ms-row-top">
            <div class="ms-row-text">
              <div class="ms-row-title">Show scroll bars</div>
            </div>
            <div class="ms-radio-col" role="radiogroup" aria-label="Show scroll bars">
              ${[
                { id: 'auto', label: 'Automatically based on mouse or trackpad' },
                { id: 'scrolling', label: 'When scrolling' },
                { id: 'always', label: 'Always' },
              ].map((opt) => `
                <label class="ms-radio-opt">
                  <input type="radio" name="ms-scrollbars" class="ds-radio" value="${opt.id}" data-radio="scrollBars" ${state.scrollBars === opt.id ? 'checked' : ''} />
                  <span>${opt.label}</span>
                </label>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="ms-group">
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">UI Text Size</div>
              <div class="ms-row-sub">Live scale: <span class="ds-mono" data-readout="fontSize">${state.fontSize}px</span></div>
            </div>
            <div class="ms-slider-box">
              <span class="ms-tick-lbl">12px</span>
              <input type="range" class="ds-slider ms-slider" min="12" max="18" step="1" value="${state.fontSize}" data-slider="fontSize" aria-label="UI text size" />
              <span class="ms-tick-lbl">18px</span>
            </div>
          </div>
          <div class="ms-preview-well" data-font-preview style="font-size:${state.fontSize}px; border-left: 3px solid ${activeAccent};">
            <strong>Live Typography Preview</strong> — DesignOS System Settings rendered with ${esc(themeName)} tokens at <span data-readout-inline="fontSize">${state.fontSize}px</span>.
          </div>

          <div class="ms-divider"></div>

          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Reduce transparency</div>
              <div class="ms-row-sub">Increase contrast on translucent sidebars and headers.</div>
            </div>
            ${renderToggle('reduceTransparency', state.reduceTransparency, 'Reduce transparency')}
          </div>

          <div class="ms-divider"></div>

          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Reduce motion</div>
              <div class="ms-row-sub">Limit spring transitions and window animations.</div>
            </div>
            ${renderToggle('reduceMotion', state.reduceMotion, 'Reduce motion')}
          </div>
        </div>
      `;
    }

    function renderWifiPane() {
      const currentNet = state.knownNetworks.find((n) => n.id === state.activeNetworkId) || state.knownNetworks[0];
      return `
        <div class="ms-group">
          <div class="ms-row">
            <div class="ms-row-lead">
              ${renderIconBadge('wifi', 'info', 'ms-badge-lg')}
              <div class="ms-row-text">
                <div class="ms-row-title">Wi-Fi</div>
                <div class="ms-row-sub">${state.wifiEnabled ? `Connected to ${esc(currentNet.name)}` : 'Wi-Fi is turned off'}</div>
              </div>
            </div>
            ${renderToggle('wifiEnabled', state.wifiEnabled, 'Wi-Fi')}
          </div>

          ${state.wifiEnabled ? `
            <div class="ms-divider"></div>
            <div class="ms-row">
              <div class="ms-row-lead">
                <span class="ms-status-dot is-on" aria-hidden="true"></span>
                <div class="ms-row-text">
                  <div class="ms-row-title">${esc(currentNet.name)}</div>
                  <div class="ms-row-sub">Connected • ${esc(currentNet.band)}</div>
                </div>
              </div>
              <div class="ms-inline-actions">
                <span class="ms-tiny-icon" title="WPA3 Encrypted">${ICONS.lock}</span>
                ${renderSignalBars(currentNet.bars)}
                <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-toggle-wifi-details>
                  ${state.wifiDetailsOpen ? 'Hide Details' : 'Details…'}
                </button>
              </div>
            </div>
            ${state.wifiDetailsOpen ? `
              <div class="ms-drawer">
                <div class="ms-kv-grid">
                  <div><span class="ms-kv-k">IP Address</span><span class="ms-kv-v ds-mono">${esc(currentNet.ip)}</span></div>
                  <div><span class="ms-kv-k">Router</span><span class="ms-kv-v ds-mono">${esc(currentNet.router)}</span></div>
                  <div><span class="ms-kv-k">DNS</span><span class="ms-kv-v ds-mono">${esc(currentNet.dns)}</span></div>
                  <div><span class="ms-kv-k">MAC Address</span><span class="ms-kv-v ds-mono">${esc(currentNet.mac)}</span></div>
                </div>
              </div>
            ` : ''}
          ` : `
            <div class="ms-divider"></div>
            <div class="ms-row ms-dimmed">
              <div class="ms-row-sub">Turn on Wi-Fi to see available networks and connect to the internet.</div>
            </div>
          `}
        </div>

        <div class="ms-section-label">Known Networks</div>
        <div class="ms-group ${!state.wifiEnabled ? 'ms-dimmed' : ''}">
          ${state.knownNetworks.map((net, idx) => {
            const isCurrent = state.wifiEnabled && net.id === state.activeNetworkId;
            return `
              ${idx > 0 ? '<div class="ms-divider"></div>' : ''}
              <div class="ms-row">
                <div class="ms-row-lead">
                  <span class="ms-check-slot">${isCurrent ? ICONS.check : ''}</span>
                  <div class="ms-row-text">
                    <div class="ms-row-title">${esc(net.name)}</div>
                    <div class="ms-row-sub">${isCurrent ? 'Connected' : esc(net.band)}</div>
                  </div>
                </div>
                <div class="ms-inline-actions">
                  ${net.locked ? `<span class="ms-tiny-icon">${ICONS.lock}</span>` : ''}
                  ${renderSignalBars(net.bars)}
                  ${isCurrent
                    ? `<span class="ds-badge ds-badge-success">Active</span>`
                    : `<button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-connect-net="${net.id}" ${!state.wifiEnabled ? 'disabled' : ''}>Connect</button>`}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="ms-group">
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Ask to join networks</div>
              <div class="ms-row-sub">Known networks will be joined automatically.</div>
            </div>
            <select class="ds-select ms-select" data-select="askToJoin" aria-label="Ask to join networks">
              ${['Notify', 'Ask', 'Off'].map((o) => `<option value="${o}" ${state.askToJoin === o ? 'selected' : ''}>${o}</option>`).join('')}
            </select>
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Auto-Join Hotspot</div>
            </div>
            <select class="ds-select ms-select" data-select="autoJoinHotspot" aria-label="Auto-Join Hotspot">
              ${['Automatic', 'Ask to Join', 'Never'].map((o) => `<option value="${o}" ${state.autoJoinHotspot === o ? 'selected' : ''}>${o}</option>`).join('')}
            </select>
          </div>
        </div>
      `;
    }

    function renderBluetoothPane() {
      return `
        <div class="ms-group">
          <div class="ms-row">
            <div class="ms-row-lead">
              ${renderIconBadge('bluetooth', 'accent', 'ms-badge-lg')}
              <div class="ms-row-text">
                <div class="ms-row-title">Bluetooth</div>
                <div class="ms-row-sub">${state.bluetoothEnabled ? 'Now discoverable as "Alex’s MacBook Pro"' : 'Bluetooth is turned off'}</div>
              </div>
            </div>
            ${renderToggle('bluetoothEnabled', state.bluetoothEnabled, 'Bluetooth')}
          </div>
        </div>

        <div class="ms-section-label">My Devices</div>
        <div class="ms-group ${!state.bluetoothEnabled ? 'ms-dimmed' : ''}">
          ${state.btDevices.map((dev, idx) => `
            ${idx > 0 ? '<div class="ms-divider"></div>' : ''}
            <div class="ms-row">
              <div class="ms-row-lead">
                <span class="ms-status-dot ${state.bluetoothEnabled && dev.connected ? 'is-on' : ''}"></span>
                <div class="ms-row-text">
                  <div class="ms-row-title">${esc(dev.name)}</div>
                  <div class="ms-row-sub">
                    ${state.bluetoothEnabled && dev.connected ? 'Connected' : 'Not Connected'} • ${esc(dev.kind)}
                  </div>
                </div>
              </div>
              <div class="ms-inline-actions">
                ${dev.battery !== null ? `<span class="ds-badge">${dev.battery}%</span>` : ''}
                <button
                  type="button"
                  class="ds-btn ${dev.connected ? 'ds-btn-secondary' : 'ds-btn-primary'} ds-btn-sm"
                  data-bt-toggle="${dev.id}"
                  ${!state.bluetoothEnabled ? 'disabled' : ''}
                >
                  ${dev.connected ? 'Disconnect' : 'Connect'}
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    function renderNetworkPane() {
      return `
        <div class="ms-section-label">Network Services</div>
        <div class="ms-group">
          <div class="ms-row ms-row-clickable" data-pane-id="wifi">
            <div class="ms-row-lead">
              ${renderIconBadge('wifi', 'info')}
              <div class="ms-row-text">
                <div class="ms-row-title">Wi-Fi</div>
                <div class="ms-row-sub">${state.wifiEnabled ? 'Connected • 192.168.1.42' : 'Inactive'}</div>
              </div>
            </div>
            <div class="ms-inline-actions">
              <span class="ms-status-dot ${state.wifiEnabled ? 'is-on' : ''}"></span>
              <span class="ms-chev">${ICONS.chevron}</span>
            </div>
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-lead">
              ${renderIconBadge('network', 'success')}
              <div class="ms-row-text">
                <div class="ms-row-title">WireGuard VPN</div>
                <div class="ms-row-sub">${state.vpnEnabled ? 'Connected • us-west-2.designos.net' : 'Disconnected'}</div>
              </div>
            </div>
            ${renderToggle('vpnEnabled', state.vpnEnabled, 'WireGuard VPN')}
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-lead">
              ${renderIconBadge('network', 'muted')}
              <div class="ms-row-text">
                <div class="ms-row-title">Thunderbolt Bridge</div>
                <div class="ms-row-sub">Not Connected</div>
              </div>
            </div>
            <span class="ds-badge">Idle</span>
          </div>
        </div>

        <div class="ms-section-label">DNS &amp; Diagnostics</div>
        <div class="ms-group">
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Encrypted DNS (DoH)</div>
              <div class="ms-row-sub">Applies to all active network interfaces.</div>
            </div>
            <select class="ds-select ms-select" data-select="dnsProvider" aria-label="Encrypted DNS">
              ${[
                '1.1.1.1 (Cloudflare DoH)',
                '8.8.8.8 (Google Public DNS)',
                '9.9.9.9 (Quad9 Security)',
                'Automatic (DHCP)',
              ].map((o) => `<option value="${esc(o)}" ${state.dnsProvider === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}
            </select>
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">HTTP / SOCKS5 Proxy</div>
              <div class="ms-row-sub">Route local development traffic through proxy.</div>
            </div>
            ${renderToggle('proxyEnabled', state.proxyEnabled, 'HTTP Proxy')}
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Link Diagnostics</div>
              <div class="ms-row-sub">
                ${state.diagStatus === 'ok'
                  ? `All checks passed • Edge RTT ${esc(state.diagLatency)} • 0% packet loss`
                  : state.diagStatus === 'running'
                    ? 'Measuring gateway and DNS latency…'
                    : 'Verify DNS resolution, gateway reachability, and packet loss.'}
              </div>
            </div>
            <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-run-diag ${state.diagStatus === 'running' ? 'disabled' : ''}>
              ${state.diagStatus === 'running' ? 'Testing…' : 'Run Diagnostics'}
            </button>
          </div>
        </div>
      `;
    }

    function renderNotificationsPane() {
      return `
        <div class="ms-group">
          <div class="ms-row ms-row-stack">
            <div class="ms-row-head">
              <div class="ms-row-title">Notification Style</div>
              <div class="ms-row-sub">Choose how incoming banners appear in the upper-right corner.</div>
            </div>
            <div class="ms-mode-grid" role="radiogroup" aria-label="Notification style">
              ${[
                { id: 'none', label: 'None', desc: 'Silent' },
                { id: 'banners', label: 'Banners', desc: 'Auto-dismiss' },
                { id: 'alerts', label: 'Alerts', desc: 'Stay until dismissed' },
              ].map((s) => `
                <button
                  type="button"
                  role="radio"
                  aria-checked="${state.notifStyle === s.id}"
                  class="ms-mode-tile ${state.notifStyle === s.id ? 'is-selected' : ''}"
                  data-notif-style="${s.id}"
                >
                  <span class="ms-notif-illus">
                    <span class="ms-notif-bar"></span>
                    ${s.id !== 'none' ? `
                      <span class="ms-notif-banner ${s.id === 'alerts' ? 'is-alert' : ''}">
                        <span class="ms-notif-dot"></span>
                        <span class="ms-notif-lines"><i></i><i class="short"></i></span>
                        ${s.id === 'alerts' ? '<span class="ms-notif-act"></span>' : ''}
                      </span>
                    ` : `<span class="ms-notif-empty">—</span>`}
                  </span>
                  <span class="ms-mode-label">${s.label}</span>
                  <span class="ms-mode-sub">${s.desc}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="ms-divider"></div>

          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Show previews</div>
            </div>
            <select class="ds-select ms-select" data-select="notifPreviews" aria-label="Show previews">
              ${['Always', 'When Unlocked', 'Never'].map((o) => `<option value="${o}" ${state.notifPreviews === o ? 'selected' : ''}>${o}</option>`).join('')}
            </select>
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Allow notifications when display is sleeping</div>
            </div>
            ${renderToggle('notifSleeping', state.notifSleeping, 'Allow notifications when display is sleeping')}
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Allow notifications on lock screen</div>
            </div>
            ${renderToggle('notifLockScreen', state.notifLockScreen, 'Allow notifications on lock screen')}
          </div>
        </div>

        <div class="ms-section-label">Application Notifications</div>
        <div class="ms-group">
          ${state.notifApps.map((app, idx) => `
            ${idx > 0 ? '<div class="ms-divider"></div>' : ''}
            <div class="ms-row">
              <div class="ms-row-lead">
                <span class="ms-app-badge ms-tone-${app.tone}">${esc(app.name[0])}</span>
                <div class="ms-row-text">
                  <div class="ms-row-title">${esc(app.name)}</div>
                  <div class="ms-row-sub">${app.enabled ? esc(app.sub) : 'Off'}</div>
                </div>
              </div>
              ${renderToggle(`notifApp:${app.id}`, app.enabled, `${app.name} notifications`)}
            </div>
          `).join('')}
        </div>
      `;
    }

    function renderSoundPane() {
      return `
        <div class="ms-group">
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Alert sound</div>
            </div>
            <select class="ds-select ms-select" data-select="alertSound" aria-label="Alert sound">
              ${['Boop', 'Breeze', 'Glass', 'Hero', 'Ping', 'Submarine'].map((o) => `<option value="${o}" ${state.alertSound === o ? 'selected' : ''}>${o}</option>`).join('')}
            </select>
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Play user interface sound effects</div>
            </div>
            ${renderToggle('uiSoundEffects', state.uiSoundEffects, 'Play user interface sound effects')}
          </div>
        </div>

        <div class="ms-section-label">Output &amp; Input</div>
        <div class="ms-group">
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Audio Channel</div>
            </div>
            <div class="ds-segmented app-set-segmented" role="tablist">
              <button type="button" class="app-set-seg-btn ${state.soundTab === 'output' ? 'is-active' : ''}" data-sound-tab="output">Output</button>
              <button type="button" class="app-set-seg-btn ${state.soundTab === 'input' ? 'is-active' : ''}" data-sound-tab="input">Input</button>
            </div>
          </div>
          <div class="ms-divider"></div>
          ${(state.soundTab === 'output'
            ? ['MacBook Pro Speakers', 'Studio Display Speakers', 'AirPods Pro']
            : ['MacBook Pro Microphone', 'Studio Display Mic', 'AirPods Pro Mic']
          ).map((dev, i) => `
            ${i > 0 ? '<div class="ms-divider"></div>' : ''}
            <div class="ms-row ms-row-clickable" data-output-dev="${esc(dev)}">
              <div class="ms-row-lead">
                <span class="ms-check-slot">${state.outputDevice === dev ? ICONS.check : ''}</span>
                <div class="ms-row-title">${esc(dev)}</div>
              </div>
              <span class="ms-row-sub">${i === 0 ? 'Built-in' : i === 1 ? 'Thunderbolt' : 'Bluetooth'}</span>
            </div>
          `).join('')}
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Output volume</div>
              <div class="ms-row-sub"><span class="ds-mono" data-readout="outputVolume">${state.outputMuted ? 'Muted' : `${state.outputVolume}%`}</span></div>
            </div>
            <div class="ms-slider-box">
              <input type="range" class="ds-slider ms-slider" min="0" max="100" step="1" value="${state.outputVolume}" data-slider="outputVolume" aria-label="Output volume" />
              ${renderToggle('outputMuted', !state.outputMuted, 'Audio enabled')}
            </div>
          </div>
        </div>
      `;
    }

    function renderFocusPane() {
      const modes = [
        { id: 'dnd', name: 'Do Not Disturb', desc: 'Silence calls and notifications', tone: 'secondary' },
        { id: 'work', name: 'Work', desc: 'Allow team chat, calendar & terminal', tone: 'info' },
        { id: 'personal', name: 'Personal', desc: 'Allow family & messages only', tone: 'success' },
        { id: 'sleep', name: 'Sleep', desc: 'Dim display and silence overnight alerts', tone: 'accent' },
      ];
      return `
        <div class="ms-group">
          ${modes.map((m, idx) => {
            const on = state.activeFocus === m.id;
            return `
              ${idx > 0 ? '<div class="ms-divider"></div>' : ''}
              <div class="ms-row">
                <div class="ms-row-lead">
                  ${renderIconBadge('focus', m.tone)}
                  <div class="ms-row-text">
                    <div class="ms-row-title">${m.name} ${on ? '<span class="ds-badge ds-badge-accent">Active</span>' : ''}</div>
                    <div class="ms-row-sub">${m.desc}</div>
                  </div>
                </div>
                ${renderToggle(`focus:${m.id}`, on, m.name)}
              </div>
            `;
          }).join('')}
        </div>

        <div class="ms-group">
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Share across devices</div>
              <div class="ms-row-sub">Focus status syncs across your Mac, iPhone, and iPad.</div>
            </div>
            ${renderToggle('focusShareDevices', state.focusShareDevices, 'Share across devices')}
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Quiet hours schedule</div>
            </div>
            <div class="ms-inline-actions">
              <select class="ds-select ms-select-sm" data-select="focusFrom" aria-label="Focus start">
                ${['20:00', '21:00', '22:00', '23:00', '00:00'].map((t) => `<option value="${t}" ${state.focusFrom === t ? 'selected' : ''}>${t}</option>`).join('')}
              </select>
              <span class="ms-row-sub">to</span>
              <select class="ds-select ms-select-sm" data-select="focusTo" aria-label="Focus end">
                ${['06:00', '07:00', '08:00', '09:00'].map((t) => `<option value="${t}" ${state.focusTo === t ? 'selected' : ''}>${t}</option>`).join('')}
              </select>
            </div>
          </div>
        </div>
      `;
    }

    function renderGeneralPane() {
      return `
        <div class="ms-group">
          <div class="ms-row ms-row-clickable" data-pane-id="general:about">
            <div class="ms-row-lead">
              ${renderIconBadge('about', 'muted')}
              <div class="ms-row-text">
                <div class="ms-row-title">About</div>
                <div class="ms-row-sub">DesignOS 15 — ${esc(themeName)} Edition</div>
              </div>
            </div>
            <span class="ms-chev">${ICONS.chevron}</span>
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row ms-row-clickable" data-pane-id="general:update">
            <div class="ms-row-lead">
              ${renderIconBadge('update', 'muted')}
              <div class="ms-row-text">
                <div class="ms-row-title">Software Update</div>
                <div class="ms-row-sub">${state.updateStatus === 'uptodate' ? 'DesignOS 15.4 is up to date' : 'DesignOS 15.4.1 available'}</div>
              </div>
            </div>
            <div class="ms-inline-actions">
              ${state.updateStatus !== 'uptodate' ? '<span class="ms-count-badge">1</span>' : ''}
              <span class="ms-chev">${ICONS.chevron}</span>
            </div>
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row ms-row-clickable" data-pane-id="general:storage">
            <div class="ms-row-lead">
              ${renderIconBadge('storage', 'muted')}
              <div class="ms-row-text">
                <div class="ms-row-title">Storage</div>
                <div class="ms-row-sub">312 GB of 1 TB used</div>
              </div>
            </div>
            <span class="ms-chev">${ICONS.chevron}</span>
          </div>
        </div>

        <div class="ms-group">
          <div class="ms-row ms-row-clickable" data-pane-id="general:airdrop">
            <div class="ms-row-lead">
              ${renderIconBadge('airdrop', 'info')}
              <div class="ms-row-text">
                <div class="ms-row-title">AirDrop &amp; Handoff</div>
                <div class="ms-row-sub">${esc(state.airdropReceiving)}</div>
              </div>
            </div>
            <span class="ms-chev">${ICONS.chevron}</span>
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-lead">
              ${renderIconBadge('login', 'muted')}
              <div class="ms-row-text">
                <div class="ms-row-title">Login Items &amp; Extensions</div>
                <div class="ms-row-sub">4 apps open at login</div>
              </div>
            </div>
            <span class="ds-badge">4 Active</span>
          </div>
        </div>
      `;
    }

    function renderGeneralAbout() {
      const specs = [
        ['Chip', 'Apple M4 Max (16-Core CPU, 40-Core GPU)'],
        ['Memory', '64 GB Unified Memory'],
        ['Serial Number', 'DS15-9X4K-M4MX-2026'],
        ['Theme Engine', `${themeName} (${themeSlug})`],
        ['Display', '16.2-inch Liquid Retina XDR (3456 × 2234)'],
        ['DesignOS', 'Version 15.4 (Build 26D41)'],
      ];
      return `
        <div class="ms-about-hero">
          <div class="ms-os-emblem">15</div>
          <h3 class="ms-about-title">DesignOS 15 — ${esc(themeName)}</h3>
          <p class="ms-row-sub">MacBook Pro • 16-inch, 2026</p>
        </div>

        <div class="ms-group">
          ${specs.map(([k, v], i) => `
            ${i > 0 ? '<div class="ms-divider"></div>' : ''}
            <div class="ms-row">
              <span class="ms-row-title">${esc(k)}</span>
              <span class="ms-row-sub ds-mono">${esc(v)}</span>
            </div>
          `).join('')}
        </div>
      `;
    }

    function renderGeneralUpdate() {
      return `
        <div class="ms-group">
          <div class="ms-row">
            <div class="ms-row-lead">
              <div class="ms-os-emblem ms-emblem-sm">15</div>
              <div class="ms-row-text">
                <div class="ms-row-title">
                  ${state.updateStatus === 'uptodate'
                    ? 'DesignOS 15.4.1 — Up to Date'
                    : state.updateStatus === 'downloading'
                      ? `Downloading DesignOS 15.4.1… (${state.updateProgress}%)`
                      : state.updateStatus === 'checking'
                        ? 'Checking for updates…'
                        : 'DesignOS 15.4.1 Available'}
                </div>
                <div class="ms-row-sub">
                  ${state.updateStatus === 'uptodate'
                    ? 'Last checked just now • Includes latest design token runtime.'
                    : 'Includes security fixes and improved rendering for 300 brand design systems (1.14 GB).'}
                </div>
              </div>
            </div>
            <div class="ms-inline-actions">
              ${state.updateStatus === 'available' ? `
                <button type="button" class="ds-btn ds-btn-primary ds-btn-sm" data-start-update>Update Now</button>
              ` : state.updateStatus === 'uptodate' ? `
                <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-check-update>Check Now</button>
              ` : `
                <span class="ds-badge ds-badge-accent">${state.updateStatus === 'checking' ? 'Checking…' : `${state.updateProgress}%`}</span>
              `}
            </div>
          </div>
          ${state.updateStatus === 'downloading' ? `
            <div class="ms-progress-wrap">
              <div class="ms-progress-track app-set-progress-track">
                <div class="ms-progress-fill app-set-progress-fill" style="width:${state.updateProgress}%;"></div>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    function renderGeneralStorage() {
      const segments = [
        { label: 'Apps', gb: 98, pct: 9.8, color: 'var(--ds-danger)' },
        { label: 'Documents', gb: 64, pct: 6.4, color: 'var(--ds-warning)' },
        { label: 'Design Systems', gb: 86, pct: 8.6, color: 'var(--ds-accent)' },
        { label: 'System Data', gb: 64, pct: 6.4, color: 'var(--ds-info)' },
      ];
      return `
        <div class="ms-group">
          <div class="ms-row ms-row-stack">
            <div class="ms-storage-head">
              <div class="ms-row-title">Macintosh HD</div>
              <div class="ms-row-sub ds-mono">312 GB of 1 TB used • 688 GB available</div>
            </div>
            <div class="ms-storage-bar" role="img" aria-label="312 GB of 1 TB used">
              ${segments.map((s) => `<span class="ms-storage-seg" style="width:${s.pct}%;background:${s.color};" title="${s.label}: ${s.gb} GB"></span>`).join('')}
            </div>
            <div class="ms-storage-legend">
              ${segments.map((s) => `
                <span class="ms-legend-item"><i style="background:${s.color};"></i>${s.label}</span>
              `).join('')}
              <span class="ms-legend-item"><i style="background:var(--ds-surface-inset);border:1px solid var(--ds-border);"></i>Free</span>
            </div>
          </div>
        </div>

        <div class="ms-group">
          ${segments.map((s, i) => `
            ${i > 0 ? '<div class="ms-divider"></div>' : ''}
            <div class="ms-row">
              <div class="ms-row-lead">
                <span class="ms-legend-dot" style="background:${s.color};"></span>
                <span class="ms-row-title">${s.label}</span>
              </div>
              <span class="ms-row-sub ds-mono">${s.gb} GB</span>
            </div>
          `).join('')}
        </div>
      `;
    }

    function renderGeneralAirdrop() {
      return `
        <div class="ms-group">
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">AirDrop</div>
              <div class="ms-row-sub">Control who can discover this Mac for wireless file sharing.</div>
            </div>
            <select class="ds-select ms-select" data-select="airdropReceiving" aria-label="AirDrop receiving">
              ${['Contacts Only', 'Everyone', 'No One'].map((o) => `<option value="${o}" ${state.airdropReceiving === o ? 'selected' : ''}>${o}</option>`).join('')}
            </select>
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Allow Handoff between this Mac and your devices</div>
            </div>
            ${renderToggle('handoffEnabled', state.handoffEnabled, 'Handoff')}
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Universal Clipboard</div>
            </div>
            ${renderToggle('universalClipboard', state.universalClipboard, 'Universal Clipboard')}
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">AirPlay Receiver</div>
            </div>
            ${renderToggle('airplayReceiver', state.airplayReceiver, 'AirPlay Receiver')}
          </div>
        </div>
      `;
    }

    function renderDisplaysPane() {
      const scales = [
        { id: 'larger', label: 'Larger Text', res: '1168 × 755', size: '17px' },
        { id: 'default', label: 'Default', res: '1728 × 1117', size: '14px' },
        { id: 'more', label: 'More Space', res: '2056 × 1329', size: '12px' },
        { id: 'max', label: 'Max Density', res: '2560 × 1654', size: '10.5px' },
      ];
      const activeScale = scales.find((s) => s.id === state.displayScale) || scales[1];
      return `
        <div class="ms-group">
          <div class="ms-display-stage">
            <div class="ms-monitor">
              <div class="ms-monitor-screen" style="filter: brightness(${0.55 + (state.brightness / 100) * 0.5}) ${state.nightShift ? 'sepia(0.18)' : ''};">
                <div class="ms-monitor-bar"></div>
                <div class="ms-monitor-win">
                  <span>Built-in Liquid Retina XDR</span>
                  <small class="ds-mono">${activeScale.res}</small>
                </div>
              </div>
              <div class="ms-monitor-stand"></div>
            </div>
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row ms-row-stack">
            <div class="ms-row-head">
              <div class="ms-row-title">Resolution Scaling</div>
              <div class="ms-row-sub">Looks like <span class="ds-mono">${activeScale.res}</span></div>
            </div>
            <div class="ms-scale-grid" role="radiogroup" aria-label="Resolution scaling">
              ${scales.map((sc) => `
                <button
                  type="button"
                  role="radio"
                  aria-checked="${state.displayScale === sc.id}"
                  class="ms-scale-tile ${state.displayScale === sc.id ? 'is-selected' : ''}"
                  data-display-scale="${sc.id}"
                >
                  <span class="ms-scale-aa" style="font-size:${sc.size};">Aa</span>
                  <span class="ms-scale-lbl">${sc.label}</span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="ms-group">
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Brightness</div>
              <div class="ms-row-sub"><span class="ds-mono" data-readout="brightness">${state.brightness}%</span></div>
            </div>
            <div class="ms-slider-box">
              <span class="ms-tiny-icon">${ICONS.sunSm}</span>
              <input type="range" class="ds-slider ms-slider" min="10" max="100" step="1" value="${state.brightness}" data-slider="brightness" aria-label="Display brightness" />
              <span class="ms-tiny-icon">${ICONS.sunLg}</span>
            </div>
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Automatically adjust brightness</div>
            </div>
            ${renderToggle('autoBrightness', state.autoBrightness, 'Automatically adjust brightness')}
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">True Tone</div>
              <div class="ms-row-sub">Automatically adapt display color to ambient lighting.</div>
            </div>
            ${renderToggle('trueTone', state.trueTone, 'True Tone')}
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Night Shift</div>
              <div class="ms-row-sub">Shifts display colors to the warmer end of the spectrum.</div>
            </div>
            ${renderToggle('nightShift', state.nightShift, 'Night Shift')}
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Refresh Rate</div>
            </div>
            <select class="ds-select ms-select" data-select="refreshRate" aria-label="Refresh rate">
              ${['ProMotion (Up to 120Hz)', '60Hz'].map((r) => `<option value="${esc(r)}" ${state.refreshRate === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}
            </select>
          </div>
        </div>
      `;
    }

    function renderPrivacyPane() {
      return `
        <div class="ms-section-label">Security</div>
        <div class="ms-group">
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">FileVault <span class="ds-badge ${state.fileVaultEnabled ? 'ds-badge-success' : 'ds-badge-warning'}">${state.fileVaultEnabled ? 'On' : 'Off'}</span></div>
              <div class="ms-row-sub">Full-disk AES-XTS-256 hardware encryption for Macintosh HD.</div>
            </div>
            ${renderToggle('fileVaultEnabled', state.fileVaultEnabled, 'FileVault')}
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Firewall</div>
              <div class="ms-row-sub">Block unauthorized incoming network connections.</div>
            </div>
            ${renderToggle('firewallEnabled', state.firewallEnabled, 'Firewall')}
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Touch ID &amp; Passkeys</div>
              <div class="ms-row-sub">Use biometric hardware key for passwords, sudo, and SSH.</div>
            </div>
            ${renderToggle('touchIdPasskeys', state.touchIdPasskeys, 'Touch ID and Passkeys')}
          </div>
        </div>

        <div class="ms-section-label">Analytics &amp; Improvements</div>
        <div class="ms-group">
          <label class="ms-row ms-check-row">
            <span class="ms-row-text">
              <span class="ms-row-title">Share Mac Analytics</span>
              <span class="ms-row-sub">Help improve DesignOS stability with anonymized crash diagnostics.</span>
            </span>
            <input type="checkbox" class="ds-checkbox" data-check="analyticsCrash" ${state.analyticsCrash ? 'checked' : ''} />
          </label>
          <div class="ms-divider"></div>
          <label class="ms-row ms-check-row">
            <span class="ms-row-text">
              <span class="ms-row-title">Share App Launch Telemetry</span>
              <span class="ms-row-sub">Measure frame pacing and stylesheet load latency.</span>
            </span>
            <input type="checkbox" class="ds-checkbox" data-check="analyticsPerf" ${state.analyticsPerf ? 'checked' : ''} />
          </label>
          <div class="ms-divider"></div>
          <label class="ms-row ms-check-row">
            <span class="ms-row-text">
              <span class="ms-row-title">Developer Token Diagnostics</span>
              <span class="ms-row-sub">Log missing CSS custom properties in console.</span>
            </span>
            <input type="checkbox" class="ds-checkbox" data-check="analyticsTokens" ${state.analyticsTokens ? 'checked' : ''} />
          </label>
        </div>

        <div class="ms-section-label">Active Sessions (${state.sessions.length})</div>
        <div class="ms-group">
          ${state.sessions.map((s, idx) => `
            ${idx > 0 ? '<div class="ms-divider"></div>' : ''}
            <div class="ms-row">
              <div class="ms-row-text">
                <div class="ms-row-title">${esc(s.device)}</div>
                <div class="ms-row-sub">${esc(s.location)} • ${esc(s.active)}</div>
              </div>
              ${s.current
                ? '<span class="ds-badge ds-badge-success">Current</span>'
                : `<button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-revoke-session="${esc(s.id)}">Revoke</button>`}
            </div>
          `).join('')}
        </div>
      `;
    }

    function renderKeyboardPane() {
      const shortcuts = [
        { label: 'Quick Theme Switcher', keys: ['⌘', 'K'] },
        { label: 'Random Design System', keys: ['R'] },
        { label: 'Toggle CSS Inspector', keys: ['⌘', 'I'] },
        { label: 'Spotlight Search', keys: ['⌘', 'Space'] },
        { label: 'Switch Showcase App', keys: ['1', '–', '6'] },
      ];
      return `
        <div class="ms-group">
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Key repeat rate</div>
              <div class="ms-row-sub"><span class="ds-mono" data-readout="keyRepeat">${state.keyRepeat}%</span></div>
            </div>
            <div class="ms-slider-box ms-slider-ticks">
              <span class="ms-tick-lbl">Slow</span>
              <input type="range" class="ds-slider ms-slider" min="10" max="100" step="10" value="${state.keyRepeat}" data-slider="keyRepeat" aria-label="Key repeat rate" />
              <span class="ms-tick-lbl">Fast</span>
            </div>
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Delay until repeat</div>
              <div class="ms-row-sub"><span class="ds-mono" data-readout="delayUntilRepeat">${state.delayUntilRepeat}%</span></div>
            </div>
            <div class="ms-slider-box ms-slider-ticks">
              <span class="ms-tick-lbl">Long</span>
              <input type="range" class="ds-slider ms-slider" min="10" max="100" step="10" value="${state.delayUntilRepeat}" data-slider="delayUntilRepeat" aria-label="Delay until repeat" />
              <span class="ms-tick-lbl">Short</span>
            </div>
          </div>
        </div>

        <div class="ms-group">
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Dictation</div>
              <div class="ms-row-sub">On-device speech recognition in English (US).</div>
            </div>
            ${renderToggle('dictationEnabled', state.dictationEnabled, 'Dictation')}
          </div>
          <div class="ms-divider"></div>
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title">Use smart quotes and dashes</div>
            </div>
            ${renderToggle('smartQuotes', state.smartQuotes, 'Use smart quotes and dashes')}
          </div>
        </div>

        <div class="ms-section-label">Keyboard Shortcuts</div>
        <div class="ms-group">
          ${shortcuts.map((sc, idx) => `
            ${idx > 0 ? '<div class="ms-divider"></div>' : ''}
            <div class="ms-row">
              <span class="ms-row-title">${esc(sc.label)}</span>
              <span class="ms-kbd-group">
                ${sc.keys.map((k) => `<kbd class="ds-kbd ms-kbd">${esc(k)}</kbd>`).join('')}
              </span>
            </div>
          `).join('')}
        </div>
      `;
    }

    function renderAccountPane() {
      const devices = [
        { name: 'MacBook Pro 16"', sub: 'This Mac • DesignOS 15.4', icon: 'displays' },
        { name: 'iPhone 16 Pro', sub: 'iOS 19.2 • San Francisco', icon: 'wifi' },
        { name: 'iPad Pro 13"', sub: 'iPadOS 19.2 • Synced', icon: 'appearance' },
      ];
      return `
        <div class="ms-about-hero">
          <div class="ds-avatar ms-avatar-xl">AR</div>
          <h3 class="ms-about-title">Alex Rivera</h3>
          <p class="ms-row-sub">alex.rivera@designos.studio</p>
        </div>

        <div class="ms-group">
          <div class="ms-row ms-row-stack">
            <div class="ms-storage-head">
              <div class="ms-row-title">Cloud Storage</div>
              <div class="ms-row-sub ds-mono">148 GB of 2 TB used</div>
            </div>
            <div class="ms-storage-bar">
              <span class="ms-storage-seg" style="width:18%;background:var(--ds-accent);"></span>
              <span class="ms-storage-seg" style="width:11%;background:var(--ds-info);"></span>
              <span class="ms-storage-seg" style="width:6%;background:var(--ds-success);"></span>
            </div>
          </div>
        </div>

        <div class="ms-section-label">Devices</div>
        <div class="ms-group">
          ${devices.map((d, idx) => `
            ${idx > 0 ? '<div class="ms-divider"></div>' : ''}
            <div class="ms-row">
              <div class="ms-row-lead">
                ${renderIconBadge(d.icon, idx === 0 ? 'accent' : 'muted')}
                <div class="ms-row-text">
                  <div class="ms-row-title">${esc(d.name)}</div>
                  <div class="ms-row-sub">${esc(d.sub)}</div>
                </div>
              </div>
              <span class="ds-badge">${idx === 0 ? 'Active' : 'Signed In'}</span>
            </div>
          `).join('')}
        </div>

        <div class="ms-group ms-danger-group">
          <div class="ms-row">
            <div class="ms-row-text">
              <div class="ms-row-title" style="color:var(--ds-danger);">Reset Preferences / Sign Out</div>
              <div class="ms-row-sub">Restore all System Settings panes to their default values.</div>
            </div>
            ${state.confirmReset ? `
              <div class="ms-inline-actions">
                <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-cancel-reset>Cancel</button>
                <button type="button" class="ds-btn ds-btn-danger ds-btn-sm" data-confirm-reset>Confirm Reset</button>
              </div>
            ` : `
              <button type="button" class="ds-btn ds-btn-danger ds-btn-sm" data-ask-reset>Reset Preferences…</button>
            `}
          </div>
        </div>
      `;
    }

    function renderActivePane() {
      switch (activePane) {
        case 'appearance': return renderAppearancePane();
        case 'wifi': return renderWifiPane();
        case 'bluetooth': return renderBluetoothPane();
        case 'network': return renderNetworkPane();
        case 'notifications': return renderNotificationsPane();
        case 'sound': return renderSoundPane();
        case 'focus': return renderFocusPane();
        case 'general': return renderGeneralPane();
        case 'general:about': return renderGeneralAbout();
        case 'general:update': return renderGeneralUpdate();
        case 'general:storage': return renderGeneralStorage();
        case 'general:airdrop': return renderGeneralAirdrop();
        case 'displays': return renderDisplaysPane();
        case 'privacy': return renderPrivacyPane();
        case 'keyboard': return renderKeyboardPane();
        case 'account': return renderAccountPane();
        default: return renderAppearancePane();
      }
    }

    function renderSidebarContent() {
      const q = searchQuery.trim().toLowerCase();
      const activeTop = activePane.startsWith('general:') ? 'general' : activePane;
      const currentNet = state.knownNetworks.find((n) => n.id === state.activeNetworkId);

      if (q) {
        const matchedPanes = ALL_SIDEBAR_ITEMS.filter((i) => i.label.toLowerCase().includes(q));
        const matchedSettings = SETTING_INDEX.filter(
          (s) => s.label.toLowerCase().includes(q) || s.keywords.includes(q)
        ).slice(0, 8);

        if (!matchedPanes.length && !matchedSettings.length) {
          return `<div class="ms-search-empty">No settings matching “${esc(searchQuery)}”</div>`;
        }

        return `
          ${matchedPanes.length ? `
            <div class="ms-side-group-lbl">Panes</div>
            <div class="ms-side-group">
              ${matchedPanes.map((item) => `
                <button type="button" class="ds-sidebar-item ms-side-item ${activeTop === item.id ? 'is-active' : ''}" data-pane-id="${item.id}">
                  ${renderIconBadge(item.icon, item.tone)}
                  <span class="ms-side-label">${esc(item.label)}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}
          ${matchedSettings.length ? `
            <div class="ms-side-group-lbl">Matching Settings</div>
            <div class="ms-side-group">
              ${matchedSettings.map((s) => `
                <button type="button" class="ds-sidebar-item ms-side-item ms-search-hit" data-pane-id="${s.pane}" data-hit-label="${esc(s.label)}">
                  <span class="ms-hit-title">${esc(s.label)}</span>
                  <span class="ms-hit-pane">${esc(getPaneTitle(s.pane))}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}
        `;
      }

      return SIDEBAR_GROUPS.map((group) => `
        <div class="ms-side-group">
          ${group.items.map((item) => {
            let sub = '';
            if (item.id === 'wifi') {
              sub = state.wifiEnabled
                ? `<span class="ms-side-sub"><span class="ms-mini-dot is-on"></span>${esc(currentNet ? currentNet.name : 'Connected')}</span>`
                : `<span class="ms-side-sub">Off</span>`;
            } else if (item.id === 'bluetooth') {
              sub = `<span class="ms-side-sub">${state.bluetoothEnabled ? 'On' : 'Off'}</span>`;
            }
            return `
              <button type="button" class="ds-sidebar-item ms-side-item ${activeTop === item.id ? 'is-active' : ''}" data-pane-id="${item.id}">
                ${renderIconBadge(item.icon, item.tone)}
                <span class="ms-side-text">
                  <span class="ms-side-label">${esc(item.label)}</span>
                  ${sub}
                </span>
              </button>
            `;
          }).join('')}
        </div>
      `).join('');
    }

    function renderAll() {
      const winEl = container.querySelector('.ms-window');
      if (winEl) {
        winEl.dataset.iconSize = state.sidebarIconSize.toLowerCase();
        winEl.classList.toggle('ms-reduce-motion', state.reduceMotion);
        winEl.classList.toggle('ms-reduce-trans', state.reduceTransparency);
      }

      const profileBtn = container.querySelector('[data-profile-row]');
      if (profileBtn) {
        profileBtn.classList.toggle('is-active', activePane === 'account');
      }

      const sideNav = container.querySelector('[data-sidebar-list]');
      if (sideNav) {
        sideNav.classList.toggle('is-searching', Boolean(searchQuery.trim()));
        sideNav.innerHTML = renderSidebarContent();
      }

      const clearBtn = container.querySelector('[data-search-clear]');
      if (clearBtn) clearBtn.hidden = !searchQuery;

      const titleEl = container.querySelector('[data-pane-title]');
      if (titleEl) {
        const isSub = activePane.startsWith('general:');
        titleEl.innerHTML = isSub
          ? `<span class="ms-crumb" data-pane-id="general">General</span><span class="ms-crumb-sep">›</span><span>${esc(getPaneTitle(activePane))}</span>`
          : esc(getPaneTitle(activePane));
      }

      const backBtn = container.querySelector('[data-nav-back]');
      const fwdBtn = container.querySelector('[data-nav-fwd]');
      if (backBtn) backBtn.disabled = navIndex <= 0;
      if (fwdBtn) fwdBtn.disabled = navIndex >= navHistory.length - 1;

      const contentEl = container.querySelector('[data-pane-content]');
      if (contentEl) {
        contentEl.innerHTML = (highlightLabel
          ? `<div class="ms-search-banner">Showing setting: <strong>${esc(highlightLabel)}</strong></div>`
          : '') + renderActivePane();
      }
    }

    /* ---------- Mount Shell & Scoped Styles ---------- */

    container.innerHTML = `
      <style>
        .ms-stage-pad {
          flex: 1;
          display: flex;
          flex-direction: column;
          width: 100%;
          min-width: 0;
          min-height: 100%;
          padding: var(--ds-stage-pad-y) var(--ds-stage-pad-x);
        }
        .ms-window {
          flex: 1;
          width: 100%;
          min-width: 0;
          display: grid;
          grid-template-columns: clamp(220px, 23cqi, 264px) minmax(0, 1fr);
          min-height: 600px;
          max-height: 780px;
          background: var(--ds-bg);
          color: var(--ds-text);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          border-radius: var(--ds-radius-lg);
          box-shadow: var(--ds-shadow-lg);
          overflow: hidden;
          font-family: var(--ds-font-sans);
          font-size: var(--ds-text-sm);
          line-height: 1.4;
        }
        .ms-reduce-motion * {
          transition: none !important;
          animation: none !important;
        }
        .ms-window .ds-mono,
        .ms-window .ds-badge,
        .ms-window [data-readout],
        .ms-kv-v,
        .ms-count-badge,
        .ms-tick-lbl,
        .ms-storage-head .ms-row-sub,
        .ms-monitor-win,
        .ms-select-sm {
          font-variant-numeric: tabular-nums;
        }

        /* Left Recessed Sidebar */
        .ms-sidebar {
          background: var(--ds-bg-subtle);
          border-right: var(--ds-border-width, 1px) solid var(--ds-hairline);
          display: flex;
          flex-direction: column;
          min-width: 0;
          min-height: 0;
          padding: 0;
          gap: 0;
        }
        .ms-sidebar-top {
          padding: var(--ds-space-3) var(--ds-space-3) var(--ds-space-2);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          flex-shrink: 0;
          min-width: 0;
        }
        .ms-traffic {
          display: flex;
          align-items: center;
          gap: calc(7px * var(--ds-density, 1));
          padding-left: var(--ds-space-1);
        }
        .ms-traffic .app-set-dot {
          width: 12px;
          height: 12px;
          border-radius: 9999px;
          display: inline-block;
          border: 1px solid rgba(0, 0, 0, 0.12);
          flex-shrink: 0;
        }
        .ms-search-wrap {
          position: relative;
          display: flex;
          align-items: center;
          min-width: 0;
        }
        .ms-search-icon {
          position: absolute;
          left: var(--ds-space-2);
          width: 14px;
          height: 14px;
          color: var(--ds-text-muted);
          pointer-events: none;
          display: inline-flex;
        }
        .ms-search-input {
          width: 100%;
          min-width: 0;
          min-height: calc(30px * var(--ds-density, 1));
          height: calc(30px * var(--ds-density, 1));
          padding: var(--ds-space-1) calc(26px * var(--ds-density, 1)) var(--ds-space-1) calc(28px * var(--ds-density, 1));
          font-size: var(--ds-text-xs);
          background: var(--ds-surface-inset);
          color: var(--ds-text);
          border: 1px solid var(--ds-border);
          border-radius: var(--ds-radius-sm);
          outline: none;
          font-family: var(--ds-font-sans);
        }
        .ms-search-input:focus {
          background: var(--ds-surface);
          border-color: var(--ds-accent);
          box-shadow: var(--ds-focus-ring);
        }
        .ms-search-clear {
          position: absolute;
          right: var(--ds-space-1);
          width: 18px;
          height: 18px;
          border-radius: 9999px;
          border: none;
          background: var(--ds-border-strong);
          color: var(--ds-surface);
          font-size: var(--ds-text-xs);
          line-height: 1;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0;
        }
        .ms-search-clear[hidden] { display: none; }

        /* Profile Row */
        .ms-profile-row {
          appearance: none;
          width: 100%;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          padding: var(--ds-space-2);
          border-radius: var(--ds-radius-md);
          border: 1px solid transparent;
          background: transparent;
          color: var(--ds-text);
          text-align: left;
          cursor: pointer;
          font-family: var(--ds-font-sans);
          transition: background 120ms ease;
        }
        .ms-profile-row:hover {
          background: var(--ds-surface-hover);
        }
        .ms-profile-row.is-active {
          background: var(--ds-accent);
          color: var(--ds-text-on-accent);
        }
        .ms-profile-row.is-active .ms-profile-sub,
        .ms-profile-row.is-active .ms-chev {
          color: var(--ds-text-on-accent);
          opacity: 0.85;
        }
        .ms-avatar-38 {
          width: calc(36px * var(--ds-density, 1));
          height: calc(36px * var(--ds-density, 1));
          border-radius: 9999px;
          background: var(--ds-accent-gradient, var(--ds-accent));
          color: var(--ds-text-on-accent);
          font-size: var(--ds-text-xs);
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .ms-avatar-xl {
          width: calc(68px * var(--ds-density, 1));
          height: calc(68px * var(--ds-density, 1));
          border-radius: 9999px;
          background: var(--ds-accent-gradient, var(--ds-accent));
          color: var(--ds-text-on-accent);
          font-size: var(--ds-text-xl);
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--ds-shadow-md);
        }
        .ms-profile-info {
          min-width: 0;
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .ms-profile-name {
          font-weight: 600;
          font-size: var(--ds-text-sm);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .ms-profile-sub {
          font-size: var(--ds-text-2xs);
          color: var(--ds-text-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* Sidebar Navigation List */
        .ms-side-scroll {
          flex: 1;
          min-width: 0;
          min-height: 0;
          overflow-y: auto;
          padding: var(--ds-space-1) var(--ds-space-2) var(--ds-space-3);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
        }
        .ms-side-group {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }
        .ms-side-group-lbl {
          font-size: var(--ds-text-2xs);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: var(--ds-text-muted);
          padding: var(--ds-space-1) var(--ds-space-2) 2px;
        }
        .ms-side-item {
          padding: calc(6px * var(--ds-density, 1)) var(--ds-space-2);
          border-radius: var(--ds-radius-sm);
          gap: var(--ds-space-2);
          font-size: var(--ds-text-xs);
          font-weight: 500;
          color: var(--ds-text);
          align-items: center;
          min-width: 0;
        }
        .ms-window[data-icon-size="small"] .ms-side-item {
          padding: var(--ds-space-1) var(--ds-space-2);
          font-size: var(--ds-text-xs);
        }
        .ms-window[data-icon-size="large"] .ms-side-item {
          padding: var(--ds-space-2) var(--ds-space-2);
          font-size: var(--ds-text-sm);
        }
        .ms-side-item.is-active {
          background: var(--ds-accent);
          color: var(--ds-text-on-accent);
        }
        .ms-side-item.is-active .ms-side-sub,
        .ms-side-item.is-active .ms-hit-pane {
          color: var(--ds-text-on-accent);
          opacity: 0.85;
        }
        .ms-side-text {
          display: flex;
          flex-direction: column;
          min-width: 0;
          flex: 1;
        }
        .ms-side-label {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          line-height: 1.25;
        }
        .ms-side-sub {
          font-size: var(--ds-text-2xs);
          color: var(--ds-text-muted);
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-1);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .ms-mini-dot {
          width: 6px;
          height: 6px;
          border-radius: 9999px;
          background: var(--ds-text-muted);
          display: inline-block;
          flex-shrink: 0;
        }
        .ms-mini-dot.is-on { background: var(--ds-success); }

        .ms-search-hit {
          flex-direction: column;
          align-items: flex-start;
          gap: 1px;
          padding: calc(6px * var(--ds-density, 1)) var(--ds-space-2);
        }
        .ms-hit-title {
          font-size: var(--ds-text-xs);
          font-weight: 600;
          max-width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .ms-hit-pane { font-size: var(--ds-text-2xs); color: var(--ds-text-muted); }
        .ms-search-empty {
          padding: var(--ds-space-4) var(--ds-space-2);
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          text-align: center;
        }

        /* 22x22 macOS Rounded-Square Semantic Icon Badges */
        .ms-icon-badge {
          width: 22px;
          height: 22px;
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: var(--ds-text-on-accent);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22);
        }
        .ms-window[data-icon-size="small"] .ms-icon-badge:not(.ms-badge-lg) { width: 19px; height: 19px; border-radius: 5px; }
        .ms-window[data-icon-size="large"] .ms-icon-badge:not(.ms-badge-lg) { width: 26px; height: 26px; border-radius: 7px; }
        .ms-icon-badge svg { width: 13px; height: 13px; }
        .ms-icon-badge.ms-badge-lg { width: 32px; height: 32px; border-radius: 8px; }
        .ms-icon-badge.ms-badge-lg svg { width: 18px; height: 18px; }

        .ms-tone-accent { background: var(--ds-accent); }
        .ms-tone-info { background: var(--ds-info); color: #FFFFFF; }
        .ms-tone-success { background: var(--ds-success); color: #FFFFFF; }
        .ms-tone-warning { background: var(--ds-warning); color: #111111; }
        .ms-tone-danger { background: var(--ds-danger); color: #FFFFFF; }
        .ms-tone-secondary { background: var(--ds-accent-secondary); color: #FFFFFF; }
        .ms-tone-muted { background: color-mix(in srgb, var(--ds-text-muted) 80%, var(--ds-surface-inset)); color: var(--ds-surface); }

        .ms-app-badge {
          width: 28px;
          height: 28px;
          border-radius: 7px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: var(--ds-text-sm);
          flex-shrink: 0;
        }

        /* Right Detail Pane */
        .ms-detail {
          display: flex;
          flex-direction: column;
          min-width: 0;
          min-height: 0;
          background: var(--ds-bg);
        }
        .ms-pane-header {
          min-height: calc(50px * var(--ds-density, 1));
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          padding: var(--ds-space-2) var(--ds-card-pad);
          background: color-mix(in srgb, var(--ds-bg) 88%, var(--ds-surface));
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-hairline);
          backdrop-filter: blur(12px);
          position: sticky;
          top: 0;
          z-index: 4;
        }
        .ms-reduce-trans .ms-pane-header {
          background: var(--ds-surface);
          backdrop-filter: none;
        }
        .ms-header-left {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-width: 0;
          flex: 1;
        }
        .ms-nav-pair {
          display: inline-flex;
          align-items: center;
          gap: 2px;
          flex-shrink: 0;
        }
        .ms-nav-btn {
          appearance: none;
          width: calc(28px * var(--ds-density, 1));
          height: calc(28px * var(--ds-density, 1));
          border-radius: var(--ds-radius-sm);
          border: 1px solid transparent;
          background: transparent;
          color: var(--ds-text);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0;
        }
        .ms-nav-btn svg { width: 15px; height: 15px; }
        .ms-nav-btn:not(:disabled):hover {
          background: var(--ds-surface-hover);
          border-color: var(--ds-border);
        }
        .ms-nav-btn:disabled {
          opacity: 0.32;
          cursor: default;
        }
        .ms-pane-title {
          margin: 0;
          font-family: var(--ds-font-display);
          font-size: var(--ds-text-md);
          font-weight: var(--ds-heading-weight, 700);
          letter-spacing: var(--ds-heading-tracking, -0.015em);
          color: var(--ds-text);
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-1);
          min-width: 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .ms-crumb {
          color: var(--ds-text-muted);
          font-weight: 500;
          cursor: pointer;
        }
        .ms-crumb:hover { color: var(--ds-text); }
        .ms-crumb-sep { color: var(--ds-text-muted); font-weight: 400; }

        .ms-saved-pill {
          font-size: var(--ds-text-2xs);
          font-weight: 600;
          padding: 3px var(--ds-space-2);
          border-radius: var(--ds-radius-pill);
          background: color-mix(in srgb, var(--ds-success) 14%, var(--ds-surface));
          color: var(--ds-success);
          border: 1px solid color-mix(in srgb, var(--ds-success) 30%, transparent);
          opacity: 0;
          transform: translateY(-2px);
          transition: opacity 160ms ease, transform 160ms ease;
          pointer-events: none;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .ms-saved-pill.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .ms-pane-scroll {
          flex: 1;
          min-width: 0;
          min-height: 0;
          overflow-y: auto;
          padding: var(--ds-panel-pad) var(--ds-card-pad) var(--ds-space-6);
        }
        .ms-pane-content {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          min-width: 0;
        }
        .ms-search-banner {
          font-size: var(--ds-text-xs);
          padding: var(--ds-space-2) var(--ds-space-3);
          border-radius: var(--ds-radius-sm);
          background: var(--ds-accent-soft);
          color: var(--ds-text);
          border: 1px solid color-mix(in srgb, var(--ds-accent) 26%, transparent);
          overflow-wrap: break-word;
        }

        /* Grouped Inset Preference Cards */
        .ms-section-label {
          font-size: var(--ds-text-xs);
          font-weight: 700;
          color: var(--ds-text-secondary);
          padding: var(--ds-space-1) var(--ds-space-1) 0;
          margin-bottom: calc(var(--ds-space-1) * -1.25);
        }
        .ms-group {
          background: var(--ds-surface);
          border: var(--ds-border-width, 1px) solid var(--ds-border-subtle);
          border-radius: var(--ds-radius-md);
          overflow: hidden;
          min-width: 0;
        }
        .ms-danger-group {
          border-color: color-mix(in srgb, var(--ds-danger) 35%, var(--ds-border));
        }
        .ms-divider {
          height: var(--ds-border-width, 1px);
          background: var(--ds-divider-soft);
          margin-left: var(--ds-panel-pad);
        }
        .ms-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          padding: var(--ds-space-3) var(--ds-panel-pad);
          min-height: calc(44px * var(--ds-density, 1));
          flex-wrap: wrap;
          min-width: 0;
        }
        .ms-row-top { align-items: flex-start; }
        .ms-row-stack {
          flex-direction: column;
          align-items: stretch;
          gap: var(--ds-space-3);
        }
        .ms-row-head {
          min-width: 0;
        }
        .ms-row-clickable {
          cursor: pointer;
          transition: background 110ms ease;
        }
        .ms-row-clickable:hover {
          background: var(--ds-surface-hover);
        }
        .ms-row-lead {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-width: 0;
          flex: 1 1 180px;
        }
        .ms-row-text {
          min-width: 0;
          flex: 1 1 180px;
        }
        .ms-row-title {
          font-size: var(--ds-text-sm);
          font-weight: 500;
          color: var(--ds-text);
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
          min-width: 0;
          overflow-wrap: break-word;
        }
        .ms-row-sub {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          margin-top: 2px;
          min-width: 0;
          overflow-wrap: break-word;
        }
        .ms-row-sub code {
          font-family: var(--ds-font-mono);
          font-size: 0.94em;
          overflow-wrap: anywhere;
        }
        .ms-inline-actions {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
          max-width: 100%;
          min-width: 0;
        }
        .ms-dimmed { opacity: 0.55; }

        /* Compact macOS Controls */
        .ms-toggle {
          width: 38px;
          height: 22px;
          flex-shrink: 0;
        }
        .ms-toggle::after {
          width: 16px;
          height: 16px;
        }
        .ms-toggle.is-on::after,
        .ms-toggle[aria-checked="true"]::after {
          transform: translateX(16px);
        }
        .ms-select {
          width: auto;
          min-width: 130px;
          max-width: 230px;
          min-height: calc(30px * var(--ds-density, 1));
          height: calc(30px * var(--ds-density, 1));
          padding: 2px var(--ds-space-2);
          font-size: var(--ds-text-xs);
        }
        .ms-select-sm {
          width: auto;
          min-width: 82px;
          min-height: calc(30px * var(--ds-density, 1));
          height: calc(30px * var(--ds-density, 1));
          padding: 2px var(--ds-space-2);
          font-size: var(--ds-text-xs);
        }
        .ms-slider-box {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          max-width: 100%;
          min-width: 0;
        }
        .ms-slider {
          width: 140px;
          max-width: 100%;
        }
        .ms-tick-lbl {
          font-size: var(--ds-text-2xs);
          color: var(--ds-text-muted);
          white-space: nowrap;
        }
        .ms-chev {
          width: 14px;
          height: 14px;
          color: var(--ds-text-muted);
          display: inline-flex;
          flex-shrink: 0;
        }
        .ms-tiny-icon {
          width: 14px;
          height: 14px;
          color: var(--ds-text-muted);
          display: inline-flex;
          flex-shrink: 0;
        }
        .ms-check-slot {
          width: 14px;
          height: 14px;
          color: var(--ds-accent);
          display: inline-flex;
          flex-shrink: 0;
        }
        .ms-status-dot {
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          background: var(--ds-border-strong);
          display: inline-block;
          flex-shrink: 0;
        }
        .ms-status-dot.is-on { background: var(--ds-success); }
        .ms-count-badge {
          min-width: 20px;
          height: 20px;
          padding: 0 6px;
          border-radius: 9999px;
          background: var(--ds-danger);
          color: #FFFFFF;
          font-size: var(--ds-text-2xs);
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        /* Appearance 3-Thumbnail Mode Picker */
        .ms-mode-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: var(--ds-space-2);
        }
        .ms-mode-tile {
          appearance: none;
          border: 1px solid var(--ds-hairline);
          border-radius: var(--ds-radius-md);
          background: var(--ds-bg-subtle);
          color: var(--ds-text);
          padding: var(--ds-space-2);
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: calc(6px * var(--ds-density, 1));
          font-family: var(--ds-font-sans);
          min-width: 0;
          transition: border-color 130ms ease, box-shadow 130ms ease, background 130ms ease;
        }
        .ms-mode-tile:hover { background: var(--ds-surface-hover); }
        .ms-mode-tile.is-selected {
          border-color: transparent; box-shadow: 0 0 0 1.5px color-mix(in srgb, var(--ds-accent) 70%, transparent);
          background: color-mix(in srgb, var(--ds-accent) 7%, var(--ds-surface));
        }
        .ms-mode-label { font-size: var(--ds-text-xs); font-weight: 600; }
        .ms-mode-sub { font-size: var(--ds-text-2xs); color: var(--ds-text-muted); margin-top: -2px; text-align: center; }

        .ms-mini-desk {
          width: 100%;
          height: 58px;
          border-radius: 6px;
          padding: 7px;
          display: flex;
          align-items: stretch;
          position: relative;
          overflow: hidden;
          border: 1px solid var(--ds-border);
        }
        .ms-mini-light {
          background: linear-gradient(135deg, color-mix(in srgb, var(--ds-accent) 18%, #F4F6FA), #E6ECF5);
        }
        .ms-mini-dark {
          background: linear-gradient(135deg, color-mix(in srgb, var(--ds-accent) 24%, #1A1D24), #0F1117);
        }
        .ms-mini-auto {
          background: linear-gradient(115deg, #EEF2F8 49.5%, #161922 50.5%);
        }
        .ms-mini-win {
          width: 100%;
          border-radius: 4px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          border: 1px solid rgba(127, 127, 127, 0.28);
          background: #FFFFFF;
        }
        .ms-mini-dark .ms-mini-win { background: #1E212B; }
        .ms-mini-auto .ms-mini-win { background: linear-gradient(90deg, #FFFFFF 50%, #1E212B 50%); }
        .ms-mini-dots {
          display: flex;
          gap: 3px;
          padding: 4px 5px;
          border-bottom: 1px solid rgba(127, 127, 127, 0.2);
        }
        .ms-mini-dots i {
          width: 4px;
          height: 4px;
          border-radius: 9999px;
          display: block;
        }
        .ms-mini-dots i:nth-child(1) { background: #FF5F56; }
        .ms-mini-dots i:nth-child(2) { background: #FFBD2E; }
        .ms-mini-dots i:nth-child(3) { background: #27C93F; }
        .ms-mini-split {
          flex: 1;
          display: grid;
          grid-template-columns: 28% 1fr;
        }
        .ms-mini-side {
          background: rgba(127, 127, 127, 0.14);
          border-right: 1px solid rgba(127, 127, 127, 0.18);
        }
        .ms-mini-body {
          padding: 5px 6px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .ms-mini-accent {
          width: 24px;
          height: 5px;
          border-radius: 9999px;
        }
        .ms-mini-bar {
          height: 4px;
          border-radius: 2px;
          background: rgba(127, 127, 127, 0.3);
          width: 85%;
        }
        .ms-mini-bar.short { width: 52%; }

        /* Accent Color Dot Row */
        .ms-accent-dots {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
        }
        .ms-accent-dot {
          width: 20px;
          height: 20px;
          border-radius: 9999px;
          border: none;
          background: var(--dot-color);
          cursor: pointer;
          padding: 0;
          box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.16);
          position: relative;
        }
        .ms-accent-dot.is-active {
          box-shadow: inset 0 0 0 2.5px #FFFFFF, 0 0 0 2px var(--dot-color);
        }

        .ms-theme-meta {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
        }
        .ms-radio-col {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          min-width: 0;
        }
        .ms-radio-opt {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          font-size: var(--ds-text-xs);
          color: var(--ds-text-secondary);
          cursor: pointer;
          min-width: 0;
        }
        .ms-preview-well {
          margin: 0 var(--ds-panel-pad) var(--ds-space-3);
          padding: var(--ds-space-2) var(--ds-space-3);
          border-radius: var(--ds-radius-sm);
          background: var(--ds-bg-subtle);
          color: var(--ds-text-secondary);
          line-height: 1.45;
          overflow-wrap: break-word;
        }

        /* Wi-Fi Signal & Details Drawer */
        .ms-signal {
          display: inline-flex;
          align-items: flex-end;
          gap: 2px;
          height: 14px;
          flex-shrink: 0;
        }
        .ms-sig-b {
          width: 3px;
          border-radius: 1px;
          background: var(--ds-border-strong);
        }
        .ms-sig-b.is-lit { background: var(--ds-text); }
        .ms-sig-b1 { height: 4px; }
        .ms-sig-b2 { height: 7px; }
        .ms-sig-b3 { height: 10px; }
        .ms-sig-b4 { height: 14px; }
        .ms-drawer {
          padding: var(--ds-space-3) var(--ds-panel-pad);
          background: var(--ds-bg-subtle);
          border-top: var(--ds-border-width, 1px) solid var(--ds-divider-soft);
        }
        .ms-kv-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: var(--ds-space-2) var(--ds-space-4);
        }
        .ms-kv-grid > div {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }
        .ms-kv-k { font-size: var(--ds-text-2xs); color: var(--ds-text-muted); }
        .ms-kv-v {
          font-size: var(--ds-text-xs);
          color: var(--ds-text);
          overflow-wrap: anywhere;
        }

        /* Notifications Mini Illustrations */
        .ms-notif-illus {
          width: 100%;
          height: 54px;
          border-radius: 6px;
          background: var(--ds-surface-inset);
          border: 1px solid var(--ds-border);
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ms-notif-bar {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 8px;
          background: var(--ds-border);
        }
        .ms-notif-banner {
          position: absolute;
          top: 14px;
          right: 6px;
          width: 72%;
          padding: 5px 6px;
          border-radius: 5px;
          background: var(--ds-surface);
          border: 1px solid var(--ds-hairline);
          box-shadow: var(--ds-shadow-sm);
          display: flex;
          align-items: center;
          gap: 5px;
        }
        .ms-notif-dot {
          width: 10px;
          height: 10px;
          border-radius: 3px;
          background: var(--ds-accent);
          flex-shrink: 0;
        }
        .ms-notif-lines {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .ms-notif-lines i {
          display: block;
          height: 3px;
          border-radius: 2px;
          background: var(--ds-text-muted);
          opacity: 0.55;
        }
        .ms-notif-lines i.short { width: 60%; }
        .ms-notif-act {
          width: 14px;
          height: 12px;
          border-radius: 3px;
          background: var(--ds-accent-soft);
          border: 1px solid var(--ds-accent);
        }
        .ms-notif-empty {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          margin-top: 6px;
        }

        /* General About / Update / Storage */
        .ms-about-hero {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: var(--ds-space-3) 0 var(--ds-space-1);
          gap: var(--ds-space-2);
        }
        .ms-os-emblem {
          width: calc(62px * var(--ds-density, 1));
          height: calc(62px * var(--ds-density, 1));
          border-radius: 16px;
          background: var(--ds-accent-gradient, var(--ds-accent));
          color: var(--ds-text-on-accent);
          font-family: var(--ds-font-display);
          font-size: var(--ds-text-xl);
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--ds-shadow-md);
          flex-shrink: 0;
        }
        .ms-os-emblem.ms-emblem-sm {
          width: calc(40px * var(--ds-density, 1));
          height: calc(40px * var(--ds-density, 1));
          border-radius: 10px;
          font-size: var(--ds-text-md);
          box-shadow: var(--ds-shadow-sm);
        }
        .ms-about-title {
          margin: var(--ds-space-1) 0 0;
          font-family: var(--ds-font-display);
          font-size: var(--ds-text-lg);
          font-weight: var(--ds-heading-weight, 700);
          overflow-wrap: break-word;
        }
        .ms-progress-wrap { padding: 0 var(--ds-panel-pad) var(--ds-space-3); }
        .ms-progress-track {
          height: 6px;
          border-radius: 9999px;
          background: var(--ds-surface-inset);
          overflow: hidden;
        }
        .ms-progress-fill {
          height: 100%;
          border-radius: 9999px;
          background: var(--ds-accent);
          transition: width 160ms ease;
        }
        .ms-storage-head {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
        }
        .ms-storage-bar {
          height: 16px;
          border-radius: 6px;
          background: var(--ds-surface-inset);
          border: 1px solid var(--ds-border);
          overflow: hidden;
          display: flex;
          gap: 1px;
        }
        .ms-storage-seg { height: 100%; display: block; }
        .ms-storage-legend {
          display: flex;
          flex-wrap: wrap;
          gap: var(--ds-space-2) var(--ds-space-3);
          font-size: var(--ds-text-2xs);
          color: var(--ds-text-muted);
        }
        .ms-legend-item {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }
        .ms-legend-item i,
        .ms-legend-dot {
          width: 9px;
          height: 9px;
          border-radius: 3px;
          display: inline-block;
          flex-shrink: 0;
        }

        /* Displays Monitor & Resolution Tiles */
        .ms-display-stage {
          padding: var(--ds-space-4) var(--ds-panel-pad) var(--ds-space-3);
          display: flex;
          justify-content: center;
          background: var(--ds-bg-subtle);
        }
        .ms-monitor {
          display: flex;
          flex-direction: column;
          align-items: center;
          max-width: 100%;
        }
        .ms-monitor-screen {
          width: min(210px, 100%);
          height: 122px;
          border-radius: 8px;
          border: 4px solid var(--ds-text);
          background: var(--ds-accent-gradient, var(--ds-accent));
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--ds-shadow-md);
        }
        .ms-monitor-bar {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 12px;
          background: rgba(0, 0, 0, 0.24);
        }
        .ms-monitor-win {
          padding: 7px 11px;
          border-radius: 6px;
          background: color-mix(in srgb, var(--ds-surface) 92%, transparent);
          color: var(--ds-text);
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 2px;
          font-size: var(--ds-text-2xs);
          font-weight: 600;
          box-shadow: var(--ds-shadow-sm);
        }
        .ms-monitor-stand {
          width: 48px;
          height: 12px;
          background: var(--ds-border-strong);
          border-radius: 0 0 6px 6px;
        }
        .ms-scale-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: var(--ds-space-2);
        }
        .ms-scale-tile {
          appearance: none;
          border: 1px solid var(--ds-hairline);
          border-radius: var(--ds-radius-md);
          background: var(--ds-bg-subtle);
          color: var(--ds-text);
          padding: var(--ds-space-2) var(--ds-space-1);
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--ds-space-1);
          font-family: var(--ds-font-sans);
          min-width: 0;
        }
        .ms-scale-tile.is-selected {
          border-color: transparent; box-shadow: 0 0 0 1.5px color-mix(in srgb, var(--ds-accent) 70%, transparent);
          background: color-mix(in srgb, var(--ds-accent) 8%, var(--ds-surface));
        }
        .ms-scale-aa {
          font-weight: 700;
          line-height: 24px;
          height: 24px;
        }
        .ms-scale-lbl {
          font-size: var(--ds-text-2xs);
          color: var(--ds-text-secondary);
          text-align: center;
        }

        /* Privacy Checkboxes & Keyboard Keycaps */
        .ms-check-row { cursor: pointer; }
        .ms-kbd-group {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-1);
          flex-wrap: wrap;
        }
        .ms-kbd {
          min-width: 22px;
          padding: 2px 6px;
          font-size: var(--ds-text-2xs);
          font-family: var(--ds-font-mono);
          border-radius: 5px;
          background: var(--ds-surface-inset);
          border: 1px solid var(--ds-hairline);
          color: var(--ds-text);
          box-shadow: 0 1px 0 var(--ds-border-strong);
        }

        /* Container-Responsive Tiers (Desktop / Narrow Desktop / Tablet / Mobile) */
        @container ds-stage (max-width: 1020px) {
          .ms-window {
            grid-template-columns: 224px minmax(0, 1fr);
          }
          .ms-pane-header {
            padding: var(--ds-space-2) var(--ds-panel-pad);
          }
          .ms-pane-scroll {
            padding: var(--ds-panel-pad) var(--ds-panel-pad) var(--ds-space-5);
          }
        }

        @container ds-stage (max-width: 840px) {
          .ms-window {
            grid-template-columns: 196px minmax(0, 1fr);
            min-height: 540px;
          }
          .ms-sidebar-top {
            padding: var(--ds-space-2);
            gap: var(--ds-space-2);
          }
          .ms-side-scroll {
            padding: var(--ds-space-1) var(--ds-space-2) var(--ds-space-3);
            gap: var(--ds-space-2);
          }
          .ms-profile-row {
            padding: var(--ds-space-1);
            gap: var(--ds-space-2);
          }
          .ms-avatar-38 {
            width: 32px;
            height: 32px;
          }
          .ms-pane-scroll {
            padding: var(--ds-space-3) var(--ds-space-3) var(--ds-space-5);
          }
          .ms-row {
            padding: var(--ds-space-2) var(--ds-space-3);
            gap: var(--ds-space-2);
          }
          .ms-divider {
            margin-left: var(--ds-space-3);
          }
          .ms-scale-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @container ds-stage (max-width: 560px) {
          .ms-stage-pad {
            padding: var(--ds-space-2);
          }
          .ms-window {
            grid-template-columns: minmax(0, 1fr);
            min-height: 0;
            max-height: none;
            border-radius: var(--ds-radius-md);
          }
          .ms-sidebar {
            border-right: none;
            border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          }
          .ms-sidebar-top {
            padding: var(--ds-space-2) var(--ds-space-3) var(--ds-space-1);
            gap: var(--ds-space-2);
          }
          .ms-traffic {
            display: none;
          }
          .ms-profile-row {
            padding: var(--ds-space-1) var(--ds-space-2);
          }
          .ms-side-scroll {
            flex-direction: row;
            align-items: center;
            overflow-x: auto;
            overflow-y: hidden;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            gap: var(--ds-space-1);
            padding: var(--ds-space-2) var(--ds-space-3);
          }
          .ms-side-scroll::-webkit-scrollbar {
            display: none;
          }
          .ms-side-scroll.is-searching {
            flex-direction: column;
            align-items: stretch;
            overflow-x: hidden;
            overflow-y: auto;
            max-height: 220px;
          }
          .ms-side-scroll:not(.is-searching) .ms-side-group {
            flex-direction: row;
            align-items: center;
            gap: var(--ds-space-1);
            flex-shrink: 0;
          }
          .ms-side-scroll:not(.is-searching) .ms-side-group + .ms-side-group {
            padding-left: var(--ds-space-2);
            border-left: 1px solid var(--ds-border);
          }
          .ms-side-scroll:not(.is-searching) .ms-side-item {
            flex-shrink: 0;
            width: auto;
            padding: var(--ds-space-1) var(--ds-space-2);
            border-radius: var(--ds-radius-pill);
            background: var(--ds-surface);
            border: 1px solid var(--ds-border);
          }
          .ms-side-scroll:not(.is-searching) .ms-side-item.is-active {
            background: var(--ds-accent);
            border-color: var(--ds-accent);
          }
          .ms-side-scroll:not(.is-searching) .ms-side-sub {
            display: none;
          }
          .ms-pane-header {
            min-height: calc(44px * var(--ds-density, 1));
            padding: var(--ds-space-2) var(--ds-space-3);
          }
          .ms-pane-scroll {
            overflow-y: visible;
            padding: var(--ds-space-3) var(--ds-space-3) var(--ds-space-4);
          }
          .ms-row {
            padding: var(--ds-space-3);
            gap: var(--ds-space-2);
          }
          .ms-row > .ms-row-text,
          .ms-row > .ms-row-lead {
            flex: 1 1 160px;
          }
          .ms-select {
            width: 100%;
            min-width: 0;
            max-width: 100%;
          }
          .ms-slider-box {
            width: 100%;
          }
          .ms-slider {
            flex: 1;
            width: auto;
            min-width: 0;
          }
          .ms-inline-actions {
            justify-content: flex-start;
          }
          .ms-mode-grid {
            grid-template-columns: 1fr;
          }
          .ms-kv-grid {
            grid-template-columns: 1fr;
          }
          .ms-preview-well {
            margin: 0 var(--ds-space-3) var(--ds-space-3);
          }
        }
      </style>

      <div class="ms-stage-pad">
        <div class="ds-window ms-window" data-icon-size="medium">
          <aside class="ds-sidebar ms-sidebar">
            <div class="ms-sidebar-top">
              <div class="ms-traffic" aria-hidden="true">
                <span class="app-set-dot" style="background:#FF5F56;"></span>
                <span class="app-set-dot" style="background:#FFBD2E;"></span>
                <span class="app-set-dot" style="background:#27C93F;"></span>
              </div>

              <div class="ms-search-wrap">
                <span class="ms-search-icon" aria-hidden="true">${ICONS.search}</span>
                <input
                  type="search"
                  class="ms-search-input"
                  data-settings-search
                  placeholder="Search"
                  aria-label="Search settings"
                />
                <button type="button" class="ms-search-clear" data-search-clear aria-label="Clear search" hidden>×</button>
              </div>

              <button type="button" class="ms-profile-row" data-profile-row data-pane-id="account">
                <span class="ds-avatar ms-avatar-38">AR</span>
                <span class="ms-profile-info">
                  <span class="ms-profile-name">Alex Rivera</span>
                  <span class="ms-profile-sub">DesignOS Account, Cloud &amp; Media</span>
                </span>
                <span class="ms-chev">${ICONS.chevron}</span>
              </button>
            </div>

            <nav class="ms-side-scroll" data-sidebar-list aria-label="System Settings"></nav>
          </aside>

          <section class="ms-detail">
            <header class="app-set-titlebar ms-pane-header">
              <div class="ms-header-left">
                <div class="ms-nav-pair">
                  <button type="button" class="ms-nav-btn" data-nav-back title="Back" aria-label="Back">${ICONS.back}</button>
                  <button type="button" class="ms-nav-btn" data-nav-fwd title="Forward" aria-label="Forward">${ICONS.chevron}</button>
                </div>
                <h2 class="ms-pane-title" data-pane-title>Appearance</h2>
              </div>
              <span class="ms-saved-pill" data-saved-pill role="status" aria-live="polite">Saved</span>
            </header>

            <div class="ms-pane-scroll" data-pane-scroll>
              <div class="ms-pane-content" data-pane-content></div>
            </div>
          </section>
        </div>
      </div>
    `;

    /* ---------- Event Wiring (AbortController managed) ---------- */

    const searchInput = container.querySelector('[data-settings-search]');
    searchInput.addEventListener('keydown', (e) => e.stopPropagation(), { signal });
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderAll();
    }, { signal });

    container.addEventListener('click', (e) => {
      if (e.target.closest('[data-search-clear]')) {
        searchQuery = '';
        highlightLabel = '';
        searchInput.value = '';
        searchInput.focus();
        renderAll();
        return;
      }

      const paneEl = e.target.closest('[data-pane-id]');
      if (paneEl && !e.target.closest('button:not([data-pane-id]), input, select')) {
        navigateTo(paneEl.dataset.paneId, true, paneEl.dataset.hitLabel || '');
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

      const modeBtn = e.target.closest('[data-appearance-mode]');
      if (modeBtn) {
        state.appearanceMode = modeBtn.dataset.appearanceMode;
        renderAll();
        flashSaved(`Appearance: ${state.appearanceMode}`);
        return;
      }

      const accentBtn = e.target.closest('[data-accent-choice]');
      if (accentBtn) {
        state.accentChoice = accentBtn.dataset.accentChoice;
        renderAll();
        flashSaved('Accent updated');
        return;
      }

      if (e.target.closest('[data-open-inspector]')) {
        if (typeof ctx.openInspector === 'function') ctx.openInspector('css');
        return;
      }

      if (e.target.closest('[data-shuffle-theme]')) {
        if (typeof ctx.randomTheme === 'function') ctx.randomTheme();
        return;
      }

      if (e.target.closest('[data-toggle-wifi-details]')) {
        state.wifiDetailsOpen = !state.wifiDetailsOpen;
        renderAll();
        return;
      }

      const connectNet = e.target.closest('[data-connect-net]');
      if (connectNet && state.wifiEnabled) {
        state.activeNetworkId = connectNet.dataset.connectNet;
        state.wifiDetailsOpen = false;
        renderAll();
        flashSaved('Network switched');
        return;
      }

      const btBtn = e.target.closest('[data-bt-toggle]');
      if (btBtn && state.bluetoothEnabled) {
        const dev = state.btDevices.find((d) => d.id === btBtn.dataset.btToggle);
        if (dev) {
          dev.connected = !dev.connected;
          renderAll();
          flashSaved(dev.connected ? `Connected ${dev.name}` : `Disconnected ${dev.name}`);
        }
        return;
      }

      if (e.target.closest('[data-run-diag]')) {
        state.diagStatus = 'running';
        renderAll();
        const id = setTimeout(() => {
          timers.delete(id);
          state.diagStatus = 'ok';
          state.diagLatency = `${10 + Math.floor(Math.random() * 9)}ms`;
          renderAll();
          flashSaved('Diagnostics passed');
        }, 650);
        timers.add(id);
        return;
      }

      const notifBtn = e.target.closest('[data-notif-style]');
      if (notifBtn) {
        state.notifStyle = notifBtn.dataset.notifStyle;
        renderAll();
        flashSaved('Style saved');
        return;
      }

      const soundTabBtn = e.target.closest('[data-sound-tab]');
      if (soundTabBtn) {
        state.soundTab = soundTabBtn.dataset.soundTab;
        renderAll();
        return;
      }

      const outDev = e.target.closest('[data-output-dev]');
      if (outDev) {
        state.outputDevice = outDev.dataset.outputDev;
        renderAll();
        flashSaved('Audio device selected');
        return;
      }

      const scaleBtn = e.target.closest('[data-display-scale]');
      if (scaleBtn) {
        state.displayScale = scaleBtn.dataset.displayScale;
        renderAll();
        flashSaved('Scaling updated');
        return;
      }

      if (e.target.closest('[data-start-update]')) {
        state.updateStatus = 'downloading';
        state.updateProgress = 12;
        renderAll();
        const tick = () => {
          const id = setTimeout(() => {
            timers.delete(id);
            state.updateProgress = Math.min(100, state.updateProgress + 22);
            if (state.updateProgress >= 100) {
              state.updateStatus = 'uptodate';
              renderAll();
              flashSaved('DesignOS updated');
            } else {
              renderAll();
              tick();
            }
          }, 340);
          timers.add(id);
        };
        tick();
        return;
      }

      if (e.target.closest('[data-check-update]')) {
        state.updateStatus = 'checking';
        renderAll();
        const id = setTimeout(() => {
          timers.delete(id);
          state.updateStatus = 'uptodate';
          renderAll();
          flashSaved('Up to date');
        }, 650);
        timers.add(id);
        return;
      }

      const revokeBtn = e.target.closest('[data-revoke-session]');
      if (revokeBtn) {
        state.sessions = state.sessions.filter((s) => s.id !== revokeBtn.dataset.revokeSession);
        renderAll();
        flashSaved('Session revoked');
        return;
      }

      if (e.target.closest('[data-ask-reset]')) {
        state.confirmReset = true;
        renderAll();
        return;
      }

      if (e.target.closest('[data-cancel-reset]')) {
        state.confirmReset = false;
        renderAll();
        return;
      }

      if (e.target.closest('[data-confirm-reset]')) {
        state = createDefaultState();
        renderAll();
        flashSaved('Preferences reset');
        return;
      }

      const toggleBtn = e.target.closest('[data-toggle]');
      if (toggleBtn) {
        const key = toggleBtn.dataset.toggle;
        if (key.startsWith('notifApp:')) {
          const app = state.notifApps.find((a) => a.id === key.slice(9));
          if (app) {
            app.enabled = !app.enabled;
            renderAll();
            flashSaved('Saved');
          }
        } else if (key.startsWith('focus:')) {
          const fid = key.slice(6);
          state.activeFocus = state.activeFocus === fid ? null : fid;
          renderAll();
          flashSaved(state.activeFocus ? 'Focus enabled' : 'Focus off');
        } else if (key in state) {
          state[key] = !state[key];
          renderAll();
          flashSaved('Saved');
        }
      }
    }, { signal });

    container.addEventListener('input', (e) => {
      const slider = e.target.closest('[data-slider]');
      if (!slider) return;
      const key = slider.dataset.slider;
      const val = Number(slider.value);
      state[key] = val;

      const readout = container.querySelector(`[data-readout="${key}"]`);
      if (readout) {
        readout.textContent = key === 'fontSize' ? `${val}px` : `${val}%`;
      }
      if (key === 'fontSize') {
        const inline = container.querySelector('[data-readout-inline="fontSize"]');
        if (inline) inline.textContent = `${val}px`;
        const preview = container.querySelector('[data-font-preview]');
        if (preview) preview.style.fontSize = `${val}px`;
      }
      if (key === 'brightness') {
        const screen = container.querySelector('.ms-monitor-screen');
        if (screen) {
          screen.style.filter = `brightness(${0.55 + (val / 100) * 0.5}) ${state.nightShift ? 'sepia(0.18)' : ''}`;
        }
      }
      if (key === 'outputVolume') {
        state.outputMuted = val === 0;
      }
    }, { signal });

    container.addEventListener('change', (e) => {
      const slider = e.target.closest('[data-slider]');
      if (slider) {
        flashSaved('Saved');
        return;
      }

      const sel = e.target.closest('[data-select]');
      if (sel) {
        state[sel.dataset.select] = sel.value;
        renderAll();
        flashSaved('Saved');
        return;
      }

      const radio = e.target.closest('[data-radio]');
      if (radio) {
        state[radio.dataset.radio] = radio.value;
        flashSaved('Saved');
        return;
      }

      const chk = e.target.closest('[data-check]');
      if (chk) {
        state[chk.dataset.check] = chk.checked;
        flashSaved('Saved');
      }
    }, { signal });

    renderAll();

    return () => {
      ac.abort();
      clearTimeout(savedTimer);
      timers.forEach((id) => clearTimeout(id));
      timers.clear();
    };
  },
};
