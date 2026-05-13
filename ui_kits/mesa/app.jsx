/* eslint-disable */
const { useState: useStateApp, useEffect: useEffectApp, useCallback: useCallbackApp } = React;

/* ============================================================
   TOASTS
   ============================================================ */
function Toast({ toast, onClose }) {
  useEffectApp(() => {
    if (!toast) return;
    const t = setTimeout(onClose, 2400);
    return () => clearTimeout(t);
  }, [toast]);
  if (!toast) return null;
  return (
    <div style={{
      position: "fixed", bottom: 24, left: "50%",
      transform: "translateX(-50%)", zIndex: 250,
      padding: "12px 18px 12px 12px",
      background: "var(--ink-1)", color: "white",
      borderRadius: 999,
      display: "inline-flex", alignItems: "center", gap: 12,
      boxShadow: "0 18px 50px rgba(20,16,12,0.32)",
      animation: "float-up 320ms var(--ease-spring)",
    }}>
      <span style={{
        width: 30, height: 30, borderRadius: 999,
        background: "var(--brand)",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
      }}>
        <Icon name="check" size={14}/>
      </span>
      <span style={{ fontSize: 14 }}>{toast}</span>
    </div>
  );
}

/* ============================================================
   HOME SCREEN — composes hero + categories + grid + chefs
   ============================================================ */
function HomeScreen({ go, onAdd, onOpen }) {
  const [cat, setCat] = useStateApp("all");
  const list = cat === "all" ? PRODUCTS.slice(0, 8) : PRODUCTS.filter(p => p.cat === cat).slice(0, 8);

  return (
    <>
      <Hero go={go} onAdd={onAdd}/>

      {/* Marquee strip */}
      <section style={{
        padding: "12px 0",
        borderTop: "1px solid var(--line)",
        borderBottom: "1px solid var(--line)",
        background: "rgba(255,253,250,0.6)",
        overflow: "hidden",
      }}>
        <div style={{
          display: "flex", gap: 56,
          fontFamily: "var(--ff-mono)", fontSize: 12,
          letterSpacing: "0.12em", textTransform: "uppercase",
          color: "var(--ink-2)",
          whiteSpace: "nowrap",
        }}>
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} style={{ display: "flex", gap: 56, animation: "marquee 35s linear infinite" }}>
              {["Recién hecho", "Entrega 18 min", "Sin comisiones ocultas", "Chefs locales", "Empaque compostable", "Mesa Plus · 30 días gratis", "Pago con Apple Pay"].map(t => (
                <span key={t} style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
                  <Icon name="spark-dot" size={6}/> {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </section>

      <CategoryRail active={cat} onChange={setCat}/>

      <section style={{ padding: "12px 0 30px" }}>
        <div className="container">
          <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", marginBottom: 24 }}>
            <div>
              <div className="section-eyebrow">Destacados</div>
              <h2 className="t-display" style={{ margin: "8px 0 0", fontSize: "clamp(28px, 3.4vw, 44px)" }}>
                Lo más pedido hoy.
              </h2>
            </div>
            <button onClick={() => go("menu")} style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              fontSize: 14, fontWeight: 500,
            }}>
              Ver menú completo <Icon name="arrow-right" size={14}/>
            </button>
          </div>
          <ProductGrid products={list} onAdd={onAdd} onOpen={onOpen}/>
        </div>
      </section>

      {/* Feature row — three pillars */}
      <section style={{ padding: "60px 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            <Pillar
              icon="flame" tone="brand"
              eyebrow="01 · Recién hecho"
              title="Cocinas que abren cuando pides."
              body="Cada plato se prepara desde cero al recibir tu pedido. Nada de buffets, nada de comida esperando."
            />
            <Pillar
              icon="truck" tone="leaf"
              eyebrow="02 · Entrega"
              title="18 minutos promedio."
              body="Riders en bici eléctrica con cajas térmicas inteligentes. Tu pizza llega a 68°C."
            />
            <Pillar
              icon="leaf" tone="yellow"
              eyebrow="03 · Empaque"
              title="100% compostable."
              body="Empaques de bagazo de caña y fibras vegetales. Cero plástico de un solo uso."
            />
          </div>
        </div>
      </section>

      <ChefsRail/>

      {/* Big CTA */}
      <section style={{ padding: "40px 0 100px" }}>
        <div className="container">
          <div style={{
            position: "relative", overflow: "hidden",
            padding: "60px 56px",
            borderRadius: 36,
            background: "linear-gradient(135deg, #FF8A1F 0%, #FF5E00 50%, #E63946 100%)",
            color: "white",
            display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 28, alignItems: "center",
          }}>
            {/* decorative shapes */}
            <div style={{
              position: "absolute", right: "-6%", bottom: "-30%",
              width: 360, height: 360, borderRadius: 999,
              background: "radial-gradient(circle, rgba(255,201,58,0.6), transparent 70%)",
            }}/>
            <div style={{
              position: "absolute", left: "55%", top: "-30%",
              width: 240, height: 240, borderRadius: 999,
              background: "radial-gradient(circle, rgba(255,255,255,0.25), transparent 70%)",
            }}/>
            <div style={{ position: "relative" }}>
              <div style={{
                fontFamily: "var(--ff-mono)", fontSize: 11,
                letterSpacing: "0.16em", textTransform: "uppercase",
                color: "rgba(255,255,255,0.8)",
                marginBottom: 18,
              }}>App Mesa · iOS & Android</div>
              <h2 className="t-display" style={{ fontSize: "clamp(36px, 4.8vw, 64px)", margin: "0 0 18px", textWrap: "balance" }}>
                La cocina más cercana, en tu bolsillo.
              </h2>
              <p style={{ fontSize: 17, opacity: 0.92, margin: "0 0 28px", maxWidth: 520 }}>
                Reordena en un toque. Sigue a tu rider en vivo. Recibe los menús del día antes que nadie.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button style={{
                  display: "inline-flex", alignItems: "center", gap: 10,
                  padding: "0 22px", height: 52, borderRadius: 999,
                  background: "var(--ink-1)", color: "white", fontWeight: 600, fontSize: 14.5,
                }}>
                  <span style={{ fontSize: 20 }}></span>
                  Descargar para iOS
                </button>
                <button style={{
                  padding: "0 22px", height: 52, borderRadius: 999,
                  background: "rgba(255,255,255,0.18)", color: "white",
                  border: "1px solid rgba(255,255,255,0.3)",
                  fontWeight: 600, fontSize: 14.5,
                  backdropFilter: "blur(10px)",
                }}>
                  Google Play
                </button>
              </div>
            </div>

            {/* phone mock */}
            <div style={{
              position: "relative", aspectRatio: "9 / 14",
              maxHeight: 460, justifySelf: "end",
              borderRadius: 40,
              background: "rgba(20,16,12,0.85)",
              padding: 8, boxShadow: "0 40px 80px rgba(20,16,12,0.4)",
              transform: "rotate(3deg) translateY(-10px)",
            }}>
              <div style={{
                width: "100%", height: "100%", borderRadius: 32,
                background: "var(--bg)", overflow: "hidden",
                display: "flex", flexDirection: "column",
                padding: "14px 12px",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, fontSize: 11, fontWeight: 600 }}>
                  <span className="num">9:41</span>
                  <span style={{ display: "flex", gap: 4 }}>
                    <span style={{ width: 14, height: 8, borderRadius: 2, background: "var(--ink-1)" }}/>
                  </span>
                </div>
                <div style={{ fontSize: 10, color: "var(--ink-3)", fontFamily: "var(--ff-mono)", letterSpacing: "0.06em" }}>HOLA, ANDREA</div>
                <div className="t-display" style={{ fontSize: 22, fontWeight: 600, marginBottom: 10 }}>¿Qué cocinamos?</div>
                <div style={{ height: 32, background: "var(--surface)", borderRadius: 999, display: "flex", alignItems: "center", padding: "0 12px", gap: 6, fontSize: 11, color: "var(--ink-3)" }}>
                  <Icon name="search" size={11}/> Buscar…
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12, flex: 1 }}>
                  {PRODUCTS.slice(0, 4).map(p => (
                    <div key={p.id} style={{ background: "var(--bg-elevated)", borderRadius: 14, padding: 8, boxShadow: "var(--shadow-xs)" }}>
                      <FoodArt variant={p.art} style={{ aspectRatio: "1 / 1", borderRadius: 10, marginBottom: 6 }}/>
                      <div style={{ fontSize: 9, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</div>
                      <div style={{ fontSize: 8, color: "var(--brand)", fontWeight: 700, marginTop: 2 }} className="num">${p.price.toFixed(2)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer/>
    </>
  );
}

function Pillar({ eyebrow, title, body, icon, tone }) {
  const toneMap = {
    brand: { bg: "var(--brand-soft)", color: "var(--brand)" },
    leaf: { bg: "rgba(94,138,58,0.14)", color: "#3D5E22" },
    yellow: { bg: "rgba(255,201,58,0.22)", color: "#7A5500" },
  };
  return (
    <div style={{
      padding: 28, borderRadius: 28,
      background: "var(--bg-elevated)",
      boxShadow: "var(--shadow-sm)",
      transition: "all 320ms var(--ease-out)",
    }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "var(--shadow-sm)"; }}
    >
      <div style={{
        width: 48, height: 48, borderRadius: 16,
        background: toneMap[tone].bg, color: toneMap[tone].color,
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        marginBottom: 22,
      }}>
        <Icon name={icon} size={22}/>
      </div>
      <div style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.12em", marginBottom: 8 }}>
        {eyebrow}
      </div>
      <h3 className="t-display" style={{ margin: "0 0 10px", fontSize: 24, textWrap: "balance" }}>{title}</h3>
      <p style={{ fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.55, margin: 0 }}>{body}</p>
    </div>
  );
}

function Footer() {
  const cols = [
    { title: "Mesa", links: ["Cocinas", "Chefs", "Mesa Plus", "Sostenibilidad"] },
    { title: "Servicio", links: ["Soporte", "Estado", "FAQ", "Contacto"] },
    { title: "Empresa", links: ["Acerca", "Carreras", "Prensa", "Inversores"] },
  ];
  return (
    <footer style={{
      padding: "60px 0 40px",
      borderTop: "1px solid var(--line)",
      background: "rgba(255,253,250,0.4)",
    }}>
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "1.4fr repeat(3, 1fr)",
          gap: 40,
          marginBottom: 48,
        }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
              <span style={{
                width: 32, height: 32, borderRadius: 10,
                background: "linear-gradient(135deg, #FF9933, #FF7A00)",
              }}/>
              <span className="t-display" style={{ fontSize: 22, fontWeight: 600 }}>Mesa</span>
            </div>
            <p style={{ fontSize: 14, color: "var(--ink-2)", maxWidth: 320, margin: 0, lineHeight: 1.5 }}>
              Una colección de cocinas independientes, entregadas mientras siguen perfectas.
            </p>
          </div>
          {cols.map(c => (
            <div key={c.title}>
              <div style={{ fontSize: 11, fontFamily: "var(--ff-mono)", color: "var(--ink-3)",
                letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 14 }}>{c.title}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {c.links.map(l => (
                  <a key={l} href="#" style={{ fontSize: 14, color: "var(--ink-2)" }}>{l}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="divider"/>
        <div style={{
          display: "flex", justifyContent: "space-between",
          paddingTop: 22, fontSize: 12.5, color: "var(--ink-3)", flexWrap: "wrap", gap: 12,
        }}>
          <div>© 2026 Mesa Kitchens · Hecho con calma en CDMX.</div>
          <div style={{ display: "flex", gap: 20 }}>
            <a href="#">Privacidad</a>
            <a href="#">Términos</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   MAIN APP
   ============================================================ */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "brandColor": "#FF7A00",
  "density": "comfy",
  "showHeroVisual": true
}/*EDITMODE-END*/;

function App() {
  const [screen, setScreen] = useStateApp("home");
  const [items, setItems] = useStateApp([]);
  const [cartOpen, setCartOpen] = useStateApp(false);
  const [searchOpen, setSearchOpen] = useStateApp(false);
  const [modalProduct, setModalProduct] = useStateApp(null);
  const [toast, setToast] = useStateApp(null);
  const [t, setTweak] = window.useTweaks(TWEAK_DEFAULTS);

  useEffectApp(() => {
    document.documentElement.style.setProperty("--brand", t.brandColor);
    // derive hover/press from brand
    document.documentElement.style.setProperty("--brand-hover", t.brandColor);
  }, [t.brandColor]);

  const addItem = useCallbackApp((p) => {
    const qty = p.qty || 1;
    setItems((cur) => {
      const exist = cur.find(i => i.id === p.id);
      if (exist) return cur.map(i => i.id === p.id ? { ...i, qty: i.qty + qty } : i);
      return [...cur, { ...p, qty }];
    });
    setToast(`${p.name} añadido al carrito`);
  }, []);

  const cartCount = items.reduce((s, i) => s + i.qty, 0);

  useEffectApp(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="ambient"/>
      <div className="app">
        <Navbar
          screen={screen}
          setScreen={setScreen}
          cartCount={cartCount}
          openCart={() => setCartOpen(true)}
          openSearch={() => setSearchOpen(true)}
        />

        <div data-screen-label={`Screen · ${screen}`}>
          {screen === "home" && (
            <HomeScreen go={setScreen} onAdd={addItem} onOpen={setModalProduct}/>
          )}
          {screen === "menu" && (
            <MenuScreen onAdd={addItem} onOpen={setModalProduct}/>
          )}
          {screen === "checkout" && (
            <CheckoutScreen items={items} go={setScreen} onPlace={() => { setScreen("dashboard"); setToast("Pedido confirmado · llega en 18 min"); }}/>
          )}
          {screen === "dashboard" && (
            <Dashboard go={setScreen} onReorder={() => { setScreen("menu"); }}/>
          )}
          {screen === "account" && (
            <AccountHub go={setScreen}/>
          )}
          {screen === "addresses" && (
            <AddressesScreen go={setScreen}/>
          )}
          {screen === "orders" && (
            <OrdersScreen go={setScreen}/>
          )}
          {screen === "system" && (
            <DesignSystem/>
          )}
        </div>

        <CartDrawer
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          items={items}
          setItems={setItems}
          onCheckout={() => { setCartOpen(false); setScreen("checkout"); }}
        />

        <ProductModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
          onAdd={addItem}
        />

        <SearchPalette
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelect={(p) => setModalProduct(p)}
        />

        <Toast toast={toast} onClose={() => setToast(null)}/>

        {/* Tweaks Panel */}
        {window.TweaksPanel && (
          <window.TweaksPanel title="Tweaks">
            <window.TweakSection label="Marca"/>
            <window.TweakColor
              label="Color principal"
              value={t.brandColor}
              onChange={(v) => setTweak("brandColor", v)}
              options={["#FF7A00", "#E63946", "#FFC93A", "#5E8A3A", "#2A6FDB"]}
            />
            <window.TweakSection label="Layout"/>
            <window.TweakRadio
              label="Densidad"
              value={t.density}
              onChange={(v) => setTweak("density", v)}
              options={["comfy", "compact"]}
            />
            <window.TweakToggle
              label="Imagen de hero"
              value={t.showHeroVisual}
              onChange={(v) => setTweak("showHeroVisual", v)}
            />
            <window.TweakSection label="Navegación rápida"/>
            <window.TweakButton label="→ Landing" onClick={() => setScreen("home")}/>
            <window.TweakButton label="→ Menú" onClick={() => setScreen("menu")}/>
            <window.TweakButton label="→ Carrito demo" onClick={() => { addItem(PRODUCTS[0]); addItem(PRODUCTS[1]); setCartOpen(true); }}/>
            <window.TweakButton label="→ Checkout" onClick={() => setScreen("checkout")}/>
            <window.TweakButton label="→ Dashboard" onClick={() => setScreen("dashboard")}/>
            <window.TweakButton label="→ Mi cuenta" onClick={() => setScreen("account")}/>
            <window.TweakButton label="→ Direcciones" onClick={() => setScreen("addresses")}/>
            <window.TweakButton label="→ Pedidos" onClick={() => setScreen("orders")}/>
            <window.TweakButton label="→ Design System" onClick={() => setScreen("system")}/>
          </window.TweaksPanel>
        )}
      </div>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
