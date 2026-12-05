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

const FEATURES = [
  {
    tag: 'Runtime',
    title: 'Instant Edge Compute',
    desc: 'Run TypeScript, Rust, and WebAssembly functions within 15ms of every user with zero cold starts.',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  },
  {
    tag: 'Deploy',
    title: 'Zero-Downtime Rollouts',
    desc: 'Progressive traffic shifting, automated health probes, and one-click instant rollbacks across regions.',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v20"/><path d="m17 7-5-5-5 5"/><path d="M5 17h14"/></svg>`,
  },
  {
    tag: 'Observability',
    title: 'Unified Telemetry',
    desc: 'Correlate distributed traces, structured logs, and real-user Web Vitals in a single sub-second query view.',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  },
  {
    tag: 'Compliance',
    title: 'Policy-as-Code Security',
    desc: 'SOC 2 Type II, ISO 27001, hardware-isolated sandboxes, and fine-grained RBAC built into every request.',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  },
  {
    tag: 'Workflow',
    title: 'Branch Preview Envs',
    desc: 'Every pull request spins up an isolated full-stack preview URL with seeded data and live comment pins.',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/></svg>`,
  },
  {
    tag: 'Infrastructure',
    title: 'Autonomous Autoscaling',
    desc: 'Scale seamlessly from zero to millions of concurrent connections without provisioning a single cluster.',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`,
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Moving our checkout API to Acme Cloud cut global P95 latency from 190ms to 36ms in a single afternoon—without rewriting a line of application code.',
    author: 'Maya Lin',
    initials: 'ML',
    role: 'VP of Engineering, Verve Pay',
    metric: '5.2× faster P95',
    stars: 5,
  },
  {
    quote:
      'Ephemeral branch previews with seeded Postgres databases turned design-system QA from a two-day staging bottleneck into a five-minute PR review.',
    author: 'Jonas Berg',
    initials: 'JB',
    role: 'Staff Platform Architect, Northstar',
    metric: '68% faster PRs',
    stars: 5,
  },
  {
    quote:
      'During Black Friday we peaked at 140k req/s across 184 PoPs with zero cold starts and zero manual cluster scaling. Our on-call engineers slept through the night.',
    author: 'Priya Nair',
    initials: 'PN',
    role: 'CTO, Looma Commerce',
    metric: '99.998% uptime',
    stars: 5,
  },
];

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For prototypes, side projects, and small launches.',
    monthly: 0,
    annual: 0,
    featured: false,
    cta: 'Start Free',
    features: [
      'Up to 3 team members',
      '100K edge requests / month',
      'Automatic SSL & global CDN',
      'Branch preview deployments',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'For growing product teams shipping daily.',
    monthly: 49,
    annual: 39,
    featured: true,
    badge: 'Most Popular',
    cta: 'Choose Pro',
    features: [
      'Unlimited team seats',
      '25M edge requests / month',
      'Distributed tracing & 30-day logs',
      'Instant rollback & canary traffic',
      'Priority Slack & email support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Custom scale, dedicated isolation, and 99.99% SLA.',
    monthly: 199,
    annual: 159,
    featured: false,
    cta: 'Select Enterprise',
    features: [
      'Dedicated single-tenant VPC',
      'Custom request & bandwidth volume',
      'SAML SSO, SCIM & audit exports',
      '24/7 dedicated solutions engineer',
    ],
  },
];

const ENVIRONMENTS = {
  production: {
    label: 'Production',
    region: 'us-east-1 • 184 PoPs',
    latency: '38ms',
    throughput: '42.8k req/s',
    errorRate: '0.004%',
    bars: [48, 62, 55, 74, 68, 86, 79, 92, 84, 88, 95, 91],
    snippet: `$ acme deploy --env production --canary 10%
✔ Built 42 modules in 1.4s (zero-config)
✔ Synced 184 edge regions in 620ms
→ Live at https://api.acmecloud.dev (v4.2.18)`,
  },
  staging: {
    label: 'Staging',
    region: 'eu-central-1 • 24 PoPs',
    latency: '29ms',
    throughput: '6.1k req/s',
    errorRate: '0.000%',
    bars: [30, 42, 38, 52, 46, 58, 49, 64, 54, 60, 57, 66],
    snippet: `$ acme preview --branch feat/token-engine
✔ Seeded ephemeral Postgres branch (310ms)
✔ Health checks passed (12/12)
→ Preview: https://pr-842.acmecloud.dev`,
  },
  edge: {
    label: 'Edge KV',
    region: 'Global Mesh • Anycast',
    latency: '14ms',
    throughput: '118k ops/s',
    errorRate: '0.001%',
    bars: [70, 76, 82, 79, 88, 91, 85, 94, 96, 90, 93, 98],
    snippet: `export default async function handler(req: Request) {
  const flags = await edgeKV.get('release:v4.2', 'json');
  return Response.json({ ok: true, region: req.cf.colo, flags });
}`,
  },
};

const QUICK_APPS = [
  { id: 'chat', label: 'Chat' },
  { id: 'music', label: 'Music' },
  { id: 'mail', label: 'Mail' },
  { id: 'canvas', label: 'Canvas' },
  { id: 'settings', label: 'Settings' },
  { id: 'blog', label: 'Blog' },
  { id: 'spec', label: 'Spec & CSS' },
];

export default {
  id: 'website',
  label: 'Website',
  description: 'SaaS marketing landing page with hero, live preview, bento features, testimonials, interactive pricing, and waitlist.',

  mount(container, ctx = {}) {
    const controller = new AbortController();
    const { signal } = controller;
    const theme = ctx.theme || { name: 'Default', mode: 'light' };

    let billing = 'annual';
    let activeEnv = 'production';
    let selectedPlan = null;
    let checkoutInitiated = false;

    const styles = `
      <style>
        .app-web {
          background: var(--ds-bg);
          color: var(--ds-text);
          font-family: var(--ds-font-sans);
          font-size: var(--ds-text-base);
          line-height: var(--ds-body-line-height);
          min-height: 100%;
          min-width: 0;
          overflow-x: clip;
        }
        .app-web * { box-sizing: border-box; }
        .app-web h1,
        .app-web h2,
        .app-web h3,
        .app-web h4 {
          text-wrap: balance;
          overflow-wrap: break-word;
        }
        .app-web p {
          overflow-wrap: break-word;
        }
        .app-web-container {
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
          padding-inline: var(--ds-stage-pad-x);
          min-width: 0;
        }
        .app-web-nav {
          position: sticky;
          top: 0;
          z-index: 20;
          padding: 0;
        }
        .app-web-nav-inner {
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
          padding: var(--ds-space-3) var(--ds-stage-pad-x);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3) var(--ds-space-4);
          flex-wrap: wrap;
          min-width: 0;
        }
        .app-web-brand {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          font-family: var(--ds-font-display);
          font-weight: var(--ds-heading-weight);
          letter-spacing: var(--ds-heading-tracking);
          color: var(--ds-text);
          text-decoration: none;
          font-size: var(--ds-text-md);
          min-width: 0;
          flex-wrap: wrap;
        }
        .app-web-brand-badge {
          font-weight: 500;
          max-width: 220px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .app-web-logo {
          width: 28px;
          height: 28px;
          border-radius: var(--ds-radius-sm);
          background: var(--ds-accent);
          color: var(--ds-text-on-accent);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .app-web-links {
          display: flex;
          align-items: center;
          gap: var(--ds-space-5);
          flex-wrap: wrap;
          min-width: 0;
        }
        .app-web-link {
          background: none;
          border: none;
          padding: var(--ds-space-1) var(--ds-space-1);
          min-height: 36px;
          display: inline-flex;
          align-items: center;
          color: var(--ds-text-secondary);
          font: inherit;
          font-size: var(--ds-text-sm);
          font-weight: 500;
          cursor: pointer;
          text-decoration: none;
          white-space: nowrap;
        }
        .app-web-link:hover {
          color: var(--ds-text);
        }
        .app-web-nav-actions {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
          min-width: 0;
        }
        .app-web-hero-wrap {
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
          padding: var(--ds-space-6) var(--ds-stage-pad-x) 0;
        }
        .app-web-hero {
          padding: clamp(20px, 3.8cqi, var(--ds-space-10)) clamp(16px, 3.2cqi, var(--ds-space-8));
        }
        .app-web-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
          gap: clamp(20px, 3.2cqi, var(--ds-space-8));
          align-items: center;
        }
        .app-web-hero-grid > * {
          min-width: 0;
        }
        .app-web-hero-copy {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: var(--ds-space-4);
          min-width: 0;
        }
        .app-web-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: var(--ds-space-3);
          padding-top: var(--ds-space-1);
          width: 100%;
        }
        .app-web-toast {
          width: 100%;
          margin-top: var(--ds-space-1);
        }
        .app-web-preview {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-4);
          min-width: 0;
          max-width: 100%;
        }
        .app-web-preview-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2) var(--ds-space-3);
          flex-wrap: wrap;
          padding-bottom: var(--ds-space-3);
          border-bottom: var(--ds-border-width) solid var(--ds-hairline);
          min-width: 0;
        }
        .app-web-preview-status {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
          min-width: 0;
        }
        .app-web-preview-region {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          font-family: var(--ds-font-mono);
        }
        .app-web-env-tabs {
          display: inline-flex;
          flex-wrap: wrap;
          gap: var(--ds-space-1);
          background: var(--ds-surface-inset);
          padding: 3px;
          border-radius: var(--ds-radius-sm);
          max-width: 100%;
        }
        .app-web-env-btn {
          border: none;
          background: transparent;
          color: var(--ds-text-muted);
          font: inherit;
          font-size: var(--ds-text-xs);
          font-weight: 600;
          min-height: 30px;
          padding: var(--ds-space-1) var(--ds-space-2);
          border-radius: calc(var(--ds-radius-sm) - 2px);
          cursor: pointer;
          white-space: nowrap;
        }
        .app-web-env-btn.is-active {
          background: var(--ds-surface);
          color: var(--ds-text);
          box-shadow: var(--ds-shadow-sm);
        }
        .app-web-mini-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: var(--ds-space-2);
        }
        .app-web-mini-stat {
          background: var(--ds-bg-subtle);
          border: var(--ds-border-width) solid var(--ds-divider-soft);
          border-radius: var(--ds-radius-sm);
          padding: var(--ds-space-2) var(--ds-space-3);
          min-width: 0;
        }
        .app-web-mini-label {
          font-size: var(--ds-text-2xs);
          color: var(--ds-text-muted);
          text-transform: var(--ds-label-transform);
          letter-spacing: var(--ds-label-tracking);
        }
        .app-web-mini-val {
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-base);
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          color: var(--ds-text);
          margin-top: 2px;
          overflow-wrap: break-word;
        }
        .app-web-bars {
          display: grid;
          grid-template-columns: repeat(12, minmax(0, 1fr));
          align-items: end;
          gap: clamp(3px, 0.7cqi, 6px);
          height: clamp(64px, 8cqi, 78px);
          padding: var(--ds-space-2) var(--ds-space-3);
          background: var(--ds-bg-subtle);
          border: var(--ds-border-width) solid var(--ds-divider-soft);
          border-radius: var(--ds-radius-sm);
        }
        .app-web-bar {
          background: var(--ds-accent);
          border-radius: min(var(--ds-radius-sm), 4px) min(var(--ds-radius-sm), 4px) 0 0;
          min-height: 8px;
          transition: height 220ms ease;
          opacity: 0.88;
        }
        .app-web-bar:nth-child(3n) {
          background: var(--ds-accent-secondary);
        }
        .app-web-code-wrap {
          display: flex;
          flex-direction: column;
          border: var(--ds-border-width) solid var(--ds-border-subtle);
          border-radius: var(--ds-radius-md);
          overflow: hidden;
          background: var(--ds-surface-inset);
          min-width: 0;
          max-width: 100%;
        }
        .app-web-code-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          padding: var(--ds-space-1) var(--ds-space-2) var(--ds-space-1) var(--ds-space-3);
          border-bottom: var(--ds-border-width) solid var(--ds-divider-soft);
          background: var(--ds-bg-subtle);
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-2xs);
          color: var(--ds-text-muted);
          min-width: 0;
        }
        .app-web-copy-btn {
          min-height: 28px !important;
          padding: 0 var(--ds-space-2) !important;
          font-size: var(--ds-text-2xs) !important;
          gap: 5px !important;
          flex-shrink: 0;
          color: var(--ds-text-secondary);
        }
        .app-web-code {
          margin: 0;
          font-size: var(--ds-text-xs);
          overflow-x: auto;
          max-width: 100%;
          border: none !important;
          border-radius: 0 !important;
        }
        .app-web-metrics {
          padding: var(--ds-space-6) 0 var(--ds-space-10);
        }
        .app-web-metrics-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: var(--ds-grid-gap);
        }
        .app-web-metrics-grid > * {
          min-width: 0;
        }
        .app-web-kpi {
          text-align: left;
        }
        .app-web-kpi-value {
          font-family: var(--ds-font-display);
          font-size: clamp(1.35rem, 2.6cqi, 1.85rem);
          font-weight: var(--ds-heading-weight);
          letter-spacing: var(--ds-heading-tracking);
          font-variant-numeric: tabular-nums;
          color: var(--ds-text);
          line-height: 1.15;
        }
        .app-web-kpi-label {
          font-size: var(--ds-text-sm);
          color: var(--ds-text-muted);
          margin-top: var(--ds-space-1);
        }
        .app-web-section {
          padding-block: var(--ds-section-gap);
          border-top: var(--ds-border-width) solid var(--ds-divider-soft);
        }
        .app-web-section-head {
          max-width: 640px;
          margin-bottom: var(--ds-space-8);
        }
        .app-web-section-head.is-centered {
          margin-left: auto;
          margin-right: auto;
          text-align: center;
        }
        .app-web-section-badge {
          margin-bottom: var(--ds-space-2);
        }
        .app-web-section-title {
          margin: 0 0 var(--ds-space-2);
        }
        .app-web-section-sub {
          margin: 0;
          color: var(--ds-text-secondary);
        }
        .app-web-feature-card {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          min-width: 0;
        }
        .app-web-feature-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          flex-wrap: wrap;
        }
        .app-web-feature-desc {
          margin: 0;
          font-size: var(--ds-text-sm);
          color: var(--ds-text-secondary);
        }
        .app-web-icon-box {
          width: 40px;
          height: 40px;
          border-radius: var(--ds-radius-sm);
          background: var(--ds-accent-soft);
          color: var(--ds-accent);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .app-web-testimonials-sec {
          background: var(--ds-bg-subtle);
        }
        .app-web-quote-card {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          height: 100%;
          min-width: 0;
        }
        .app-web-quote-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
        }
        .app-web-stars {
          display: inline-flex;
          align-items: center;
          gap: 2px;
          color: var(--ds-warning);
          font-size: var(--ds-text-sm);
          letter-spacing: 0.04em;
        }
        .app-web-quote-text {
          margin: 0;
          font-size: var(--ds-text-sm);
          line-height: 1.62;
          color: var(--ds-text-secondary);
          flex: 1;
        }
        .app-web-quote-author {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          padding-top: var(--ds-space-3);
          border-top: var(--ds-border-width) solid var(--ds-divider-soft);
          min-width: 0;
        }
        .app-web-quote-meta {
          min-width: 0;
        }
        .app-web-quote-name {
          font-size: var(--ds-text-sm);
          font-weight: 600;
          color: var(--ds-text);
          overflow-wrap: break-word;
        }
        .app-web-quote-role {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          overflow-wrap: break-word;
        }
        .app-web-pricing-controls {
          display: flex;
          justify-content: center;
          margin-bottom: var(--ds-space-6);
        }
        .app-web-segmented {
          display: inline-flex;
          align-items: center;
          flex-wrap: wrap;
          justify-content: center;
          gap: var(--ds-space-1);
          padding: var(--ds-space-1);
          background: var(--ds-surface-inset);
          border: var(--ds-border-width) solid var(--ds-border-subtle);
          border-radius: var(--ds-radius-btn);
          max-width: 100%;
        }
        .app-web-seg-btn {
          border: none;
          background: transparent;
          color: var(--ds-text-secondary);
          font: inherit;
          font-size: var(--ds-text-sm);
          font-weight: 600;
          min-height: 36px;
          padding: var(--ds-space-1) var(--ds-space-3);
          border-radius: calc(var(--ds-radius-btn) - 2px);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          white-space: nowrap;
        }
        .app-web-seg-btn.is-active {
          background: var(--ds-surface);
          color: var(--ds-text);
          box-shadow: var(--ds-shadow-sm);
        }
        .app-web-plan-card {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-4);
          height: 100%;
          min-width: 0;
          transition: border-color 150ms ease, box-shadow 150ms ease, transform 150ms ease;
        }
        .app-web-plan-card.is-selected {
          border-color: color-mix(in srgb, var(--ds-accent) 45%, var(--ds-border));
          box-shadow: var(--ds-focus-ring), var(--ds-shadow-md);
          background: color-mix(in srgb, var(--ds-accent) 4%, var(--ds-surface-elevated));
        }
        .app-web-plan-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
        }
        .app-web-plan-badges {
          display: flex;
          align-items: center;
          gap: var(--ds-space-1);
          flex-wrap: wrap;
        }
        .app-web-plan-tagline {
          margin: 0;
          font-size: var(--ds-text-sm);
          color: var(--ds-text-muted);
        }
        .app-web-plan-price {
          display: flex;
          align-items: baseline;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
        }
        .app-web-price-num {
          font-family: var(--ds-font-display);
          font-size: clamp(1.9rem, 3.6cqi, 2.5rem);
          font-weight: var(--ds-heading-weight);
          letter-spacing: var(--ds-heading-tracking);
          font-variant-numeric: tabular-nums;
          line-height: 1;
          color: var(--ds-text);
        }
        .app-web-price-unit {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
        }
        .app-web-plan-billing {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          margin-top: calc(var(--ds-space-2) * -1);
        }
        .app-web-plan-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          flex: 1;
          color: var(--ds-text);
        }
        .app-web-plan-list li {
          display: flex;
          align-items: flex-start;
          gap: var(--ds-space-2);
          font-size: var(--ds-text-sm);
          color: var(--ds-text);
          min-width: 0;
        }
        .app-web-check {
          color: var(--ds-accent);
          flex-shrink: 0;
          margin-top: 2px;
        }
        .app-web-pricing-feedback {
          max-width: 760px;
          margin: var(--ds-space-5) auto 0;
        }
        .app-web-plan-summary {
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: var(--ds-space-3);
          border-color: color-mix(in srgb, var(--ds-accent) 45%, var(--ds-border));
          background: color-mix(in srgb, var(--ds-accent) 7%, var(--ds-surface));
        }
        .app-web-plan-summary-price {
          font-family: var(--ds-font-mono);
          font-weight: 600;
          font-variant-numeric: tabular-nums;
        }
        .app-web-plan-summary-actions {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
        }
        .app-web-waitlist-card {
          padding: clamp(16px, 3cqi, var(--ds-space-8));
          max-width: 780px;
          margin: 0 auto;
        }
        .app-web-form-row {
          display: grid;
          grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr) auto;
          gap: var(--ds-space-3);
          margin-top: var(--ds-space-5);
          align-items: center;
        }
        .app-web-form-row > * {
          min-width: 0;
        }
        .app-web-form-extras {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          margin-top: var(--ds-space-4);
          padding-top: var(--ds-space-4);
          border-top: var(--ds-border-width) solid var(--ds-divider-soft);
        }
        .app-web-radio-group {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2) var(--ds-space-4);
          flex-wrap: wrap;
        }
        .app-web-radio-label {
          font-size: var(--ds-text-xs);
          font-weight: 600;
          color: var(--ds-text-muted);
          text-transform: var(--ds-label-transform);
          letter-spacing: var(--ds-label-tracking);
        }
        .app-web-choice {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-height: 32px;
          font-size: var(--ds-text-sm);
          color: var(--ds-text-secondary);
          cursor: pointer;
          user-select: none;
        }
        .app-web-choice:hover {
          color: var(--ds-text);
        }
        .app-web-form-feedback {
          margin-top: var(--ds-space-3);
        }
        .app-web-footer {
          border-top: var(--ds-border-width) solid var(--ds-divider-soft);
          background: var(--ds-bg-subtle);
          padding: var(--ds-section-gap) 0 var(--ds-space-8);
        }
        .app-web-footer-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.3fr) repeat(4, minmax(0, 1fr));
          gap: var(--ds-space-6);
          margin-bottom: var(--ds-space-6);
        }
        .app-web-footer-grid > * {
          min-width: 0;
        }
        .app-web-footer-desc {
          margin: 0;
          font-size: var(--ds-text-sm);
          color: var(--ds-text-muted);
          max-width: 260px;
        }
        .app-web-footer-title {
          font-size: var(--ds-text-xs);
          font-weight: 700;
          text-transform: var(--ds-label-transform);
          letter-spacing: var(--ds-label-tracking);
          color: var(--ds-text);
          margin: 0 0 var(--ds-space-3);
        }
        .app-web-footer-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          font-size: var(--ds-text-sm);
          color: var(--ds-text-muted);
        }
        .app-web-footer-apps {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          flex-wrap: wrap;
          padding: var(--ds-space-4) 0;
          border-top: var(--ds-border-width) solid var(--ds-divider-soft);
        }
        .app-web-footer-apps-label {
          font-size: var(--ds-text-xs);
          font-weight: 600;
          color: var(--ds-text-muted);
          text-transform: var(--ds-label-transform);
          letter-spacing: var(--ds-label-tracking);
        }
        .app-web-footer-app-links {
          display: flex;
          align-items: center;
          gap: var(--ds-space-1);
          flex-wrap: wrap;
        }
        .app-web-footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3) var(--ds-space-4);
          flex-wrap: wrap;
          padding-top: var(--ds-space-4);
          border-top: var(--ds-border-width) solid var(--ds-divider-soft);
          font-size: var(--ds-text-sm);
          color: var(--ds-text-muted);
        }
        .app-web-footer-bottom-actions {
          display: flex;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
        }

        @container ds-stage (max-width: 1020px) {
          .app-web-links {
            gap: var(--ds-space-3);
          }
          .app-web-hero-grid {
            gap: var(--ds-space-6);
          }
          .app-web-metrics-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @container ds-stage (max-width: 840px) {
          .app-web-brand-badge {
            max-width: 170px;
          }
          .app-web-links {
            order: 3;
            flex-basis: 100%;
            gap: var(--ds-space-4);
            padding-top: var(--ds-space-2);
            border-top: var(--ds-border-width) solid var(--ds-divider-soft);
          }
          .app-web-hero-grid {
            grid-template-columns: 1fr;
          }
          .app-web-testimonials-grid > :nth-child(3),
          .app-web-pricing-grid > :nth-child(3) {
            grid-column: 1 / -1;
          }
          .app-web-form-row {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .app-web-form-row > button[type="submit"] {
            grid-column: 1 / -1;
            width: 100%;
          }
          .app-web-footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .app-web-footer-brand {
            grid-column: 1 / -1;
          }
        }

        @container ds-stage (max-width: 560px) {
          .app-web-nav-inner {
            padding-block: var(--ds-space-2);
            gap: var(--ds-space-2);
          }
          .app-web-brand-badge {
            display: none;
          }
          .app-web-links {
            gap: var(--ds-space-3);
            justify-content: space-between;
          }
          .app-web-hero-wrap {
            padding-top: var(--ds-space-4);
          }
          .app-web-hero {
            padding: var(--ds-space-5) var(--ds-space-4);
          }
          .app-web-hero-actions > .ds-btn {
            flex: 1 1 160px;
            justify-content: center;
          }
          .app-web-env-btn {
            min-height: 34px;
          }
          .app-web-mini-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .app-web-mini-stats > :nth-child(3) {
            grid-column: 1 / -1;
          }
          .app-web-metrics {
            padding: var(--ds-space-4) 0 var(--ds-space-6);
          }
          .app-web-metrics-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .app-web-testimonials-grid > :nth-child(3),
          .app-web-pricing-grid > :nth-child(3) {
            grid-column: auto;
          }
          .app-web-segmented {
            width: 100%;
          }
          .app-web-seg-btn {
            flex: 1 1 auto;
            justify-content: center;
          }
          .app-web-form-row {
            grid-template-columns: 1fr;
          }
          .app-web-form-row > button[type="submit"] {
            grid-column: auto;
          }
          .app-web-footer-bottom {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      </style>
    `;

    function renderPreviewInner() {
      const env = ENVIRONMENTS[activeEnv] || ENVIRONMENTS.production;
      return `
        <div class="app-web-preview-head">
          <div class="app-web-preview-status">
            <span class="ds-badge ds-badge-success">● All Systems Operational</span>
            <span class="app-web-preview-region">${esc(env.region)}</span>
          </div>
          <div class="app-web-env-tabs" role="tablist" aria-label="Environment preview">
            ${Object.entries(ENVIRONMENTS)
              .map(
                ([key, item]) => `
              <button type="button" class="app-web-env-btn ${key === activeEnv ? 'is-active' : ''}" data-env="${esc(key)}" role="tab" aria-selected="${key === activeEnv}">
                ${esc(item.label)}
              </button>`
              )
              .join('')}
          </div>
        </div>

        <div class="app-web-mini-stats">
          <div class="app-web-mini-stat">
            <div class="app-web-mini-label">Global P95</div>
            <div class="app-web-mini-val">${esc(env.latency)}</div>
          </div>
          <div class="app-web-mini-stat">
            <div class="app-web-mini-label">Throughput</div>
            <div class="app-web-mini-val">${esc(env.throughput)}</div>
          </div>
          <div class="app-web-mini-stat">
            <div class="app-web-mini-label">Error Rate</div>
            <div class="app-web-mini-val">${esc(env.errorRate)}</div>
          </div>
        </div>

        <div class="app-web-bars" aria-label="Live request activity">
          ${env.bars.map((h) => `<div class="app-web-bar" style="height:${h}%"></div>`).join('')}
        </div>

        <div class="app-web-code-wrap">
          <div class="app-web-code-bar">
            <span>${esc(env.label)} snippet</span>
            <button type="button" class="ds-btn ds-btn-ghost ds-btn-sm app-web-copy-btn" data-copy-snippet aria-label="Copy snippet">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              <span>Copy</span>
            </button>
          </div>
          <pre class="ds-code app-web-code"><code>${esc(env.snippet)}</code></pre>
        </div>
      `;
    }

    function renderPricingCards() {
      return PLANS.map((plan) => {
        const price = billing === 'annual' ? plan.annual : plan.monthly;
        const isSelected = selectedPlan === plan.id;
        const cardClass = plan.featured ? 'ds-card ds-card-featured' : 'ds-card';
        const btnClass = plan.featured || isSelected ? 'ds-btn ds-btn-primary' : 'ds-btn ds-btn-secondary';

        return `
          <div class="${cardClass} app-web-plan-card ${isSelected ? 'is-selected' : ''}">
            <div class="app-web-plan-head">
              <h3 class="ds-h3" style="margin:0;">${esc(plan.name)}</h3>
              <div class="app-web-plan-badges">
                ${isSelected ? `<span class="ds-badge ds-badge-success">✓ Selected</span>` : ''}
                ${plan.badge ? `<span class="ds-badge ds-badge-accent">${esc(plan.badge)}</span>` : ''}
              </div>
            </div>
            <p class="app-web-plan-tagline">${esc(plan.tagline)}</p>
            <div class="app-web-plan-price">
              <span class="app-web-price-num">$${price}</span>
              <span class="app-web-price-unit">/ seat / mo</span>
            </div>
            <div class="app-web-plan-billing">
              ${price === 0 ? 'Free forever, no credit card' : billing === 'annual' ? 'Billed annually (20% saved)' : 'Billed monthly, cancel anytime'}
            </div>
            <ul class="app-web-plan-list">
              ${plan.features
                .map(
                  (feat) => `
                <li>
                  <svg class="app-web-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  <span>${esc(feat)}</span>
                </li>`
                )
                .join('')}
            </ul>
            <button type="button" class="${btnClass}" style="width:100%;" data-select-plan="${esc(plan.id)}" aria-pressed="${isSelected}">
              ${isSelected ? `✓ ${esc(plan.name)} Selected` : esc(plan.cta)}
            </button>
          </div>
        `;
      }).join('');
    }

    function renderPricingFeedback() {
      const feedback = container.querySelector('[data-pricing-feedback]');
      if (!feedback) return;
      if (!selectedPlan) {
        feedback.hidden = true;
        feedback.innerHTML = '';
        return;
      }
      const plan = PLANS.find((p) => p.id === selectedPlan);
      if (!plan) return;
      const price = billing === 'annual' ? plan.annual : plan.monthly;
      feedback.hidden = false;
      feedback.innerHTML = `
        <div class="ds-alert app-web-plan-summary" role="status">
          <div>
            <strong>${esc(plan.name)} plan selected</strong> —
            <span class="app-web-plan-summary-price">$${price}/seat/mo</span>
            (${esc(billing)} billing).
            ${
              checkoutInitiated
                ? `<span style="color:var(--ds-success);font-weight:600;"> Checkout ready — enter your work email below to provision.</span>`
                : ' Ready to activate your workspace.'
            }
          </div>
          <div class="app-web-plan-summary-actions">
            <button type="button" class="ds-btn ds-btn-primary ds-btn-sm" data-plan-checkout>
              ${checkoutInitiated ? '✓ Ready in Form ↓' : 'Proceed to Checkout'}
            </button>
            <button type="button" class="ds-btn ds-btn-ghost ds-btn-sm" data-plan-clear>Clear</button>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      ${styles}
      <div class="app-web">
        <header class="ds-nav app-web-nav">
          <div class="app-web-nav-inner">
            <a href="#web-top" class="app-web-brand" data-scroll-to="web-top">
              <span class="app-web-logo" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
              </span>
              <span>Acme Cloud</span>
              <span class="ds-badge app-web-brand-badge">styled like ${esc(theme.name)}</span>
            </a>

            <nav class="app-web-links" aria-label="Primary navigation">
              <button type="button" class="app-web-link" data-scroll-to="web-features">Product</button>
              <button type="button" class="app-web-link" data-scroll-to="web-testimonials">Customers</button>
              <button type="button" class="app-web-link" data-scroll-to="web-pricing">Pricing</button>
              <button type="button" class="app-web-link" data-scroll-to="web-preview">Docs</button>
            </nav>

            <div class="app-web-nav-actions">
              <button type="button" class="ds-btn ds-btn-ghost ds-btn-sm" data-action="signin">Sign in</button>
              <button type="button" class="ds-btn ds-btn-primary ds-btn-sm" data-action="get-started">Get Started</button>
            </div>
          </div>
        </header>

        <div class="app-web-hero-wrap">
          <section id="web-top" class="ds-hero app-web-hero">
            <div class="app-web-hero-grid">
              <div class="app-web-hero-copy">
                <span class="ds-badge ds-badge-accent">Introducing v4.2 • Built for scale</span>
                <h1 class="ds-display" style="margin:0;">Ship resilient cloud systems without the friction.</h1>
                <p class="ds-lead" style="margin:0;color:var(--ds-text-secondary);">
                  Unify edge compute, real-time telemetry, and zero-downtime deployments in one platform engineered for teams that measure latency in milliseconds.
                </p>
                <div class="app-web-hero-actions">
                  <button type="button" class="ds-btn ds-btn-primary" data-action="start-trial">Start Free Trial</button>
                  <button type="button" class="ds-btn ds-btn-secondary" data-action="view-spec">Inspect Design Tokens</button>
                </div>
                <div class="app-web-toast" data-hero-toast hidden></div>
              </div>

              <div id="web-preview" class="ds-card ds-card-featured app-web-preview" data-preview-panel>
                ${renderPreviewInner()}
              </div>
            </div>
          </section>
        </div>

        <section id="web-metrics" class="app-web-metrics">
          <div class="app-web-container">
            <div class="app-web-metrics-grid">
              <div class="ds-card app-web-kpi">
                <div class="app-web-kpi-value">99.99%</div>
                <div class="app-web-kpi-label">Verified Global Uptime</div>
              </div>
              <div class="ds-card app-web-kpi">
                <div class="app-web-kpi-value">42ms</div>
                <div class="app-web-kpi-label">Global P95 Response</div>
              </div>
              <div class="ds-card app-web-kpi">
                <div class="app-web-kpi-value">180+</div>
                <div class="app-web-kpi-label">Edge Regions Worldwide</div>
              </div>
              <div class="ds-card app-web-kpi">
                <div class="app-web-kpi-value">2.4M+</div>
                <div class="app-web-kpi-label">Engineering Teams</div>
              </div>
            </div>
          </div>
        </section>

        <section id="web-features" class="app-web-section">
          <div class="app-web-container">
            <div class="app-web-section-head">
              <span class="ds-badge app-web-section-badge">Platform Capabilities</span>
              <h2 class="ds-h2 app-web-section-title">Everything your infrastructure needs, nothing it doesn't.</h2>
              <p class="app-web-section-sub">
                Designed as a cohesive stack so developers spend time shipping product instead of stitching pipelines together.
              </p>
            </div>

            <div class="ds-grid-3">
              ${FEATURES.map(
                (f) => `
                <article class="ds-card app-web-feature-card">
                  <div class="app-web-feature-top">
                    <div class="app-web-icon-box">${f.icon}</div>
                    <span class="ds-badge">${esc(f.tag)}</span>
                  </div>
                  <h3 class="ds-h3" style="margin:0;">${esc(f.title)}</h3>
                  <p class="app-web-feature-desc">${esc(f.desc)}</p>
                </article>`
              ).join('')}
            </div>
          </div>
        </section>

        <section id="web-testimonials" class="app-web-section app-web-testimonials-sec">
          <div class="app-web-container">
            <div class="app-web-section-head">
              <span class="ds-badge ds-badge-accent app-web-section-badge">Customer Stories</span>
              <h2 class="ds-h2 app-web-section-title">Trusted by teams shipping at global scale.</h2>
              <p class="app-web-section-sub">
                From lean product studios to high-throughput commerce platforms, engineers rely on Acme Cloud when milliseconds matter.
              </p>
            </div>

            <div class="ds-grid-3 app-web-testimonials-grid">
              ${TESTIMONIALS.map(
                (t) => `
                <article class="ds-card app-web-quote-card">
                  <div class="app-web-quote-top">
                    <span class="app-web-stars" aria-label="${t.stars} out of 5 stars">${'★'.repeat(t.stars)}</span>
                    <span class="ds-badge ds-badge-success">${esc(t.metric)}</span>
                  </div>
                  <p class="app-web-quote-text">“${esc(t.quote)}”</p>
                  <div class="app-web-quote-author">
                    <div class="ds-avatar" aria-hidden="true">${esc(t.initials)}</div>
                    <div class="app-web-quote-meta">
                      <div class="app-web-quote-name">${esc(t.author)}</div>
                      <div class="app-web-quote-role">${esc(t.role)}</div>
                    </div>
                  </div>
                </article>`
              ).join('')}
            </div>
          </div>
        </section>

        <section id="web-pricing" class="app-web-section">
          <div class="app-web-container">
            <div class="app-web-section-head is-centered">
              <span class="ds-badge ds-badge-accent app-web-section-badge">Transparent Pricing</span>
              <h2 class="ds-h2 app-web-section-title">Start free, scale predictably.</h2>
              <p class="app-web-section-sub">
                Switch between monthly flexibility or annual savings at any time.
              </p>
            </div>

            <div class="app-web-pricing-controls">
              <div class="ds-segmented app-web-segmented" role="group" aria-label="Billing interval">
                <button type="button" class="app-web-seg-btn ${billing === 'monthly' ? 'is-active' : ''}" data-billing="monthly">
                  Monthly
                </button>
                <button type="button" class="app-web-seg-btn ${billing === 'annual' ? 'is-active' : ''}" data-billing="annual">
                  Annual <span class="ds-badge ds-badge-accent">Save 20%</span>
                </button>
              </div>
            </div>

            <div class="ds-grid-3 app-web-pricing-grid" data-pricing-grid>
              ${renderPricingCards()}
            </div>

            <div data-pricing-feedback class="app-web-pricing-feedback" hidden></div>
          </div>
        </section>

        <section id="web-waitlist" class="app-web-section">
          <div class="app-web-container">
            <div class="ds-card app-web-waitlist-card">
              <span class="ds-badge ds-badge-accent app-web-section-badge">Early Access &amp; Trial</span>
              <h2 class="ds-h2 app-web-section-title">Provision your Acme Cloud workspace in 30 seconds.</h2>
              <p class="app-web-section-sub">
                Join 2.4M+ developers receiving release notes, architecture deep-dives, and instant sandbox access.
              </p>

              <form data-waitlist-form novalidate>
                <div class="app-web-form-row">
                  <input
                    type="email"
                    class="ds-input"
                    name="email"
                    placeholder="you@company.com"
                    aria-label="Work email"
                    required
                  />
                  <select class="ds-select" name="role" aria-label="Your role">
                    <option value="Engineering Lead">Engineering Lead</option>
                    <option value="Design Systems">Design Systems</option>
                    <option value="Product Manager">Product Manager</option>
                    <option value="Founder / Executive">Founder / Executive</option>
                    <option value="DevOps / SRE">DevOps / SRE</option>
                  </select>
                  <button type="submit" class="ds-btn ds-btn-primary">Request Access</button>
                </div>

                <div class="app-web-form-extras">
                  <div class="app-web-radio-group" role="radiogroup" aria-label="Team size">
                    <span class="app-web-radio-label">Team size:</span>
                    <label class="app-web-choice">
                      <input type="radio" class="ds-radio" name="teamSize" value="1–10" checked />
                      <span>1–10</span>
                    </label>
                    <label class="app-web-choice">
                      <input type="radio" class="ds-radio" name="teamSize" value="11–50" />
                      <span>11–50</span>
                    </label>
                    <label class="app-web-choice">
                      <input type="radio" class="ds-radio" name="teamSize" value="51–250" />
                      <span>51–250</span>
                    </label>
                    <label class="app-web-choice">
                      <input type="radio" class="ds-radio" name="teamSize" value="250+" />
                      <span>250+</span>
                    </label>
                  </div>

                  <label class="app-web-choice">
                    <input type="checkbox" class="ds-checkbox" name="teardowns" checked />
                    <span>Send me monthly design-system teardowns</span>
                  </label>
                </div>

                <div data-form-feedback class="app-web-form-feedback" hidden></div>
              </form>
            </div>
          </div>
        </section>

        <footer class="app-web-footer">
          <div class="app-web-container">
            <div class="app-web-footer-grid">
              <div class="app-web-footer-brand">
                <div class="app-web-brand" style="margin-bottom:var(--ds-space-2);">
                  <span class="app-web-logo" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
                  </span>
                  <span>Acme Cloud</span>
                </div>
                <p class="app-web-footer-desc">
                  Cloud primitives rendered live in the ${esc(theme.name)} design language.
                </p>
              </div>
              <div>
                <h4 class="app-web-footer-title">Product</h4>
                <ul class="app-web-footer-list">
                  <li>Edge Runtime</li>
                  <li>Global KV Store</li>
                  <li>Observability</li>
                  <li>Pricing</li>
                </ul>
              </div>
              <div>
                <h4 class="app-web-footer-title">Developers</h4>
                <ul class="app-web-footer-list">
                  <li>Documentation</li>
                  <li>API Reference</li>
                  <li>CLI &amp; SDKs</li>
                  <li>System Status</li>
                </ul>
              </div>
              <div>
                <h4 class="app-web-footer-title">Company</h4>
                <ul class="app-web-footer-list">
                  <li>About</li>
                  <li>Customers</li>
                  <li>Careers</li>
                  <li>Security</li>
                </ul>
              </div>
              <div>
                <h4 class="app-web-footer-title">Legal</h4>
                <ul class="app-web-footer-list">
                  <li>Privacy Policy</li>
                  <li>Terms of Service</li>
                  <li>DPA &amp; GDPR</li>
                  <li>Cookie Settings</li>
                </ul>
              </div>
            </div>

            <div class="app-web-footer-apps">
              <span class="app-web-footer-apps-label">
                Preview ${esc(theme.name)} in other apps:
              </span>
              <div class="app-web-footer-app-links">
                ${QUICK_APPS.map(
                  (app) => `
                  <button type="button" class="ds-btn ds-btn-ghost ds-btn-sm" data-switch-app="${esc(app.id)}">${esc(app.label)}</button>`
                ).join('')}
              </div>
            </div>

            <div class="app-web-footer-bottom">
              <span>© 2026 Acme Cloud, Inc. All rights reserved.</span>
              <div class="app-web-footer-bottom-actions">
                <button type="button" class="ds-btn ds-btn-ghost ds-btn-sm" data-switch-app="blog">Read the Blog →</button>
                <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-switch-app="spec">Open Spec &amp; CSS</button>
              </div>
            </div>
          </div>
        </footer>
      </div>
    `;

    const scrollToId = (id) => {
      const target = container.querySelector(`#${CSS.escape(id)}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const showHeroToast = (msg) => {
      const toast = container.querySelector('[data-hero-toast]');
      if (!toast) return;
      toast.hidden = false;
      toast.innerHTML = `<div class="ds-alert" role="status">${esc(msg)}</div>`;
    };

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
      'click',
      async (e) => {
        const scrollBtn = e.target.closest('[data-scroll-to]');
        if (scrollBtn) {
          e.preventDefault();
          scrollToId(scrollBtn.dataset.scrollTo);
          return;
        }

        const copySnippetBtn = e.target.closest('[data-copy-snippet]');
        if (copySnippetBtn) {
          const env = ENVIRONMENTS[activeEnv] || ENVIRONMENTS.production;
          await copyText(env.snippet);
          const labelSpan = copySnippetBtn.querySelector('span');
          if (labelSpan) {
            labelSpan.textContent = 'Copied!';
            setTimeout(() => {
              if (labelSpan.isConnected) labelSpan.textContent = 'Copy';
            }, 1400);
          }
          return;
        }

        const envBtn = e.target.closest('[data-env]');
        if (envBtn) {
          activeEnv = envBtn.dataset.env;
          const panel = container.querySelector('[data-preview-panel]');
          if (panel) panel.innerHTML = renderPreviewInner();
          return;
        }

        const billingBtn = e.target.closest('[data-billing]');
        if (billingBtn) {
          billing = billingBtn.dataset.billing;
          container.querySelectorAll('[data-billing]').forEach((btn) => {
            btn.classList.toggle('is-active', btn.dataset.billing === billing);
          });
          const grid = container.querySelector('[data-pricing-grid]');
          if (grid) grid.innerHTML = renderPricingCards();
          renderPricingFeedback();
          return;
        }

        const planBtn = e.target.closest('[data-select-plan]');
        if (planBtn) {
          selectedPlan = planBtn.dataset.selectPlan;
          checkoutInitiated = false;
          const grid = container.querySelector('[data-pricing-grid]');
          if (grid) grid.innerHTML = renderPricingCards();
          renderPricingFeedback();
          return;
        }

        if (e.target.closest('[data-plan-checkout]')) {
          checkoutInitiated = true;
          renderPricingFeedback();
          scrollToId('web-waitlist');
          const emailInput = container.querySelector('input[name="email"]');
          if (emailInput) setTimeout(() => emailInput.focus({ preventScroll: true }), 260);
          return;
        }

        if (e.target.closest('[data-plan-clear]')) {
          selectedPlan = null;
          checkoutInitiated = false;
          const grid = container.querySelector('[data-pricing-grid]');
          if (grid) grid.innerHTML = renderPricingCards();
          renderPricingFeedback();
          return;
        }

        const switchBtn = e.target.closest('[data-switch-app]');
        if (switchBtn) {
          ctx.switchApp?.(switchBtn.dataset.switchApp);
          return;
        }

        const actionBtn = e.target.closest('[data-action]');
        if (actionBtn) {
          const action = actionBtn.dataset.action;
          if (action === 'start-trial' || action === 'get-started') {
            showHeroToast('14-day free trial unlocked — enter your work email below to provision your workspace.');
            scrollToId('web-waitlist');
            const emailInput = container.querySelector('input[name="email"]');
            if (emailInput) setTimeout(() => emailInput.focus({ preventScroll: true }), 260);
          } else if (action === 'signin') {
            showHeroToast('SSO & Magic Link sign-in ready — enter your work email in the workspace form below.');
            scrollToId('web-waitlist');
          } else if (action === 'view-spec') {
            if (ctx.switchApp) {
              ctx.switchApp('spec');
            } else {
              scrollToId('web-preview');
            }
          }
        }
      },
      { signal }
    );

    const form = container.querySelector('[data-waitlist-form]');
    if (form) {
      form.addEventListener(
        'submit',
        (e) => {
          e.preventDefault();
          const feedback = container.querySelector('[data-form-feedback]');
          const emailInput = form.querySelector('input[name="email"]');
          const roleSelect = form.querySelector('select[name="role"]');
          const teamRadio = form.querySelector('input[name="teamSize"]:checked');
          const teardownsBox = form.querySelector('input[name="teardowns"]');

          const email = (emailInput?.value || '').trim();
          const role = roleSelect?.value || 'Engineering Lead';
          const teamSize = teamRadio?.value || '1–10';
          const wantsTeardowns = Boolean(teardownsBox?.checked);

          if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            if (feedback) {
              feedback.hidden = false;
              feedback.innerHTML = `
                <div class="ds-alert" style="border-color:var(--ds-danger);color:var(--ds-danger);" role="alert">
                  Please enter a valid work email address (for example, alex@company.com).
                </div>
              `;
            }
            emailInput?.focus();
            return;
          }

          const planNote = selectedPlan
            ? ` on the ${PLANS.find((p) => p.id === selectedPlan)?.name || selectedPlan} (${billing}) plan`
            : '';
          const teardownNote = wantsTeardowns ? ' Monthly design-system teardowns enabled.' : '';

          if (feedback) {
            feedback.hidden = false;
            feedback.innerHTML = `
              <div class="ds-alert" style="border-color:var(--ds-success);" role="status">
                <strong>You're on the list!</strong> We sent a magic setup link to <code>${esc(email)}</code> (${esc(role)}, team of ${esc(teamSize)})${esc(planNote)}.${esc(teardownNote)}
              </div>
            `;
          }
          form.reset();
        },
        { signal }
      );
    }

    return () => {
      controller.abort();
    };
  },
};
