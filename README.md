# Mesa Design System

A reusable design language for **Mesa** — a premium, mobile-first food e-commerce experience that combines Apple-style restraint with the warm, appetizing energy of modern food delivery (Uber Eats, DoorDash) and SaaS-grade polish (Stripe, Linear, Arc, Framer).

> The result should feel like a billion-dollar food tech startup, not a traditional restaurant website.

This system is the source-of-truth for any agent generating new Mesa surfaces — landing pages, mobile views, dashboards, checkout flows, marketing slides, etc.

---

## What Mesa is

Mesa is a curated marketplace of independent kitchens (chefs, not restaurants) that prepares every order from scratch and delivers it in **~18 minutes** on e-bikes with thermal smart-boxes. The voice is calm and confident; the visuals are warm, premium, and appetizing without being noisy. Spanish-first copy (Mexico City), English-friendly type stack.

**Products represented in this system**
- **Web app** — full single-page experience covering Landing, Menu, Cart drawer, Checkout, Live order Dashboard, and an in-product Design System screen.
- **Mobile companion** — referenced via the in-page phone mockup in the landing CTA. Not a separate codebase yet.

**Sources used to build this system**
- Codebase: `Frontend E-commerse FoodStore/` (read-only mount). Contains the canonical `styles.css` token set and all React/JSX screens. A working copy lives in `ui_kits/mesa/`.
- No Figma file was provided.
- No slide decks were provided.

---

## Index

```
README.md                ← you are here — start here
SKILL.md                 ← agent-facing skill prompt (cross-compatible with Agent Skills)
colors_and_type.css      ← canonical color + type tokens; @imports Inter/Inter Tight/JetBrains Mono
assets/
  README.md              ← asset usage notes
  logo-mark.svg          ← 28×28 amber rounded square
  logo-wordmark.svg      ← mark + "Mesa" wordmark
preview/                 ← 33 Design-System-tab cards (one HTML per concept)
  type-*.html            ← Display, Headings, Body, Eyebrow/Mono, Numerals, Font Stack
  color-*.html           ← Brand, Accents, Ink, Surfaces, Semantic
  spacing-*.html         ← Radii, Shadows, Spacing scale, Motion
  component-*.html       ← Buttons, Badges, Chips, Input, Counter, Product card,
                           Cart row, Stat cards, Toast, Progress stepper, Empty state,
                           Category pills, Search pill, Icon buttons
  brand-*.html           ← Logo, Food art palette, Icons grid
ui_kits/
  mesa/                  ← full web app recreation
    README.md            ← screens + components index
    index.html           ← interactive prototype (Landing → Menu → Cart → Checkout → Dashboard → System)
    styles.css           ← Mesa token CSS (same surface as colors_and_type.css, plus utility classes)
    app.jsx              ← shell · screen router · Tweaks panel · Toast
    components.jsx       ← Icon (33 glyphs) · FoodArt · Badge · Stars · Price · Counter · IconButton · data
    navbar.jsx           ← floating glass Navbar · ⌘K SearchPalette
    home.jsx             ← Hero · HeroVisual · CategoryRail · ProductCard · Filters · ProductGrid · ChefsRail
    cart.jsx             ← CartDrawer · CartItem · EmptyCart · ProductModal
    checkout.jsx         ← stepped CheckoutScreen · DeliveryOpt · PayOpt · Field
    dashboard.jsx        ← Dashboard live tracker · StatCard
    menu-system.jsx      ← MenuScreen · in-product DesignSystem page
    tweaks-panel.jsx     ← TweaksPanel + useTweaks helpers
```

---

## Brand DNA

- **Calm precision.** Whitespace, soft shadows, restraint. No screaming gradients, no hard banner ads.
- **Warm and edible.** Off-white backgrounds (#FAF8F4) lit by amber/citrus radial gradients — the page feels lit by candlelight, not a fluorescent grocery store.
- **Premium, not luxurious.** Apple-flat hierarchy + tasteful color blocks. Not gold-leaf, not dark-mode-by-default.
- **Editorial confidence.** Display type is large, tight, and balanced (`text-wrap: balance`). Copy reads like a magazine, not a coupon flyer.

---

## CONTENT FUNDAMENTALS

### Voice
Warm-professional. Confident, never breathless. Mesa speaks the way a great waiter does: short, certain, and a little proud of the kitchen. **Spanish-first** (México), Castilian-light, English-friendly when needed.

### Address
- **Tú**, never **usted**. Implied second person ("Pide", "Activa", "Tu pedido llega…"). The product talks to one person, at the table, in the present tense.
- First person plural only for what Mesa does for you: *"Nada de menús infinitos."* / *"Cocinamos al momento."*

### Casing
- **Sentence case** everywhere — headlines, buttons, navigation, badges. (Never ALL-CAPS in UI; ALL-CAPS is reserved for **mono eyebrows** like `RECIÉN HECHO · 18 MIN`.)
- Proper nouns keep capital letters: *Mesa, Mesa Plus, Apple Pay, CDMX*.

### Tone moves
- **Short verb-led CTAs:** "Pedir ahora", "Continuar al pago", "Activar Mesa Plus", "Confirmar pedido".
- **Numbers do the bragging** — never adjectives. "18 min", "4.9", "42 cocinas curadas", "1,840 Mesa Points", "0.4 kg de CO₂".
- **Concrete nouns, no buzzwords.** "Burrata di bufala", "atún rojo", "masa de fermentación lenta 48h". Real menu language is the brand.
- **One emoji budget = zero.** Mesa does **not** use emoji in product copy. Status is shown via colored badges + icons.
- **Sentence rhythm:** one clean idea per sentence. *"Sin apps lentas. Sin menús infinitos."*

### Examples
- Hero H1: **Comida que llega en su mejor momento.**
- Sub: *Una curaduría de cocinas independientes, preparadas al momento y entregadas mientras siguen perfectas.*
- Product chip: **Bowl Tiger Mango** · Cocina Mesa · 18 min · ★ 4.9
- Empty cart: **Tu carrito está vacío** — *Añade tus platos favoritos y empezamos a cocinar.*
- Toast: **Bowl Tiger Mango añadido al carrito**
- Dashboard greeting: *Hola, Andrea* → **Tu cocina en vivo.**

### What to avoid
- Exclamation marks (max one per surface, and only on toasts).
- Marketing-ese: "delicious", "amazing", "your favorite". Be specific or be silent.
- Emoji, kaomoji, sparkle-character decorations in copy.
- Capitalized "Free" / "FREE" — write "gratis" / "incluido".

---

## VISUAL FOUNDATIONS

### Color
A warm, edible palette anchored by **Mesa Orange `#FF7A00`** on a **warm off-white `#FAF8F4`**. Neutrals are ink-based (not gray) — `#15110C → #C4BDB1` — which keeps text feeling printed, not screen-glow.

| Role | Token | Hex |
|---|---|---|
| Brand | `--brand` | `#FF7A00` |
| Brand soft (chip bg) | `--brand-soft` | `#FFE9D5` |
| Page background | `--bg` | `#FAF8F4` |
| Card / elevated | `--bg-elevated` | `#FFFFFF` |
| Primary text | `--ink-1` | `#15110C` |
| Body / secondary | `--ink-2` | `#4A4339` |
| Caption | `--ink-3` | `#8A8275` |
| Warm yellow (rating, accent) | `--warm-yellow` | `#FFC93A` |
| Warm red (spicy, danger) | `--warm-red` | `#E63946` |
| Leaf (vegan, eco, success) | `--leaf` | `#5E8A3A` |

Gradients are reserved for **hero CTA blocks** (`#FF8A1F → #FF5E00 → #E63946`) and **ambient page lighting** (radial amber/citrus at 6–18% opacity, fixed to viewport). No purple-to-pink, no electric blue, no holographic.

### Typography
- **Display + UI:** **Inter Tight** (display, 600) and **Inter** (body, 400/500/600). Tight tracking (`-0.035em` on display, `-0.01em` on body). Inter Tight stands in for SF Pro Display where SF isn't licensed; the metrics + visual feel are intentionally close.
- **Mono:** **JetBrains Mono** — used only for **eyebrows** (`ETA · 18 MIN`), keyboard hints (`⌘K`), and inline metrics. Letter-spaced `0.06–0.16em`, uppercased.
- **Numbers:** always tabular (`font-variant-numeric: tabular-nums`). Prices, ratings, times never jitter.
- **No serifs.** No script faces.

> 🔁 **Font substitution note:** Mesa references SF Pro in its system stack but the canonical webfont is Inter Tight (display) / Inter (body), served from Google Fonts. If you have real SF Pro licenses, drop the .woff2 files in `fonts/` and swap the first family in `--ff-display` / `--ff-body`.

### Spacing & rhythm
- 4px grid. Standard step is **8** with a comfortable beat at **24/28**.
- Sections breathe: vertical padding on landing sections is **60–120px**, never < 40.
- Container max **1280px**, gutters **28px** desktop / **18px** mobile.

### Radii
Soft, never sharp. Most surfaces sit at `--r-md` (18px) or `--r-lg` (24px). Pills (`999px`) are the dominant control shape — buttons, chips, the nav itself.

| Token | Px | Use |
|---|---|---|
| `--r-xs` | 8 | Small inset blocks, status dots |
| `--r-sm` | 12 | Inputs, small badges |
| `--r-md` | 18 | Modals, food-art thumbnails |
| `--r-lg` | 24 | Product cards, panels |
| `--r-xl` | 32 | Modals, hero cards |
| `--r-2xl` | 44 | Floating glass nav, large CTA blocks |
| `--r-pill` | 999 | Buttons, chips, nav, icon buttons |

### Shadows (layered, warm-tinted)
All shadows use the ink color (`rgba(20,16,12, x)`) — never pure black. Two-layer is the norm.

- `--shadow-xs` — hairline lift
- `--shadow-sm` — resting card
- `--shadow-md` — focused / hovered card
- `--shadow-lg` — modal / pulled-forward card
- `--shadow-float` — hero & key product card (24px y-offset, 70px blur)
- `--shadow-brand` — primary buttons & key brand surfaces only (`rgba(255,122,0,0.28)`)

### Glass
Used **sparingly** for floating chrome: the top nav and chips that overlay imagery. The recipe is `rgba(255,253,250,0.72)` + `backdrop-filter: saturate(180%) blur(22px)` + a thin inner highlight (`inset 0 1px 0 rgba(255,255,255,0.6)`). Avoid on flat sections — glass on white is wasted.

### Backgrounds & imagery
- The page sits on a fixed radial-gradient mesh (amber + orange + citrus) at low opacity — never a flat field. See `.ambient` in `styles.css`.
- **Food art** is a built-in placeholder system (`<FoodArt variant="citrus|berry|green|cream|choco|tomato|matcha|purple">`) — radial-gradient swirls per-cuisine, with a subtle 135° hatch overlay (`mix-blend-mode: overlay`) that hints at texture. This is the **default** until real photography is dropped in.
- Real photography (when added) should be warm, top-down or 3/4 angle, natural light, shallow DoF. Cool / blue-cast / grainy photography breaks the system.
- **No hand-drawn illustrations.** No mascot. No stock vector food.

### Borders & lines
Borders are **hairline only**: `rgba(20,16,12, 0.08)`. Strong hairline `0.14` is reserved for emphasized dividers. Outlined buttons don't exist — fills and surfaces do the work.

### Layout rules
- Nav floats (fixed top, 16px from edge), pill-shaped, glass.
- Hero is asymmetric grid `1.05fr 0.95fr` with a rotated hero card (`rotate(-2deg)`) and floating glass chips at corners.
- Product grids use `repeat(auto-fill, minmax(248px, 1fr))` with **18px** gap.
- Sections are introduced by an `eyebrow` (mono uppercase, brand orange) + a display H2.

### Motion
- Default easing: `var(--ease-out)` = `cubic-bezier(0.2, 0.7, 0.2, 1)` (Apple-style decel). Springy entrances use `var(--ease-spring)` = `cubic-bezier(0.34, 1.56, 0.64, 1)`.
- Durations: **180ms** for hovers/states, **320ms** for cards/drawers, **520ms** for slow entrances.
- Patterns:
  - **`float-up`** — `opacity 0 → 1`, `translateY(14px → 0)`. Used for cards, modals, toasts.
  - **`stagger`** — `.stagger > *` cascades children at 70ms intervals (max 8 children).
  - **`pulse-soft`** — 4s ease-in-out, `scale(1 → 1.04)`. Used on small live indicators.
  - **Card hover:** `translateY(-4px)` + shadow step (sm → lg) over 360ms.
  - **Primary button hover:** `translateY(-1px)` + brand shadow gain. Press returns to 0.
  - **Drawer slide-in:** 460ms `translateX(100% → 0)`.

### Hover, press, focus
- **Hover (links / ghost buttons):** background fades to `rgba(20,16,12,0.04 → 0.07)`. **No text-decoration underline.**
- **Hover (cards):** lift 4px, shadow grows, art scales `1 → 1.02` over 480ms.
- **Press:** return to translateY(0), no recolor.
- **Focus:** `outline: 2px solid var(--brand); outline-offset: 2px; border-radius: 4px;` — via `:focus-visible` only.
- **Selection:** `::selection { background: var(--brand); color: white; }`.

### Transparency
Used in three places only:
1. **Glass surfaces** (nav, floating chips) — 70–86% white over imagery.
2. **Hairlines** — ink at 8–14% over warm fields.
3. **Tone tints** — accent colors at 12–22% as soft badge fills (`rgba(94,138,58,0.14)` etc).

Avoid translucent text. Avoid faded section dividers.

### Card anatomy
A canonical Mesa card:
- Background `var(--bg-elevated)` (#FFFFFF)
- Radius `var(--r-lg)` (24px)
- Padding **14px** on product cards, **20–28px** on content cards
- Shadow rests on `--shadow-sm`, lifts to `--shadow-lg` on hover
- A food-art tile (1:1, radius 18) sits at the top
- A badge chip and a favorite (heart) icon sit absolutely-positioned at the top of the art
- Bottom row: price + rating on the left, circular brand `+` button on the right

---

## ICONOGRAPHY

Mesa uses a **custom hand-tuned inline-SVG icon set** defined in `ui_kits/mesa/components.jsx` as `<Icon name="…">`. It is **not** a third-party icon font.

- **Style:** outline / stroked, 1.6px stroke weight, round caps + round joins.
- **Geometry:** 24×24 viewBox, generous negative space, ~70% optical fill.
- **Currentcolor:** all icons inherit `color` from their parent — change container `color` to recolor.
- **Sizes used in UI:** 11, 12, 14, 16, 18, 20, 22. Buttons clip to one size; never mix two icon sizes in the same control.
- **Filled exceptions:** `star` is solid (rating), `spark-dot` is a 6px filled dot (marquee separator), `more` is three filled dots. Heart fills only when active.

Available glyphs (33): `search · bag · user · menu · close · arrow-right · arrow-up-right · plus · minus · heart · star · clock · flame · leaf · check · filter · sparkle · mic · scan · map · credit · wallet · truck · spark-dot · sun · trending · grid · bowl · coffee · salad · pizza · dessert · fish · drink · chevron-down · chevron-right · more`.

The **category icons** (`bowl`, `coffee`, `salad`, `pizza`, `dessert`, `fish`, `drink`) are intentionally pictorial-but-restrained — they read as the same family as the utility icons (`search`, `bag`), not cartoon cuisine illustrations.

- **No emoji** in production UI. Status is conveyed by badges + icons, never `🔥` or `🍕`.
- **No unicode glyph icons** (`✓`, `→`, `★`) — use the SVG set so weight and color are consistent.
- **Logos:** the Mesa wordmark is set in Inter Tight 600 at `-0.04em` tracking. The mark is a 28×28 rounded square (radius 9) with a soft amber gradient (`#FF9933 → #FF7A00`), an inset semi-transparent square at 6px inset, and a 6px white dot center — see `Logo.html` in `preview/`. Both are reproduced in `assets/`.

### Substitution policy
If you cannot use Mesa's custom set, **Lucide** is the closest CDN match (same 24×24 viewBox, ~1.5–2px stroke, round caps). Document any substitution at the top of your file. Do **not** mix Lucide and the Mesa set on the same surface.

---

## How to use this system

1. **Tokens** — pull `colors_and_type.css` into the `<head>` of any new HTML surface. Every color/type/radius/shadow/motion variable Mesa needs is in there.
2. **Components** — for production-level work, copy components out of `ui_kits/mesa/*.jsx`. They're factored small and use only token variables, so they drop into other contexts cleanly.
3. **Patterns** — see `preview/` cards for the visual rules; see `ui_kits/mesa/index.html` for the full interactive prototype showing how patterns compose into screens.
4. **Voice** — use the CONTENT FUNDAMENTALS section above. When in doubt: short, second person, sentence case, no emoji.

---

## Open questions / caveats

- **No real photography.** All food imagery is procedural CSS radial-gradient ("food-art"). Real photo direction is described above but not yet shot.
- **No SF Pro license bundled.** We use Inter Tight + Inter from Google Fonts as the closest visual + metric match. Swap when licenses available.
- **No mobile-app codebase.** The phone-mock on the landing is illustrative; tokens/components transfer to React Native cleanly but no native build exists yet.
- **Spanish-first.** All in-product copy is es-MX. Translations to en-US are not provided.
