/* eslint-disable */
const { useState: useStateMenu } = React;

/* ============================================================
   MENU SCREEN — filtered grid
   ============================================================ */
function MenuScreen({ onAdd, onOpen }) {
  const [cat, setCat] = useStateMenu("all");
  const [filters, setFilters] = useStateMenu({});
  const list = cat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat);

  return (
    <section style={{ padding: "120px 0 80px" }}>
      <div className="container">
        <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", marginBottom: 12, flexWrap: "wrap", gap: 16 }}>
          <div>
            <div className="section-eyebrow">Menú</div>
            <h1 className="t-display" style={{ fontSize: "clamp(40px, 5.4vw, 64px)", margin: "8px 0 0" }}>
              Hoy se cocina así.
            </h1>
            <p style={{ fontSize: 16, color: "var(--ink-2)", margin: "12px 0 0", maxWidth: 560 }}>
              {list.length} platos disponibles · entrega en menos de 25 minutos.
            </p>
          </div>
        </div>
      </div>

      <CategoryRail active={cat} onChange={setCat}/>

      <div className="container">
        <Filters filters={filters} setFilters={setFilters}/>
        <div style={{ marginTop: 8 }}>
          <ProductGrid products={list} onAdd={onAdd} onOpen={onOpen}/>
        </div>

        {/* compact CTA strip */}
        <div style={{
          marginTop: 60, padding: 28, borderRadius: 28,
          background: "linear-gradient(135deg, #15110C 0%, #2A241D 100%)",
          color: "white",
          display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 20,
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", right: 40, top: -20,
            width: 180, height: 180, borderRadius: 999,
            background: "radial-gradient(circle, rgba(255,122,0,0.3), transparent 70%)",
          }}/>
          <div style={{ position: "relative" }}>
            <Badge style={{ background: "rgba(255,255,255,0.14)", color: "white" }}>
              Mesa Plus · 30 días gratis
            </Badge>
            <h2 className="t-display" style={{ fontSize: 28, margin: "12px 0 6px" }}>
              Envío ilimitado, cocinas exclusivas.
            </h2>
            <div style={{ fontSize: 13.5, color: "rgba(255,255,255,0.7)" }}>
              Activa tu suscripción y desbloquea menús de chef privados cada semana.
            </div>
          </div>
          <button style={{
            height: 50, padding: "0 24px", borderRadius: 999,
            background: "var(--brand)", color: "white",
            fontWeight: 600, fontSize: 14.5,
            boxShadow: "0 12px 30px rgba(255,122,0,0.4)",
          }}>Activar Mesa Plus →</button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   DESIGN SYSTEM PAGE
   ============================================================ */
function DesignSystem() {
  const colors = [
    { name: "Brand", token: "--brand", value: "#FF7A00" },
    { name: "Brand soft", token: "--brand-soft", value: "#FFE9D5" },
    { name: "Warm yellow", token: "--warm-yellow", value: "#FFC93A" },
    { name: "Warm red", token: "--warm-red", value: "#E63946" },
    { name: "Leaf", token: "--leaf", value: "#5E8A3A" },
    { name: "Ink 1", token: "--ink-1", value: "#15110C" },
    { name: "Ink 2", token: "--ink-2", value: "#4A4339" },
    { name: "Ink 3", token: "--ink-3", value: "#8A8275" },
    { name: "Surface", token: "--surface", value: "#F4F1EC" },
    { name: "Background", token: "--bg", value: "#FAF8F4" },
  ];

  const radii = [
    { name: "xs", v: 8 }, { name: "sm", v: 12 }, { name: "md", v: 18 },
    { name: "lg", v: 24 }, { name: "xl", v: 32 }, { name: "2xl", v: 44 }, { name: "pill", v: 999 },
  ];

  return (
    <section style={{ padding: "120px 0 80px" }}>
      <div className="container">
        <div style={{ marginBottom: 48 }}>
          <div className="section-eyebrow">Design System</div>
          <h1 className="t-display" style={{ fontSize: "clamp(40px, 5.4vw, 64px)", margin: "8px 0 0" }}>
            Lenguaje visual Mesa.
          </h1>
          <p style={{ fontSize: 16, color: "var(--ink-2)", margin: "16px 0 0", maxWidth: 640 }}>
            Tokens, componentes y reglas para construir cualquier superficie del producto manteniendo
            la sensación premium, cálida y minimalista.
          </p>
        </div>

        {/* TYPE */}
        <DSSection title="Tipografía" id="01">
          <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 24, alignItems: "baseline", padding: "24px 0", borderBottom: "1px solid var(--line)" }}>
            <span className="t-mono" style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.08em" }}>DISPLAY · 600</span>
            <div className="t-display" style={{ fontSize: 64 }}>Comida en su mejor momento</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 24, alignItems: "baseline", padding: "24px 0", borderBottom: "1px solid var(--line)" }}>
            <span className="t-mono" style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.08em" }}>HEADING · 600</span>
            <div className="t-display" style={{ fontSize: 36 }}>Cocinas curadas, cerca tuyo</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 24, alignItems: "baseline", padding: "24px 0", borderBottom: "1px solid var(--line)" }}>
            <span className="t-mono" style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.08em" }}>BODY · 400</span>
            <div style={{ fontSize: 16, color: "var(--ink-2)", maxWidth: 540, lineHeight: 1.55 }}>
              Una curaduría de cocinas independientes, preparadas al momento y entregadas mientras siguen perfectas.
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 24, alignItems: "baseline", padding: "24px 0" }}>
            <span className="t-mono" style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.08em" }}>MONO · 500</span>
            <div className="t-mono" style={{ fontSize: 13, letterSpacing: "0.06em", color: "var(--ink-2)" }}>
              ETA 18 MIN · 540 KCAL · $14.50
            </div>
          </div>
        </DSSection>

        {/* COLOR */}
        <DSSection title="Color" id="02">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14 }}>
            {colors.map(c => (
              <div key={c.token} style={{
                padding: 14, borderRadius: 18, background: "var(--bg-elevated)",
                boxShadow: "var(--shadow-xs)",
              }}>
                <div style={{
                  height: 80, borderRadius: 12,
                  background: c.value,
                  border: c.name === "Background" ? "1px solid var(--line)" : "none",
                }}/>
                <div style={{ fontSize: 13, fontWeight: 600, marginTop: 12 }}>{c.name}</div>
                <div className="t-mono" style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>{c.value}</div>
              </div>
            ))}
          </div>
        </DSSection>

        {/* BUTTONS */}
        <DSSection title="Botones" id="03">
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <button className="btn btn-primary btn-lg">Pedir ahora <Icon name="arrow-right" size={16}/></button>
            <button className="btn btn-primary">Añadir al carrito</button>
            <button className="btn btn-secondary">Continuar</button>
            <button className="btn btn-glass">Filtrar</button>
            <button className="btn btn-ghost">Cancelar</button>
            <button className="btn btn-sm btn-primary">+ Pequeño</button>
            <IconButton icon="heart" label="Like"/>
            <IconButton icon="bag" badge={3} label="Bag"/>
          </div>
        </DSSection>

        {/* CARDS */}
        <DSSection title="Tarjetas" id="04">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
            <ProductCard product={PRODUCTS[0]} onAdd={() => {}} onOpen={() => {}}/>
            <ProductCard product={PRODUCTS[1]} onAdd={() => {}} onOpen={() => {}}/>
            <ProductCard product={PRODUCTS[2]} onAdd={() => {}} onOpen={() => {}}/>
          </div>
        </DSSection>

        {/* BADGES + CHIPS */}
        <DSSection title="Badges & Chips" id="05">
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 18 }}>
            <Badge>Default</Badge>
            <Badge kind="brand">Top semana</Badge>
            <Badge kind="soft">Nuevo</Badge>
            <Badge kind="yellow">Bestseller</Badge>
            <Badge kind="red">Picante</Badge>
            <Badge kind="leaf">Vegano</Badge>
            <Badge kind="dark">Premium</Badge>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span className="chip"><Icon name="leaf" size={12}/> Sin gluten</span>
            <span className="chip"><Icon name="flame" size={12}/> Picante</span>
            <span className="chip">+ Aguacate $1.5</span>
            <span className="chip">Sin cebolla</span>
            <span className="chip">Doble proteína</span>
          </div>
        </DSSection>

        {/* RADII */}
        <DSSection title="Radios & Sombras" id="06">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 12, marginBottom: 24 }}>
            {radii.map(r => (
              <div key={r.name} style={{ textAlign: "center" }}>
                <div style={{
                  aspectRatio: "1 / 1",
                  background: "var(--brand-soft)",
                  border: "1.5px solid var(--brand)",
                  borderRadius: r.v,
                  marginBottom: 8,
                }}/>
                <div className="t-mono" style={{ fontSize: 10.5, color: "var(--ink-3)", letterSpacing: "0.04em" }}>--r-{r.name}</div>
                <div className="num" style={{ fontSize: 12, fontWeight: 600 }}>{r.v}px</div>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
            {[
              { name: "xs", shadow: "var(--shadow-xs)" },
              { name: "sm", shadow: "var(--shadow-sm)" },
              { name: "md", shadow: "var(--shadow-md)" },
              { name: "lg", shadow: "var(--shadow-lg)" },
            ].map(s => (
              <div key={s.name} style={{
                height: 100, borderRadius: 18,
                background: "var(--bg-elevated)",
                boxShadow: s.shadow,
                display: "flex", alignItems: "end", padding: 14,
              }}>
                <span className="t-mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>shadow-{s.name}</span>
              </div>
            ))}
          </div>
        </DSSection>

        {/* INPUTS */}
        <DSSection title="Inputs" id="07">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            <input className="input" placeholder="Default"/>
            <input className="input" defaultValue="Andrea Rivera"/>
            <input className="input" defaultValue="hello@" style={{
              borderColor: "var(--brand)", background: "var(--bg-elevated)",
              boxShadow: "0 0 0 4px rgba(255,122,0,0.12)"
            }}/>
          </div>
        </DSSection>

        {/* ICONS */}
        <DSSection title="Iconografía" id="08">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))",
            gap: 8,
          }}>
            {["search","bag","user","heart","star","clock","flame","leaf","check","filter","sparkle","truck","map","credit","wallet","sun","bowl","coffee","salad","pizza","dessert","fish","drink","trending","grid","arrow-right","arrow-up-right","plus","minus","mic","scan"].map(n => (
              <div key={n} style={{
                padding: 16, borderRadius: 14,
                background: "var(--bg-elevated)",
                display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
                boxShadow: "var(--shadow-xs)",
              }}>
                <Icon name={n} size={20}/>
                <span className="t-mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>{n}</span>
              </div>
            ))}
          </div>
        </DSSection>
      </div>
    </section>
  );
}

function DSSection({ title, id, children }) {
  return (
    <div style={{ marginBottom: 56 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginBottom: 22 }}>
        <span className="t-mono" style={{
          fontSize: 11, color: "var(--brand)", letterSpacing: "0.12em",
        }}>{id}</span>
        <h2 className="t-display" style={{ margin: 0, fontSize: 28 }}>{title}</h2>
        <div style={{ flex: 1, height: 1, background: "var(--line)" }}/>
      </div>
      {children}
    </div>
  );
}

window.MenuScreen = MenuScreen;
window.DesignSystem = DesignSystem;
