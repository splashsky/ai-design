# Design AI — CSS Theme Contract

Every company stylesheet at `design-md/<slug>/design.css` implements this contract so it works both standalone and inside the interactive Showcase Stage (`.ds-stage`).

## 1. Required Custom Properties (`:root, .ds-stage`)

Every `design.css` MUST define:
1. The brand's original tokens from `DESIGN.md` (Section 2).
2. All standardized `--ds-*` semantic tokens below:

```css
:root,
.ds-stage {
  /* Mode */
  --ds-mode: light; /* light | dark */

  /* Surfaces */
  --ds-bg: #FFFFFF;               /* Main page canvas */
  --ds-bg-subtle: #F7F7F7;        /* Alternate section / sidebar background */
  --ds-surface: #FFFFFF;          /* Cards, windows, panels */
  --ds-surface-elevated: #FFFFFF; /* Elevated panels, popovers, featured cards */
  --ds-surface-hover: #F2F2F2;    /* Row / item hover fill */
  --ds-surface-inset: #EFEFEF;    /* Inset wells, table headers, tracks */

  /* Text Hierarchy (must maintain WCAG AA contrast against --ds-bg and --ds-surface) */
  --ds-text: #111111;             /* Primary headings & body */
  --ds-text-secondary: #333333;   /* Secondary body copy */
  --ds-text-muted: #666666;       /* Metadata, captions, placeholders */
  --ds-text-on-accent: #FFFFFF;   /* Text on --ds-accent (use #000000 on bright yellow/lime/cyan!) */
  --ds-text-inverse: #FFFFFF;     /* Text on inverse contrast banners */

  /* Brand & Semantic Accents */
  --ds-accent: #0066FF;           /* Primary brand CTA / active indicator */
  --ds-accent-hover: #0052CC;     /* Primary hover state */
  --ds-accent-soft: rgba(0, 102, 255, 0.12); /* Soft tint for badges/active items */
  --ds-accent-secondary: #5856D6; /* Secondary accent / links */
  --ds-accent-gradient: linear-gradient(135deg, #0066FF 0%, #5856D6 100%); /* Or solid color if brand forbids gradients */

  /* Status Colors */
  --ds-success: #16A34A;
  --ds-warning: #EAB308;
  --ds-danger: #DC2626;
  --ds-info: #2563EB;

  /* Borders & Focus */
  --ds-border: #E5E5E5;           /* Standard divider / card border */
  --ds-border-strong: #CCCCCC;    /* Input / emphasized control border */
  --ds-border-width: 1px;         /* 1px default; 2px for chunky/brutalist brands */
  --ds-focus-ring: 0 0 0 3px rgba(0, 102, 255, 0.25);

  /* Typography */
  --ds-font-display: system-ui, -apple-system, sans-serif;
  --ds-font-sans: system-ui, -apple-system, sans-serif;
  --ds-font-serif: Georgia, serif;
  --ds-font-mono: 'SF Mono', ui-monospace, Menlo, monospace;

  --ds-heading-weight: 700;
  --ds-heading-tracking: -0.02em;
  --ds-body-size: 15px;
  --ds-body-line-height: 1.6;
  --ds-label-transform: none;     /* uppercase for industrial/mono/chunky brands */
  --ds-label-tracking: 0.02em;

  /* Radii & Shape Language */
  --ds-radius-sm: 6px;            /* Badges, small controls */
  --ds-radius-md: 10px;           /* Panels, list items */
  --ds-radius-lg: 16px;           /* Cards, windows, modals */
  --ds-radius-btn: 8px;           /* Buttons (999px for pills, 0px-4px for sharp) */
  --ds-radius-input: 8px;         /* Form inputs */
  --ds-radius-pill: 9999px;

  /* Elevation & Shadows */
  --ds-shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08);
  --ds-shadow-md: 0 8px 24px rgba(0, 0, 0, 0.12);
  --ds-shadow-lg: 0 20px 48px rgba(0, 0, 0, 0.16);

  /* Density & Control Feel */
  --ds-density: 1;                /* 0.85 compact, 1 normal, 1.15 airy */
  --ds-btn-height: 42px;
  --ds-btn-weight: 600;
  --ds-btn-transform: none;

  /* Terminal Emulator Theme */
  --ds-term-bg: #0D1117;
  --ds-term-header: #161B22;
  --ds-term-text: #E6EDF3;
  --ds-term-muted: #8B949E;
  --ds-term-border: #30363D;
  --ds-term-prompt: #3FB950;
  --ds-term-cmd: #FFFFFF;
  --ds-term-accent: #58A6FF;
  --ds-term-string: #F2CC60;
  --ds-term-keyword: #D2A8FF;
  --ds-term-error: #F85149;
}
```

## 2. Scoped Component Classes (inside `.ds-stage`)

Theme stylesheets may override any of these classes scoped under `.ds-stage` to express authentic brand quirks (e.g., Duolingo 3D pressed buttons, Nothing hover inversion, Apple frosted nav, Stripe gradient hero, Bloomberg dense tabular rows):

- `.ds-stage` — root preview canvas
- `.ds-nav` — top navigation bar
- `.ds-hero` — hero banner section
- `.ds-card` — standard card / panel
- `.ds-card-featured` — highlighted / pricing / featured card
- `.ds-btn`, `.ds-btn-primary`, `.ds-btn-secondary`, `.ds-btn-ghost`, `.ds-btn-danger` — buttons
- `.ds-input`, `.ds-select`, `.ds-textarea` — form fields
- `.ds-badge`, `.ds-badge-accent`, `.ds-badge-success`, `.ds-badge-warning`, `.ds-badge-danger` — pills & status chips
- `.ds-toggle` — OS switch control
- `.ds-tabs`, `.ds-tab`, `.ds-tab.is-active` — tab bars
- `.ds-table` — data tables
- `.ds-code`, `.ds-blockquote` — editorial / docs blocks
- `.ds-terminal`, `.ds-terminal-bar`, `.ds-terminal-body` — terminal emulator
- `.ds-window`, `.ds-sidebar`, `.ds-sidebar-item` — desktop OS / workspace app chrome
