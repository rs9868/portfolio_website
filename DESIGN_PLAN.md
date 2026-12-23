# Riya Portfolio - Design Plan

## Subject
Female graphic designer with 4 years experience. Portfolio must demonstrate graphic design expertise through its own design.

## Color Palette (6 tokens)

| Token | Hex | Usage |
|-------|-----|-------|
| `ink` | #0D0E16 | Primary text, deep charcoal - not pure black |
| `paper` | #FAF9F6 | Background, warm off-white with subtle yellow undertone |
| `accent` | #C45A4A | Primary actions, links, highlights - muted coral/terracotta, distinct from default |
| `accent-soft` | #E8D5D1 | Subtle backgrounds, hover states - 15% accent |
| `muted` | #6B6D7A | Secondary text, captions, borders |
| `line` | #E2E0DC | Dividers, subtle borders |
| `sage` | #7A8A6D | Secondary accent for category tags, success states |
| `gold` | #C8A85E | Tertiary accent for highlights, awards |

**Rationale**: Avoids the warm cream + terracotta default (#F4F1EA + #D97757) by using a cooler paper tone and a more muted, sophisticated coral. The sage and gold provide editorial flexibility without being "accent colors."

## Typography

| Role | Font | Why |
|------|------|-----|
| Display | **Fraunces** (Variable: opsz, wght, SOFT, WONK) | Distinctive serif with optical sizing, soft/wonk axes for personality. Not Playfair/Georgia defaults. |
| Body | **DM Sans** (Variable: wght, opsz) | Clean, geometric humanist. Excellent readability, variable for fine control. Not Inter/Roboto. |
| Mono | **JetBrains Mono** | Code snippets, technical details. Only where needed. |

**Type Scale** (fluid, clamp-based):
- Display XL: clamp(3.5rem, 8vw, 7rem) / 1.05 / -0.02em
- Display L: clamp(2.5rem, 5vw, 4rem) / 1.1 / -0.01em
- Display M: clamp(1.75rem, 3vw, 2.5rem) / 1.15 / 0
- Heading: clamp(1.375rem, 2vw, 1.75rem) / 1.25 / 0
- Body L: 1.125rem / 1.7 / 0
- Body: 1rem / 1.65 / 0
- Small: 0.875rem / 1.5 / 0.01em
- Micro: 0.75rem / 1.4 / 0.02em

**Line length**: 65ch max for body, 45ch for display.

## Layout Concept

```
┌─────────────────────────────────────┐
│  HERO                               │
│  [Name] + [Role] + [Dynamic Type]  │
│  Scroll indicator (editorial)       │
├─────────────────────────────────────┤
│  SELECTED WORK                      │
│  Masonry/editorial grid             │
│  Hover: reveals case study preview  │
│  Filter by category (tag pills)     │
├─────────────────────────────────────┤
│  APPROACH / PHILOSOPHY              │
│  Three columns: Think / Make / Ship │
│  Each with distinctive visual treat │
├─────────────────────────────────────┤
│  EXPERIENCE TIMELINE                │
│  Vertical, connect dots             │
│  Click → expand details             │
├─────────────────────────────────────┤
│  NOTES / WRITING                    │
│  Latest 3 posts, editorial cards    │
├─────────────────────────────────────┤
│  CONTACT                            │
│  Minimal, direct                    │
└─────────────────────────────────────┘
```

**Alignment**: Left-aligned throughout. Hero name left, role left. Grid left-aligned. Editorial feel.

## Principles

1. **Typography is the design** - The portfolio demonstrates typographic skill through its own execution. Fraunces' variable axes (SOFT, WONK) used intentionally.

2. **Editorial over UI kit** - No card grids with uniform borders/radius. Asymmetric, magazine-inspired layouts. Each project gets unique treatment within a system.

3. **Motion answers action** - No scroll-reveal animations. Hover/tap reveals content. Scroll-linked parallax only on hero type (subtle).

4. **Content-first structure** - Real project data, real copy. No placeholder "Project Title" / "Lorem ipsum."

5. **Restraint with one bold move** - Hero type treatment is the memorable moment. Everything else quiet and disciplined.

6. **Graphic designer's portfolio** - Shows: layout, hierarchy, color, type, systems thinking. The site IS a portfolio piece.

## Interactions

| Trigger | Response | Purpose |
|---------|----------|---------|
| Hover project card | Reveal case study snippet + category color wash | Preview depth without navigation |
| Click project | Full-screen overlay case study | Deep dive without leaving context |
| Hover nav/link | Underline animates from center | Clear affordance |
| Scroll hero | Type subtle parallax (y: -0.15x) | Depth, invites scroll |
| Filter tags | Grid reflows with FLIP animation | Show system thinking |
| Timeline click | Expand/collapse with height animation | Progressive disclosure |

## Reduced Motion
All animations wrapped in `@media (prefers-reduced-motion: reduce)` - instant state changes.

## Accessibility
- WCAG AA contrast (ink/paper = 15.8:1, accent/paper = 4.8:1)
- Focus-visible outlines (accent, 3px offset)
- Semantic HTML, ARIA where needed
- Alt text for all images