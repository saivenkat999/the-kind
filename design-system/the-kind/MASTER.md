# Design System — The Kind (MASTER)

> Source of truth for the-kind-v2. If `design-system/the-kind/pages/<page>.md` exists, it overrides this file for that page.

**Project:** The Kind Roastery & Brew Room
**Generated:** 2026-04-22 (from ui-ux-pro-max + reconciled with agreed warm-editorial direction)
**Category:** Bakery / Specialty Coffee Cafe — marketing site

---

## Pattern — Editorial Brand Landing

**Why this, not ui-ux-pro-max's "Community/Forum Landing":** This is a cafe marketing site, not a forum. We borrow the warmth and human emphasis of the community pattern but shape it as an **editorial single-page story** that leads with craft and ends with three physical locations.

- **Conversion goal:** Bring visitors in-store. The CTA is a location, not a signup.
- **CTA placement:** Secondary "Visit us" links in Nav + primary `tel:` anchors on each Location card. No modals, no forms.
- **Section order:** Nav → Hero → Four Pillars → Philosophy → Gallery → Locations → Footer.

---

## Style — Warm Editorial

**Why this, not ui-ux-pro-max's "Vibrant & Block-based":** The brand voice ("Keeping It Kind") is quiet, not loud. Vibrant/block would misrepresent it.

- **Keywords:** Paper, ink, grain, generous whitespace, slow reveals, serif display with tracked captions, rule lines over shadows.
- **Mood:** Unhurried, crafted, warm. Editorial magazine layout rather than a card-heavy landing.
- **Light/Dark:** Light-first. Dark mode is out of scope for this build.

---

## Color Palette

Override of ui-ux-pro-max defaults. Their `#92400E` warm-brown / `#FEF3C7` cream were close; we refine to a full warm-editorial scale tuned for body-text legibility on paper.

| Role | Token | Hex | Usage |
|---|---|---|---|
| Base canvas | `--color-paper` | `#F4EFE6` | page background |
| Surface / alternation | `--color-paper-deep` | `#E8DCC8` | Philosophy band, Locations |
| Body text / primary | `--color-ink` | `#1C1814` | text, primary CTA fill |
| Inverted text | `--color-on-ink` | `#F4EFE6` | text on `--color-ink` |
| Quiet divider | `--color-clay` | `#B8A084` | rule lines, captions |
| Italic display accent | `--color-moss` | `#4A5D3B` | italic serifs, pull quotes |
| Sharp accent | `--color-ember` | `#C5502E` | exactly one per viewport |
| Focus ring | `--color-ring` | `#1C1814` | 2px outline, offset 2px |

Contrast check (WCAG AA):
- ink on paper = 13.6:1 ✓
- clay on paper = 3.3:1 (use only for decorative rule lines, not body copy)
- moss on paper = 5.8:1 ✓

---

## Typography

Override of ui-ux-pro-max's Cormorant Garamond + Crimson Pro. Fraunces gives us a richer variable-axis display serif (optical size, soft style) with a modern warmth; Inter is a battle-tested body sans with tabular numbers for phone numbers on the Locations card.

- **Display:** Fraunces (Google Fonts) — variable, optical size axis, soft style
- **Body:** Inter (Google Fonts) — variable weight
- **Scale:** type-display clamp(2.75rem, 6vw, 7rem) / type-h2 clamp(2rem, 4vw, 3.5rem) / type-body 1.0625rem (17px) / type-caption 0.8125rem (13px) tracked 0.08em uppercase
- **Line-height:** display 1.05 / h2 1.15 / body 1.6
- **Italic:** Fraunces italic in `--color-moss`

Loaded via `next/font/google` in `app/layout.tsx`. No CSS `@import` (slower, blocks render).

---

## Spacing

Adopt ui-ux-pro-max's scale as-is.

| Token | Value | Role |
|---|---|---|
| `--space-xs` | 4px | tight |
| `--space-sm` | 8px | inline gaps |
| `--space-md` | 16px | default padding |
| `--space-lg` | 24px | section padding |
| `--space-xl` | 32px | large gaps |
| `--space-2xl` | 48px | section margins |
| `--space-3xl` | 64px | hero padding |
| `--space-section` | clamp(80px, 10vw, 160px) | between major sections |

---

## Shadows

Prefer rule lines over shadows for the warm-editorial style. Shadows reserved for floating elements (none in scope for this homepage except possibly a sticky nav backdrop-blur).

| Token | Value | Use |
|---|---|---|
| `--shadow-nav` | `0 1px 0 rgba(28,24,20,0.06)` | scrolled nav rule |

---

## Motion

- Signature easing: `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease-out-expo`)
- Micro-interaction duration: 200ms
- Section reveal duration: 600ms (display) / 800ms (pull quote clip-reveal)
- Stagger: 80ms between sibling items
- Max 1–2 animated focal elements per viewport
- Honor `prefers-reduced-motion`: disable Lenis, collapse transitions to 0ms, keep layout static

---

## Components

### Buttons

Primary is `ink on paper` with a clay hairline on hover — no rounded-corner pill, keep editorial.

```css
.btn-primary {
  background: var(--color-ink);
  color: var(--color-on-ink);
  padding: 14px 28px;
  font-family: var(--font-inter);
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  font-size: 13px;
  transition: opacity 200ms var(--ease-out-expo);
  cursor: pointer;
}
.btn-primary:hover { opacity: 0.88; }
.btn-primary:focus-visible { outline: 2px solid var(--color-ring); outline-offset: 2px; }
```

### Location card

```css
.location {
  padding: 32px 28px;
  border-top: 1px solid var(--color-clay);
  transition: transform 300ms var(--ease-out-expo);
}
.location:hover { transform: translateY(-2px); }
```

### Rule line

```css
.rule { height: 1px; background: var(--color-clay); opacity: 0.6; }
```

---

## Anti-patterns (enforced)

From ui-ux-pro-max, all accepted:

- ❌ Emojis as icons → use Lucide or hand-drawn SVG ornaments
- ❌ Missing `cursor: pointer` on tappable elements
- ❌ Layout-shifting hovers (use `transform`, not `width`/`height`)
- ❌ Text below 4.5:1 contrast on `--color-paper`
- ❌ Instant state transitions (always 150–300ms)
- ❌ Invisible focus states
- ❌ Poor food photography — every image is editorial-grade, warm-toned, shallow depth
- ❌ Hidden hours / hidden location info — every location must show address, phone, and be tappable

Warm-editorial additions:

- ❌ Pill/rounded buttons (keep square/hairline)
- ❌ Drop shadows on cards (use rule lines)
- ❌ Stock coffee photos with cliché steam — prefer candid, film-grain aesthetic
- ❌ Multiple ember accents per viewport — reserve for one sharp note

---

## Pre-delivery checklist

- [ ] No emojis used as icons
- [ ] Lucide / custom SVG icons only; single family
- [ ] `cursor: pointer` on all clickable elements (Nav links, location `tel:`, footer)
- [ ] All hover transitions 150–300ms
- [ ] Text contrast ≥ 4.5:1 on `--color-paper`
- [ ] Focus-visible outlines on every interactive element
- [ ] `prefers-reduced-motion` respected (Lenis disabled, reveals collapse)
- [ ] Tested at 390px, 768px, 1024px, 1440px — no horizontal scroll
- [ ] No content obscured by fixed Nav
- [ ] Location `tel:` links functional
- [ ] Open Graph + metadata set in `app/layout.tsx`
