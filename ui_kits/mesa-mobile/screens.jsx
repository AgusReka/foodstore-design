/* eslint-disable */
/* ============================================================
   Mesa Mobile · Screens
   Shell pattern (every screen):
     <div class="mm-screen mesa-mobile-root">
       <div class="mm-ambient"/>
       [<div class="mm-topbar">…</div>]
       <div class="mm-scroll has-status-pad has-tabbar-pad">…</div>
       [<div class="mm-bottombar">…</div>]
       [<MMTabBar/>]   ← absolutely positioned vs .mm-screen
     </div>
   .mm-screen has height:100% + display:flex column, so absolute
   children (the tabbar) pin to the visible viewport, and the
   .mm-scroll middle takes the remaining height with its own
   scrollbar — sticky bars never run off the end of content.
   ============================================================ */

/* ─────────── HOME ─────────── */
function MMHome() {
  const featured = MM_PRODUCTS[0];
  const cats = MM_CATEGORIES;
  const [activeCat, setActiveCat] = React.useState("all");
  const grid = activeCat === "all" ? MM_PRODUCTS.slice(0, 6) : MM_PRODUCTS.filter(p => p.cat === activeCat).slice(0, 6);

  return (
    <div className="mm-screen mesa-mobile-root">
      <div className="mm-ambient"/>
      <div className="mm-scroll has-status-pad has-tabbar-pad">

        {/* logo + actions row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 20px 4px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>
            <span style={{
              width: 30, height: 30, borderRadius: 10,
              background: "linear-gradient(135deg, #FF9933, #FF7A00)",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 4px 12px rgba(255,122,0,0.4), inset 0 1px 0 rgba(255,255,255,0.5)",
              position: "relative",
            }}>
              <span style={{ position: "absolute", inset: 7, borderRadius: 5, background: "rgba(255,255,255,0.22)" }}/>
              <span style={{ width: 6, height: 6, borderRadius: 999, background: "white", zIndex: 1 }}/>
            </span>
            <span style={{ fontFamily: "var(--ff-display)", fontSize: 19, fontWeight: 600, letterSpacing: "-0.04em" }}>Mesa</span>
          </div>
          <div style={{ display: "inline-flex", gap: 8 }}>
            <MMCircleBtn icon="user"/>
            <MMCircleBtn icon="bag" badge={2}/>
          </div>
        </div>

        {/* greeting */}
        <div style={{ padding: "14px 20px 4px" }}>
          <div className="mm-eyebrow" style={{ color: "var(--ink-3)" }}>Hola, Andrea</div>
          <h1 style={{
            fontFamily: "var(--ff-display)", fontWeight: 600,
            fontSize: 32, lineHeight: 1.04, letterSpacing: "-0.035em",
            margin: "6px 0 0", textWrap: "balance",
          }}>
            Comida en su mejor momento.
          </h1>
        </div>

        {/* search pill */}
        <div style={{ padding: "16px 20px 6px" }}>
          <button style={{
            display: "flex", alignItems: "center", gap: 10, width: "100%",
            height: 46, padding: "0 16px",
            background: "rgba(20,16,12,0.05)", borderRadius: 999,
            color: "var(--ink-3)", fontSize: 14,
          }}>
            <MMIcon name="search" size={16}/>
            <span style={{ flex: 1, textAlign: "left" }}>Buscar comida, chefs…</span>
            <MMIcon name="mic" size={16}/>
          </button>
        </div>

        {/* hero card */}
        <div style={{ padding: "12px 20px 0" }}>
          <div style={{
            position: "relative", borderRadius: 26, overflow: "hidden",
            boxShadow: "var(--shadow-float)", aspectRatio: "1.15 / 1",
          }}>
            <MMFA variant="citrus" style={{ position: "absolute", inset: 0, borderRadius: 26 }}/>
            <div style={{ position: "absolute", top: 14, left: 14, display: "flex", gap: 6 }}>
              <MMBadge kind="dark"><MMIcon name="flame" size={10}/> Top semana</MMBadge>
            </div>
            <div style={{ position: "absolute", top: 14, right: 14 }}>
              <MMCircleBtn icon="heart" glass/>
            </div>
            <div className="mm-glass" style={{
              position: "absolute", left: 12, right: 12, bottom: 12,
              padding: 12, borderRadius: 20,
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <MMFA variant="citrus" style={{ width: 46, height: 46, borderRadius: 13 }}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em" }}>{featured.name}</div>
                <div style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 2, display: "flex", alignItems: "center", gap: 6 }}>
                  <MMIcon name="clock" size={11}/><span className="mm-num">{featured.eta} min</span>
                  <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--ink-4)" }}/>
                  <MMStars value={featured.rating}/>
                </div>
              </div>
              <button style={{
                width: 38, height: 38, borderRadius: 999,
                background: "var(--brand)", color: "white",
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 8px 18px rgba(255,122,0,0.32)",
              }}><MMIcon name="plus" size={17}/></button>
            </div>
          </div>
        </div>

        {/* categories rail */}
        <div style={{ padding: "22px 0 6px" }}>
          <div style={{ padding: "0 20px", marginBottom: 12 }}>
            <div className="mm-eyebrow">Categorías</div>
          </div>
          <div style={{ display: "flex", gap: 9, overflowX: "auto", padding: "2px 20px 4px" }}>
            {cats.map(c => {
              const on = c.id === activeCat;
              return (
                <button key={c.id} onClick={() => setActiveCat(c.id)} style={{
                  display: "inline-flex", alignItems: "center", gap: 8, whiteSpace: "nowrap",
                  height: 42, padding: "0 16px", borderRadius: 999, flexShrink: 0,
                  background: on ? "var(--ink-1)" : "var(--bg-elevated)",
                  color: on ? "white" : "var(--ink-1)",
                  border: on ? "1px solid var(--ink-1)" : "1px solid var(--line)",
                  fontWeight: 500, fontSize: 13.5,
                  boxShadow: on ? "0 8px 20px rgba(20,16,12,0.18)" : "var(--shadow-xs)",
                }}>
                  <MMIcon name={c.icon} size={14}/> {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* section header */}
        <div className="mm-section-h" style={{ marginTop: 22 }}>
          <div>
            <div className="mm-eyebrow">Destacados</div>
            <h2>Lo más pedido hoy.</h2>
          </div>
          <button style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 13, fontWeight: 500 }}>
            Ver todo <MMIcon name="chevron-right" size={13}/>
          </button>
        </div>

        {/* product grid */}
        <div className="mm-stagger" style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: "0 20px",
        }}>
          {grid.map(p => <MMProductCard key={p.id} product={p}/>)}
        </div>

        {/* chef rail */}
        <div className="mm-section-h" style={{ marginTop: 28 }}>
          <div>
            <div className="mm-eyebrow">Cocinas curadas</div>
            <h2>Chefs detrás de Mesa.</h2>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, overflowX: "auto", padding: "0 20px 4px" }}>
          {[
            { n: "Cocina Mesa", s: "Bowls", art: "green" },
            { n: "Forno 612", s: "Pizza napolitana", art: "tomato" },
            { n: "Casa Matcha", s: "Café & bebidas", art: "matcha" },
            { n: "Itamae Daichi", s: "Sushi omakase", art: "berry" },
          ].map(c => (
            <div key={c.n} style={{
              flexShrink: 0, width: 200, padding: 14, borderRadius: 20,
              background: "var(--bg-elevated)", boxShadow: "var(--shadow-sm)",
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <MMFA variant={c.art} style={{ width: 44, height: 44, borderRadius: 13 }}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.n}</div>
                <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>{c.s}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Mesa Plus card */}
        <div style={{ padding: "24px 20px 28px" }}>
          <div style={{
            padding: 22, borderRadius: 24,
            background: "linear-gradient(135deg, #15110C 0%, #2A241D 100%)",
            color: "white", position: "relative", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", right: -40, top: -40,
              width: 200, height: 200, borderRadius: 999,
              background: "radial-gradient(circle, rgba(255,122,0,0.45), transparent 70%)",
            }}/>
            <div style={{ position: "relative" }}>
              <MMBadge style={{ background: "rgba(255,255,255,0.14)", color: "white" }}>
                <MMIcon name="sparkle" size={10}/> Mesa Plus
              </MMBadge>
              <div style={{ fontFamily: "var(--ff-display)", fontSize: 22, fontWeight: 600, lineHeight: 1.15, margin: "12px 0 6px", letterSpacing: "-0.025em", textWrap: "balance" }}>
                Envío ilimitado, café gratis.
              </div>
              <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.7)", margin: "0 0 16px" }}>
                $7.99/mes · cancela cuando quieras.
              </div>
              <button style={{
                height: 42, padding: "0 18px", borderRadius: 999,
                background: "white", color: "var(--ink-1)",
                fontWeight: 600, fontSize: 13.5,
                display: "inline-flex", alignItems: "center", gap: 6,
              }}>
                Probar 30 días gratis <MMIcon name="arrow-right" size={14}/>
              </button>
            </div>
          </div>
        </div>

      </div>
      <MMTabBar active="home"/>
    </div>
  );
}

/* ─────────── PRODUCT CARD ─────────── */
function MMProductCard({ product }) {
  return (
    <article style={{
      background: "var(--bg-elevated)", borderRadius: 20, padding: 10,
      boxShadow: "var(--shadow-sm)", position: "relative",
      display: "flex", flexDirection: "column",
    }}>
      <div style={{ position: "relative", marginBottom: 10 }}>
        <MMFA variant={product.art} style={{ width: "100%", aspectRatio: "1 / 1", borderRadius: 14 }}/>
        {product.tag && (
          <div style={{ position: "absolute", top: 8, left: 8 }}>
            <MMBadge kind={product.tag === "Vegano" ? "leaf" : product.tag === "Premium" ? "dark" : "soft"}>
              {product.tag}
            </MMBadge>
          </div>
        )}
        <button style={{
          position: "absolute", top: 8, right: 8,
          width: 28, height: 28, borderRadius: 999,
          background: "rgba(255,255,255,0.86)",
          backdropFilter: "blur(10px)",
          display: "inline-flex", alignItems: "center", justifyContent: "center",
          color: "var(--ink-2)",
        }}><MMIcon name="heart" size={13}/></button>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 10.5, color: "var(--ink-3)", marginBottom: 3 }}>
        <span>{product.chef}</span>
        <span style={{ width: 2, height: 2, borderRadius: 999, background: "var(--ink-4)" }}/>
        <MMIcon name="clock" size={10}/><span className="mm-num">{product.eta} min</span>
      </div>
      <h3 style={{ margin: 0, fontSize: 13.5, fontWeight: 600, letterSpacing: "-0.01em", lineHeight: 1.2 }}>{product.name}</h3>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
        <div>
          <MMPrice value={product.price} size={15}/>
          <div style={{ fontSize: 10.5, color: "var(--ink-3)", marginTop: 1, display: "flex", alignItems: "center", gap: 3 }}>
            <MMStars value={product.rating} size={10}/>
          </div>
        </div>
        <button style={{
          width: 32, height: 32, borderRadius: 999,
          background: "var(--brand)", color: "white",
          display: "inline-flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 6px 14px rgba(255,122,0,0.32)",
        }}><MMIcon name="plus" size={15}/></button>
      </div>
    </article>
  );
}

/* ─────────── Small top-bar helper (inside .mm-topbar) ─────────── */
function MMNavRow({ left, title, right }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "8px 16px 12px",
    }}>
      <div style={{ width: 44, display: "flex", justifyContent: "flex-start" }}>{left}</div>
      <div style={{ flex: 1, textAlign: "center", fontWeight: 600, fontSize: 16, letterSpacing: "-0.01em" }}>{title}</div>
      <div style={{ width: 44, display: "flex", justifyContent: "flex-end" }}>{right}</div>
    </div>
  );
}

/* ─────────── MENU ─────────── */
function MMMenu() {
  const [active, setActive] = React.useState("bowls");
  const list = MM_PRODUCTS.filter(p => p.cat === active);
  const displayList = list.length ? list : MM_PRODUCTS;
  return (
    <div className="mm-screen mesa-mobile-root">
      <div className="mm-ambient"/>
      <div className="mm-topbar">
        <MMNavRow
          left={<MMCircleBtn icon="chevron-left"/>}
          title="Menú"
          right={<MMCircleBtn icon="filter"/>}
        />
      </div>

      <div className="mm-scroll has-tabbar-pad">
        <div style={{ padding: "12px 20px 4px" }}>
          <div className="mm-eyebrow">Menú</div>
          <h1 style={{
            fontFamily: "var(--ff-display)", fontWeight: 600,
            fontSize: 30, lineHeight: 1.06, letterSpacing: "-0.035em",
            margin: "4px 0 4px",
          }}>Hoy se cocina así.</h1>
          <div style={{ fontSize: 13, color: "var(--ink-3)" }}>
            {displayList.length} platos · entrega en menos de 25 min
          </div>
        </div>

        <div style={{ display: "flex", gap: 9, overflowX: "auto", padding: "16px 20px 2px" }}>
          {MM_CATEGORIES.map(c => {
            const on = c.id === active;
            return (
              <button key={c.id} onClick={() => setActive(c.id)} style={{
                display: "inline-flex", alignItems: "center", gap: 8, whiteSpace: "nowrap",
                height: 40, padding: "0 14px", borderRadius: 999, flexShrink: 0,
                background: on ? "var(--ink-1)" : "var(--bg-elevated)",
                color: on ? "white" : "var(--ink-1)",
                border: on ? "1px solid var(--ink-1)" : "1px solid var(--line)",
                fontWeight: 500, fontSize: 13,
                boxShadow: on ? "0 8px 20px rgba(20,16,12,0.18)" : "var(--shadow-xs)",
              }}>
                <MMIcon name={c.icon} size={13}/> {c.label}
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", gap: 8, overflowX: "auto", padding: "14px 20px 4px" }}>
          <span className="mm-chip" style={{ background: "var(--brand-soft)", color: "var(--brand-ink)" }}>
            <MMIcon name="clock" size={11}/> Bajo 20 min <MMIcon name="check" size={11}/>
          </span>
          <span className="mm-chip"><MMIcon name="leaf" size={11}/> Vegano</span>
          <span className="mm-chip"><MMIcon name="sparkle" size={11}/> Nuevos</span>
          <span className="mm-chip">Sin gluten</span>
        </div>

        <div className="mm-stagger" style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: "16px 20px",
        }}>
          {displayList.map(p => <MMProductCard key={p.id} product={p}/>)}
        </div>

        <div style={{ padding: "4px 20px 8px" }}>
          <div style={{
            padding: 16, borderRadius: 18, background: "var(--surface-warm)",
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <span style={{
              width: 36, height: 36, borderRadius: 999,
              background: "var(--brand)", color: "white",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
            }}><MMIcon name="sparkle" size={16}/></span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13.5, fontWeight: 600 }}>Mesa Plus · 30 días gratis</div>
              <div style={{ fontSize: 11.5, color: "var(--ink-3)" }}>Envío ilimitado, menús de chef privados.</div>
            </div>
            <MMIcon name="chevron-right" size={16}/>
          </div>
        </div>
      </div>
      <MMTabBar active="search"/>
    </div>
  );
}

/* ─────────── DETAIL ─────────── */
function MMDetail() {
  const p = MM_PRODUCTS[0];
  const [size, setSize] = React.useState("M");
  const [qty, setQty] = React.useState(1);

  return (
    <div className="mm-screen mesa-mobile-root">
      <div className="mm-scroll">
        {/* full-bleed hero — extends behind status bar by design */}
        <div style={{ position: "relative", height: 360 }}>
          <MMFA variant={p.art} style={{ position: "absolute", inset: 0, borderRadius: 0 }}/>
          {/* glass buttons sit BELOW the status bar */}
          <div style={{ position: "absolute", top: 54, left: 16, right: 16, display: "flex", justifyContent: "space-between", zIndex: 2 }}>
            <MMCircleBtn icon="chevron-left" glass/>
            <div style={{ display: "flex", gap: 8 }}>
              <MMCircleBtn icon="heart" glass/>
              <MMCircleBtn icon="bag" badge={2} glass/>
            </div>
          </div>
          <div style={{ position: "absolute", left: 20, bottom: 20, display: "flex", gap: 6 }}>
            <MMBadge kind="dark"><MMIcon name="flame" size={10}/> Recién hecho</MMBadge>
            {p.tag && <MMBadge kind="soft">{p.tag}</MMBadge>}
          </div>
        </div>

        {/* sheet */}
        <div style={{
          marginTop: -22, background: "var(--bg)",
          borderTopLeftRadius: 28, borderTopRightRadius: 28,
          padding: "22px 20px 28px", position: "relative", zIndex: 1,
        }}>
          <div style={{ fontSize: 12.5, color: "var(--ink-3)" }}>{p.chef}</div>
          <h1 style={{
            fontFamily: "var(--ff-display)", fontWeight: 600,
            fontSize: 26, lineHeight: 1.1, letterSpacing: "-0.025em",
            margin: "4px 0 12px",
          }}>{p.name}</h1>

          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16, flexWrap: "wrap" }}>
            <MMStars value={p.rating} size={12}/>
            <span style={{ fontSize: 11.5, color: "var(--ink-3)" }}>· {p.reviews} reseñas</span>
            <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--ink-4)" }}/>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11.5, color: "var(--ink-3)" }}>
              <MMIcon name="clock" size={11}/><span className="mm-num">{p.eta} min</span>
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11.5, color: "var(--ink-3)" }}>
              <MMIcon name="flame" size={11}/><span className="mm-num">{p.kcal} kcal</span>
            </span>
          </div>

          <p style={{ fontSize: 14, lineHeight: 1.55, color: "var(--ink-2)", margin: "0 0 22px" }}>
            {p.desc}
          </p>

          <div style={{ marginBottom: 20 }}>
            <div className="mm-eyebrow" style={{ color: "var(--ink-3)", marginBottom: 10 }}>Tamaño</div>
            <div style={{ display: "flex", gap: 8 }}>
              {["S", "M", "L"].map(s => (
                <button key={s} onClick={() => setSize(s)} style={{
                  flex: 1, height: 46, borderRadius: 14,
                  background: size === s ? "var(--ink-1)" : "var(--surface)",
                  color: size === s ? "white" : "var(--ink-1)",
                  fontWeight: 600, fontSize: 14,
                }}>{s}</button>
              ))}
            </div>
          </div>

          <div>
            <div className="mm-eyebrow" style={{ color: "var(--ink-3)", marginBottom: 10 }}>Extras</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <span className="mm-chip" style={{ background: "var(--brand-soft)", color: "var(--brand-ink)" }}>+ Aguacate $1.50 <MMIcon name="check" size={11}/></span>
              <span className="mm-chip">+ Salsa picante</span>
              <span className="mm-chip">+ Doble proteína $3.00</span>
              <span className="mm-chip">Sin gluten</span>
            </div>
          </div>
        </div>
      </div>

      {/* sticky add */}
      <div className="mm-bottombar" style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <MMCounter value={qty} onChange={setQty} min={1}/>
        <button className="mm-btn mm-btn-primary" style={{ flex: 1 }}>
          Añadir · <MMPrice value={p.price * qty} size={14} color="white"/>
        </button>
      </div>
    </div>
  );
}

/* ─────────── CART ─────────── */
function MMCart() {
  const items = [
    { ...MM_PRODUCTS[0], qty: 2 },
    { ...MM_PRODUCTS[1], qty: 1 },
    { ...MM_PRODUCTS[2], qty: 1 },
  ];
  const subtotal = items.reduce((s,i)=>s+i.price*i.qty, 0);
  const delivery = 2.90;
  const service = subtotal * 0.05;
  const total = subtotal + delivery + service;

  return (
    <div className="mm-screen mesa-mobile-root">
      <div className="mm-topbar">
        <MMNavRow
          left={<MMCircleBtn icon="chevron-left"/>}
          title="Tu carrito"
          right={<MMCircleBtn icon="close"/>}
        />
      </div>
      <div className="mm-scroll">
        <div style={{ padding: "8px 16px 12px" }}>
          <div className="mm-eyebrow" style={{ color: "var(--ink-3)" }}>3 platos · 18–22 min</div>
        </div>

        <div style={{ padding: "0 16px" }}>
          {items.map(it => (
            <div key={it.id} style={{
              display: "flex", gap: 12, alignItems: "center",
              padding: 12, marginBottom: 8, borderRadius: 18,
              background: "var(--bg-elevated)", boxShadow: "var(--shadow-xs)",
            }}>
              <MMFA variant={it.art} style={{ width: 56, height: 56, borderRadius: 14, flexShrink: 0 }}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 13.5, letterSpacing: "-0.01em" }}>{it.name}</div>
                <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>{it.chef}</div>
                <div style={{ marginTop: 8 }}>
                  <MMCounter value={it.qty} onChange={()=>{}}/>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <MMPrice value={it.price * it.qty} size={14}/>
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: "14px 16px 0" }}>
          <div style={{
            padding: 14, borderRadius: 16,
            background: "var(--surface-warm)",
            border: "1px dashed var(--line-strong)",
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <span style={{
              width: 32, height: 32, borderRadius: 999,
              background: "var(--brand)", color: "white",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
            }}><MMIcon name="sparkle" size={14}/></span>
            <div style={{ flex: 1, fontSize: 13 }}>
              <div style={{ fontWeight: 600 }}>Te faltan $4.50</div>
              <div style={{ color: "var(--ink-3)", fontSize: 11.5 }}>para envío gratis en este pedido</div>
            </div>
          </div>
        </div>

        <div style={{ padding: "14px 16px 24px" }}>
          <div style={{ padding: 14, borderRadius: 16, background: "var(--bg-elevated)", boxShadow: "var(--shadow-xs)" }}>
            <div className="mm-eyebrow" style={{ color: "var(--ink-3)", marginBottom: 6 }}>Notas para el chef</div>
            <input placeholder="Ej. sin cebolla, sal aparte…" style={{
              width: "100%", height: 40, border: "none", outline: "none",
              background: "transparent", fontSize: 13.5, color: "var(--ink-1)",
            }}/>
          </div>
        </div>
      </div>

      <div className="mm-bottombar">
        <SmallRow label="Subtotal" value={subtotal}/>
        <SmallRow label="Envío" value={delivery}/>
        <SmallRow label="Servicio (5%)" value={service}/>
        <div style={{ height: 1, background: "var(--line)", margin: "10px 0" }}/>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ fontSize: 14, fontWeight: 600 }}>Total</span>
          <MMPrice value={total} size={20}/>
        </div>
        <button className="mm-btn mm-btn-primary" style={{ width: "100%" }}>
          Ir al checkout <MMIcon name="arrow-right" size={15}/>
        </button>
      </div>
    </div>
  );
}

const SmallRow = ({ label, value }) => (
  <div style={{ display: "flex", justifyContent: "space-between", padding: "3px 0", fontSize: 13 }}>
    <span style={{ color: "var(--ink-2)" }}>{label}</span>
    <span className="mm-num" style={{ fontWeight: 500 }}>${value.toFixed(2)}</span>
  </div>
);

/* ─────────── CHECKOUT ─────────── */
function MMCheckout() {
  const [pay, setPay] = React.useState("apple");
  const [tip, setTip] = React.useState(10);
  const [delivery, setDelivery] = React.useState("standard");

  const subtotal = 38.40;
  const deliveryFee = delivery === "express" ? 4.90 : 2.90;
  const service = subtotal * 0.05;
  const tipAmt = subtotal * (tip/100);
  const total = subtotal + deliveryFee + service + tipAmt;

  return (
    <div className="mm-screen mesa-mobile-root">
      <div className="mm-topbar">
        <MMNavRow
          left={<MMCircleBtn icon="chevron-left"/>}
          title="Checkout"
          right={<span className="mm-num" style={{ fontSize: 12, color: "var(--ink-3)", padding: "0 6px" }}>2 de 3</span>}
        />
        <div style={{ display: "flex", gap: 6, padding: "0 20px 12px" }}>
          {[0,1,2].map(i => (
            <div key={i} style={{ flex: 1, height: 3, borderRadius: 999, background: i <= 1 ? "var(--brand)" : "var(--line)" }}/>
          ))}
        </div>
      </div>

      <div className="mm-scroll">
        <div style={{ padding: "12px 16px 24px" }}>

          <div style={{
            padding: 16, borderRadius: 18, background: "var(--bg-elevated)",
            boxShadow: "var(--shadow-xs)", marginBottom: 12,
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <span style={{
              width: 32, height: 32, borderRadius: 10,
              background: "rgba(94,138,58,0.14)", color: "#3D5E22",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
            }}><MMIcon name="check" size={15}/></span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 500, fontSize: 13.5 }}>Entrega estándar · 18–22 min</div>
              <div style={{ fontSize: 11.5, color: "var(--ink-3)" }}>Av. Reforma 222, Piso 8 · CDMX</div>
            </div>
            <span style={{ fontSize: 12, color: "var(--brand)", fontWeight: 600 }}>Editar</span>
          </div>

          <div style={{
            padding: 16, borderRadius: 18, background: "var(--bg-elevated)",
            boxShadow: "var(--shadow-sm)", marginBottom: 12,
          }}>
            <div className="mm-eyebrow" style={{ color: "var(--ink-3)", marginBottom: 10 }}>Velocidad</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[
                { id: "standard", t: "Estándar", e: "18–22 min", p: "$2.90", i: "truck" },
                { id: "express",  t: "Express", e: "10–14 min", p: "$4.90", i: "flame" },
              ].map(o => {
                const on = delivery === o.id;
                return (
                  <button key={o.id} onClick={() => setDelivery(o.id)} style={{
                    padding: 12, borderRadius: 14, textAlign: "left",
                    background: on ? "var(--brand-soft)" : "var(--surface)",
                    border: "2px solid " + (on ? "var(--brand)" : "transparent"),
                    display: "flex", flexDirection: "column", gap: 6,
                  }}>
                    <span style={{
                      width: 28, height: 28, borderRadius: 9,
                      background: on ? "var(--brand)" : "var(--bg-elevated)",
                      color: on ? "white" : "var(--ink-1)",
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                    }}><MMIcon name={o.i} size={14}/></span>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{o.t}</div>
                    <div style={{ fontSize: 11, color: "var(--ink-3)" }} className="mm-num">{o.e} · {o.p}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{
            padding: 16, borderRadius: 18, background: "var(--bg-elevated)",
            boxShadow: "var(--shadow-sm)", marginBottom: 12,
          }}>
            <div className="mm-eyebrow" style={{ color: "var(--ink-3)", marginBottom: 10 }}>Pago</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { id: "apple", t: "Apple Pay", d: "Touch ID", i: "apple-pay" },
                { id: "card",  t: "Visa", d: "•• 4421", i: "wallet" },
                { id: "cash",  t: "Efectivo", d: "Contra entrega", i: "wallet" },
              ].map(o => {
                const on = pay === o.id;
                return (
                  <button key={o.id} onClick={() => setPay(o.id)} style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: 12, borderRadius: 14, textAlign: "left",
                    background: on ? "var(--ink-1)" : "var(--surface)",
                    color: on ? "white" : "var(--ink-1)",
                    border: "2px solid " + (on ? "var(--ink-1)" : "transparent"),
                  }}>
                    <span style={{
                      width: 32, height: 32, borderRadius: 10,
                      background: on ? "rgba(255,255,255,0.12)" : "var(--bg-elevated)",
                      color: on ? "white" : "var(--ink-1)",
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                    }}><MMIcon name={o.i} size={16}/></span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 13.5 }}>{o.t}</div>
                      <div style={{ fontSize: 11.5, opacity: 0.7 }}>{o.d}</div>
                    </div>
                    {on && <MMIcon name="check" size={16}/>}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{
            padding: 16, borderRadius: 18, background: "var(--bg-elevated)",
            boxShadow: "var(--shadow-sm)",
          }}>
            <div className="mm-eyebrow" style={{ color: "var(--ink-3)", marginBottom: 10 }}>Propina al rider</div>
            <div style={{ display: "flex", gap: 6 }}>
              {[0,5,10,15,20].map(t => (
                <button key={t} onClick={() => setTip(t)} className="mm-num" style={{
                  flex: 1, height: 40, borderRadius: 12,
                  background: tip === t ? "var(--ink-1)" : "var(--surface)",
                  color: tip === t ? "white" : "var(--ink-1)",
                  fontWeight: 600, fontSize: 13,
                }}>{t}%</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mm-bottombar">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 600 }}>Total</span>
          <MMPrice value={total} size={20}/>
        </div>
        <button className="mm-btn mm-btn-primary" style={{ width: "100%" }}>
          Confirmar pedido
        </button>
      </div>
    </div>
  );
}

/* ─────────── TRACKER ─────────── */
function MMTracker() {
  return (
    <div className="mm-screen mesa-mobile-root">
      <div className="mm-ambient"/>
      <div className="mm-topbar">
        <MMNavRow
          left={<MMCircleBtn icon="chevron-left"/>}
          title="En camino"
          right={<MMCircleBtn icon="map"/>}
        />
      </div>

      <div className="mm-scroll has-tabbar-pad">
        <div style={{ padding: "12px 16px 0" }}>
          <div style={{
            padding: 20, borderRadius: 26,
            background: "linear-gradient(135deg, #FFF6E9 0%, #FFE6CC 100%)",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", right: -40, top: -40,
              width: 200, height: 200, borderRadius: 999,
              background: "radial-gradient(circle, rgba(255,122,0,0.22), transparent 70%)",
            }}/>
            <div style={{ position: "relative" }}>
              <MMBadge kind="brand">
                <span style={{ width: 6, height: 6, borderRadius: 999, background: "white" }}/>
                En camino
              </MMBadge>
              <div style={{
                fontFamily: "var(--ff-display)", fontWeight: 600,
                fontSize: 24, lineHeight: 1.1, letterSpacing: "-0.025em",
                margin: "12px 0 6px", textWrap: "balance",
              }}>
                Llega en <span className="mm-num" style={{ color: "var(--brand)" }}>14</span> min
              </div>
              <div style={{ fontSize: 12.5, color: "var(--ink-2)", marginBottom: 18 }}>
                Pedido #M-2841 · Bowl Tiger Mango + 2 más
              </div>

              <div style={{ display: "flex", alignItems: "center", marginBottom: 4 }}>
                {["Confirmado","Cocinando","En camino","Entregado"].map((s,i) => (
                  <React.Fragment key={s}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, minWidth: 0 }}>
                      <span style={{
                        width: 26, height: 26, borderRadius: 999,
                        background: i <= 2 ? "var(--brand)" : "rgba(255,255,255,0.6)",
                        color: i <= 2 ? "white" : "var(--ink-3)",
                        boxShadow: i === 2 ? "0 0 0 5px rgba(255,122,0,0.2)" : "none",
                        display: "inline-flex", alignItems: "center", justifyContent: "center",
                      }}>
                        {i < 2 ? <MMIcon name="check" size={13}/> : i === 2 ? <MMIcon name="truck" size={12}/> : <MMIcon name="bag" size={12}/>}
                      </span>
                      <span style={{ fontSize: 9.5, color: i <= 2 ? "var(--ink-1)" : "var(--ink-3)", fontWeight: i === 2 ? 600 : 500, whiteSpace: "nowrap" }}>{s}</span>
                    </div>
                    {i < 3 && <div style={{ flex: 1, height: 2, background: i < 2 ? "var(--brand)" : "rgba(255,255,255,0.6)", margin: "0 4px 16px" }}/>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ padding: "14px 16px 0" }}>
          <div style={{
            padding: 16, borderRadius: 22,
            background: "var(--bg-elevated)", boxShadow: "var(--shadow-sm)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 999,
                background: "linear-gradient(135deg, #FF9933, #E66B00)",
                color: "white", fontWeight: 600,
                display: "inline-flex", alignItems: "center", justifyContent: "center",
              }}>DM</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14.5 }}>Diego Morales</div>
                <div style={{ fontSize: 11.5, color: "var(--ink-3)", display: "flex", alignItems: "center", gap: 4 }}>
                  <MMStars value={4.9}/> · Bici eléctrica
                </div>
              </div>
              <button style={{
                width: 38, height: 38, borderRadius: 999, background: "var(--ink-1)", color: "white",
                display: "inline-flex", alignItems: "center", justifyContent: "center",
              }}><MMIcon name="user" size={16}/></button>
            </div>

            <div style={{
              aspectRatio: "16 / 10", borderRadius: 14,
              background: "linear-gradient(135deg, #F7F2EA 0%, #FFE9D5 100%)",
              position: "relative", overflow: "hidden",
            }}>
              <svg viewBox="0 0 200 110" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
                <path d="M0 80 Q 60 70 100 50 T 200 30" fill="none" stroke="rgba(20,16,12,0.08)" strokeWidth="2"/>
                <path d="M0 60 Q 50 50 100 40 T 200 50" fill="none" stroke="rgba(20,16,12,0.08)" strokeWidth="2"/>
                <path d="M30 0 L 30 110" stroke="rgba(20,16,12,0.05)" strokeWidth="1"/>
                <path d="M120 0 L 120 110" stroke="rgba(20,16,12,0.05)" strokeWidth="1"/>
                <path d="M20 90 Q 80 60 120 50 T 180 20" fill="none" stroke="var(--brand)" strokeWidth="2.5" strokeDasharray="4 3"/>
                <circle cx="100" cy="58" r="6" fill="var(--brand)"/>
                <circle cx="100" cy="58" r="10" fill="var(--brand)" opacity="0.25"/>
                <circle cx="180" cy="20" r="5" fill="var(--ink-1)"/>
              </svg>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontSize: 12 }}>
              <span style={{ color: "var(--ink-3)" }}>Distancia · <span className="mm-num" style={{ color: "var(--ink-1)", fontWeight: 600 }}>2.4 km</span></span>
              <span style={{ color: "var(--ink-3)" }}>ETA · <span className="mm-num" style={{ color: "var(--ink-1)", fontWeight: 600 }}>14 min</span></span>
            </div>
          </div>
        </div>

        <div style={{ padding: "12px 16px 0" }}>
          <div style={{
            padding: 14, borderRadius: 16, background: "var(--surface-warm)",
            display: "flex", alignItems: "center", gap: 10,
            fontSize: 12.5, color: "var(--ink-2)",
          }}>
            <MMIcon name="leaf" size={14}/>
            <span>Tu pedido evita <span className="mm-num" style={{ fontWeight: 600 }}>0.4 kg</span> de CO₂ vs delivery tradicional.</span>
          </div>
        </div>

        <div style={{ padding: "16px", display: "flex", gap: 10 }}>
          <button className="mm-btn mm-btn-dark" style={{ flex: 1 }}>
            <MMIcon name="map" size={15}/> Ver mapa
          </button>
          <button className="mm-btn mm-btn-ghost" style={{ flex: 1 }}>
            Contactar rider
          </button>
        </div>
      </div>
      <MMTabBar active="user"/>
    </div>
  );
}

Object.assign(window, { MMHome, MMMenu, MMDetail, MMCart, MMCheckout, MMTracker, MMProductCard, MMNavRow });
