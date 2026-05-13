# Mesa — Web UI Kit

The full interactive recreation of Mesa's web product. Five screens, all the canonical components, and a Tweaks panel for jumping between flows.

## Run it
Open `index.html`. No build step — pure React via UMD + Babel-in-browser.

## Screens (route via the floating nav or the Tweaks panel)

| Route | What it shows |
|---|---|
| `home` | Landing page · floating glass nav, hero with rotated food art card + floating chips, marquee strip, category rail, "Lo más pedido hoy" grid, three-pillar feature row, curated chefs rail, gradient CTA with a phone mock, footer. |
| `menu` | Product grid screen · sticky category rail, filter row, full 12-item grid, dark CTA strip for Mesa Plus. |
| `checkout` | Three-step flow (Entrega → Pago → Revisión) · address card, delivery options, payment methods (Apple Pay / Tarjeta / Efectivo), tip selector, sticky order summary. |
| `dashboard` | Logged-in home · live order tracker with progress stepper, rider card with mock map, 4 stat cards, recents list, Mesa Plus upsell card. |
| `system` | In-product design system page · type, color, buttons, cards, badges, chips, radii, shadows, inputs, icons. |

## Components (where to find them)

| File | Exports |
|---|---|
| `components.jsx` | `Icon` (33 glyphs), `FoodArt` (8 cuisine variants), `Badge`, `Stars`, `Price`, `Counter`, `IconButton` + product/chef data. |
| `navbar.jsx` | `Navbar` (floating glass), `SearchPalette` (⌘K command palette). |
| `home.jsx` | `Hero`, `HeroVisual`, `CategoryRail`, `ProductCard`, `Filters`, `ProductGrid`, `ChefsRail`, `SectionHeader`. |
| `cart.jsx` | `CartDrawer` (slide-in), `CartItem`, `EmptyCart`, `ProductModal` (quick view). |
| `checkout.jsx` | `CheckoutScreen`, `Section`, `DeliveryOpt`, `PayOpt`, `Field`. |
| `dashboard.jsx` | `Dashboard`, `StatCard`. |
| `menu-system.jsx` | `MenuScreen`, `DesignSystem`. |
| `app.jsx` | `App` shell, `Toast`, `HomeScreen` composition, `Footer`, `Pillar`, **Tweaks panel** wiring. |
| `styles.css` | All tokens + `.btn`, `.card`, `.input`, `.chip`, `.food-art`, `.glass`, `.ambient`, `.stagger`, keyframes. |
| `tweaks-panel.jsx` | Tweaks panel framework (TweaksPanel, useTweaks, TweakColor/Radio/Toggle/Button). |

## Pattern → component map

If you're building a new Mesa surface, reach for these:

- Hero unit with floating chips → `home.jsx::HeroVisual`
- Pill nav with brand mark + ⌘K search → `navbar.jsx::Navbar`
- Floating overlay search → `navbar.jsx::SearchPalette`
- Catalog tile → `home.jsx::ProductCard`
- Filter chip row → `home.jsx::Filters`
- Side drawer with sticky footer → `cart.jsx::CartDrawer`
- Stepped form with collapsing sections → `checkout.jsx::Section` + `CollapsedRow`
- Live-status hero card with progress dots → `dashboard.jsx::Dashboard` (top block)
- KPI tile → `dashboard.jsx::StatCard`
- Tonal feature card with icon + eyebrow + title + body → `app.jsx::Pillar`

## Notes / disclaimers

- Imagery is procedural (`<FoodArt>`). Drop real photos in once available.
- All copy is es-MX. No translations bundled.
- The Tweaks panel ships three tweaks (brand color, density, hero visibility) plus six "go to screen" shortcuts. Toggle Tweaks from the toolbar in this environment.
- Cmd/Ctrl+K opens the global search palette anywhere in the app.
