#!/usr/bin/env python3
"""
Upgrades all 300 design-md/<slug>/design.css files with:
1. Mathematically verified WCAG AA contrast in BOTH native mode and opposite mode
   (text/bg >= 4.5, text/surface >= 4.5, text-secondary >= 4.5, text-muted >= 3.0,
   text-on-accent/accent >= 4.5) plus dark/light .ds-hero, .ds-nav, .ds-card-featured,
   .ds-sidebar, and nested card contrast protection.
2. Brand-faithful Dual Light & Dark Mode support (.ds-stage[data-design-mode="dark"]
   for light-native brands, .ds-stage[data-design-mode="light"] for dark-native brands)
   with hue/temperature-matched surface ramps and hardcoded-surface resets.
3. 14 distinct, architectural Widget Design Languages (--ds-widget-language) styling
   all core interactive widgets using semantic var(--ds-*) tokens so every language
   works seamlessly in BOTH Light and Dark mode and stays compatible with era-2010.css.
4. Faithful Google Font fallbacks.
5. Full idempotency — cleanly strips prior auto-verified blocks while preserving any
   handcrafted /* === Bespoke Widget Language === */ tail block.
"""

import colorsys
import glob
import json
import os
import re

MARKER_START = (
    "/* ==========================================================================\n"
    "   Contrast, Typography & Element Polish (auto-verified)\n"
    "   ========================================================================== */"
)
BESPOKE_MARKER = "/* === Bespoke Widget Language === */"

# ---------------------------------------------------------------------------
# Authentic Google Font pairings mapped by brand slug or category
# ---------------------------------------------------------------------------
CURATED_FONTS = {
    # Dot-matrix / retro-hardware
    "nothing": ("'NDot', 'Doto', monospace", "'NType 82', 'Space Grotesk', sans-serif", "'Space Mono', ui-monospace, monospace"),
    # Editorial / literary / warm serif display
    "anthropic": ("'Newsreader', Georgia, serif", "'Plus Jakarta Sans', system-ui, sans-serif", "'JetBrains Mono', monospace"),
    "medium": ("'Newsreader', 'Playfair Display', Georgia, serif", "'Source Serif 4', Georgia, serif", "'JetBrains Mono', monospace"),
    "substack": ("'Newsreader', Georgia, serif", "'Inter', system-ui, sans-serif", "'JetBrains Mono', monospace"),
    "basecamp": ("'Fraunces', Georgia, serif", "'Plus Jakarta Sans', system-ui, sans-serif", "'IBM Plex Mono', monospace"),
    "etsy": ("'Fraunces', 'Playfair Display', Georgia, serif", "'DM Sans', system-ui, sans-serif", "'DM Mono', monospace"),
    "ghost": ("'Instrument Serif', 'Playfair Display', Georgia, serif", "'Inter', system-ui, sans-serif", "'JetBrains Mono', monospace"),
    "typeform": ("'DM Serif Display', Georgia, serif", "'DM Sans', system-ui, sans-serif", "'DM Mono', monospace"),
    "readwise": ("'Lora', Georgia, serif", "'Inter', system-ui, sans-serif", "'JetBrains Mono', monospace"),
    "mailchimp": ("'Fraunces', Georgia, serif", "'Work Sans', system-ui, sans-serif", "'IBM Plex Mono', monospace"),
    "gusto": ("'Fraunces', Georgia, serif", "'Plus Jakarta Sans', system-ui, sans-serif", "'JetBrains Mono', monospace"),
    "squarespace": ("'Cormorant Garamond', Georgia, serif", "'Manrope', system-ui, sans-serif", "'Space Mono', monospace"),
    "whimsical": ("'Fraunces', Georgia, serif", "'Inter', system-ui, sans-serif", "'JetBrains Mono', monospace"),
    "cohere": ("'Newsreader', Georgia, serif", "'DM Sans', system-ui, sans-serif", "'IBM Plex Mono', monospace"),
    "craft": ("'Lora', Georgia, serif", "'Plus Jakarta Sans', system-ui, sans-serif", "'JetBrains Mono', monospace"),
    "perplexity": ("'Newsreader', Georgia, serif", "'DM Sans', system-ui, sans-serif", "'JetBrains Mono', monospace"),
    "notion": ("'Newsreader', Georgia, serif", "'Inter', system-ui, sans-serif", "'JetBrains Mono', monospace"),
    # Bold condensed / cinematic / athletic / hardware / gaming
    "netflix": ("'Bebas Neue', 'Oswald', sans-serif", "'DM Sans', 'Helvetica Neue', sans-serif", "'JetBrains Mono', monospace"),
    "nike": ("'Oswald', 'Archivo Black', sans-serif", "'Barlow', 'Helvetica Neue', sans-serif", "'Space Mono', monospace"),
    "peloton": ("'Oswald', 'Barlow Condensed', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "homedepot": ("'Oswald', 'Barlow Condensed', sans-serif", "'Work Sans', sans-serif", "'IBM Plex Mono', monospace"),
    "amd": ("'Chakra Petch', 'Space Grotesk', sans-serif", "'Barlow', sans-serif", "'JetBrains Mono', monospace"),
    "nvidia": ("'Chakra Petch', 'Space Grotesk', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "steam": ("'Barlow Condensed', 'Space Grotesk', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "xbox": ("'Chakra Petch', 'Space Grotesk', sans-serif", "'Segoe UI', 'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "playstation": ("'Sora', 'Space Grotesk', sans-serif", "'Plus Jakarta Sans', sans-serif", "'JetBrains Mono', monospace"),
    "epicgames": ("'Barlow Condensed', 'Syne', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "twitch": ("'Syne', 'Space Grotesk', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "roblox": ("'Fredoka', 'Outfit', sans-serif", "'Plus Jakarta Sans', sans-serif", "'JetBrains Mono', monospace"),
    "unity": ("'Space Grotesk', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "soundcloud": ("'Oswald', 'Space Grotesk', sans-serif", "'Inter', sans-serif", "'Space Mono', monospace"),
    "strava": ("'Barlow Condensed', 'Oswald', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
    "bestbuy": ("'Archivo', 'Plus Jakarta Sans', sans-serif", "'DM Sans', sans-serif", "'IBM Plex Mono', monospace"),
    "target": ("'Outfit', 'Plus Jakarta Sans', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "costco": ("'Barlow', 'Inter', sans-serif", "'Inter', sans-serif", "'IBM Plex Mono', monospace"),
    "walmart": ("'Nunito', 'Plus Jakarta Sans', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "ikea": ("'Outfit', 'Work Sans', sans-serif", "'Work Sans', sans-serif", "'IBM Plex Mono', monospace"),
    # Playful / rounded / consumer warmth
    "duolingo": ("'Fredoka', 'Nunito', sans-serif", "'Nunito', sans-serif", "'JetBrains Mono', monospace"),
    "headspace": ("'Fredoka', 'Nunito', sans-serif", "'Nunito', sans-serif", "'JetBrains Mono', monospace"),
    "canva": ("'Plus Jakarta Sans', 'Outfit', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
    "discord": ("'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
    "airbnb": ("'Plus Jakarta Sans', 'Outfit', sans-serif", "'Plus Jakarta Sans', sans-serif", "'JetBrains Mono', monospace"),
    "monzo": ("'Outfit', 'Plus Jakarta Sans', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
    "slack": ("'Bricolage Grotesque', 'Lato', sans-serif", "'Lato', sans-serif", "'JetBrains Mono', monospace"),
    "spotify": ("'Outfit', 'Plus Jakarta Sans', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
    "snapchat": ("'Fredoka', 'Outfit', sans-serif", "'Plus Jakarta Sans', sans-serif", "'JetBrains Mono', monospace"),
    "klarna": ("'Syne', 'Plus Jakarta Sans', sans-serif", "'DM Sans', sans-serif", "'Space Mono', monospace"),
    "lemonsqueezy": ("'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif", "'Plus Jakarta Sans', sans-serif", "'JetBrains Mono', monospace"),
    "miro": ("'Bricolage Grotesque', 'Space Grotesk', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "posthog": ("'Space Grotesk', 'IBM Plex Sans', sans-serif", "'IBM Plex Sans', sans-serif", "'IBM Plex Mono', monospace"),
    "figjam": ("'Bricolage Grotesque', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "figma": ("'Space Grotesk', 'Inter Tight', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "framer": ("'Syne', 'Space Grotesk', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "spline": ("'Sora', 'Outfit', sans-serif", "'Plus Jakarta Sans', sans-serif", "'JetBrains Mono', monospace"),
    "rive": ("'Space Grotesk', 'Syne', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "starbucks": ("'Outfit', 'Montserrat', sans-serif", "'Lato', sans-serif", "'JetBrains Mono', monospace"),
    "mcdonalds": ("'Fredoka', 'Outfit', sans-serif", "'Nunito', sans-serif", "'JetBrains Mono', monospace"),
    "lyft": ("'Rubik', 'Outfit', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
    "doordash": ("'Outfit', 'Plus Jakarta Sans', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
    "instacart": ("'Outfit', 'Plus Jakarta Sans', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
    "wise": ("'Syne', 'Space Grotesk', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "chime": ("'Outfit', 'Plus Jakarta Sans', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
    "robinhood": ("'DM Sans', 'Plus Jakarta Sans', sans-serif", "'DM Sans', sans-serif", "'DM Mono', monospace"),
    "stripe": ("'Plus Jakarta Sans', 'Inter Tight', sans-serif", "'Inter', sans-serif", "'Source Code Pro', monospace"),
    "coinbase": ("'Space Grotesk', 'DM Sans', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
    "mercury": ("'Manrope', 'Inter Tight', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "brex": ("'Space Grotesk', 'Manrope', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "plaid": ("'Space Grotesk', 'DM Sans', sans-serif", "'Inter', sans-serif", "'IBM Plex Mono', monospace"),
    "ramp": ("'Inter Tight', 'Manrope', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "paypal": ("'Plus Jakarta Sans', 'Outfit', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
    "revolut": ("'Syne', 'Manrope', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "uber": ("'Space Grotesk', 'DM Sans', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "tesla": ("'Sora', 'Montserrat', sans-serif", "'Montserrat', sans-serif", "'JetBrains Mono', monospace"),
    # Precision / technical / Swiss / terminal
    "ibm": ("'IBM Plex Sans', sans-serif", "'IBM Plex Sans', sans-serif", "'IBM Plex Mono', monospace"),
    "bloomberg": ("'IBM Plex Mono', 'Space Mono', monospace", "'IBM Plex Sans', sans-serif", "'IBM Plex Mono', monospace"),
    "palantir": ("'IBM Plex Sans', sans-serif", "'IBM Plex Sans', sans-serif", "'IBM Plex Mono', monospace"),
    "linear": ("'Inter Tight', 'Inter', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "vercel": ("'Geist', 'Inter Tight', sans-serif", "'Geist', 'Inter', sans-serif", "'Geist Mono', 'JetBrains Mono', monospace"),
    "resend": ("'Geist', 'Inter Tight', sans-serif", "'Inter', sans-serif", "'Geist Mono', 'JetBrains Mono', monospace"),
    "supabase": ("'Space Grotesk', 'Inter', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "neon": ("'Space Grotesk', 'IBM Plex Sans', sans-serif", "'Inter', sans-serif", "'IBM Plex Mono', monospace"),
    "cursor": ("'Geist', 'Inter Tight', sans-serif", "'Inter', sans-serif", "'Fira Code', 'JetBrains Mono', monospace"),
    "raycast": ("'Inter Tight', 'Plus Jakarta Sans', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "deno": ("'Space Grotesk', 'DM Sans', sans-serif", "'DM Sans', sans-serif", "'DM Mono', monospace"),
    "bun": ("'Space Grotesk', 'Bricolage Grotesque', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "clickhouse": ("'Space Grotesk', 'IBM Plex Sans', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "cloudflare": ("'Space Grotesk', 'Plus Jakarta Sans', sans-serif", "'Inter', sans-serif", "'IBM Plex Mono', monospace"),
    "datadog": ("'Manrope', 'Space Grotesk', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "grafana": ("'Space Grotesk', 'Inter', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "github": ("'Mona Sans', 'Inter Tight', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "gitlab": ("'Plus Jakarta Sans', 'Inter', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "redhat": ("'Red Hat Display', sans-serif", "'Red Hat Text', sans-serif", "'Red Hat Mono', monospace"),
    "hubspot": ("'Lexend Deca', 'Plus Jakarta Sans', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "obsidian": ("'Manrope', 'Inter', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "arc": ("'Bricolage Grotesque', 'Outfit', sans-serif", "'Plus Jakarta Sans', sans-serif", "'JetBrains Mono', monospace"),
    "apple": ("'SF Pro Display', 'Inter Tight', -apple-system, sans-serif", "'SF Pro Text', 'Inter', -apple-system, sans-serif", "'SF Mono', 'JetBrains Mono', monospace"),
    "google": ("'Outfit', 'Plus Jakarta Sans', sans-serif", "'Roboto', sans-serif", "'Roboto Mono', monospace"),
    "youtube": ("'Oswald', 'Roboto Condensed', sans-serif", "'Roboto', sans-serif", "'Roboto Mono', monospace"),
    "x": ("'Chirp', 'Inter Tight', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "tiktok": ("'Syne', 'Space Grotesk', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
    "instagram": ("'Plus Jakarta Sans', 'Inter', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "reddit": ("'IBM Plex Sans', 'Plus Jakarta Sans', sans-serif", "'IBM Plex Sans', sans-serif", "'IBM Plex Mono', monospace"),
    "pinterest": ("'Outfit', 'Plus Jakarta Sans', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
    "shopify": ("'Plus Jakarta Sans', 'Inter Tight', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
    "amazon": ("'Barlow', 'Work Sans', sans-serif", "'Work Sans', sans-serif", "'IBM Plex Mono', monospace"),
    "ebay": ("'Plus Jakarta Sans', 'Outfit', sans-serif", "'DM Sans', sans-serif", "'IBM Plex Mono', monospace"),
}

CATEGORY_FONTS = {
    "AI & Emerging Tech": [
        ("'Space Grotesk', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
        ("'Sora', sans-serif", "'Inter', sans-serif", "'IBM Plex Mono', monospace"),
        ("'Syne', sans-serif", "'Manrope', sans-serif", "'Space Mono', monospace"),
    ],
    "Creative & Creator Platforms": [
        ("'Bricolage Grotesque', sans-serif", "'DM Sans', sans-serif", "'DM Mono', monospace"),
        ("'Fraunces', Georgia, serif", "'Plus Jakarta Sans', sans-serif", "'JetBrains Mono', monospace"),
        ("'Outfit', sans-serif", "'Work Sans', sans-serif", "'Space Mono', monospace"),
    ],
    "Commerce, Retail & Local Services": [
        ("'Outfit', sans-serif", "'Plus Jakarta Sans', sans-serif", "'IBM Plex Mono', monospace"),
        ("'Barlow', sans-serif", "'Work Sans', sans-serif", "'JetBrains Mono', monospace"),
        ("'Rubik', sans-serif", "'DM Sans', sans-serif", "'DM Mono', monospace"),
    ],
    "Media, Entertainment & Gaming": [
        ("'Barlow Condensed', 'Oswald', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
        ("'Chakra Petch', sans-serif", "'Barlow', sans-serif", "'Space Mono', monospace"),
        ("'Syne', sans-serif", "'Outfit', sans-serif", "'JetBrains Mono', monospace"),
    ],
    "Finance, Payments & Crypto": [
        ("'Manrope', sans-serif", "'Inter', sans-serif", "'IBM Plex Mono', monospace"),
        ("'Plus Jakarta Sans', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
        ("'Space Grotesk', sans-serif", "'Work Sans', sans-serif", "'DM Mono', monospace"),
    ],
    "Developer Tools, Productivity & SaaS": [
        ("'Space Grotesk', sans-serif", "'Inter', sans-serif", "'JetBrains Mono', monospace"),
        ("'Inter Tight', sans-serif", "'DM Sans', sans-serif", "'IBM Plex Mono', monospace"),
        ("'Manrope', sans-serif", "'Plus Jakarta Sans', sans-serif", "'Fira Code', monospace"),
    ],
    "Enterprise, Cloud & Infrastructure": [
        ("'IBM Plex Sans', sans-serif", "'IBM Plex Sans', sans-serif", "'IBM Plex Mono', monospace"),
        ("'Space Grotesk', sans-serif", "'Work Sans', sans-serif", "'JetBrains Mono', monospace"),
        ("'Red Hat Display', sans-serif", "'Red Hat Text', sans-serif", "'Red Hat Mono', monospace"),
    ],
    "Consumer Technology": [
        ("'Sora', sans-serif", "'Manrope', sans-serif", "'JetBrains Mono', monospace"),
        ("'Outfit', sans-serif", "'DM Sans', sans-serif", "'Space Mono', monospace"),
        ("'Archivo', sans-serif", "'Work Sans', sans-serif", "'IBM Plex Mono', monospace"),
    ],
    "Social & Community": [
        ("'Plus Jakarta Sans', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
        ("'Rubik', sans-serif", "'Nunito', sans-serif", "'JetBrains Mono', monospace"),
        ("'Outfit', sans-serif", "'Inter', sans-serif", "'DM Mono', monospace"),
    ],
    "Education & Learning": [
        ("'Nunito', sans-serif", "'Plus Jakarta Sans', sans-serif", "'JetBrains Mono', monospace"),
        ("'Lexend', sans-serif", "'Source Sans 3', sans-serif", "'Source Code Pro', monospace"),
    ],
    "Business, Operations & Workplace Software": [
        ("'Plus Jakarta Sans', sans-serif", "'Work Sans', sans-serif", "'IBM Plex Mono', monospace"),
        ("'Manrope', sans-serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace"),
        ("'Lexend Deca', sans-serif", "'Inter', sans-serif", "'IBM Plex Mono', monospace"),
    ],
}

GOOGLE_FONT_NAMES = {
    'Inter', 'Plus Jakarta Sans', 'Space Grotesk', 'JetBrains Mono', 'Fira Code',
    'DM Sans', 'DM Mono', 'DM Serif Display', 'Playfair Display', 'Merriweather',
    'Fraunces', 'Lora', 'IBM Plex Sans', 'IBM Plex Mono', 'IBM Plex Serif',
    'Outfit', 'Manrope', 'Sora', 'Syne', 'Archivo', 'Archivo Black', 'Work Sans',
    'Rubik', 'Poppins', 'Montserrat', 'Lato', 'Open Sans', 'Roboto', 'Roboto Mono',
    'Roboto Condensed', 'Source Sans 3', 'Source Code Pro', 'Source Serif 4',
    'Geist', 'Geist Mono', 'Instrument Serif', 'Instrument Sans', 'Bricolage Grotesque',
    'Nunito', 'Fredoka', 'Quicksand', 'Barlow', 'Barlow Condensed', 'Public Sans',
    'Red Hat Display', 'Red Hat Text', 'Red Hat Mono', 'Figtree', 'Epilogue',
    'Newsreader', 'Bitter', 'Libre Baskerville', 'Cormorant Garamond', 'Oswald',
    'Anton', 'Bebas Neue', 'Inconsolata', 'Space Mono', 'Karla', 'Cabin', 'Mulish',
    'Raleway', 'Lexend', 'Lexend Deca', 'Urbanist', 'Chakra Petch', 'Silkscreen',
    'VT323', 'Share Tech Mono', 'Ubuntu', 'Ubuntu Mono', 'Noto Sans', 'Noto Serif',
    'PT Sans', 'PT Serif', 'PT Mono', 'Doto', 'Inter Tight', 'Fira Sans',
}

# ---------------------------------------------------------------------------
# Color Science & WCAG Contrast Helpers
# ---------------------------------------------------------------------------

def hex_to_rgb(h):
    if not h:
        return None
    h = h.strip().lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    if len(h) != 6:
        return None
    try:
        return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))
    except ValueError:
        return None


def rgb_to_hex(rgb):
    r, g, b = (max(0, min(255, int(round(c)))) for c in rgb)
    return f"#{r:02X}{g:02X}{b:02X}"


def rgb_to_hsl(rgb):
    """Returns (hue_deg [0..360), sat [0..1], light [0..1])."""
    r, g, b = rgb[0] / 255.0, rgb[1] / 255.0, rgb[2] / 255.0
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    return (h * 360.0, s, l)


def hsl_to_rgb(h_deg, s, l):
    h = (h_deg % 360.0) / 360.0
    s = max(0.0, min(1.0, s))
    l = max(0.0, min(1.0, l))
    r, g, b = colorsys.hls_to_rgb(h, l, s)
    return (int(round(r * 255)), int(round(g * 255)), int(round(b * 255)))


def hsl_to_hex(h_deg, s, l):
    return rgb_to_hex(hsl_to_rgb(h_deg, s, l))


def luminance(rgb):
    if not rgb:
        return 0.5
    def f(c):
        c /= 255.0
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2])


def contrast_ratio(c1, c2):
    l1, l2 = luminance(c1), luminance(c2)
    return (max(l1, l2) + 0.05) / (min(l1, l2) + 0.05)


def ensure_fg_contrast(fg_rgb, bg_rgbs, min_ratio, make_lighter):
    """Adjusts lightness of fg_rgb until contrast against ALL bg_rgbs >= min_ratio."""
    if not fg_rgb:
        return (255, 255, 255) if make_lighter else (15, 17, 21)
    if all(contrast_ratio(fg_rgb, bg) >= min_ratio for bg in bg_rgbs if bg):
        return fg_rgb
    h, s, l = rgb_to_hsl(fg_rgb)
    step = 0.015 if make_lighter else -0.015
    cur_l = l
    for _ in range(70):
        cur_l = max(0.0, min(1.0, cur_l + step))
        cand = hsl_to_rgb(h, s, cur_l)
        if all(contrast_ratio(cand, bg) >= min_ratio for bg in bg_rgbs if bg):
            return cand
        if cur_l <= 0.0 or cur_l >= 1.0:
            break
    return (255, 255, 255) if make_lighter else (8, 10, 14)


def best_text_on_accent(accent_rgb):
    """Returns (text_rgb, ratio) picking #FFFFFF vs #080A0F (or #000000) for highest WCAG contrast."""
    white = (255, 255, 255)
    near_black = (8, 10, 15)
    pure_black = (0, 0, 0)
    cw = contrast_ratio(white, accent_rgb)
    cb = contrast_ratio(near_black, accent_rgb)
    if cw >= cb:
        return (white, cw)
    if cb >= 4.55:
        return (near_black, cb)
    cpb = contrast_ratio(pure_black, accent_rgb)
    return (pure_black, cpb)


def solve_accent_for_mode(accent_rgb, bg_rgb, surface_rgb, target_mode, preserve_exact_if_valid=False):
    """
    Returns (accent_rgb, hover_rgb, text_on_accent_rgb, accent_secondary_rgb).
    Guarantees:
      - contrast(text_on_accent, accent) >= 4.55
      - contrast(accent, surface) >= 3.0 (and >= 4.5 for dark mode visibility where possible)
      - contrast(accent_secondary, surface) >= 4.55 (so links & text accents are always AA!)
    """
    if not accent_rgb:
        accent_rgb = (99, 102, 241) if target_mode == "dark" else (37, 99, 235)
    h, s, l = rgb_to_hsl(accent_rgb)
    is_achromatic = s < 0.12

    if target_mode == "dark":
        if is_achromatic and l < 0.35:
            # Invert monochrome black -> crisp white accent on dark mode
            adj = (255, 255, 255)
            hover = (228, 228, 231)
            toa = (9, 9, 11)
            sec = (228, 228, 231)
            return adj, hover, toa, sec
        # Lift dark accents so they pop on dark surfaces
        cur_l = l
        cur_s = max(s, 0.45) if not is_achromatic else s
        if luminance(accent_rgb) < 0.14 or contrast_ratio(accent_rgb, surface_rgb) < 4.5:
            for _ in range(60):
                cur_l = min(0.76, cur_l + 0.015)
                cand = hsl_to_rgb(h, cur_s, cur_l)
                if contrast_ratio(cand, surface_rgb) >= 4.6 and contrast_ratio(cand, bg_rgb) >= 4.8:
                    break
        adj = hsl_to_rgb(h, cur_s, cur_l)
        toa, ratio = best_text_on_accent(adj)
        if ratio < 4.55:
            # Nudge lightness slightly upward so dark ink hits >= 4.6 on dark-mode vibrant accent
            for _ in range(30):
                cur_l = min(0.84, cur_l + 0.012)
                adj = hsl_to_rgb(h, cur_s, cur_l)
                toa, ratio = best_text_on_accent(adj)
                if ratio >= 4.6:
                    break
        hover = hsl_to_rgb(h, cur_s, min(0.88, cur_l + 0.06))
        sec = ensure_fg_contrast(adj, [bg_rgb, surface_rgb], 4.6, make_lighter=True)
        return adj, hover, toa, sec

    else:
        # target_mode == "light"
        if is_achromatic and l > 0.72:
            # Invert white/silver dark-mode accent -> crisp ink on light mode
            adj = (17, 17, 20)
            hover = (39, 39, 44)
            toa = (255, 255, 255)
            sec = (24, 24, 27)
            return adj, hover, toa, sec

        cur_l = l
        cur_s = s
        if not preserve_exact_if_valid:
            # Ensure neon/pastel dark accents have at least 3.0:1 against white surface
            # and don't sit in the WCAG crossover deadzone
            if contrast_ratio(accent_rgb, surface_rgb) < 2.2:
                for _ in range(40):
                    cur_l = max(0.28, cur_l - 0.015)
                    cand = hsl_to_rgb(h, cur_s, cur_l)
                    if contrast_ratio(cand, surface_rgb) >= 3.0:
                        break
        adj = hsl_to_rgb(h, cur_s, cur_l)
        toa, ratio = best_text_on_accent(adj)
        if ratio < 4.55:
            # Gently darken to pass >= 4.55 with crisp #FFFFFF text
            for _ in range(30):
                cur_l = max(0.18, cur_l - 0.012)
                adj = hsl_to_rgb(h, cur_s, cur_l)
                if contrast_ratio((255, 255, 255), adj) >= 4.6:
                    toa = (255, 255, 255)
                    break
        hover = hsl_to_rgb(h, cur_s, max(0.14, cur_l - 0.06))
        sec = ensure_fg_contrast(adj, [bg_rgb, surface_rgb], 4.6, make_lighter=False)
        return adj, hover, toa, sec


def classify_brand_temperature(slug, bg_rgb, bg_subtle_rgb, accent_rgb, text_rgb):
    """
    Returns (family, hue_deg, sat_hint) for deriving authentic dark/light surface ramps.
    family in: 'pure-black', 'neutral', 'warm', 'cool', 'green', 'red'
    """
    if slug in ("nothing", "x", "uber", "vercel", "nike", "squarespace"):
        return ("pure-black", 0.0, 0.0)
    if slug in ("notion", "apple", "openai", "tesla", "polestar", "linear", "cursor", "resend"):
        return ("neutral", 220.0, 0.04)

    # Check bg / bg_subtle first for intentional paper/tint warmth (e.g. Anthropic cream, Stripe mist)
    for c in (bg_subtle_rgb, bg_rgb):
        if c:
            h, s, l = rgb_to_hsl(c)
            if s >= 0.14 and 0.08 < l < 0.985:
                if 15 <= h <= 58:
                    return ("warm", max(24.0, min(38.0, h)), 0.13)
                if 125 <= h <= 190:
                    return ("green", max(148.0, min(172.0, h)), 0.15)
                if 190 < h <= 270:
                    return ("cool", max(216.0, min(240.0, h)), 0.20)
                if h >= 325 or h < 15:
                    return ("red", 352.0 if h >= 325 else 6.0, 0.10)

    # Next inspect primary brand accent hue
    if accent_rgb:
        h, s, l = rgb_to_hsl(accent_rgb)
        if s < 0.12:
            return ("neutral", 220.0, 0.05)
        if 15 <= h <= 62:
            return ("warm", max(25.0, min(38.0, h)), 0.12)
        if 110 <= h <= 192:
            return ("green", max(148.0, min(172.0, h)), 0.15)
        if 192 < h <= 278:
            return ("cool", max(216.0, min(244.0, h)), 0.20)
        return ("red", 352.0 if h >= 320 else 8.0, 0.10)

    return ("neutral", 220.0, 0.05)


def build_dark_tokens(slug, base_vars, widget_lang):
    """Generates mathematically verified dark-mode tokens for a light-native brand."""
    bg_rgb = hex_to_rgb(base_vars.get("--ds-bg", "#FFFFFF"))
    subtle_rgb = hex_to_rgb(base_vars.get("--ds-bg-subtle", "#F5F5F5"))
    accent_rgb = hex_to_rgb(base_vars.get("--ds-accent", "#0066FF"))
    text_rgb = hex_to_rgb(base_vars.get("--ds-text", "#111111"))
    shadow_md = base_vars.get("--ds-shadow-md", "")
    no_shadow = shadow_md.strip().lower() == "none"

    family, hue, sat = classify_brand_temperature(slug, bg_rgb, subtle_rgb, accent_rgb, text_rgb)

    if family == "pure-black":
        d_bg = (0, 0, 0)
        d_bg_subtle = (10, 10, 12)
        d_surface = (16, 16, 19)
        d_elevated = (24, 24, 28)
        d_hover = (34, 34, 40)
        d_inset = (8, 8, 10)
        d_border = (28, 28, 33)
        d_border_strong = (46, 46, 54)
        d_text = (250, 250, 250)
        d_text_sec = (212, 212, 218)
        d_text_muted = (158, 158, 168)
    elif family == "neutral":
        d_bg = (9, 9, 11)
        d_bg_subtle = (16, 16, 20)
        d_surface = (20, 20, 24)
        d_elevated = (28, 28, 34)
        d_hover = (38, 38, 46)
        d_inset = (13, 13, 16)
        d_border = (31, 31, 38)
        d_border_strong = (49, 49, 59)
        d_text = (245, 246, 248)
        d_text_sec = (206, 210, 218)
        d_text_muted = (154, 158, 170)
    else:
        d_bg = hsl_to_rgb(hue, sat, 0.065)
        d_bg_subtle = hsl_to_rgb(hue, sat, 0.095)
        d_surface = hsl_to_rgb(hue, sat, 0.112)
        d_elevated = hsl_to_rgb(hue, sat, 0.152)
        d_hover = hsl_to_rgb(hue, sat, 0.190)
        d_inset = hsl_to_rgb(hue, sat, 0.082)
        d_border = hsl_to_rgb(hue, sat * 0.78, 0.168)
        d_border_strong = hsl_to_rgb(hue, sat * 0.75, 0.245)
        d_text = hsl_to_rgb(hue, min(0.14, sat * 0.5), 0.955)
        d_text_sec = hsl_to_rgb(hue, min(0.12, sat * 0.5), 0.805)
        d_text_muted = hsl_to_rgb(hue, min(0.10, sat * 0.45), 0.635)

    # Guarantee strict WCAG AA contrast on both bg and surface
    d_text = ensure_fg_contrast(d_text, [d_bg, d_surface, d_elevated], 7.0, make_lighter=True)
    d_text_sec = ensure_fg_contrast(d_text_sec, [d_bg, d_surface, d_elevated], 5.0, make_lighter=True)
    d_text_muted = ensure_fg_contrast(d_text_muted, [d_bg, d_surface], 3.8, make_lighter=True)

    d_acc, d_acc_hover, d_toa, d_acc_sec = solve_accent_for_mode(accent_rgb, d_bg, d_surface, "dark")
    d_acc_soft = f"rgba({d_acc[0]}, {d_acc[1]}, {d_acc[2]}, 0.18)"
    d_focus = f"0 0 0 3px rgba({d_acc[0]}, {d_acc[1]}, {d_acc[2]}, 0.36)"

    # Semantic status colors adapted for dark surfaces (>= 4.5 on dark surface)
    d_success = "#34D399"
    d_warning = "#FBBF24"
    d_danger = "#F87171"
    d_info = "#60A5FA"

    if no_shadow:
        sh_sm = sh_md = sh_lg = "none"
    else:
        sh_sm = "0 2px 8px rgba(0, 0, 0, 0.42)"
        sh_md = "0 10px 28px rgba(0, 0, 0, 0.54)"
        sh_lg = "0 22px 54px rgba(0, 0, 0, 0.68)"

    return {
        "--ds-bg": rgb_to_hex(d_bg),
        "--ds-bg-subtle": rgb_to_hex(d_bg_subtle),
        "--ds-surface": rgb_to_hex(d_surface),
        "--ds-surface-elevated": rgb_to_hex(d_elevated),
        "--ds-surface-hover": rgb_to_hex(d_hover),
        "--ds-surface-inset": rgb_to_hex(d_inset),
        "--ds-text": rgb_to_hex(d_text),
        "--ds-text-secondary": rgb_to_hex(d_text_sec),
        "--ds-text-muted": rgb_to_hex(d_text_muted),
        "--ds-text-on-accent": rgb_to_hex(d_toa),
        "--ds-text-inverse": rgb_to_hex(d_bg),
        "--ds-border": rgb_to_hex(d_border),
        "--ds-border-strong": rgb_to_hex(d_border_strong),
        "--ds-accent": rgb_to_hex(d_acc),
        "--ds-accent-hover": rgb_to_hex(d_acc_hover),
        "--ds-accent-soft": d_acc_soft,
        "--ds-accent-secondary": rgb_to_hex(d_acc_sec),
        "--ds-success": d_success,
        "--ds-warning": d_warning,
        "--ds-danger": d_danger,
        "--ds-info": d_info,
        "--ds-focus-ring": d_focus,
        "--ds-shadow-sm": sh_sm,
        "--ds-shadow-md": sh_md,
        "--ds-shadow-lg": sh_lg,
    }


def build_light_tokens(slug, base_vars, widget_lang):
    """Generates mathematically verified light-mode tokens for a dark-native brand."""
    bg_rgb = hex_to_rgb(base_vars.get("--ds-bg", "#0B0B0D"))
    subtle_rgb = hex_to_rgb(base_vars.get("--ds-bg-subtle", "#141418"))
    accent_rgb = hex_to_rgb(base_vars.get("--ds-accent", "#6366F1"))
    text_rgb = hex_to_rgb(base_vars.get("--ds-text", "#FFFFFF"))
    shadow_md = base_vars.get("--ds-shadow-md", "")
    no_shadow = shadow_md.strip().lower() == "none"

    family, hue, sat = classify_brand_temperature(slug, bg_rgb, subtle_rgb, accent_rgb, text_rgb)

    if family in ("pure-black", "neutral"):
        l_bg = (255, 255, 255)
        l_bg_subtle = (246, 247, 249)
        l_surface = (255, 255, 255)
        l_elevated = (255, 255, 255)
        l_hover = (239, 241, 245)
        l_inset = (241, 243, 246)
        l_border = (232, 234, 239)
        l_border_strong = (208, 212, 220)
        l_text = (15, 17, 21)
        l_text_sec = (58, 63, 74)
        l_text_muted = (96, 103, 117)
    elif family == "warm":
        l_bg = (250, 248, 245)
        l_bg_subtle = (243, 239, 234)
        l_surface = (255, 255, 254)
        l_elevated = (255, 255, 255)
        l_hover = (238, 233, 226)
        l_inset = (242, 238, 232)
        l_border = (233, 228, 221)
        l_border_strong = (212, 204, 194)
        l_text = (28, 23, 19)
        l_text_sec = (72, 63, 55)
        l_text_muted = (108, 97, 88)
    elif family == "green":
        l_bg = (245, 250, 247)
        l_bg_subtle = (235, 244, 239)
        l_surface = (255, 255, 255)
        l_elevated = (255, 255, 255)
        l_hover = (228, 240, 233)
        l_inset = (235, 243, 238)
        l_border = (222, 234, 227)
        l_border_strong = (194, 214, 203)
        l_text = (13, 25, 19)
        l_text_sec = (47, 68, 57)
        l_text_muted = (84, 107, 95)
    elif family == "cool":
        l_bg = (246, 248, 252)
        l_bg_subtle = (237, 241, 248)
        l_surface = (255, 255, 255)
        l_elevated = (255, 255, 255)
        l_hover = (231, 237, 246)
        l_inset = (237, 241, 247)
        l_border = (225, 231, 240)
        l_border_strong = (198, 208, 223)
        l_text = (14, 21, 36)
        l_text_sec = (52, 63, 84)
        l_text_muted = (89, 101, 122)
    else:  # red / rose
        l_bg = (252, 249, 249)
        l_bg_subtle = (245, 239, 240)
        l_surface = (255, 255, 255)
        l_elevated = (255, 255, 255)
        l_hover = (240, 233, 234)
        l_inset = (244, 238, 239)
        l_border = (235, 227, 229)
        l_border_strong = (212, 199, 202)
        l_text = (26, 16, 19)
        l_text_sec = (74, 57, 62)
        l_text_muted = (111, 93, 98)

    l_text = ensure_fg_contrast(l_text, [l_bg, l_surface], 7.0, make_lighter=False)
    l_text_sec = ensure_fg_contrast(l_text_sec, [l_bg, l_surface], 5.0, make_lighter=False)
    l_text_muted = ensure_fg_contrast(l_text_muted, [l_bg, l_surface], 3.8, make_lighter=False)

    l_acc, l_acc_hover, l_toa, l_acc_sec = solve_accent_for_mode(accent_rgb, l_bg, l_surface, "light")
    l_acc_soft = f"rgba({l_acc[0]}, {l_acc[1]}, {l_acc[2]}, 0.12)"
    l_focus = f"0 0 0 3px rgba({l_acc[0]}, {l_acc[1]}, {l_acc[2]}, 0.24)"

    if no_shadow:
        sh_sm = sh_md = sh_lg = "none"
    else:
        sh_sm = "0 1px 3px rgba(15, 23, 42, 0.07)"
        sh_md = "0 8px 24px rgba(15, 23, 42, 0.10)"
        sh_lg = "0 20px 44px rgba(15, 23, 42, 0.14)"

    return {
        "--ds-bg": rgb_to_hex(l_bg),
        "--ds-bg-subtle": rgb_to_hex(l_bg_subtle),
        "--ds-surface": rgb_to_hex(l_surface),
        "--ds-surface-elevated": rgb_to_hex(l_elevated),
        "--ds-surface-hover": rgb_to_hex(l_hover),
        "--ds-surface-inset": rgb_to_hex(l_inset),
        "--ds-text": rgb_to_hex(l_text),
        "--ds-text-secondary": rgb_to_hex(l_text_sec),
        "--ds-text-muted": rgb_to_hex(l_text_muted),
        "--ds-text-on-accent": rgb_to_hex(l_toa),
        "--ds-text-inverse": "#FFFFFF",
        "--ds-border": rgb_to_hex(l_border),
        "--ds-border-strong": rgb_to_hex(l_border_strong),
        "--ds-accent": rgb_to_hex(l_acc),
        "--ds-accent-hover": rgb_to_hex(l_acc_hover),
        "--ds-accent-soft": l_acc_soft,
        "--ds-accent-secondary": rgb_to_hex(l_acc_sec),
        "--ds-success": "#15803D",
        "--ds-warning": "#B45309",
        "--ds-danger": "#DC2626",
        "--ds-info": "#1D4ED8",
        "--ds-focus-ring": l_focus,
        "--ds-shadow-sm": sh_sm,
        "--ds-shadow-md": sh_md,
        "--ds-shadow-lg": sh_lg,
    }


def build_dual_mode_css(native_mode, tokens, hero_is_dark, widget_lang):
    """Emits the alternate [data-design-mode="..."] token & surface reset block."""
    alt_mode = "dark" if native_mode == "light" else "light"
    sel = f'.ds-stage[data-design-mode="{alt_mode}"]'
    tok_lines = "\n".join(f"  {k}: {v};" for k, v in tokens.items())

    # Harmonize input background & borders with editorial-ink / neobrutalist-ink
    input_bg = "transparent" if widget_lang == "editorial-ink" else "var(--ds-surface-inset)"
    if widget_lang == "neobrutalist-ink":
        ink_border = "color-mix(in srgb, var(--ds-text) 24%, var(--ds-border))" if alt_mode == "dark" else "color-mix(in srgb, var(--ds-text) 72%, transparent)"
        btn_primary_border = ink_border
        card_border = ink_border
        btn_sec_border = ink_border
    else:
        btn_primary_border = "transparent"
        card_border = "var(--ds-border-subtle, var(--ds-border))"
        btn_sec_border = "var(--ds-border)"

    blocks = [f"{sel} {{\n{tok_lines}\n  background: var(--ds-bg);\n  color: var(--ds-text);\n}}"]

    # Surface & control color resets so hardcoded hexes from native CSS never leak into opposite mode
    surface_resets = f"""{sel} .ds-nav {{
  background: color-mix(in srgb, var(--ds-surface) 92%, transparent);
  color: var(--ds-text);
  border-color: var(--ds-hairline, var(--ds-border));
}}

{sel} .ds-card {{
  background: var(--ds-surface);
  color: var(--ds-text);
  border-color: {card_border};
}}

{sel} .ds-card-featured {{
  background: var(--ds-surface-elevated);
  color: var(--ds-text);
  border-color: color-mix(in srgb, var(--ds-accent) 32%, var(--ds-border));
}}

{sel} .ds-card-featured .ds-h1,
{sel} .ds-card-featured .ds-h2,
{sel} .ds-card-featured .ds-h3 {{
  color: var(--ds-text);
}}

{sel} .ds-card-featured .ds-body,
{sel} .ds-card-featured .ds-lead {{
  color: var(--ds-text-secondary);
}}

{sel} .ds-card-featured .ds-muted,
{sel} .ds-card-featured .ds-label {{
  color: var(--ds-text-muted);
}}

{sel} .ds-sidebar {{
  background: var(--ds-bg-subtle);
  color: var(--ds-text);
  border-color: var(--ds-hairline, var(--ds-border));
}}

{sel} .ds-sidebar .ds-sidebar-item {{
  color: var(--ds-text-secondary);
}}

{sel} .ds-sidebar .ds-sidebar-item:hover {{
  background: var(--ds-surface-hover);
  color: var(--ds-text);
}}

{sel} .ds-sidebar .ds-sidebar-item.is-active {{
  background: var(--ds-accent-soft);
  color: var(--ds-accent-secondary);
}}

{sel} .ds-window,
{sel} .ds-panel {{
  background: var(--ds-surface);
  color: var(--ds-text);
  border-color: var(--ds-border-subtle, var(--ds-border));
}}

{sel} .ds-well,
{sel} .ds-blockquote,
{sel} .ds-code,
{sel} .ds-table th {{
  background: var(--ds-surface-inset);
  color: var(--ds-text);
  border-color: var(--ds-divider-soft, var(--ds-border));
}}

{sel} .ds-input,
{sel} .ds-select,
{sel} .ds-textarea {{
  background: {input_bg};
  color: var(--ds-text);
  border-color: var(--ds-border);
}}

{sel} .ds-btn-primary {{
  background: var(--ds-accent);
  color: var(--ds-text-on-accent);
  border-color: {btn_primary_border};
}}

{sel} .ds-btn-primary:hover {{
  background: var(--ds-accent-hover);
  color: var(--ds-text-on-accent);
}}

{sel} .ds-btn-secondary {{
  background: var(--ds-surface-elevated);
  color: var(--ds-text);
  border-color: {btn_sec_border};
}}

{sel} .ds-btn-secondary:hover {{
  background: var(--ds-surface-hover);
  color: var(--ds-text);
}}

{sel} .ds-btn-ghost {{
  background: transparent;
  color: var(--ds-text-secondary);
}}

{sel} .ds-btn-ghost:hover {{
  background: var(--ds-surface-hover);
  color: var(--ds-text);
}}

{sel} .ds-badge:not(.ds-badge-accent):not(.ds-badge-success):not(.ds-badge-warning):not(.ds-badge-danger) {{
  background: var(--ds-surface-elevated);
  color: var(--ds-text-secondary);
  border-color: var(--ds-divider-soft, var(--ds-border));
}}

{sel} .ds-badge-accent {{
  background: var(--ds-accent-soft);
  color: var(--ds-accent-secondary);
  border-color: transparent;
}}

{sel} .ds-tab.is-active {{
  color: var(--ds-accent-secondary);
  border-bottom-color: var(--ds-accent);
}}

{sel} .ds-toggle {{
  background: var(--ds-surface-elevated);
  border-color: var(--ds-border);
}}

{sel} .ds-toggle.is-on,
{sel} .ds-toggle[aria-checked="true"] {{
  background: var(--ds-accent);
  border-color: transparent;
}}"""
    blocks.append(surface_resets)

    if alt_mode == "dark":
        # Light-native -> Dark mode hero & nested card handling
        if not hero_is_dark:
            blocks.append(f"""{sel} .ds-hero {{
  background: var(--ds-surface-elevated);
  color: var(--ds-text);
  border-color: var(--ds-border);
}}

{sel} .ds-hero .ds-display,
{sel} .ds-hero .ds-h1,
{sel} .ds-hero .ds-h2,
{sel} .ds-hero .ds-h3 {{
  color: var(--ds-text);
}}

{sel} .ds-hero .ds-lead,
{sel} .ds-hero .ds-body {{
  color: var(--ds-text-secondary);
}}

{sel} .ds-hero .ds-muted,
{sel} .ds-hero .ds-label {{
  color: var(--ds-text-muted);
}}""")
        else:
            # Dark hero was already dark; ensure nested cards inside it stay dark-surface + light-text in dark mode!
            blocks.append(f"""{sel} .ds-hero .ds-card,
{sel} .ds-hero .ds-card-featured {{
  --ds-text: {tokens["--ds-text"]};
  --ds-text-secondary: {tokens["--ds-text-secondary"]};
  --ds-text-muted: {tokens["--ds-text-muted"]};
  --ds-border: {tokens["--ds-border"]};
  --ds-border-strong: {tokens["--ds-border-strong"]};
  --ds-surface: {tokens["--ds-surface"]};
  --ds-surface-hover: {tokens["--ds-surface-hover"]};
  background: var(--ds-surface);
  color: var(--ds-text);
  border-color: var(--ds-border);
}}

{sel} .ds-hero .ds-card .ds-h2,
{sel} .ds-hero .ds-card .ds-h3,
{sel} .ds-hero .ds-card-featured .ds-h2,
{sel} .ds-hero .ds-card-featured .ds-h3 {{
  color: var(--ds-text);
}}

{sel} .ds-hero .ds-card .ds-body,
{sel} .ds-hero .ds-card .ds-lead {{
  color: var(--ds-text-secondary);
}}

{sel} .ds-hero .ds-card .ds-muted,
{sel} .ds-hero .ds-card .ds-label {{
  color: var(--ds-text-muted);
}}""")
    else:
        # Dark-native -> Light mode hero reset (neutralize dark hero backgrounds & white text)
        blocks.append(f"""{sel} .ds-hero {{
  background: var(--ds-bg-subtle);
  color: var(--ds-text);
  border-color: var(--ds-border);
}}

{sel} .ds-hero .ds-display,
{sel} .ds-hero .ds-h1,
{sel} .ds-hero .ds-h2,
{sel} .ds-hero .ds-h3 {{
  color: var(--ds-text);
}}

{sel} .ds-hero .ds-lead,
{sel} .ds-hero .ds-body {{
  color: var(--ds-text-secondary);
}}

{sel} .ds-hero .ds-muted,
{sel} .ds-hero .ds-label {{
  color: var(--ds-text-muted);
}}

{sel} .ds-hero .ds-badge-accent {{
  background: var(--ds-accent-soft);
  color: var(--ds-accent-secondary);
  border-color: color-mix(in srgb, var(--ds-accent) 28%, transparent);
}}

{sel} .ds-hero .ds-btn-secondary,
{sel} .ds-hero .ds-btn-ghost {{
  background: var(--ds-surface);
  color: var(--ds-text);
  border-color: var(--ds-border-strong);
}}

{sel} .ds-hero .ds-btn-secondary:hover,
{sel} .ds-hero .ds-btn-ghost:hover {{
  background: var(--ds-surface-hover);
  color: var(--ds-text);
}}""")

    return "\n\n".join(blocks)


# ---------------------------------------------------------------------------
# 14 Distinct, Architectural Widget Design Languages
# ---------------------------------------------------------------------------

CURATED_WIDGET_LANGUAGE = {
    # 1. swiss-precision
    "ibm": "swiss-precision",
    "bloomberg": "swiss-precision",
    "palantir": "swiss-precision",
    "wise": "swiss-precision",
    "retool": "swiss-precision",
    "elastic": "swiss-precision",
    "fastly": "swiss-precision",
    "braun": "swiss-precision",
    "webflow": "swiss-precision",
    "coda": "swiss-precision",
    "airtable": "swiss-precision",
    "asana": "swiss-precision",
    "monday": "swiss-precision",
    "dropbox": "swiss-precision",
    "box": "swiss-precision",
    "intercom": "swiss-precision",
    "segment": "swiss-precision",
    "mixpanel": "swiss-precision",
    "amplitude": "swiss-precision",
    "heap": "swiss-precision",
    # 2. hardware-dot
    "nothing": "hardware-dot",
    "sonos": "hardware-dot",
    "dyson": "hardware-dot",
    "garmin": "hardware-dot",
    "gopro": "hardware-dot",
    "bose": "hardware-dot",
    "logitech": "hardware-dot",
    "ring": "hardware-dot",
    "fitbit": "hardware-dot",
    "whoop": "hardware-dot",
    "oura": "hardware-dot",
    "peloton": "hardware-dot",
    "strava": "hardware-dot",
    "djiglobal": "hardware-dot",
    "dji": "hardware-dot",
    "sony": "hardware-dot",
    "canon": "hardware-dot",
    "nikon": "hardware-dot",
    # 3. toyetic-3d
    "duolingo": "toyetic-3d",
    "headspace": "toyetic-3d",
    "roblox": "toyetic-3d",
    "mcdonalds": "toyetic-3d",
    "snapchat": "toyetic-3d",
    "kahoot": "toyetic-3d",
    "quizlet": "toyetic-3d",
    "khanacademy": "toyetic-3d",
    "coursera": "toyetic-3d",
    "udemy": "toyetic-3d",
    "skillshare": "toyetic-3d",
    "brilliant": "toyetic-3d",
    "codecademy": "toyetic-3d",
    "nintendo": "toyetic-3d",
    "lego": "toyetic-3d",
    "bumble": "toyetic-3d",
    "calm": "toyetic-3d",
    # 4. neobrutalist-ink
    "gumroad": "neobrutalist-ink",
    "posthog": "neobrutalist-ink",
    "figma": "neobrutalist-ink",
    "figjam": "neobrutalist-ink",
    "miro": "neobrutalist-ink",
    "mailchimp": "neobrutalist-ink",
    "lemonsqueezy": "neobrutalist-ink",
    "deno": "neobrutalist-ink",
    "huggingface": "neobrutalist-ink",
    "klarna": "neobrutalist-ink",
    "producthunt": "neobrutalist-ink",
    "dribbble": "neobrutalist-ink",
    "behance": "neobrutalist-ink",
    "kickstarter": "neobrutalist-ink",
    "patreon": "neobrutalist-ink",
    "bandcamp": "neobrutalist-ink",
    "vimeo": "neobrutalist-ink",
    "penpot": "neobrutalist-ink",
    "loom": "neobrutalist-ink",
    "pitch": "neobrutalist-ink",
    # 5. obsidian-glass
    "linear": "obsidian-glass",
    "raycast": "obsidian-glass",
    "vercel": "obsidian-glass",
    "resend": "obsidian-glass",
    "cursor": "obsidian-glass",
    "arc": "obsidian-glass",
    "obsidian": "obsidian-glass",
    "superhuman": "obsidian-glass",
    "calcom": "obsidian-glass",
    "framer": "obsidian-glass",
    "spline": "obsidian-glass",
    "rive": "obsidian-glass",
    "liveblocks": "obsidian-glass",
    "mux": "obsidian-glass",
    "pika": "obsidian-glass",
    "midjourney": "obsidian-glass",
    "openai": "obsidian-glass",
    "x": "obsidian-glass",
    "togetherai": "obsidian-glass",
    # 6. editorial-ink
    "anthropic": "editorial-ink",
    "medium": "editorial-ink",
    "substack": "editorial-ink",
    "basecamp": "editorial-ink",
    "ghost": "editorial-ink",
    "readwise": "editorial-ink",
    "etsy": "editorial-ink",
    "typeform": "editorial-ink",
    "notion": "editorial-ink",
    "craft": "editorial-ink",
    "cohere": "editorial-ink",
    "perplexity": "editorial-ink",
    "gusto": "editorial-ink",
    "whimsical": "editorial-ink",
    "nytimes": "editorial-ink",
    "theverge": "editorial-ink",
    "economist": "editorial-ink",
    "wikipedia": "editorial-ink",
    "goodreads": "editorial-ink",
    "pocket": "editorial-ink",
    "evernote": "editorial-ink",
    "wordpress": "editorial-ink",
    "tumblr": "editorial-ink",
    "quora": "editorial-ink",
    # 7. cyber-chamfer
    "nvidia": "cyber-chamfer",
    "amd": "cyber-chamfer",
    "steam": "cyber-chamfer",
    "xbox": "cyber-chamfer",
    "playstation": "cyber-chamfer",
    "epicgames": "cyber-chamfer",
    "twitch": "cyber-chamfer",
    "unity": "cyber-chamfer",
    "crowdstrike": "cyber-chamfer",
    "arm": "cyber-chamfer",
    "groq": "cyber-chamfer",
    "intel": "cyber-chamfer",
    "qualcomm": "cyber-chamfer",
    "razer": "cyber-chamfer",
    "metamask": "cyber-chamfer",
    "netflix": "cyber-chamfer",
    "soundcloud": "cyber-chamfer",
    "tiktok": "cyber-chamfer",
    "bytedance": "cyber-chamfer",
    # 8. cupertino-glass
    "apple": "cupertino-glass",
    "sketch": "cupertino-glass",
    "bear": "cupertino-glass",
    "things": "cupertino-glass",
    "panic": "cupertino-glass",
    "1password": "cupertino-glass",
    "todoist": "cupertino-glass",
    "fantastical": "cupertino-glass",
    "ulysses": "cupertino-glass",
    "setapp": "cupertino-glass",
    "cleanmymac": "cupertino-glass",
    "cron": "cupertino-glass",
    "amie": "cupertino-glass",
    "dayone": "cupertino-glass",
    "notability": "cupertino-glass",
    "goodnotes": "cupertino-glass",
    # 9. material-tonal
    "google": "material-tonal",
    "youtube": "material-tonal",
    "android": "material-tonal",
    "firebase": "material-tonal",
    "flutter": "material-tonal",
    "samsung": "material-tonal",
    "waze": "material-tonal",
    "duolingo-legacy": "material-tonal",
    "whatsapp": "material-tonal",
    "telegram": "material-tonal",
    "signal": "material-tonal",
    "zoom": "material-tonal",
    "calendly": "material-tonal",
    "grammarly": "material-tonal",
    "deepl": "material-tonal",
    "googlecloud": "material-tonal",
    "chrome": "material-tonal",
    "gmail": "material-tonal",
    "maps": "material-tonal",
    # 10. fintech-crisp
    "stripe": "fintech-crisp",
    "mercury": "fintech-crisp",
    "ramp": "fintech-crisp",
    "brex": "fintech-crisp",
    "plaid": "fintech-crisp",
    "coinbase": "fintech-crisp",
    "paypal": "fintech-crisp",
    "revolut": "fintech-crisp",
    "robinhood": "fintech-crisp",
    "chime": "fintech-crisp",
    "adyen": "fintech-crisp",
    "monzo": "fintech-crisp",
    "square": "fintech-crisp",
    "venmo": "fintech-crisp",
    "cashapp": "fintech-crisp",
    "sofi": "fintech-crisp",
    "wealthfront": "fintech-crisp",
    "betterment": "fintech-crisp",
    "carta": "fintech-crisp",
    "gusto-fin": "fintech-crisp",
    "deel": "fintech-crisp",
    "rippling": "fintech-crisp",
    "kraken": "fintech-crisp",
    "binance": "fintech-crisp",
    "intuit": "fintech-crisp",
    "turbotax": "fintech-crisp",
    "quickbooks": "fintech-crisp",
    "xero": "fintech-crisp",
    "visa": "fintech-crisp",
    "mastercard": "fintech-crisp",
    "amex": "fintech-crisp",
    "chase": "fintech-crisp",
    "fidelity": "fintech-crisp",
    "schwab": "fintech-crisp",
    # 11. consumer-plush
    "airbnb": "consumer-plush",
    "spotify": "consumer-plush",
    "canva": "consumer-plush",
    "discord": "consumer-plush",
    "slack": "consumer-plush",
    "pinterest": "consumer-plush",
    "instagram": "consumer-plush",
    "doordash": "consumer-plush",
    "instacart": "consumer-plush",
    "lyft": "consumer-plush",
    "starbucks": "consumer-plush",
    "target": "consumer-plush",
    "walmart": "consumer-plush",
    "ikea": "consumer-plush",
    "shopify": "consumer-plush",
    "uber": "consumer-plush",
    "amazon": "consumer-plush",
    "ebay": "consumer-plush",
    "costco": "consumer-plush",
    "bestbuy": "consumer-plush",
    "homedepot": "consumer-plush",
    "expedia": "consumer-plush",
    "booking": "consumer-plush",
    "tripadvisor": "consumer-plush",
    "yelp": "consumer-plush",
    "zillow": "consumer-plush",
    "redfin": "consumer-plush",
    "reddit": "consumer-plush",
    "facebook": "consumer-plush",
    "meta": "consumer-plush",
    "bluesky": "consumer-plush",
    "threads": "consumer-plush",
    "mastodon": "consumer-plush",
    "tinder": "consumer-plush",
    "hinge": "consumer-plush",
    "grubhub": "consumer-plush",
    "ubereats": "consumer-plush",
    "opentable": "consumer-plush",
    "eventbrite": "consumer-plush",
    # 12. enterprise-utilitarian
    "github": "enterprise-utilitarian",
    "gitlab": "enterprise-utilitarian",
    "aws": "enterprise-utilitarian",
    "cloudflare": "enterprise-utilitarian",
    "datadog": "enterprise-utilitarian",
    "grafana": "enterprise-utilitarian",
    "jira": "enterprise-utilitarian",
    "atlassian": "enterprise-utilitarian",
    "confluence": "enterprise-utilitarian",
    "bitbucket": "enterprise-utilitarian",
    "trello": "enterprise-utilitarian",
    "salesforce": "enterprise-utilitarian",
    "servicenow": "enterprise-utilitarian",
    "workday": "enterprise-utilitarian",
    "zendesk": "enterprise-utilitarian",
    "hubspot": "enterprise-utilitarian",
    "okta": "enterprise-utilitarian",
    "auth0": "enterprise-utilitarian",
    "snowflake": "enterprise-utilitarian",
    "databricks": "enterprise-utilitarian",
    "twilio": "enterprise-utilitarian",
    "redhat": "enterprise-utilitarian",
    "vmware": "enterprise-utilitarian",
    "microsoft": "enterprise-utilitarian",
    "azure": "enterprise-utilitarian",
    "oracle": "enterprise-utilitarian",
    "sap": "enterprise-utilitarian",
    "cisco": "enterprise-utilitarian",
    "adobe": "enterprise-utilitarian",
    "docusign": "enterprise-utilitarian",
    "pagerduty": "enterprise-utilitarian",
    "splunk": "enterprise-utilitarian",
    "newrelic": "enterprise-utilitarian",
    "dynatrace": "enterprise-utilitarian",
    "linkedin": "enterprise-utilitarian",
    # 13. terminal-hacker
    "warp": "terminal-hacker",
    "zed": "terminal-hacker",
    "bun": "terminal-hacker",
    "clickhouse": "terminal-hacker",
    "railway": "terminal-hacker",
    "tailscale": "terminal-hacker",
    "supabase": "terminal-hacker",
    "neon": "terminal-hacker",
    "planetscale": "terminal-hacker",
    "fly": "terminal-hacker",
    "render": "terminal-hacker",
    "turso": "terminal-hacker",
    "upstash": "terminal-hacker",
    "modal": "terminal-hacker",
    "replicate": "terminal-hacker",
    "ollama": "terminal-hacker",
    "docker": "terminal-hacker",
    "kubernetes": "terminal-hacker",
    "hashicorp": "terminal-hacker",
    "terraform": "terminal-hacker",
    "sentry": "terminal-hacker",
    "algolia": "terminal-hacker",
    "mongodb": "terminal-hacker",
    "redis": "terminal-hacker",
    "axiom": "terminal-hacker",
    "hoppscotch": "terminal-hacker",
    "appwrite": "terminal-hacker",
    "n8n": "terminal-hacker",
    "novu": "terminal-hacker",
    "pinecone": "terminal-hacker",
    "weaviate": "terminal-hacker",
    "wandb": "terminal-hacker",
    "jetbrains": "terminal-hacker",
    "postman": "terminal-hacker",
    "insomnia": "terminal-hacker",
    "netlify": "terminal-hacker",
    "heroku": "terminal-hacker",
    "digitalocean": "terminal-hacker",
    "linode": "terminal-hacker",
    "cockroachdb": "terminal-hacker",
    "prisma": "terminal-hacker",
    "hasura": "terminal-hacker",
    "apollographql": "terminal-hacker",
    "mapbox": "terminal-hacker",
    # 14. luxury-atelier
    "porsche": "luxury-atelier",
    "tesla": "luxury-atelier",
    "polestar": "luxury-atelier",
    "rivian": "luxury-atelier",
    "squarespace": "luxury-atelier",
    "nike": "luxury-atelier",
    "adidas": "luxury-atelier",
    "lululemon": "luxury-atelier",
    "ferrari": "luxury-atelier",
    "bmw": "luxury-atelier",
    "mercedes": "luxury-atelier",
    "audi": "luxury-atelier",
    "volvo": "luxury-atelier",
    "leica": "luxury-atelier",
    "aesop": "luxury-atelier",
    "farfetch": "luxury-atelier",
    "ssense": "luxury-atelier",
    "lvmh": "luxury-atelier",
    "rolex": "luxury-atelier",
    "lucid": "luxury-atelier",
    "bang-olufsen": "luxury-atelier",
    "bmwgroup": "luxury-atelier",
    "delta": "luxury-atelier",
    "united": "luxury-atelier",
    "marriott": "luxury-atelier",
    "hilton": "luxury-atelier",
}


def assign_widget_language(slug, category, mode, radius_btn, radius_lg, border_w, shadow_md, font_display, md_text, idx):
    """Assigns one of the 14 Widget Design Languages authentically with balanced coverage."""
    if slug in CURATED_WIDGET_LANGUAGE:
        return CURATED_WIDGET_LANGUAGE[slug]

    # High-confidence DESIGN.md keyword analysis
    if any(k in md_text for k in ("neobrutal", "neo-brutal", "brutalist", "hard offset shadow")):
        return "neobrutalist-ink"
    if any(k in md_text for k in ("3d button", "bottom lip", "extruded button", "gamified", "mascot", "cartoon")):
        return "toyetic-3d"
    if any(k in md_text for k in ("dot-matrix", "dot matrix", "industrial hardware", "tactile dial", "physical hardware", "wearable", "smart home")):
        return "hardware-dot"
    if any(k in md_text for k in ("material design", "material 3", "tonal elevation", "material you", "android")):
        return "material-tonal"
    if any(k in md_text for k in ("chamfer", "esports", "cyberpunk", "gaming console", "gpu", "semiconductor")):
        return "cyber-chamfer"
    if any(k in md_text for k in ("luxury", "atelier", "automotive", "haute", "fashion house", "flagship boutique")):
        return "luxury-atelier"
    if any(k in md_text for k in ("swiss grid", "international typographic", "bauhaus", "dieter rams")):
        return "swiss-precision"
    if any(k in md_text for k in ("serif display", "editorial serif", "literary", "newspaper", "long-form reading", "publishing platform")):
        return "editorial-ink"
    if any(k in md_text for k in ("command-line", "cli-first", "developer console", "observability", "database")):
        return "terminal-hacker"
    if any(k in md_text for k in ("macos", "cupertino", "squircle", "frosted glass", "apple human interface")):
        return "cupertino-glass"

    # Structural & typography heuristics
    if border_w >= 2 and re.search(r"[2-6]px\s+[2-6]px\s+0", shadow_md):
        return "neobrutalist-ink"
    if border_w >= 2 and re.search(r"0\s+[3-8]px\s+0", shadow_md):
        return "toyetic-3d"
    first_font = font_display.split(",")[0].lower()
    if any(sf in first_font for sf in ("serif", "newsreader", "fraunces", "lora", "georgia", "garamond", "playfair", "tiempos", "merriweather", "bitter")):
        return "editorial-ink"

    # Category-aware authentic assignment
    if category == "Finance, Payments & Crypto":
        return ("fintech-crisp", "swiss-precision", "fintech-crisp")[idx % 3]
    if category == "Media, Entertainment & Gaming":
        return "cyber-chamfer" if mode == "dark" else ("consumer-plush", "toyetic-3d", "luxury-atelier")[idx % 3]
    if category == "Education & Learning":
        return ("toyetic-3d", "material-tonal", "toyetic-3d")[idx % 3]
    if category == "Commerce, Retail & Local Services":
        if radius_btn <= 3:
            return "luxury-atelier"
        return ("consumer-plush", "luxury-atelier", "material-tonal", "toyetic-3d")[idx % 4]
    if category == "Social & Community":
        return ("consumer-plush", "material-tonal", "toyetic-3d")[idx % 3]
    if category == "Consumer Technology":
        if radius_btn <= 2:
            return "luxury-atelier"
        return ("hardware-dot", "cupertino-glass", "material-tonal")[idx % 3]
    if category == "Creative & Creator Platforms":
        if mode == "dark":
            return "obsidian-glass"
        return ("neobrutalist-ink", "cupertino-glass", "editorial-ink")[idx % 3]
    if category == "AI & Emerging Tech":
        if mode == "dark":
            return ("obsidian-glass", "terminal-hacker", "cyber-chamfer")[idx % 3]
        return ("obsidian-glass", "swiss-precision", "cupertino-glass")[idx % 3]
    if category == "Enterprise, Cloud & Infrastructure":
        if radius_btn <= 3:
            return "swiss-precision"
        return "terminal-hacker" if mode == "dark" else ("enterprise-utilitarian", "swiss-precision")[idx % 2]
    if category == "Business, Operations & Workplace Software":
        return ("enterprise-utilitarian", "material-tonal", "cupertino-glass", "swiss-precision")[idx % 4]

    # Developer Tools, Productivity & SaaS
    if mode == "dark":
        return ("obsidian-glass", "terminal-hacker")[idx % 2]
    if radius_btn <= 4:
        return "swiss-precision"
    return ("cupertino-glass", "enterprise-utilitarian", "material-tonal", "fintech-crisp")[idx % 4]


WIDGET_LANGUAGE_CSS = {
    "swiss-precision": """/* Widget Language: swiss-precision */
.ds-stage .ds-toggle {
  width: 42px;
  height: 20px;
  padding: 2px;
  border-radius: 2px;
  border: 1.5px solid var(--ds-border);
}

.ds-stage .ds-toggle::after {
  width: 12px;
  height: 12px;
  border-radius: 1px;
  box-shadow: none;
}

.ds-stage .ds-toggle.is-on::after,
.ds-stage .ds-toggle[aria-checked="true"]::after {
  transform: translateX(22px);
}

.ds-stage .ds-slider::-webkit-slider-runnable-track {
  height: 3px;
  border-radius: 0;
  border: none;
  background: var(--ds-border-strong);
}

.ds-stage .ds-slider::-moz-range-track {
  height: 3px;
  border-radius: 0;
  border: none;
  background: var(--ds-border-strong);
}

.ds-stage .ds-slider::-webkit-slider-thumb {
  width: 8px;
  height: 20px;
  margin-top: -9px;
  border-radius: 1px;
  background: var(--ds-accent);
  border: 1.5px solid var(--ds-bg);
  box-shadow: none;
}

.ds-stage .ds-slider::-moz-range-thumb {
  width: 8px;
  height: 20px;
  border-radius: 1px;
  background: var(--ds-accent);
  border: 1.5px solid var(--ds-bg);
  box-shadow: none;
}

.ds-stage .ds-checkbox {
  border-radius: 0;
  border-width: 1.5px;
}

.ds-stage .ds-radio {
  border-width: 1.5px;
}

.ds-stage .ds-btn {
  border-radius: 2px;
  letter-spacing: 0.04em;
  box-shadow: none;
}

.ds-stage .ds-input,
.ds-stage .ds-select,
.ds-stage .ds-textarea {
  border-radius: 2px;
  border-width: 1px;
}

.ds-stage .ds-segmented {
  border-radius: 2px;
  padding: 2px;
}

.ds-stage .ds-segmented > button {
  border-radius: 1px;
}

.ds-stage .ds-segmented > button.is-active {
  border: 1px solid var(--ds-border);
  box-shadow: none;
}

.ds-stage .ds-tabs {
  border-bottom: 1px solid var(--ds-hairline, var(--ds-border));
}

.ds-stage .ds-tab.is-active {
  border-bottom: 2px solid var(--ds-accent);
  font-weight: 700;
}

.ds-stage .ds-badge {
  border-radius: 2px;
  font-family: var(--ds-font-mono);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.ds-stage .ds-progress,
.ds-stage .ds-progress > span,
.ds-stage .ds-progress > div {
  height: 6px;
  border-radius: 0;
}

.ds-stage .ds-card {
  border-radius: 2px;
  box-shadow: none;
}

.ds-stage .ds-card-featured {
  border-radius: 2px;
  border-top: 2px solid var(--ds-accent);
  box-shadow: none;
}

.ds-stage .ds-kbd {
  border-radius: 2px;
  box-shadow: none;
}

.ds-stage .ds-sidebar-item.is-active {
  border-radius: 2px;
  border-left: 2px solid var(--ds-accent);
}

.ds-stage .ds-blockquote {
  border-radius: 0;
  border-left: 2px solid color-mix(in srgb, var(--ds-text) 45%, var(--ds-border));
}

.ds-stage .ds-alert {
  border-radius: 2px;
  border-left: 3px solid var(--ds-accent);
}

.ds-stage .ds-table th {
  font-family: var(--ds-font-mono);
  text-transform: uppercase;
  letter-spacing: 0.07em;
  font-size: 0.72rem;
}""",

    "hardware-dot": """/* Widget Language: hardware-dot */
.ds-stage .ds-toggle {
  width: 44px;
  height: 24px;
  padding: 2px;
  border-radius: 9999px;
  border: 1px solid var(--ds-border);
}

.ds-stage .ds-toggle::after {
  width: 16px;
  height: 16px;
  border-radius: 9999px;
  border: 1px solid var(--ds-border);
  box-shadow: none;
}

.ds-stage .ds-toggle.is-on::after,
.ds-stage .ds-toggle[aria-checked="true"]::after {
  transform: translateX(20px);
  border-color: transparent;
}

.ds-stage .ds-slider::-webkit-slider-runnable-track {
  height: 8px;
  border-radius: 9999px;
  border: none;
  background: var(--ds-surface-inset);
}

.ds-stage .ds-slider::-moz-range-track {
  height: 8px;
  border-radius: 9999px;
  border: none;
  background: var(--ds-surface-inset);
}

.ds-stage .ds-slider::-webkit-slider-thumb {
  width: 14px;
  height: 20px;
  margin-top: -6px;
  border-radius: 9999px;
  background: var(--ds-text);
  border: 2px solid var(--ds-bg);
  box-shadow: none;
}

.ds-stage .ds-slider::-moz-range-thumb {
  width: 14px;
  height: 20px;
  border-radius: 9999px;
  background: var(--ds-text);
  border: 2px solid var(--ds-bg);
  box-shadow: none;
}

.ds-stage .ds-checkbox {
  border-radius: 9999px;
  border-width: 1.5px;
}

.ds-stage .ds-radio {
  border-width: 1.5px;
}

.ds-stage .ds-btn {
  border-radius: 9999px;
  font-family: var(--ds-font-mono);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: 0.8rem;
  box-shadow: none;
}

.ds-stage .ds-btn-primary:hover {
  background: var(--ds-bg);
  color: var(--ds-text);
  border-color: var(--ds-border-strong);
}

.ds-stage .ds-input,
.ds-stage .ds-select {
  border-radius: 9999px;
  font-family: var(--ds-font-mono);
  box-shadow: none;
}

.ds-stage .ds-textarea {
  border-radius: 16px;
  font-family: var(--ds-font-mono);
  box-shadow: none;
}

.ds-stage .ds-segmented {
  border-radius: 9999px;
  border: 1px solid var(--ds-hairline, var(--ds-border));
  padding: 3px;
}

.ds-stage .ds-segmented > button {
  border-radius: 9999px;
  font-family: var(--ds-font-mono);
  text-transform: uppercase;
  font-size: 0.76rem;
  letter-spacing: 0.05em;
}

.ds-stage .ds-segmented > button.is-active {
  background: var(--ds-text);
  color: var(--ds-bg);
  box-shadow: none;
}

.ds-stage .ds-tab {
  font-family: var(--ds-font-mono);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: 0.78rem;
}

.ds-stage .ds-tab.is-active {
  border-bottom: 2px solid var(--ds-accent-secondary);
}

.ds-stage .ds-badge {
  border-radius: 9999px;
  font-family: var(--ds-font-mono);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  border: 1px solid var(--ds-hairline, var(--ds-border));
}

.ds-stage .ds-progress {
  height: 8px;
  border-radius: 9999px;
  border: none;
}

.ds-stage .ds-card {
  box-shadow: none;
}

.ds-stage .ds-card-featured {
  box-shadow: none;
  background-image: radial-gradient(color-mix(in srgb, var(--ds-text) 10%, transparent) 1px, transparent 1px);
  background-size: 12px 12px;
}

.ds-stage .ds-kbd {
  border-radius: 9999px;
  padding: 2px 8px;
  border: 1px solid var(--ds-border);
}

.ds-stage .ds-sidebar-item.is-active {
  border-radius: 9999px;
  background: var(--ds-accent);
  color: var(--ds-text-on-accent);
}

.ds-stage .ds-blockquote {
  border-left: 2px dotted var(--ds-accent-secondary);
  font-family: var(--ds-font-mono);
}

.ds-stage .ds-alert {
  border: 1px dashed var(--ds-border);
  border-radius: 14px;
}

.ds-stage .ds-table th {
  font-family: var(--ds-font-mono);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}""",

    "toyetic-3d": """/* Widget Language: toyetic-3d */
.ds-stage .ds-btn {
  border-radius: 16px;
  font-weight: 800;
  letter-spacing: 0.03em;
}

.ds-stage .ds-btn-primary {
  border: 1.5px solid color-mix(in srgb, var(--ds-accent) 72%, #000000);
  box-shadow: 0 3px 0 color-mix(in srgb, var(--ds-accent) 68%, #000000);
}

.ds-stage .ds-btn-primary:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 color-mix(in srgb, var(--ds-accent) 68%, #000000);
}

.ds-stage .ds-btn-secondary {
  border: 1.5px solid var(--ds-border);
  box-shadow: 0 2px 0 var(--ds-border);
}

.ds-stage .ds-btn-secondary:active {
  transform: translateY(1px);
  box-shadow: 0 1px 0 var(--ds-border);
}

.ds-stage .ds-toggle {
  width: 48px;
  height: 26px;
  padding: 2px;
  border-radius: 9999px;
  border: 1.5px solid var(--ds-border);
  box-shadow: 0 2px 0 var(--ds-border);
}

.ds-stage .ds-toggle::after {
  width: 18px;
  height: 18px;
  border-radius: 9999px;
}

.ds-stage .ds-toggle.is-on::after,
.ds-stage .ds-toggle[aria-checked="true"]::after {
  transform: translateX(22px);
}

.ds-stage .ds-slider::-webkit-slider-runnable-track {
  height: 10px;
  border-radius: 9999px;
  border: none;
}

.ds-stage .ds-slider::-moz-range-track {
  height: 10px;
  border-radius: 9999px;
  border: none;
}

.ds-stage .ds-slider::-webkit-slider-thumb {
  width: 22px;
  height: 22px;
  margin-top: -6px;
  border-radius: 9999px;
  border: 2.5px solid var(--ds-accent);
  box-shadow: 0 2px 0 color-mix(in srgb, var(--ds-accent) 65%, #000000);
}

.ds-stage .ds-slider::-moz-range-thumb {
  width: 22px;
  height: 22px;
  border-radius: 9999px;
  border: 2.5px solid var(--ds-accent);
  box-shadow: 0 2px 0 color-mix(in srgb, var(--ds-accent) 65%, #000000);
}

.ds-stage .ds-checkbox {
  width: 20px;
  height: 20px;
  border-radius: 7px;
  border-width: 1.5px;
}

.ds-stage .ds-radio {
  width: 20px;
  height: 20px;
  border-width: 1.5px;
}

.ds-stage .ds-input,
.ds-stage .ds-select,
.ds-stage .ds-textarea {
  border-width: 1.5px;
  border-radius: 14px;
  box-shadow: inset 0 2px 0 color-mix(in srgb, var(--ds-text) 4%, transparent);
}

.ds-stage .ds-segmented {
  border-width: 1.5px;
  border-radius: 16px;
  padding: 4px;
}

.ds-stage .ds-segmented > button {
  border-radius: 11px;
  font-weight: 700;
}

.ds-stage .ds-segmented > button.is-active {
  box-shadow: 0 2px 0 var(--ds-border);
}

.ds-stage .ds-tabs {
  border-bottom: 1.5px solid var(--ds-hairline, var(--ds-border));
}

.ds-stage .ds-tab.is-active {
  background: var(--ds-accent-soft);
  border: 1.5px solid color-mix(in srgb, var(--ds-accent) 55%, transparent);
  border-radius: 12px;
  font-weight: 800;
}

.ds-stage .ds-badge {
  border-radius: 12px;
  border-width: 1px;
  font-weight: 800;
}

.ds-stage .ds-progress {
  height: 12px;
  border-radius: 9999px;
  border: none;
}

.ds-stage .ds-card {
  border-width: 1.5px;
  border-radius: 20px;
  box-shadow: 0 3px 0 var(--ds-divider-soft, var(--ds-border));
}

.ds-stage .ds-card-featured {
  border: 1.5px solid color-mix(in srgb, var(--ds-accent) 55%, var(--ds-border));
  border-radius: 20px;
  box-shadow: 0 4px 0 color-mix(in srgb, var(--ds-accent) 45%, transparent);
}

.ds-stage .ds-kbd {
  border-width: 1.5px;
  border-radius: 8px;
  box-shadow: 0 2px 0 var(--ds-border);
  font-weight: 700;
}

.ds-stage .ds-sidebar-item.is-active {
  border: 1.5px solid color-mix(in srgb, var(--ds-accent) 45%, transparent);
  border-radius: 14px;
  font-weight: 700;
}

.ds-stage .ds-blockquote {
  border-left: 4px solid var(--ds-accent);
  border-radius: 14px;
}

.ds-stage .ds-alert {
  border-width: 1.5px;
  border-radius: 16px;
  box-shadow: 0 2px 0 var(--ds-divider-soft, var(--ds-border));
}

.ds-stage .ds-table th {
  font-weight: 800;
  border-bottom-width: 1.5px;
}""",

    "neobrutalist-ink": """/* Widget Language: neobrutalist-ink */
.ds-stage {
  --ds-ink-border: color-mix(in srgb, var(--ds-text) 68%, transparent);
  --ds-ink-border-soft: color-mix(in srgb, var(--ds-text) 28%, var(--ds-border));
  --ds-ink-shadow: color-mix(in srgb, var(--ds-text) 62%, transparent);
}

.ds-stage[data-design-mode="dark"] {
  --ds-ink-border: color-mix(in srgb, var(--ds-text) 24%, var(--ds-border));
  --ds-ink-border-soft: color-mix(in srgb, var(--ds-text) 14%, var(--ds-border));
  --ds-ink-shadow: rgba(0, 0, 0, 0.55);
}

.ds-stage .ds-btn {
  border: 1.5px solid var(--ds-ink-border);
  box-shadow: 2px 2px 0 var(--ds-ink-shadow);
  font-weight: 700;
}

.ds-stage .ds-btn:active {
  transform: translate(1px, 1px);
  box-shadow: 1px 1px 0 var(--ds-ink-shadow);
}

.ds-stage .ds-toggle {
  width: 44px;
  height: 24px;
  padding: 2px;
  border-radius: 6px;
  border: 1.5px solid var(--ds-ink-border-soft);
  box-shadow: 2px 2px 0 var(--ds-ink-shadow);
}

.ds-stage .ds-toggle::after {
  width: 16px;
  height: 16px;
  border-radius: 3px;
  border: 1px solid var(--ds-ink-border-soft);
  box-shadow: none;
}

.ds-stage .ds-toggle.is-on::after,
.ds-stage .ds-toggle[aria-checked="true"]::after {
  transform: translateX(19px);
}

.ds-stage .ds-slider::-webkit-slider-runnable-track {
  height: 6px;
  border-radius: 2px;
  border: 1px solid var(--ds-ink-border-soft);
}

.ds-stage .ds-slider::-moz-range-track {
  height: 6px;
  border-radius: 2px;
  border: 1px solid var(--ds-ink-border-soft);
}

.ds-stage .ds-slider::-webkit-slider-thumb {
  width: 18px;
  height: 18px;
  margin-top: -7px;
  border-radius: 3px;
  border: 1.5px solid var(--ds-ink-border);
  box-shadow: 2px 2px 0 var(--ds-ink-shadow);
}

.ds-stage .ds-slider::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 3px;
  border: 1.5px solid var(--ds-ink-border);
  box-shadow: 2px 2px 0 var(--ds-ink-shadow);
}

.ds-stage .ds-checkbox {
  width: 18px;
  height: 18px;
  border-radius: 3px;
  border: 1.5px solid var(--ds-ink-border-soft);
  box-shadow: 1.5px 1.5px 0 var(--ds-ink-shadow);
}

.ds-stage .ds-radio {
  width: 18px;
  height: 18px;
  border: 1.5px solid var(--ds-ink-border-soft);
}

.ds-stage .ds-input,
.ds-stage .ds-select,
.ds-stage .ds-textarea {
  border: 1.5px solid var(--ds-ink-border-soft);
  box-shadow: 2px 2px 0 var(--ds-ink-shadow);
}

.ds-stage .ds-segmented {
  border: 1.5px solid var(--ds-ink-border-soft);
  box-shadow: 2px 2px 0 var(--ds-ink-shadow);
}

.ds-stage .ds-segmented > button.is-active {
  border: 1px solid var(--ds-ink-border);
  background: var(--ds-accent);
  color: var(--ds-text-on-accent);
  box-shadow: none;
}

.ds-stage .ds-tabs {
  border-bottom: 1.5px solid var(--ds-ink-border-soft);
}

.ds-stage .ds-tab.is-active {
  border-bottom: 2.5px solid var(--ds-accent);
  font-weight: 800;
}

.ds-stage .ds-badge {
  border: 1px solid var(--ds-ink-border-soft);
  border-radius: 4px;
  box-shadow: none;
  font-weight: 700;
}

.ds-stage .ds-progress {
  height: 10px;
  border-radius: 4px;
  border: 1.5px solid var(--ds-ink-border-soft);
}

.ds-stage .ds-progress > span,
.ds-stage .ds-progress > div {
  border-radius: 2px;
}

.ds-stage .ds-card {
  border: 1.5px solid var(--ds-ink-border);
  box-shadow: 3px 3px 0 var(--ds-ink-shadow);
}

.ds-stage .ds-card-featured {
  border: 1.5px solid color-mix(in srgb, var(--ds-accent) 55%, var(--ds-ink-border));
  box-shadow: 4px 4px 0 color-mix(in srgb, var(--ds-accent) 55%, var(--ds-ink-shadow));
}

.ds-stage .ds-kbd {
  border: 1px solid var(--ds-ink-border-soft);
  box-shadow: 1.5px 1.5px 0 var(--ds-ink-shadow);
  font-weight: 700;
}

.ds-stage .ds-sidebar-item.is-active {
  border: 1px solid var(--ds-ink-border-soft);
  box-shadow: 1.5px 1.5px 0 var(--ds-ink-shadow);
  font-weight: 700;
}

.ds-stage .ds-blockquote {
  border: 1px solid var(--ds-ink-border-soft);
  border-left: 4px solid var(--ds-accent);
  box-shadow: 2px 2px 0 var(--ds-ink-shadow);
}

.ds-stage .ds-alert {
  border: 1.5px solid var(--ds-ink-border-soft);
  box-shadow: 2px 2px 0 var(--ds-ink-shadow);
}

.ds-stage .ds-table th {
  border-bottom: 1.5px solid var(--ds-ink-border-soft);
  font-weight: 800;
  text-transform: uppercase;
}""",

    "obsidian-glass": """/* Widget Language: obsidian-glass */
.ds-stage .ds-nav {
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}

.ds-stage .ds-btn-primary {
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10), 0 3px 12px color-mix(in srgb, var(--ds-accent) 22%, transparent);
}

.ds-stage .ds-btn-secondary {
  box-shadow: inset 0 1px 0 color-mix(in srgb, var(--ds-text) 5%, transparent);
}

.ds-stage .ds-toggle {
  width: 38px;
  height: 20px;
  padding: 1px;
  border-radius: 9999px;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.22);
}

.ds-stage .ds-toggle::after {
  width: 16px;
  height: 16px;
  border-radius: 9999px;
}

.ds-stage .ds-toggle.is-on::after,
.ds-stage .ds-toggle[aria-checked="true"]::after {
  transform: translateX(18px);
}

.ds-stage .ds-slider::-webkit-slider-runnable-track {
  height: 3px;
  border-radius: 9999px;
  border: none;
}

.ds-stage .ds-slider::-moz-range-track {
  height: 3px;
  border-radius: 9999px;
  border: none;
}

.ds-stage .ds-slider::-webkit-slider-thumb {
  width: 15px;
  height: 15px;
  margin-top: -6px;
  border-radius: 9999px;
  background: var(--ds-accent);
  border: 2px solid var(--ds-surface);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ds-accent) 18%, transparent);
}

.ds-stage .ds-slider::-moz-range-thumb {
  width: 15px;
  height: 15px;
  border-radius: 9999px;
  background: var(--ds-accent);
  border: 2px solid var(--ds-surface);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ds-accent) 18%, transparent);
}

.ds-stage .ds-checkbox {
  border-radius: 5px;
  box-shadow: none;
}

.ds-stage .ds-input,
.ds-stage .ds-select,
.ds-stage .ds-textarea {
  box-shadow: inset 0 1px 2px color-mix(in srgb, var(--ds-text) 4%, transparent);
}

.ds-stage .ds-segmented {
  border-radius: 9999px;
  padding: 3px;
  backdrop-filter: blur(10px);
}

.ds-stage .ds-segmented > button {
  border-radius: 9999px;
}

.ds-stage .ds-segmented > button.is-active {
  box-shadow: inset 0 1px 0 color-mix(in srgb, var(--ds-text) 6%, transparent), var(--ds-shadow-sm);
}

.ds-stage .ds-tab.is-active {
  border-bottom: 2px solid var(--ds-accent);
}

.ds-stage .ds-badge {
  border-radius: 9999px;
  backdrop-filter: blur(8px);
}

.ds-stage .ds-progress {
  height: 4px;
  border-radius: 9999px;
}

.ds-stage .ds-progress > span,
.ds-stage .ds-progress > div {
  box-shadow: 0 0 6px color-mix(in srgb, var(--ds-accent) 26%, transparent);
}

.ds-stage .ds-card {
  box-shadow: inset 0 1px 0 color-mix(in srgb, var(--ds-text) 4%, transparent), var(--ds-shadow-sm);
}

.ds-stage .ds-card:hover {
  border-color: color-mix(in srgb, var(--ds-accent) 30%, var(--ds-border));
}

.ds-stage .ds-card-featured {
  box-shadow: inset 0 1px 0 color-mix(in srgb, var(--ds-text) 6%, transparent), var(--ds-shadow-md);
}

.ds-stage .ds-kbd {
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
}

.ds-stage .ds-sidebar-item.is-active {
  box-shadow: none;
}

.ds-stage .ds-blockquote {
  border-left: 2px solid var(--ds-accent);
}

.ds-stage .ds-alert {
  box-shadow: none;
}""",

    "editorial-ink": """/* Widget Language: editorial-ink */
.ds-stage .ds-input,
.ds-stage .ds-select,
.ds-stage .ds-textarea {
  border-top: 0;
  border-left: 0;
  border-right: 0;
  border-radius: 0;
  border-bottom: 1px solid var(--ds-border-strong);
  background: transparent;
  padding-left: 2px;
  box-shadow: none;
}

.ds-stage .ds-input:focus,
.ds-stage .ds-select:focus,
.ds-stage .ds-textarea:focus {
  border-bottom-color: var(--ds-accent);
  box-shadow: 0 1px 0 var(--ds-accent);
}

.ds-stage .ds-toggle {
  width: 36px;
  height: 18px;
  padding: 2px;
  border-radius: 9999px;
  border: 1px solid var(--ds-border);
  background: transparent;
}

.ds-stage .ds-toggle::after {
  width: 12px;
  height: 12px;
  border-radius: 9999px;
  box-shadow: none;
}

.ds-stage .ds-toggle.is-on::after,
.ds-stage .ds-toggle[aria-checked="true"]::after {
  transform: translateX(18px);
}

.ds-stage .ds-slider::-webkit-slider-runnable-track {
  height: 2px;
  border-radius: 0;
  border: none;
  background: var(--ds-border-strong);
}

.ds-stage .ds-slider::-moz-range-track {
  height: 2px;
  border-radius: 0;
  border: none;
  background: var(--ds-border-strong);
}

.ds-stage .ds-slider::-webkit-slider-thumb {
  width: 12px;
  height: 12px;
  margin-top: -5px;
  border-radius: 9999px;
  background: var(--ds-text);
  border: none;
  box-shadow: none;
}

.ds-stage .ds-slider::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border-radius: 9999px;
  background: var(--ds-text);
  border: none;
  box-shadow: none;
}

.ds-stage .ds-checkbox {
  width: 16px;
  height: 16px;
  border-radius: 2px;
  border: 1px solid color-mix(in srgb, var(--ds-text) 34%, var(--ds-border));
}

.ds-stage .ds-radio {
  width: 16px;
  height: 16px;
  border: 1px solid color-mix(in srgb, var(--ds-text) 34%, var(--ds-border));
}

.ds-stage .ds-btn {
  box-shadow: none;
  font-weight: 500;
}

.ds-stage .ds-segmented {
  background: transparent;
  border: 1px solid var(--ds-hairline, var(--ds-border));
  border-radius: 4px;
}

.ds-stage .ds-segmented > button {
  border-radius: 2px;
}

.ds-stage .ds-segmented > button.is-active {
  background: var(--ds-text);
  color: var(--ds-bg);
  box-shadow: none;
}

.ds-stage .ds-tabs {
  border-bottom: 1px solid var(--ds-hairline, var(--ds-border));
}

.ds-stage .ds-tab.is-active {
  border-bottom: 2px solid var(--ds-text);
  color: var(--ds-text);
}

.ds-stage .ds-badge {
  border-radius: 2px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  background: transparent;
  border: 1px solid var(--ds-hairline, var(--ds-border));
}

.ds-stage .ds-progress,
.ds-stage .ds-progress > span,
.ds-stage .ds-progress > div {
  height: 3px;
  border-radius: 0;
}

.ds-stage .ds-card {
  box-shadow: none;
}

.ds-stage .ds-card-featured {
  box-shadow: none;
  border-top: 2px solid color-mix(in srgb, var(--ds-text) 48%, var(--ds-border));
}

.ds-stage .ds-blockquote {
  font-family: var(--ds-font-display);
  font-style: italic;
  font-size: 1.12rem;
  border-left: 2px solid var(--ds-accent);
  border-radius: 0;
  background: transparent;
}

.ds-stage .ds-kbd {
  border-radius: 2px;
  border: 1px solid var(--ds-border);
  background: transparent;
}

.ds-stage .ds-sidebar-item.is-active {
  border-left: 2px solid var(--ds-accent);
  border-radius: 0;
}

.ds-stage .ds-alert {
  border-radius: 2px;
  border-left: 3px solid var(--ds-accent);
  box-shadow: none;
}

.ds-stage .ds-table th {
  background: transparent;
  border-bottom: 1.5px solid color-mix(in srgb, var(--ds-text) 30%, var(--ds-border));
  text-transform: uppercase;
  letter-spacing: 0.07em;
}""",

    "cyber-chamfer": """/* Widget Language: cyber-chamfer */
.ds-stage .ds-btn {
  border-radius: 2px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-weight: 700;
}

.ds-stage .ds-btn-primary {
  clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
}

.ds-stage .ds-btn-primary:hover {
  box-shadow: 0 0 14px color-mix(in srgb, var(--ds-accent) 30%, transparent);
}

.ds-stage .ds-toggle {
  width: 44px;
  height: 20px;
  padding: 2px;
  border-radius: 2px;
  border: 1px solid var(--ds-border);
}

.ds-stage .ds-toggle::after {
  width: 14px;
  height: 12px;
  border-radius: 1px;
  box-shadow: none;
}

.ds-stage .ds-toggle.is-on,
.ds-stage .ds-toggle[aria-checked="true"] {
  box-shadow: 0 0 8px color-mix(in srgb, var(--ds-accent) 28%, transparent);
}

.ds-stage .ds-toggle.is-on::after,
.ds-stage .ds-toggle[aria-checked="true"]::after {
  transform: translateX(22px);
}

.ds-stage .ds-slider::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 0;
}

.ds-stage .ds-slider::-moz-range-track {
  height: 4px;
  border-radius: 0;
}

.ds-stage .ds-slider::-webkit-slider-thumb {
  width: 10px;
  height: 20px;
  margin-top: -8px;
  border-radius: 1px;
  background: var(--ds-accent);
  border: 1px solid var(--ds-bg);
  box-shadow: 0 0 6px color-mix(in srgb, var(--ds-accent) 32%, transparent);
}

.ds-stage .ds-slider::-moz-range-thumb {
  width: 10px;
  height: 20px;
  border-radius: 1px;
  background: var(--ds-accent);
  border: 1px solid var(--ds-bg);
  box-shadow: 0 0 6px color-mix(in srgb, var(--ds-accent) 32%, transparent);
}

.ds-stage .ds-checkbox {
  border-radius: 2px;
  border-width: 1.5px;
}

.ds-stage .ds-radio {
  border-radius: 2px;
  border-width: 1.5px;
}

.ds-stage .ds-input,
.ds-stage .ds-select,
.ds-stage .ds-textarea {
  border-radius: 2px;
  border-left: 2px solid var(--ds-border-strong);
}

.ds-stage .ds-segmented {
  border-radius: 2px;
}

.ds-stage .ds-segmented > button {
  border-radius: 1px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: 0.78rem;
}

.ds-stage .ds-segmented > button.is-active {
  background: var(--ds-accent);
  color: var(--ds-text-on-accent);
}

.ds-stage .ds-tab {
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: 0.82rem;
}

.ds-stage .ds-tab.is-active {
  border-bottom: 2px solid var(--ds-accent);
}

.ds-stage .ds-badge {
  border-radius: 2px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-weight: 700;
}

.ds-stage .ds-progress,
.ds-stage .ds-progress > span,
.ds-stage .ds-progress > div {
  height: 4px;
  border-radius: 0;
}

.ds-stage .ds-progress > span,
.ds-stage .ds-progress > div {
  box-shadow: 0 0 6px color-mix(in srgb, var(--ds-accent) 30%, transparent);
}

.ds-stage .ds-card {
  border-radius: 4px;
  border-top: 1px solid var(--ds-border);
}

.ds-stage .ds-card-featured {
  border-radius: 2px;
  border-top: 2px solid color-mix(in srgb, var(--ds-accent) 72%, var(--ds-border));
  clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
}

.ds-stage .ds-kbd {
  border-radius: 2px;
  border-color: color-mix(in srgb, var(--ds-accent) 30%, var(--ds-border));
}

.ds-stage .ds-sidebar-item.is-active {
  border-radius: 2px;
  border-left: 2px solid var(--ds-accent);
}

.ds-stage .ds-blockquote {
  border-radius: 0;
  border-left: 2px solid var(--ds-accent);
}

.ds-stage .ds-alert {
  border-radius: 2px;
  border-left: 3px solid var(--ds-accent);
}

.ds-stage .ds-table th {
  font-family: var(--ds-font-mono);
  text-transform: uppercase;
  letter-spacing: 0.07em;
}""",

    "cupertino-glass": """/* Widget Language: cupertino-glass */
.ds-stage .ds-nav {
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
}

.ds-stage .ds-toggle {
  width: 44px;
  height: 24px;
  padding: 2px;
  border-radius: 9999px;
  border: none;
}

.ds-stage .ds-toggle::after {
  width: 20px;
  height: 20px;
  border-radius: 9999px;
  background: #FFFFFF;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.22), 0 0.5px 1px rgba(0, 0, 0, 0.12);
}

.ds-stage .ds-toggle.is-on::after,
.ds-stage .ds-toggle[aria-checked="true"]::after {
  transform: translateX(20px);
  background: #FFFFFF;
}

.ds-stage .ds-slider::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 9999px;
  border: none;
}

.ds-stage .ds-slider::-moz-range-track {
  height: 4px;
  border-radius: 9999px;
  border: none;
}

.ds-stage .ds-slider::-webkit-slider-thumb {
  width: 20px;
  height: 20px;
  margin-top: -8px;
  border-radius: 9999px;
  background: #FFFFFF;
  border: 0.5px solid rgba(0, 0, 0, 0.12);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.22);
}

.ds-stage .ds-slider::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border-radius: 9999px;
  background: #FFFFFF;
  border: 0.5px solid rgba(0, 0, 0, 0.12);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.22);
}

.ds-stage .ds-checkbox {
  width: 18px;
  height: 18px;
  border-radius: 5px;
}

.ds-stage .ds-radio {
  width: 18px;
  height: 18px;
}

.ds-stage .ds-btn {
  border-radius: 10px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

.ds-stage .ds-input,
.ds-stage .ds-select,
.ds-stage .ds-textarea {
  border-radius: 10px;
}

.ds-stage .ds-segmented {
  border-radius: 10px;
  padding: 3px;
  backdrop-filter: blur(14px);
}

.ds-stage .ds-segmented > button {
  border-radius: 7px;
}

.ds-stage .ds-segmented > button.is-active {
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.14), 0 0.5px 1px rgba(0, 0, 0, 0.08);
}

.ds-stage .ds-badge {
  border-radius: 9999px;
}

.ds-stage .ds-progress {
  height: 5px;
  border-radius: 9999px;
}

.ds-stage .ds-card {
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
}

.ds-stage .ds-card-featured {
  border-radius: 18px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.10);
}

.ds-stage .ds-kbd {
  border-radius: 6px;
  box-shadow: 0 1px 0 var(--ds-border-strong);
}

.ds-stage .ds-sidebar-item.is-active {
  border-radius: 8px;
}

.ds-stage .ds-alert {
  border-radius: 14px;
  backdrop-filter: blur(12px);
}""",

    "material-tonal": """/* Widget Language: material-tonal */
.ds-stage .ds-toggle {
  width: 48px;
  height: 26px;
  padding: 0 4px;
  border-radius: 9999px;
  border: 1.5px solid var(--ds-border);
}

.ds-stage .ds-toggle::after {
  width: 14px;
  height: 14px;
  border-radius: 9999px;
  transition: transform 180ms cubic-bezier(0.2, 0, 0, 1), width 160ms ease, height 160ms ease;
}

.ds-stage .ds-toggle.is-on::after,
.ds-stage .ds-toggle[aria-checked="true"]::after {
  width: 20px;
  height: 20px;
  transform: translateX(18px);
}

.ds-stage .ds-input,
.ds-stage .ds-select,
.ds-stage .ds-textarea {
  background: var(--ds-surface-inset);
  border: none;
  border-bottom: 2px solid var(--ds-border-strong);
  border-radius: 6px 6px 0 0;
}

.ds-stage .ds-input:focus,
.ds-stage .ds-select:focus,
.ds-stage .ds-textarea:focus {
  border-bottom-color: var(--ds-accent);
  box-shadow: none;
}

.ds-stage .ds-btn {
  border-radius: 9999px;
}

.ds-stage .ds-slider::-webkit-slider-runnable-track {
  height: 6px;
  border-radius: 9999px;
  border: none;
}

.ds-stage .ds-slider::-moz-range-track {
  height: 6px;
  border-radius: 9999px;
  border: none;
}

.ds-stage .ds-slider::-webkit-slider-thumb {
  width: 18px;
  height: 18px;
  margin-top: -6px;
  border-radius: 9999px;
  background: var(--ds-accent);
  border: none;
  box-shadow: 0 2px 6px color-mix(in srgb, var(--ds-accent) 35%, transparent);
}

.ds-stage .ds-slider::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 9999px;
  background: var(--ds-accent);
  border: none;
  box-shadow: 0 2px 6px color-mix(in srgb, var(--ds-accent) 35%, transparent);
}

.ds-stage .ds-checkbox {
  width: 18px;
  height: 18px;
  border-radius: 3px;
  border-width: 2px;
}

.ds-stage .ds-radio {
  width: 18px;
  height: 18px;
  border-width: 2px;
}

.ds-stage .ds-segmented {
  border-radius: 9999px;
  padding: 3px;
}

.ds-stage .ds-segmented > button {
  border-radius: 9999px;
}

.ds-stage .ds-segmented > button.is-active {
  background: var(--ds-accent-soft);
  color: var(--ds-accent-secondary);
  box-shadow: none;
}

.ds-stage .ds-tab.is-active {
  border-bottom: 3px solid var(--ds-accent);
  border-radius: 9999px 9999px 0 0;
}

.ds-stage .ds-badge {
  border-radius: 8px;
  border-color: transparent;
}

.ds-stage .ds-progress {
  height: 10px;
  border-radius: 9999px;
}

.ds-stage .ds-card {
  border-color: transparent;
  box-shadow: var(--ds-shadow-sm);
}

.ds-stage .ds-card-featured {
  border-color: transparent;
  background: color-mix(in srgb, var(--ds-accent) 10%, var(--ds-surface-elevated));
}

.ds-stage .ds-kbd {
  border-radius: 6px;
  border-color: transparent;
}

.ds-stage .ds-sidebar-item.is-active {
  border-radius: 9999px;
}

.ds-stage .ds-alert {
  border-radius: 14px;
  border-color: transparent;
}""",

    "fintech-crisp": """/* Widget Language: fintech-crisp */
.ds-stage .ds-toggle {
  width: 40px;
  height: 22px;
  padding: 2px;
  border-radius: 9999px;
  border: 1px solid var(--ds-border);
}

.ds-stage .ds-toggle::after {
  width: 16px;
  height: 16px;
  border-radius: 9999px;
}

.ds-stage .ds-toggle.is-on::after,
.ds-stage .ds-toggle[aria-checked="true"]::after {
  transform: translateX(18px);
}

.ds-stage .ds-slider::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 9999px;
}

.ds-stage .ds-slider::-moz-range-track {
  height: 4px;
  border-radius: 9999px;
}

.ds-stage .ds-slider::-webkit-slider-thumb {
  width: 16px;
  height: 16px;
  margin-top: -6px;
  border-radius: 9999px;
  background: var(--ds-surface);
  border: 2px solid var(--ds-accent);
}

.ds-stage .ds-slider::-moz-range-thumb {
  width: 16px;
  height: 16px;
  border-radius: 9999px;
  background: var(--ds-surface);
  border: 2px solid var(--ds-accent);
}

.ds-stage .ds-checkbox {
  width: 16px;
  height: 16px;
  border-radius: 4px;
}

.ds-stage .ds-btn {
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

.ds-stage .ds-btn-primary:hover {
  transform: translateY(-1px);
}

.ds-stage .ds-input,
.ds-stage .ds-select,
.ds-stage .ds-textarea {
  border-radius: 6px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.ds-stage .ds-segmented {
  border-radius: 8px;
  padding: 2px;
}

.ds-stage .ds-segmented > button {
  border-radius: 6px;
}

.ds-stage .ds-segmented > button.is-active {
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.10);
}

.ds-stage .ds-tab.is-active {
  border-bottom: 2px solid var(--ds-accent);
  font-weight: 600;
}

.ds-stage .ds-badge {
  border-radius: 9999px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}

.ds-stage .ds-progress {
  height: 6px;
  border-radius: 9999px;
}

.ds-stage .ds-card {
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05), 0 6px 18px rgba(0, 0, 0, 0.04);
}

.ds-stage .ds-card-featured {
  border-color: color-mix(in srgb, var(--ds-accent) 28%, var(--ds-border));
  box-shadow: 0 4px 16px color-mix(in srgb, var(--ds-accent) 10%, transparent);
}

.ds-stage .ds-kbd {
  border-radius: 5px;
  font-variant-numeric: tabular-nums;
  box-shadow: 0 1px 0 var(--ds-border-strong);
}

.ds-stage .ds-sidebar-item.is-active {
  border-radius: 7px;
  font-weight: 600;
}

.ds-stage .ds-table th {
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.04em;
}""",

    "consumer-plush": """/* Widget Language: consumer-plush */
.ds-stage .ds-btn {
  border-radius: 9999px;
  font-weight: 700;
}

.ds-stage .ds-btn-primary:hover {
  transform: translateY(-1px) scale(1.01);
}

.ds-stage .ds-toggle {
  width: 44px;
  height: 24px;
  padding: 2px;
  border-radius: 9999px;
}

.ds-stage .ds-toggle::after {
  width: 18px;
  height: 18px;
  border-radius: 9999px;
}

.ds-stage .ds-toggle.is-on::after,
.ds-stage .ds-toggle[aria-checked="true"]::after {
  transform: translateX(20px);
}

.ds-stage .ds-slider::-webkit-slider-runnable-track {
  height: 6px;
  border-radius: 9999px;
}

.ds-stage .ds-slider::-moz-range-track {
  height: 6px;
  border-radius: 9999px;
}

.ds-stage .ds-slider::-webkit-slider-thumb {
  width: 19px;
  height: 19px;
  margin-top: -7px;
  border-radius: 9999px;
  background: var(--ds-accent);
  border: 3px solid var(--ds-surface);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.20);
}

.ds-stage .ds-slider::-moz-range-thumb {
  width: 19px;
  height: 19px;
  border-radius: 9999px;
  background: var(--ds-accent);
  border: 3px solid var(--ds-surface);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.20);
}

.ds-stage .ds-checkbox {
  width: 18px;
  height: 18px;
  border-radius: 6px;
}

.ds-stage .ds-radio {
  width: 18px;
  height: 18px;
}

.ds-stage .ds-input,
.ds-stage .ds-select,
.ds-stage .ds-textarea {
  border-radius: 12px;
}

.ds-stage .ds-segmented {
  border-radius: 9999px;
  padding: 4px;
}

.ds-stage .ds-segmented > button {
  border-radius: 9999px;
}

.ds-stage .ds-tabs {
  border-bottom: none;
  gap: 6px;
}

.ds-stage .ds-tab {
  border-radius: 9999px;
  border-bottom: none;
}

.ds-stage .ds-tab.is-active {
  background: var(--ds-accent);
  color: var(--ds-text-on-accent);
  border-radius: 9999px;
}

.ds-stage .ds-badge {
  border-radius: 9999px;
  padding: 4px 11px;
  font-weight: 700;
}

.ds-stage .ds-progress {
  height: 8px;
  border-radius: 9999px;
}

.ds-stage .ds-progress > span,
.ds-stage .ds-progress > div {
  background: var(--ds-accent-gradient, var(--ds-accent));
}

.ds-stage .ds-card {
  border-radius: 18px;
}

.ds-stage .ds-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--ds-shadow-md);
}

.ds-stage .ds-card-featured {
  border-radius: 20px;
  border-top: 3px solid var(--ds-accent);
}

.ds-stage .ds-sidebar-item.is-active {
  border-radius: 9999px;
  font-weight: 700;
}

.ds-stage .ds-alert {
  border-radius: 16px;
}

.ds-stage .ds-kbd {
  border-radius: 8px;
}""",

    "enterprise-utilitarian": """/* Widget Language: enterprise-utilitarian */
.ds-stage .ds-btn {
  border-radius: 6px;
  background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.07), rgba(0, 0, 0, 0.04));
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.08);
}

.ds-stage .ds-toggle {
  width: 36px;
  height: 20px;
  padding: 2px;
  border-radius: 9999px;
}

.ds-stage .ds-toggle::after {
  width: 14px;
  height: 14px;
  border-radius: 9999px;
}

.ds-stage .ds-toggle.is-on::after,
.ds-stage .ds-toggle[aria-checked="true"]::after {
  transform: translateX(16px);
}

.ds-stage .ds-slider::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 3px;
}

.ds-stage .ds-slider::-moz-range-track {
  height: 4px;
  border-radius: 3px;
}

.ds-stage .ds-slider::-webkit-slider-thumb {
  width: 15px;
  height: 15px;
  margin-top: -6px;
  border-radius: 4px;
  border: 2px solid var(--ds-accent);
}

.ds-stage .ds-slider::-moz-range-thumb {
  width: 15px;
  height: 15px;
  border-radius: 4px;
  border: 2px solid var(--ds-accent);
}

.ds-stage .ds-checkbox {
  width: 16px;
  height: 16px;
  border-radius: 4px;
}

.ds-stage .ds-input,
.ds-stage .ds-select,
.ds-stage .ds-textarea {
  border-radius: 6px;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.05);
}

.ds-stage .ds-segmented {
  border-radius: 6px;
  padding: 2px;
}

.ds-stage .ds-segmented > button {
  border-radius: 4px;
}

.ds-stage .ds-segmented > button.is-active {
  border: 1px solid var(--ds-border);
}

.ds-stage .ds-tab.is-active {
  border-bottom: 2px solid var(--ds-accent);
  font-weight: 600;
}

.ds-stage .ds-badge {
  border-radius: 6px;
  font-weight: 600;
}

.ds-stage .ds-progress,
.ds-stage .ds-progress > span,
.ds-stage .ds-progress > div {
  height: 6px;
  border-radius: 4px;
}

.ds-stage .ds-card {
  border-radius: 8px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.ds-stage .ds-card-featured {
  border-radius: 8px;
  border-top: 3px solid var(--ds-accent);
}

.ds-stage .ds-kbd {
  border-radius: 4px;
  box-shadow: inset 0 -1px 0 var(--ds-border-strong);
}

.ds-stage .ds-sidebar-item.is-active {
  border-left: 3px solid var(--ds-accent);
  border-radius: 0 6px 6px 0;
}

.ds-stage .ds-alert {
  border-radius: 6px;
  border-left: 4px solid var(--ds-accent);
}

.ds-stage .ds-table th {
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  border-bottom: 2px solid var(--ds-border);
}""",

    "terminal-hacker": """/* Widget Language: terminal-hacker */
.ds-stage .ds-btn {
  border-radius: 4px;
  font-family: var(--ds-font-mono);
  font-size: 0.82rem;
  letter-spacing: 0.04em;
}

.ds-stage .ds-btn-secondary {
  border-style: solid;
}

.ds-stage .ds-toggle {
  width: 42px;
  height: 20px;
  padding: 2px;
  border-radius: 3px;
  border: 1px solid var(--ds-border);
}

.ds-stage .ds-toggle::after {
  width: 12px;
  height: 12px;
  border-radius: 2px;
  box-shadow: none;
}

.ds-stage .ds-toggle.is-on,
.ds-stage .ds-toggle[aria-checked="true"] {
  box-shadow: 0 0 6px color-mix(in srgb, var(--ds-accent) 26%, transparent);
}

.ds-stage .ds-toggle.is-on::after,
.ds-stage .ds-toggle[aria-checked="true"]::after {
  transform: translateX(22px);
}

.ds-stage .ds-slider::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 2px;
}

.ds-stage .ds-slider::-moz-range-track {
  height: 4px;
  border-radius: 2px;
}

.ds-stage .ds-slider::-webkit-slider-thumb {
  width: 10px;
  height: 18px;
  margin-top: -7px;
  border-radius: 2px;
  background: var(--ds-accent);
  border: 1px solid var(--ds-bg);
}

.ds-stage .ds-slider::-moz-range-thumb {
  width: 10px;
  height: 18px;
  border-radius: 2px;
  background: var(--ds-accent);
  border: 1px solid var(--ds-bg);
}

.ds-stage .ds-checkbox {
  width: 16px;
  height: 16px;
  border-radius: 2px;
}

.ds-stage .ds-radio {
  width: 16px;
  height: 16px;
  border-radius: 3px;
}

.ds-stage .ds-input,
.ds-stage .ds-select,
.ds-stage .ds-textarea {
  border-radius: 4px;
  font-family: var(--ds-font-mono);
  font-size: 0.86rem;
}

.ds-stage .ds-segmented {
  border-radius: 4px;
  font-family: var(--ds-font-mono);
}

.ds-stage .ds-segmented > button {
  border-radius: 2px;
  font-family: var(--ds-font-mono);
  font-size: 0.78rem;
}

.ds-stage .ds-segmented > button.is-active {
  border: 1px solid color-mix(in srgb, var(--ds-accent) 45%, var(--ds-border));
  color: var(--ds-accent-secondary);
}

.ds-stage .ds-tabs {
  border-bottom: 1px solid var(--ds-hairline, var(--ds-border));
}

.ds-stage .ds-tab {
  font-family: var(--ds-font-mono);
  font-size: 0.82rem;
}

.ds-stage .ds-tab.is-active {
  border-bottom: 2px solid var(--ds-accent);
}

.ds-stage .ds-badge {
  border-radius: 3px;
  font-family: var(--ds-font-mono);
  font-size: 0.72rem;
  border: 1px solid var(--ds-hairline, var(--ds-border));
}

.ds-stage .ds-progress,
.ds-stage .ds-progress > span,
.ds-stage .ds-progress > div {
  height: 6px;
  border-radius: 2px;
}

.ds-stage .ds-card {
  border-radius: 6px;
  box-shadow: none;
}

.ds-stage .ds-card-featured {
  border-radius: 6px;
  border: 1px solid color-mix(in srgb, var(--ds-accent) 36%, var(--ds-border));
  box-shadow: none;
}

.ds-stage .ds-kbd {
  border-radius: 3px;
  border: 1px solid var(--ds-border);
  box-shadow: 0 1px 0 var(--ds-border);
  font-weight: 600;
}

.ds-stage .ds-sidebar-item.is-active {
  font-family: var(--ds-font-mono);
  border-left: 2px solid var(--ds-accent);
  border-radius: 2px;
}

.ds-stage .ds-blockquote {
  font-family: var(--ds-font-mono);
  border-left: 2px solid var(--ds-accent);
  border-radius: 0;
}

.ds-stage .ds-alert {
  border-radius: 4px;
  border-left: 3px solid var(--ds-accent);
}

.ds-stage .ds-table th {
  font-family: var(--ds-font-mono);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}""",

    "luxury-atelier": """/* Widget Language: luxury-atelier */
.ds-stage .ds-btn {
  border-radius: 0;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 0.76rem;
  font-weight: 500;
  box-shadow: none;
}

.ds-stage .ds-toggle {
  width: 38px;
  height: 16px;
  padding: 2px;
  border-radius: 0;
  border: 1px solid var(--ds-border);
  background: transparent;
}

.ds-stage .ds-toggle::after {
  width: 10px;
  height: 10px;
  border-radius: 0;
  box-shadow: none;
}

.ds-stage .ds-toggle.is-on::after,
.ds-stage .ds-toggle[aria-checked="true"]::after {
  transform: translateX(22px);
}

.ds-stage .ds-slider::-webkit-slider-runnable-track {
  height: 2px;
  border-radius: 0;
  border: none;
}

.ds-stage .ds-slider::-moz-range-track {
  height: 2px;
  border-radius: 0;
  border: none;
}

.ds-stage .ds-slider::-webkit-slider-thumb {
  width: 12px;
  height: 12px;
  margin-top: -5px;
  border-radius: 0;
  background: var(--ds-text);
  border: none;
  box-shadow: none;
}

.ds-stage .ds-slider::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border-radius: 0;
  background: var(--ds-text);
  border: none;
  box-shadow: none;
}

.ds-stage .ds-checkbox {
  width: 15px;
  height: 15px;
  border-radius: 0;
  border: 1px solid color-mix(in srgb, var(--ds-text) 32%, var(--ds-border));
}

.ds-stage .ds-radio {
  width: 15px;
  height: 15px;
  border: 1px solid color-mix(in srgb, var(--ds-text) 32%, var(--ds-border));
}

.ds-stage .ds-input,
.ds-stage .ds-select,
.ds-stage .ds-textarea {
  border-radius: 0;
  box-shadow: none;
}

.ds-stage .ds-segmented {
  border-radius: 0;
  padding: 2px;
  background: transparent;
  border: 1px solid var(--ds-hairline, var(--ds-border));
}

.ds-stage .ds-segmented > button {
  border-radius: 0;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 0.74rem;
}

.ds-stage .ds-segmented > button.is-active {
  background: var(--ds-text);
  color: var(--ds-bg);
  box-shadow: none;
}

.ds-stage .ds-tab {
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-size: 0.76rem;
}

.ds-stage .ds-tab.is-active {
  border-bottom: 1.5px solid var(--ds-text);
  color: var(--ds-text);
}

.ds-stage .ds-badge {
  border-radius: 0;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-size: 0.68rem;
  background: transparent;
  border: 1px solid var(--ds-hairline, var(--ds-border));
}

.ds-stage .ds-progress,
.ds-stage .ds-progress > span,
.ds-stage .ds-progress > div {
  height: 2px;
  border-radius: 0;
}

.ds-stage .ds-card {
  border-radius: 0;
  box-shadow: none;
}

.ds-stage .ds-card-featured {
  border-radius: 0;
  box-shadow: none;
  border: 1px solid color-mix(in srgb, var(--ds-text) 28%, var(--ds-border));
}

.ds-stage .ds-kbd {
  border-radius: 0;
  background: transparent;
  border: 1px solid var(--ds-border);
}

.ds-stage .ds-sidebar-item.is-active {
  border-radius: 0;
  border-left: 2px solid var(--ds-text);
  background: transparent;
  color: var(--ds-text);
}

.ds-stage .ds-blockquote {
  border-radius: 0;
  border-left: 1.5px solid color-mix(in srgb, var(--ds-text) 45%, var(--ds-border));
  background: transparent;
}

.ds-stage .ds-alert {
  border-radius: 0;
  box-shadow: none;
}

.ds-stage .ds-table th {
  background: transparent;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-size: 0.7rem;
  border-bottom: 1px solid color-mix(in srgb, var(--ds-text) 28%, var(--ds-border));
}""",
}

WIDGET_RADII = {
    "swiss-precision": ("2px", "2px"),
    "hardware-dot": ("9999px", "9999px"),
    "toyetic-3d": ("9999px", "12px"),
    "neobrutalist-ink": ("6px", "4px"),
    "obsidian-glass": ("9999px", "9999px"),
    "editorial-ink": ("9999px", "2px"),
    "cyber-chamfer": ("2px", "2px"),
    "cupertino-glass": ("9999px", "9999px"),
    "material-tonal": ("9999px", "8px"),
    "fintech-crisp": ("9999px", "9999px"),
    "consumer-plush": ("9999px", "9999px"),
    "enterprise-utilitarian": ("9999px", "6px"),
    "terminal-hacker": ("3px", "3px"),
    "luxury-atelier": ("0px", "0px"),
}

# ---------------------------------------------------------------------------
# Helpers for parsing existing design.css
# ---------------------------------------------------------------------------

def resolve_vars(val, vars_map):
    for _ in range(4):
        val = re.sub(
            r"var\((--[a-zA-Z0-9_-]+)(?:,\s*([^)]+))?\)",
            lambda m: vars_map.get(m.group(1), m.group(2) or m.group(0)),
            val,
        )
    return val


def extract_base_vars(clean_css):
    """Extract custom properties ONLY from :root / .ds-stage base blocks."""
    vars_map = {}
    for m in re.finditer(r"([^{}]+)\{([^{}]*)\}", clean_css):
        sels = [s.strip() for s in m.group(1).split(",")]
        if any(s in (":root", ".ds-stage") for s in sels):
            for k, v in re.findall(r"(--[a-zA-Z0-9_-]+)\s*:\s*([^;]+);", m.group(2)):
                vars_map[k.strip()] = v.strip()
    return vars_map


def extract_bg_luminance(block_body, vars_map):
    hexes = []
    rgba_lums = []
    for m in re.finditer(r"background(?:-color)?\s*:\s*([^;]+);", block_body):
        val = resolve_vars(m.group(1), vars_map)
        if "transparent" in val.lower() and not re.search(r"#[0-9a-fA-F]{3,6}|rgba?\(", val):
            continue
        for h in re.findall(r"#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b", val):
            rgb = hex_to_rgb(h)
            if rgb:
                hexes.append(luminance(rgb))
        for rm in re.finditer(r"rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)", val):
            r, g, b = int(rm.group(1)), int(rm.group(2)), int(rm.group(3))
            a = float(rm.group(4)) if rm.group(4) is not None else 1.0
            if a >= 0.45:
                rgba_lums.append(luminance((r, g, b)))
    all_lums = hexes + rgba_lums
    if not all_lums:
        return None
    return sum(all_lums) / len(all_lums)


def parse_px(val, default=12.0):
    m = re.search(r"(\d+(?:\.\d+)?)px", str(val))
    return float(m.group(1)) if m else default


def has_distinct_google_font(stack):
    fams = [f.strip().strip("'\"") for f in stack.split(",")]
    for f in fams:
        if f in GOOGLE_FONT_NAMES and f not in ("Inter",):
            return True
    return False


def inject_google_font_fallback(stack, google_font):
    parts = [p.strip() for p in stack.split(",") if p.strip()]
    gf_first = google_font.split(",")[0].strip().strip("'\"")
    generic_faces = {
        "system-ui", "-apple-system", "blinkmacsystemfont", "sans-serif", "serif",
        "monospace", "ui-monospace", "ui-sans-serif", "helvetica neue", "helvetica",
        "arial", "segoe ui", "inter", "roboto", "sf mono", "menlo", "monaco", "consolas",
    }
    if parts:
        first_clean = parts[0].strip("'\"").lower()
        if first_clean == gf_first.lower():
            return stack
        if first_clean not in generic_faces:
            return f"{parts[0]}, {google_font}"
    return google_font


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def main():
    catalog = json.load(open("site/catalog.json", encoding="utf-8"))
    cat_by_slug = {c["slug"]: c for c in catalog}

    stats = {
        "total": 0,
        "light_native_with_dark_mode": 0,
        "dark_native_with_light_mode": 0,
        "native_contrast_fixed": 0,
        "dark_hero_fixed": 0,
        "dark_nav_fixed": 0,
        "dark_featured_fixed": 0,
        "dark_sidebar_fixed": 0,
        "light_card_in_dark_hero_protected": 0,
        "dark_hero_btn_inverted": 0,
        "fonts_enriched": 0,
        "bespoke_preserved": 0,
        "widget_languages": {},
    }

    for idx, path in enumerate(sorted(glob.glob("design-md/*/design.css"))):
        slug = os.path.basename(os.path.dirname(path))
        stats["total"] += 1
        raw = open(path, encoding="utf-8").read()

        # 1. Preserve any handcrafted /* === Bespoke Widget Language === */ block at the bottom
        bespoke_tail = ""
        if BESPOKE_MARKER in raw:
            before_bespoke, after_bespoke = raw.split(BESPOKE_MARKER, 1)
            raw = before_bespoke
            bespoke_tail = "\n\n" + BESPOKE_MARKER + after_bespoke.rstrip() + "\n"
            stats["bespoke_preserved"] += 1

        # 2. Idempotent strip of previous auto-verified block
        if MARKER_START in raw:
            raw = raw.split(MARKER_START)[0].rstrip() + "\n"

        clean = re.sub(r"/\*.*?\*/", "", raw, flags=re.S)
        vars_map = extract_base_vars(clean)
        mode = vars_map.get("--ds-mode", "light").strip().lower()
        if mode not in ("light", "dark"):
            bg_probe = hex_to_rgb(resolve_vars(vars_map.get("--ds-bg", "#FFFFFF"), vars_map))
            mode = "dark" if (bg_probe and luminance(bg_probe) < 0.25) else "light"

        cat_entry = cat_by_slug.get(slug, {})
        category = cat_entry.get("category", "Developer Tools, Productivity & SaaS")
        md_path = os.path.join("design-md", slug, "DESIGN.md")
        md_text = open(md_path, encoding="utf-8").read().lower() if os.path.exists(md_path) else ""

        # Resolve core native tokens
        resolved_base = {k: resolve_vars(v, vars_map) for k, v in vars_map.items()}
        base_bg = resolved_base.get("--ds-bg", "#FFFFFF" if mode == "light" else "#0B0B0D")
        base_text = resolved_base.get("--ds-text", "#111111" if mode == "light" else "#F5F5F7")
        base_text_sec = resolved_base.get("--ds-text-secondary", "#333333" if mode == "light" else "#CCCCCC")
        base_text_muted = resolved_base.get("--ds-text-muted", "#666666" if mode == "light" else "#999999")
        base_border = resolved_base.get("--ds-border", "#E5E5E5" if mode == "light" else "#2A2A2E")
        base_border_strong = resolved_base.get("--ds-border-strong", "#CCCCCC" if mode == "light" else "#3F3F46")
        base_bg_subtle = resolved_base.get("--ds-bg-subtle", "#F5F5F5" if mode == "light" else "#141418")
        base_surface = resolved_base.get("--ds-surface", "#FFFFFF" if mode == "light" else "#141418")
        base_surface_hover = resolved_base.get("--ds-surface-hover", "#F0F0F0" if mode == "light" else "#202026")
        base_surface_inset = resolved_base.get("--ds-surface-inset", "#EFEFEF" if mode == "light" else "#101014")
        accent = resolved_base.get("--ds-accent", "#0066FF")
        text_on_accent = resolved_base.get("--ds-text-on-accent", "#FFFFFF")

        bg_rgb = hex_to_rgb(base_bg)
        surface_rgb = hex_to_rgb(base_surface)
        text_rgb = hex_to_rgb(base_text)
        text_sec_rgb = hex_to_rgb(base_text_sec)
        text_muted_rgb = hex_to_rgb(base_text_muted)
        accent_rgb = hex_to_rgb(accent)
        toa_rgb = hex_to_rgb(text_on_accent)
        accent_lum = luminance(accent_rgb) if accent_rgb else 0.3

        # Inspect component override blocks in existing CSS
        hero_lum = None
        nav_lum = None
        featured_lum = None
        card_lum = None
        sidebar_lum = None

        for m in re.finditer(r"([^{}]+)\{([^{}]*)\}", clean):
            sel = m.group(1).strip()
            body = m.group(2)
            for sp in [s.strip() for s in sel.split(",")]:
                if re.search(r"\.ds-hero$", sp):
                    l = extract_bg_luminance(body, vars_map)
                    if l is not None:
                        hero_lum = l
                elif re.search(r"\.ds-nav$", sp):
                    l = extract_bg_luminance(body, vars_map)
                    if l is not None:
                        nav_lum = l
                elif re.search(r"\.ds-card-featured$", sp):
                    l = extract_bg_luminance(body, vars_map)
                    if l is not None:
                        featured_lum = l
                elif re.search(r"\.ds-card$", sp):
                    l = extract_bg_luminance(body, vars_map)
                    if l is not None:
                        card_lum = l
                elif re.search(r"\.ds-sidebar$", sp):
                    l = extract_bg_luminance(body, vars_map)
                    if l is not None:
                        sidebar_lum = l

        base_surface_lum = luminance(surface_rgb) if surface_rgb else (0.05 if mode == "dark" else 0.95)
        effective_card_lum = card_lum if card_lum is not None else base_surface_lum
        effective_featured_lum = featured_lum if featured_lum is not None else base_surface_lum

        # Typography upgrade
        cur_display = vars_map.get("--ds-font-display", "")
        cur_sans = vars_map.get("--ds-font-sans", "")
        cur_mono = vars_map.get("--ds-font-mono", "")
        new_display = new_sans = new_mono = None

        if slug in CURATED_FONTS:
            d, s, mo = CURATED_FONTS[slug]
            new_display = inject_google_font_fallback(cur_display, d) if cur_display else d
            new_sans = inject_google_font_fallback(cur_sans, s) if cur_sans else s
            new_mono = inject_google_font_fallback(cur_mono, mo) if cur_mono else mo
            stats["fonts_enriched"] += 1
        elif not has_distinct_google_font(cur_display):
            if any(w in md_text for w in ("serif display", "editorial serif", "literary", "newspaper", "magazine", "publishing", "tiempos", "garamond", "baskerville")):
                d, s, mo = ("'Newsreader', Georgia, serif", "'DM Sans', sans-serif", "'JetBrains Mono', monospace")
            elif any(w in md_text for w in ("din-round", "avenir next rounded", "vag rounded", "cartoon", "mascot-driven", "gamified learning")):
                d, s, mo = ("'Fredoka', 'Nunito', sans-serif", "'Nunito', sans-serif", "'JetBrains Mono', monospace")
            elif any(w in md_text for w in ("esports", "gaming store", "console gaming", "gpu", "semiconductor")):
                d, s, mo = ("'Chakra Petch', 'Space Grotesk', sans-serif", "'Barlow', sans-serif", "'JetBrains Mono', monospace")
            else:
                choices = CATEGORY_FONTS.get(category, CATEGORY_FONTS["Developer Tools, Productivity & SaaS"])
                d, s, mo = choices[idx % len(choices)]
            new_display = inject_google_font_fallback(cur_display, d) if cur_display else d
            if not has_distinct_google_font(cur_sans):
                new_sans = inject_google_font_fallback(cur_sans, s) if cur_sans else s
            if not has_distinct_google_font(cur_mono):
                new_mono = inject_google_font_fallback(cur_mono, mo) if cur_mono else mo
            stats["fonts_enriched"] += 1

        # Assign one of the 14 Widget Design Languages
        radius_btn = parse_px(vars_map.get("--ds-radius-btn", "8px"), 8.0)
        radius_lg = parse_px(vars_map.get("--ds-radius-lg", "16px"), 16.0)
        border_w = parse_px(vars_map.get("--ds-border-width", "1px"), 1.0)
        shadow_md = vars_map.get("--ds-shadow-md", "")

        widget_lang = assign_widget_language(
            slug, category, mode, radius_btn, radius_lg, border_w, shadow_md,
            new_display or cur_display, md_text, idx,
        )
        stats["widget_languages"][widget_lang] = stats["widget_languages"].get(widget_lang, 0) + 1

        toggle_rad, badge_rad = WIDGET_RADII[widget_lang]
        hero_rad = int(min(radius_lg, 6)) if widget_lang in ("swiss-precision", "cyber-chamfer", "luxury-atelier") else int(radius_lg)

        extra_root = []
        if new_display:
            extra_root.append(f"  --ds-font-display: {new_display};")
        if new_sans:
            extra_root.append(f"  --ds-font-sans: {new_sans};")
        if new_mono:
            extra_root.append(f"  --ds-font-mono: {new_mono};")
        extra_root.append(f'  --ds-widget-language: "{widget_lang}";')
        extra_root.append(f"  --ds-toggle-radius: {toggle_rad};")
        extra_root.append(f"  --ds-badge-radius: {badge_rad};")
        extra_root.append(f"  --ds-hero-radius: {hero_rad}px;")

        # Native WCAG AA guardrails (minimally adjust ONLY if native fails AA!)
        native_fixed = False
        bgs_for_check = [c for c in (bg_rgb, surface_rgb) if c]
        if bgs_for_check:
            make_lighter = (mode == "dark")
            if text_rgb and not all(contrast_ratio(text_rgb, b) >= 4.5 for b in bgs_for_check):
                fixed_text = ensure_fg_contrast(text_rgb, bgs_for_check, 4.6, make_lighter=make_lighter)
                base_text = rgb_to_hex(fixed_text)
                extra_root.append(f"  --ds-text: {base_text};")
                native_fixed = True
            if text_sec_rgb and not all(contrast_ratio(text_sec_rgb, b) >= 4.5 for b in bgs_for_check):
                fixed_sec = ensure_fg_contrast(text_sec_rgb, bgs_for_check, 4.6, make_lighter=make_lighter)
                base_text_sec = rgb_to_hex(fixed_sec)
                extra_root.append(f"  --ds-text-secondary: {base_text_sec};")
                native_fixed = True
            if text_muted_rgb and not all(contrast_ratio(text_muted_rgb, b) >= 3.0 for b in bgs_for_check):
                fixed_muted = ensure_fg_contrast(text_muted_rgb, bgs_for_check, 3.2, make_lighter=make_lighter)
                base_text_muted = rgb_to_hex(fixed_muted)
                extra_root.append(f"  --ds-text-muted: {base_text_muted};")
                native_fixed = True

        if accent_rgb and toa_rgb and contrast_ratio(toa_rgb, accent_rgb) < 4.5:
            # Smart native accent/text-on-accent fix:
            # If accent is bright (lum > 0.22) and dark ink hits >= 4.55 on exact brand accent, switch text-on-accent!
            dark_ink = (8, 10, 15)
            white_ink = (255, 255, 255)
            if luminance(accent_rgb) > 0.22 and contrast_ratio(dark_ink, accent_rgb) >= 4.55:
                extra_root.append(f"  --ds-text-on-accent: {rgb_to_hex(dark_ink)};")
                native_fixed = True
            elif contrast_ratio(white_ink, accent_rgb) >= 4.55:
                extra_root.append("  --ds-text-on-accent: #FFFFFF;")
                native_fixed = True
            else:
                # Near 4.5 boundary (e.g. #C4553D at 4.45:1): nudge accent lightness gently so #FFFFFF passes >= 4.55
                h, s, l = rgb_to_hsl(accent_rgb)
                cur_l = l
                for _ in range(30):
                    cur_l = max(0.14, cur_l - 0.01)
                    cand = hsl_to_rgb(h, s, cur_l)
                    if contrast_ratio(white_ink, cand) >= 4.6:
                        extra_root.append(f"  --ds-accent: {rgb_to_hex(cand)};")
                        extra_root.append("  --ds-text-on-accent: #FFFFFF;")
                        accent_rgb = cand
                        accent_lum = luminance(cand)
                        native_fixed = True
                        break

        if native_fixed:
            stats["native_contrast_fixed"] += 1

        rules = [":root,\n.ds-stage {\n" + "\n".join(extra_root) + "\n}"]

        # Native mode contrast fixes (scoped cleanly so opposite mode isn't fought!)
        hero_is_dark = (hero_lum is not None and hero_lum < 0.28)
        hero_scope = '.ds-stage:not([data-design-mode="light"])' if mode == "dark" else ".ds-stage"

        if hero_is_dark:
            stats["dark_hero_fixed"] += 1
            rules.append(f"""{hero_scope} .ds-hero {{
  --ds-text: #FFFFFF;
  --ds-text-secondary: rgba(255, 255, 255, 0.86);
  --ds-text-muted: rgba(255, 255, 255, 0.72);
  --ds-border: rgba(255, 255, 255, 0.08);
  --ds-border-strong: rgba(255, 255, 255, 0.15);
  --ds-surface-hover: rgba(255, 255, 255, 0.10);
  --ds-accent-soft: rgba(255, 255, 255, 0.12);
  color: #FFFFFF;
}}

{hero_scope} .ds-hero .ds-display,
{hero_scope} .ds-hero .ds-h1,
{hero_scope} .ds-hero .ds-h2,
{hero_scope} .ds-hero .ds-h3 {{
  color: #FFFFFF;
}}

{hero_scope} .ds-hero .ds-lead,
{hero_scope} .ds-hero .ds-body {{
  color: rgba(255, 255, 255, 0.86);
}}

{hero_scope} .ds-hero .ds-muted,
{hero_scope} .ds-hero .ds-label {{
  color: rgba(255, 255, 255, 0.72);
}}

{hero_scope} .ds-hero .ds-badge-accent {{
  background: rgba(255, 255, 255, 0.12);
  color: #FFFFFF;
  border-color: transparent;
}}

{hero_scope} .ds-hero .ds-btn-secondary,
{hero_scope} .ds-hero .ds-btn-ghost {{
  background: rgba(255, 255, 255, 0.08);
  color: #FFFFFF;
  border-color: rgba(255, 255, 255, 0.16);
}}

{hero_scope} .ds-hero .ds-btn-secondary:hover,
{hero_scope} .ds-hero .ds-btn-ghost:hover {{
  background: rgba(255, 255, 255, 0.15);
  color: #FFFFFF;
  border-color: rgba(255, 255, 255, 0.26);
}}""")

            if accent_lum < 0.14:
                stats["dark_hero_btn_inverted"] += 1
                rules.append(f"""{hero_scope} .ds-hero .ds-btn-primary {{
  background: #FFFFFF;
  color: #111111;
  border-color: #FFFFFF;
}}

{hero_scope} .ds-hero .ds-btn-primary:hover {{
  background: rgba(255, 255, 255, 0.88);
  color: #000000;
}}""")

            if mode == "light" and effective_card_lum >= 0.45:
                stats["light_card_in_dark_hero_protected"] += 1
                rules.append(f""".ds-stage:not([data-design-mode="dark"]) .ds-hero .ds-card:not(.ds-card-featured) {{
  --ds-text: {base_text};
  --ds-text-secondary: {base_text_sec};
  --ds-text-muted: {base_text_muted};
  --ds-border: {base_border};
  --ds-border-strong: {base_border_strong};
  --ds-bg-subtle: {base_bg_subtle};
  --ds-surface: {base_surface};
  --ds-surface-hover: {base_surface_hover};
  --ds-surface-inset: {base_surface_inset};
  color: {base_text};
}}

.ds-stage:not([data-design-mode="dark"]) .ds-hero .ds-card:not(.ds-card-featured) .ds-h3,
.ds-stage:not([data-design-mode="dark"]) .ds-hero .ds-card:not(.ds-card-featured) .ds-h2 {{
  color: {base_text};
}}

.ds-stage:not([data-design-mode="dark"]) .ds-hero .ds-card:not(.ds-card-featured) .ds-body,
.ds-stage:not([data-design-mode="dark"]) .ds-hero .ds-card:not(.ds-card-featured) .ds-lead {{
  color: {base_text_sec};
}}

.ds-stage:not([data-design-mode="dark"]) .ds-hero .ds-card:not(.ds-card-featured) .ds-muted,
.ds-stage:not([data-design-mode="dark"]) .ds-hero .ds-card:not(.ds-card-featured) .ds-label {{
  color: {base_text_muted};
}}""")

            if mode == "light" and effective_featured_lum >= 0.45:
                rules.append(f""".ds-stage:not([data-design-mode="dark"]) .ds-hero .ds-card-featured {{
  --ds-text: {base_text};
  --ds-text-secondary: {base_text_sec};
  --ds-text-muted: {base_text_muted};
  --ds-border: {base_border};
  --ds-border-strong: {base_border_strong};
  --ds-bg-subtle: {base_bg_subtle};
  --ds-surface: {base_surface};
  --ds-surface-hover: {base_surface_hover};
  --ds-surface-inset: {base_surface_inset};
  color: {base_text};
}}

.ds-stage:not([data-design-mode="dark"]) .ds-hero .ds-card-featured .ds-h3,
.ds-stage:not([data-design-mode="dark"]) .ds-hero .ds-card-featured .ds-h2 {{
  color: {base_text};
}}

.ds-stage:not([data-design-mode="dark"]) .ds-hero .ds-card-featured .ds-muted,
.ds-stage:not([data-design-mode="dark"]) .ds-hero .ds-card-featured .ds-label {{
  color: {base_text_muted};
}}

.ds-stage:not([data-design-mode="dark"]) .ds-hero .ds-card-featured .ds-btn-ghost,
.ds-stage:not([data-design-mode="dark"]) .ds-hero .ds-card-featured .ds-btn-secondary {{
  background: {base_surface};
  color: {base_text_sec};
  border-color: {base_border};
}}

.ds-stage:not([data-design-mode="dark"]) .ds-hero .ds-card-featured .ds-btn-ghost:hover,
.ds-stage:not([data-design-mode="dark"]) .ds-hero .ds-card-featured .ds-btn-secondary:hover {{
  background: {base_surface_hover};
  color: {base_text};
}}""")

        if nav_lum is not None and nav_lum < 0.28 and mode == "light":
            stats["dark_nav_fixed"] += 1
            rules.append(""".ds-stage .ds-nav {
  --ds-text: #FFFFFF;
  --ds-text-secondary: rgba(255, 255, 255, 0.84);
  --ds-text-muted: rgba(255, 255, 255, 0.68);
  --ds-border: rgba(255, 255, 255, 0.08);
  --ds-surface-hover: rgba(255, 255, 255, 0.10);
  color: #FFFFFF;
}

.ds-stage .ds-nav .ds-btn-ghost {
  color: rgba(255, 255, 255, 0.88);
}

.ds-stage .ds-nav .ds-btn-ghost:hover {
  background: rgba(255, 255, 255, 0.10);
  color: #FFFFFF;
}

.ds-stage .ds-nav .ds-badge {
  background: rgba(255, 255, 255, 0.12);
  color: #FFFFFF;
  border-color: transparent;
}""")
            if accent_lum < 0.14:
                rules.append(""".ds-stage .ds-nav .ds-btn-primary {
  background: #FFFFFF;
  color: #111111;
  border-color: transparent;
}""")

        if featured_lum is not None and featured_lum < 0.28 and mode == "light":
            stats["dark_featured_fixed"] += 1
            rules.append(""".ds-stage:not([data-design-mode="dark"]) .ds-card-featured {
  --ds-text: #FFFFFF;
  --ds-text-secondary: rgba(255, 255, 255, 0.86);
  --ds-text-muted: rgba(255, 255, 255, 0.72);
  --ds-bg-subtle: rgba(255, 255, 255, 0.06);
  --ds-surface: rgba(255, 255, 255, 0.10);
  --ds-surface-hover: rgba(255, 255, 255, 0.14);
  --ds-surface-inset: rgba(255, 255, 255, 0.06);
  --ds-border: rgba(255, 255, 255, 0.09);
  --ds-border-strong: rgba(255, 255, 255, 0.16);
  color: #FFFFFF;
}

.ds-stage:not([data-design-mode="dark"]) .ds-card-featured .ds-h3,
.ds-stage:not([data-design-mode="dark"]) .ds-card-featured .ds-h2,
.ds-stage:not([data-design-mode="dark"]) .ds-card-featured .ds-h1 {
  color: #FFFFFF;
}

.ds-stage:not([data-design-mode="dark"]) .ds-card-featured .ds-body,
.ds-stage:not([data-design-mode="dark"]) .ds-card-featured .ds-lead {
  color: rgba(255, 255, 255, 0.86);
}

.ds-stage:not([data-design-mode="dark"]) .ds-card-featured .ds-muted,
.ds-stage:not([data-design-mode="dark"]) .ds-card-featured .ds-label {
  color: rgba(255, 255, 255, 0.72);
}

.ds-stage:not([data-design-mode="dark"]) .ds-card-featured .ds-badge-accent {
  background: rgba(255, 255, 255, 0.14);
  color: #FFFFFF;
  border-color: transparent;
}

.ds-stage:not([data-design-mode="dark"]) .ds-card-featured .ds-btn-secondary {
  background: rgba(255, 255, 255, 0.10);
  color: #FFFFFF;
  border-color: rgba(255, 255, 255, 0.16);
}""")
            if accent_lum < 0.14:
                rules.append(""".ds-stage:not([data-design-mode="dark"]) .ds-card-featured .ds-btn-primary {
  background: #FFFFFF;
  color: #111111;
  border-color: #FFFFFF;
}""")

        if sidebar_lum is not None and sidebar_lum < 0.28 and mode == "light":
            stats["dark_sidebar_fixed"] += 1
            rules.append(""".ds-stage:not([data-design-mode="dark"]) .ds-sidebar {
  --ds-text: #FFFFFF;
  --ds-text-secondary: rgba(255, 255, 255, 0.82);
  --ds-text-muted: rgba(255, 255, 255, 0.65);
  --ds-border: rgba(255, 255, 255, 0.09);
  --ds-surface: rgba(255, 255, 255, 0.08);
  --ds-surface-hover: rgba(255, 255, 255, 0.12);
  --ds-accent-soft: rgba(255, 255, 255, 0.16);
  color: #FFFFFF;
}

.ds-stage:not([data-design-mode="dark"]) .ds-sidebar .ds-sidebar-item {
  color: rgba(255, 255, 255, 0.82);
}

.ds-stage:not([data-design-mode="dark"]) .ds-sidebar .ds-sidebar-item:hover {
  background: rgba(255, 255, 255, 0.10);
  color: #FFFFFF;
}

.ds-stage:not([data-design-mode="dark"]) .ds-sidebar .ds-sidebar-item.is-active {
  background: rgba(255, 255, 255, 0.18);
  color: #FFFFFF;
}""")

        # Part 1: Brand-Faithful Dual Light/Dark Mode Block
        if mode == "light":
            dark_tokens = build_dark_tokens(slug, resolved_base, widget_lang)
            rules.append(
                "/* Dual Mode: Brand-Faithful Dark Mode */\n"
                + build_dual_mode_css("light", dark_tokens, hero_is_dark, widget_lang)
            )
            stats["light_native_with_dark_mode"] += 1
        else:
            light_tokens = build_light_tokens(slug, resolved_base, widget_lang)
            rules.append(
                "/* Dual Mode: Brand-Faithful Light Mode */\n"
                + build_dual_mode_css("dark", light_tokens, hero_is_dark, widget_lang)
            )
            stats["dark_native_with_light_mode"] += 1

        # Part 2: Architectural Widget Design Language Block
        rules.append(WIDGET_LANGUAGE_CSS[widget_lang])

        block = "\n\n" + MARKER_START + "\n\n" + "\n\n".join(rules) + "\n"
        out = raw.rstrip() + block
        if bespoke_tail:
            out = out.rstrip() + bespoke_tail

        with open(path, "w", encoding="utf-8") as f:
            f.write(out)

    print("UPGRADE COMPLETE:", json.dumps(stats, indent=2, sort_keys=True))


if __name__ == "__main__":
    main()
