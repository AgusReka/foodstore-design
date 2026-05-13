# Mesa Assets

Visual assets for the Mesa design system. Most "imagery" in Mesa is **procedural** — radial-gradient "food art" tiles defined in CSS, not photography. See `ui_kits/mesa/styles.css` for the `.food-art` recipe and per-cuisine variants (citrus, berry, green, cream, choco, tomato, matcha, purple).

## Files

| File | Use |
|---|---|
| `logo-mark.svg` | The 28×28 brand mark (rounded square + amber gradient + white dot). Use anywhere the wordmark is too wide (favicons, app icon, social, nav avatar on mobile). |
| `logo-wordmark.svg` | Mark + "Mesa" set in Inter Tight 600, `-0.04em` tracking. Primary logo lockup. |

## Icons

There is **no** raster icon set bundled. Mesa's icons are inline SVG components defined in `ui_kits/mesa/components.jsx` as `<Icon name="…" size={N}>`. To use Mesa icons outside the kit, copy that `Icon` component verbatim — it's a stateless switch over `name`, ships ~33 glyphs, and inherits `currentColor`.

If you need a CDN icon library as a fallback, use **Lucide** — same 24×24 viewBox, ~1.5–2px stroke, round caps. Flag the substitution in your file header.

## Photography

None bundled. Direction in `../README.md` § *Backgrounds & imagery*: warm, top-down or 3/4 angle, natural light, shallow DoF. Until real photos exist, use `<FoodArt variant="…">` from the kit.
