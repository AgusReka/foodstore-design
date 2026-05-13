/* eslint-disable */
const { useState: useStateNav, useEffect: useEffectNav, useRef: useRefNav } = React;

/* ============================================================
   NAVBAR — floating glass
   ============================================================ */
function Navbar({ screen, setScreen, cartCount, openCart, openSearch }) {
  const [scrolled, setScrolled] = useStateNav(false);
  useEffectNav(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { id: "home",      label: "Inicio" },
    { id: "menu",      label: "Menú" },
    { id: "checkout",  label: "Checkout" },
    { id: "dashboard", label: "Dashboard" },
    { id: "account",   label: "Mi cuenta" },
    { id: "system",    label: "Sistema" },
  ];

  return (
    <div style={{
      position: "fixed", top: 16, left: 0, right: 0, zIndex: 80,
      display: "flex", justifyContent: "center", padding: "0 16px",
      pointerEvents: "none",
    }}>
      <nav className="glass" style={{
        pointerEvents: "auto",
        display: "flex", alignItems: "center", gap: 8,
        height: 60, padding: "8px 10px 8px 18px",
        borderRadius: 999,
        width: "min(1180px, 100%)",
        transition: "all 320ms var(--ease-out)",
        boxShadow: scrolled
          ? "0 14px 40px rgba(20,16,12,0.10), inset 0 1px 0 rgba(255,255,255,0.6)"
          : "0 6px 18px rgba(20,16,12,0.05), inset 0 1px 0 rgba(255,255,255,0.6)",
      }}>
        {/* Logo */}
        <button onClick={() => setScreen("home")} style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          paddingRight: 12, marginRight: 4,
        }}>
          <span style={{
            width: 28, height: 28, borderRadius: 9,
            background: "linear-gradient(135deg, #FF9933, #FF7A00)",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 12px rgba(255,122,0,0.4), inset 0 1px 0 rgba(255,255,255,0.5)",
            position: "relative",
          }}>
            <span style={{
              position: "absolute", inset: 6,
              borderRadius: 5,
              background: "rgba(255,255,255,0.22)",
            }}/>
            <span style={{
              width: 6, height: 6, borderRadius: 999,
              background: "white", zIndex: 1,
            }}/>
          </span>
          <span className="t-display" style={{ fontSize: 19, fontWeight: 600, letterSpacing: "-0.04em" }}>
            Mesa
          </span>
        </button>

        {/* Links */}
        <div className="hide-mobile" style={{ display: "flex", gap: 2, alignItems: "center" }}>
          {links.map(l => (
            <button
              key={l.id}
              onClick={() => setScreen(l.id)}
              style={{
                height: 36, padding: "0 14px",
                borderRadius: 999,
                fontSize: 14, fontWeight: 500,
                color: screen === l.id ? "var(--ink-1)" : "var(--ink-2)",
                background: screen === l.id ? "rgba(20,16,12,0.06)" : "transparent",
                transition: "all 180ms",
              }}
              onMouseEnter={(e) => screen !== l.id && (e.currentTarget.style.background = "rgba(20,16,12,0.03)")}
              onMouseLeave={(e) => screen !== l.id && (e.currentTarget.style.background = "transparent")}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div style={{ flex: 1 }}/>

        {/* Search pill */}
        <button onClick={openSearch} className="hide-mobile" style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          height: 40, padding: "0 16px 0 14px",
          background: "rgba(20,16,12,0.05)",
          borderRadius: 999,
          color: "var(--ink-3)",
          fontSize: 13.5,
          minWidth: 200,
          transition: "all 180ms",
        }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(20,16,12,0.08)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(20,16,12,0.05)")}
        >
          <Icon name="search" size={16}/>
          <span>Buscar comida, chefs…</span>
          <span style={{ flex: 1 }}/>
          <span className="t-mono" style={{
            fontSize: 10, padding: "2px 6px",
            background: "rgba(255,255,255,0.7)", borderRadius: 5,
            color: "var(--ink-3)", letterSpacing: "0.04em",
          }}>⌘K</span>
        </button>

        <IconButton icon="user" label="Cuenta" />
        <IconButton icon="bag" badge={cartCount} onClick={openCart} label="Carrito" />
      </nav>
    </div>
  );
}

/* ============================================================
   COMMAND PALETTE / SEARCH
   ============================================================ */
function SearchPalette({ open, onClose, onSelect }) {
  const [q, setQ] = useStateNav("");
  const inputRef = useRefNav(null);
  useEffectNav(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;
  const matches = q
    ? PRODUCTS.filter(p => (p.name + p.chef + p.desc).toLowerCase().includes(q.toLowerCase())).slice(0, 6)
    : PRODUCTS.slice(0, 5);

  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 200,
      background: "rgba(20,16,12,0.36)",
      backdropFilter: "blur(8px)",
      animation: "fade-in 220ms var(--ease-out)",
      display: "flex", justifyContent: "center", paddingTop: "12vh",
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: "min(640px, 92vw)",
        background: "var(--bg-elevated)",
        borderRadius: 24,
        boxShadow: "0 30px 80px rgba(20,16,12,0.25)",
        overflow: "hidden",
        animation: "float-up 320ms var(--ease-out)",
      }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 12,
          padding: "18px 22px", borderBottom: "1px solid var(--line)",
        }}>
          <Icon name="search" size={20} />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Busca platos, chefs, categorías…"
            style={{
              flex: 1, border: "none", outline: "none", background: "transparent",
              fontSize: 17, letterSpacing: "-0.01em",
            }}
          />
          <button onClick={onClose} style={{
            padding: "4px 8px", borderRadius: 6,
            background: "var(--surface)", fontSize: 11,
            fontFamily: "var(--ff-mono)", color: "var(--ink-3)",
          }}>ESC</button>
        </div>
        <div style={{ padding: 10, maxHeight: "50vh", overflow: "auto" }}>
          {!q && (
            <div style={{
              padding: "8px 12px 4px", fontSize: 11, color: "var(--ink-3)",
              fontFamily: "var(--ff-mono)", letterSpacing: "0.08em", textTransform: "uppercase"
            }}>Sugerencias</div>
          )}
          {matches.map(p => (
            <button key={p.id} onClick={() => { onSelect(p); onClose(); }} style={{
              width: "100%", display: "flex", alignItems: "center", gap: 14,
              padding: 10, borderRadius: 14, textAlign: "left",
              transition: "background 160ms",
            }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <FoodArt variant={p.art} style={{ width: 44, height: 44, borderRadius: 12 }}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14.5 }}>{p.name}</div>
                <div style={{ fontSize: 12.5, color: "var(--ink-3)" }}>{p.chef} · {p.eta} min</div>
              </div>
              <Price value={p.price} size={15} />
            </button>
          ))}
          {q && matches.length === 0 && (
            <div style={{ padding: 32, textAlign: "center", color: "var(--ink-3)", fontSize: 14 }}>
              Sin resultados para "{q}"
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

window.Navbar = Navbar;
window.SearchPalette = SearchPalette;
