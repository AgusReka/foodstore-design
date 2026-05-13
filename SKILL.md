---
name: foodstore-design
description: Use this skill to generate well-branded interfaces and assets for Mesa — a premium, mobile-first food e-commerce experience that blends Apple-style restraint with warm, appetizing food-delivery aesthetics — either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick reference

- **Tokens:** load `colors_and_type.css` for color + type CSS variables. Full token set (radii, shadows, motion, spacing) lives in `ui_kits/mesa/styles.css`.
- **Components:** the canonical React/JSX components live in `ui_kits/mesa/*.jsx`. They're factored small, use only token vars, and drop into new contexts via UMD React + Babel-in-browser (see `ui_kits/mesa/index.html`).
- **Assets:** `assets/logo-mark.svg` and `assets/logo-wordmark.svg`. There is **no** photography bundled — use the procedural `<FoodArt variant="…">` from `ui_kits/mesa/components.jsx` until real photos exist.
- **Icons:** custom 33-glyph stroke set defined inline in `ui_kits/mesa/components.jsx` as `<Icon name="…">`. Lucide is the approved CDN fallback.

## Non-negotiables

- Sentence case. **Tú** address (es-MX). No emoji in product copy.
- Warm off-white background `#FAF8F4`. Mesa Orange `#FF7A00` is the only saturated brand color.
- Pills (`border-radius: 999px`) are the dominant control shape. Soft rounded corners elsewhere (≥18px).
- Two-layer warm-tinted shadows (`rgba(20,16,12, x)`) — never pure black.
- Tabular numerals on every price, rating, and timer.
- Easing default: `cubic-bezier(0.2, 0.7, 0.2, 1)` at 180/320/520ms.

When you finish a Mesa artifact, the user should be able to read it as: "this is the same product as the kit." If something feels generic SaaS, you've drifted — add warm tints, soft food-art surfaces, and the eyebrow-mono accent until it snaps back.
