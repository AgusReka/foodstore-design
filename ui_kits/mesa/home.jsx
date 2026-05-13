/* eslint-disable */
const { useState: useStateHome, useEffect: useEffectHome, useMemo: useMemoHome } = React;

/* ============================================================
   HERO — featured food, animated
   ============================================================ */
function Hero({ go, onAdd }) {
  return (
    <section style={{ position: "relative", padding: "140px 0 60px" }}>
      <div className="container" style={{
        display: "grid",
        gridTemplateColumns: "1.05fr 0.95fr",
        gap: 60, alignItems: "center",
      }}>
        <div className="stagger">
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "6px 12px 6px 8px", borderRadius: 999,
              background: "var(--bg-elevated)",
              border: "1px solid var(--line)",
              boxShadow: "var(--shadow-xs)",
              fontSize: 13,
            }}>
              <span style={{
                width: 22, height: 22, borderRadius: 999,
                background: "var(--brand)", color: "white",
                display: "inline-flex", alignItems: "center", justifyContent: "center",
              }}>
                <Icon name="sparkle" size={12}/>
              </span>
              <span style={{ fontWeight: 500 }}>Otoño 2026 · Nueva temporada</span>
            </span>
          </div>

          <h1 className="t-display" style={{
            fontSize: "clamp(48px, 6.4vw, 92px)",
            margin: "0 0 24px",
            color: "var(--ink-1)",
          }}>
            Comida que llega<br/>
            <span style={{ position: "relative", display: "inline-block" }}>
              <span style={{
                background: "linear-gradient(135deg, #FF9933 0%, #FF5E00 100%)",
                WebkitBackgroundClip: "text", backgroundClip: "text",
                color: "transparent",
              }}>en su mejor momento.</span>
              <svg viewBox="0 0 400 14" preserveAspectRatio="none" style={{
                position: "absolute", left: 0, right: 0, bottom: -6,
                width: "100%", height: 12,
              }}>
                <path d="M2 10 Q 100 2, 200 8 T 398 8" fill="none" stroke="var(--warm-yellow)" strokeWidth="3" strokeLinecap="round" opacity="0.7"/>
              </svg>
            </span>
          </h1>

          <p style={{
            fontSize: 19, color: "var(--ink-2)",
            margin: "0 0 36px", maxWidth: 520, lineHeight: 1.45,
            letterSpacing: "-0.005em",
          }}>
            Una curaduría de cocinas independientes, preparadas al momento y entregadas
            mientras siguen perfectas. Sin apps lentas. Sin menús infinitos.
          </p>

          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 40, flexWrap: "wrap" }}>
            <button className="btn btn-primary btn-lg" onClick={() => go("menu")}>
              Pedir ahora
              <Icon name="arrow-right" size={16}/>
            </button>
            <button className="btn btn-glass btn-lg">
              <Icon name="map" size={16}/>
              Cómo funciona
            </button>
          </div>

          {/* trust strip */}
          <div style={{ display: "flex", gap: 28, alignItems: "center", flexWrap: "wrap" }}>
            <Stat n="18 min" label="entrega promedio" />
            <Divider />
            <Stat n="4.9" label="rating App Store" star />
            <Divider />
            <Stat n="42" label="cocinas curadas" />
          </div>
        </div>

        <HeroVisual onAdd={onAdd} />
      </div>
    </section>
  );
}

const Divider = () => <span style={{ width: 1, height: 28, background: "var(--line)" }}/>;
const Stat = ({ n, label, star }) => (
  <div>
    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
      {star && <span style={{ color: "var(--warm-yellow)" }}><Icon name="star" size={14}/></span>}
      <span className="t-display num" style={{ fontSize: 22, fontWeight: 600 }}>{n}</span>
    </div>
    <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2, letterSpacing: "-0.005em" }}>{label}</div>
  </div>
);

function HeroVisual({ onAdd }) {
  const [hover, setHover] = useStateHome(false);
  const featured = PRODUCTS[0];
  return (
    <div style={{ position: "relative", aspectRatio: "1 / 1.05" }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* big card */}
      <div style={{
        position: "absolute", inset: "4% 6% 12% 4%",
        borderRadius: 36,
        boxShadow: hover ? "0 50px 100px -20px rgba(255,122,0,0.32), 0 20px 40px rgba(20,16,12,0.12)" : "var(--shadow-float)",
        transition: "all 480ms var(--ease-out)",
        transform: hover ? "translateY(-6px) rotate(-1deg)" : "rotate(-2deg)",
        overflow: "hidden",
      }}>
        <FoodArt variant="citrus" label="HERO · BOWL TIGER MANGO" style={{ width: "100%", height: "100%" }}/>
        {/* badge top right */}
        <div style={{
          position: "absolute", top: 20, right: 20,
          display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end",
        }}>
          <Badge kind="dark">
            <Icon name="flame" size={11}/> Top semana
          </Badge>
        </div>
      </div>

      {/* floating product chip */}
      <div className="glass" style={{
        position: "absolute", left: "8%", bottom: "8%",
        padding: 14, borderRadius: 24,
        display: "flex", alignItems: "center", gap: 14,
        animation: "float-up 0.9s var(--ease-spring) 0.4s backwards",
        transform: hover ? "translateY(-4px)" : "none",
        transition: "transform 380ms var(--ease-out)",
        maxWidth: 320,
      }}>
        <FoodArt variant="citrus" style={{ width: 56, height: 56, borderRadius: 16 }}/>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>{featured.name}</div>
          <div style={{ fontSize: 12, color: "var(--ink-3)", display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
            <Icon name="clock" size={11}/> {featured.eta} min · <Stars value={featured.rating}/>
          </div>
        </div>
        <button onClick={() => onAdd(featured)} className="btn btn-primary btn-sm" style={{ padding: "0 12px", height: 34 }}>
          <Icon name="plus" size={14}/>
        </button>
      </div>

      {/* floating delivery chip */}
      <div className="glass" style={{
        position: "absolute", right: "-2%", top: "16%",
        padding: "12px 16px", borderRadius: 20,
        display: "flex", alignItems: "center", gap: 12,
        animation: "float-up 0.9s var(--ease-spring) 0.6s backwards",
      }}>
        <span style={{
          width: 38, height: 38, borderRadius: 999,
          background: "var(--leaf)", color: "white",
          display: "inline-flex", alignItems: "center", justifyContent: "center",
        }}>
          <Icon name="truck" size={18}/>
        </span>
        <div>
          <div style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: "-0.005em" }}>Tu pedido llega</div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>en <span className="num">14</span> min</div>
        </div>
      </div>

      {/* small decoration */}
      <div style={{
        position: "absolute", left: "-6%", top: "8%",
        width: 64, height: 64, borderRadius: 999,
        background: "var(--warm-yellow)",
        opacity: 0.9,
        boxShadow: "0 14px 28px rgba(255, 201, 58, 0.4)",
        animation: "pulse-soft 4s ease-in-out infinite",
      }}/>
    </div>
  );
}

/* ============================================================
   CATEGORIES — pill row with icons
   ============================================================ */
function CategoryRail({ active, onChange }) {
  return (
    <section style={{ padding: "32px 0 16px" }}>
      <div className="container">
        <div style={{
          display: "flex", gap: 10, overflowX: "auto",
          padding: "4px 0", margin: "0 -4px",
        }}>
          {CATEGORIES.map(c => {
            const isActive = active === c.id;
            return (
              <button
                key={c.id}
                onClick={() => onChange(c.id)}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 10,
                  height: 52, padding: "0 20px",
                  borderRadius: 999,
                  background: isActive ? "var(--ink-1)" : "var(--bg-elevated)",
                  color: isActive ? "white" : "var(--ink-1)",
                  border: isActive ? "1px solid var(--ink-1)" : "1px solid var(--line)",
                  boxShadow: isActive ? "0 10px 28px rgba(20,16,12,0.18)" : "var(--shadow-xs)",
                  fontWeight: 500, fontSize: 14,
                  whiteSpace: "nowrap",
                  transition: "all 220ms var(--ease-out)",
                  transform: isActive ? "translateY(-2px)" : "translateY(0)",
                }}
              >
                <Icon name={c.icon} size={16}/>
                {c.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PRODUCT CARD
   ============================================================ */
function ProductCard({ product, onAdd, onOpen, compact }) {
  const [hover, setHover] = useStateHome(false);
  const [fav, setFav] = useStateHome(false);
  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => onOpen(product)}
      style={{
        background: "var(--bg-elevated)",
        borderRadius: 24,
        padding: 14,
        boxShadow: hover ? "var(--shadow-lg)" : "var(--shadow-sm)",
        transform: hover ? "translateY(-4px)" : "translateY(0)",
        transition: "all 360ms var(--ease-out)",
        cursor: "pointer",
        position: "relative",
        display: "flex", flexDirection: "column",
      }}
    >
      {/* art */}
      <div style={{ position: "relative", marginBottom: 14 }}>
        <FoodArt variant={product.art} style={{
          width: "100%", aspectRatio: "1 / 1",
          borderRadius: 18,
          transform: hover ? "scale(1.02)" : "scale(1)",
          transition: "transform 480ms var(--ease-out)",
        }}/>
        <button
          onClick={(e) => { e.stopPropagation(); setFav(!fav); }}
          style={{
            position: "absolute", top: 10, right: 10,
            width: 36, height: 36, borderRadius: 999,
            background: "rgba(255,255,255,0.86)",
            backdropFilter: "blur(10px)",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            color: fav ? "var(--warm-red)" : "var(--ink-2)",
            transition: "all 200ms",
          }}
          aria-label="Favorito"
        >
          <Icon name="heart" size={16} stroke={fav ? 0 : 1.8} {...(fav ? { fill: "currentColor" } : {})}/>
        </button>
        {product.tag && (
          <div style={{ position: "absolute", top: 10, left: 10 }}>
            <Badge kind={product.tag === "Vegano" ? "leaf" : product.tag === "Premium" ? "dark" : "soft"}>
              {product.tag}
            </Badge>
          </div>
        )}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6, fontSize: 12, color: "var(--ink-3)" }}>
        <span>{product.chef}</span>
        <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--ink-4)" }}/>
        <Icon name="clock" size={11}/>
        <span className="num">{product.eta} min</span>
      </div>
      <h3 style={{
        margin: 0, fontSize: 16.5, fontWeight: 600, letterSpacing: "-0.01em",
        lineHeight: 1.2, textWrap: "balance",
      }}>{product.name}</h3>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 14 }}>
        <div>
          <Price value={product.price} size={18}/>
          <div style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 2, display: "flex", alignItems: "center", gap: 4 }}>
            <Stars value={product.rating} size={11}/>
            <span style={{ opacity: 0.6 }}>· {product.reviews}</span>
          </div>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onAdd(product); }}
          style={{
            width: 44, height: 44, borderRadius: 999,
            background: "var(--brand)",
            color: "white",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 8px 20px rgba(255,122,0,0.32)",
            transition: "all 220ms var(--ease-out)",
            transform: hover ? "scale(1.08)" : "scale(1)",
          }}
          aria-label="Añadir"
        >
          <Icon name="plus" size={18}/>
        </button>
      </div>
    </article>
  );
}

/* ============================================================
   FILTERS
   ============================================================ */
function Filters({ filters, setFilters }) {
  const Toggle = ({ k, label, icon }) => {
    const on = filters[k];
    return (
      <button
        onClick={() => setFilters({ ...filters, [k]: !on })}
        style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          height: 38, padding: "0 14px",
          borderRadius: 999,
          background: on ? "var(--brand-soft)" : "var(--bg-elevated)",
          color: on ? "var(--brand-ink)" : "var(--ink-1)",
          border: "1px solid " + (on ? "transparent" : "var(--line)"),
          fontSize: 13, fontWeight: 500,
          transition: "all 180ms",
        }}
      >
        {icon && <Icon name={icon} size={14}/>}
        {label}
        {on && <Icon name="check" size={13}/>}
      </button>
    );
  };
  return (
    <div style={{
      display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap",
      padding: "14px 0",
    }}>
      <span style={{ fontSize: 12, color: "var(--ink-3)", fontFamily: "var(--ff-mono)",
        letterSpacing: "0.08em", textTransform: "uppercase", marginRight: 6 }}>Filtros</span>
      <Toggle k="fast" label="Bajo 20 min" icon="clock"/>
      <Toggle k="vegan" label="Vegano" icon="leaf"/>
      <Toggle k="trending" label="Trending" icon="trending"/>
      <Toggle k="newOnly" label="Nuevos" icon="sparkle"/>
      <div style={{ flex: 1 }}/>
      <button style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        height: 38, padding: "0 14px",
        borderRadius: 999,
        background: "var(--bg-elevated)",
        border: "1px solid var(--line)",
        fontSize: 13, fontWeight: 500,
      }}>
        Más populares <Icon name="chevron-down" size={14}/>
      </button>
    </div>
  );
}

/* ============================================================
   PRODUCT GRID + SECTIONS
   ============================================================ */
function ProductGrid({ products, onAdd, onOpen }) {
  return (
    <div className="stagger" style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(248px, 1fr))",
      gap: 18,
    }}>
      {products.map(p => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} onOpen={onOpen}/>
      ))}
    </div>
  );
}

function ChefsRail() {
  return (
    <section style={{ padding: "60px 0 20px" }}>
      <div className="container">
        <SectionHeader eyebrow="Cocinas curadas" title="Chefs detrás de Mesa" link="Ver todos"/>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: 16, marginTop: 24,
        }}>
          {CHEFS.map(c => (
            <div key={c.id} style={{
              padding: 16, borderRadius: 22,
              background: "var(--bg-elevated)",
              boxShadow: "var(--shadow-sm)",
              display: "flex", alignItems: "center", gap: 14,
              transition: "all 240ms var(--ease-out)",
              cursor: "pointer",
            }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-3px)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
            >
              <FoodArt variant={c.art} style={{ width: 56, height: 56, borderRadius: 16 }}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{c.name}</div>
                <div style={{ fontSize: 12.5, color: "var(--ink-3)", marginTop: 2 }}>{c.spec}</div>
              </div>
              <Icon name="arrow-up-right" size={16}/>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, link }) {
  return (
    <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
      <div>
        <div className="section-eyebrow">{eyebrow}</div>
        <h2 className="t-display" style={{ margin: "8px 0 0", fontSize: "clamp(28px, 3.4vw, 44px)" }}>{title}</h2>
      </div>
      {link && (
        <button style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          fontSize: 14, fontWeight: 500, color: "var(--ink-1)",
        }}>
          {link} <Icon name="arrow-right" size={14}/>
        </button>
      )}
    </div>
  );
}

/* expose */
Object.assign(window, {
  Hero, CategoryRail, ProductCard, Filters, ProductGrid, ChefsRail, SectionHeader,
});
