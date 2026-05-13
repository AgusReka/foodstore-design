/* eslint-disable */
const { useState: useStateCart, useEffect: useEffectCart } = React;

/* ============================================================
   CART DRAWER — slide-in
   ============================================================ */
function CartDrawer({ open, onClose, items, setItems, onCheckout }) {
  useEffectCart(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    if (open) {
      window.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = items.length ? 2.90 : 0;
  const service = subtotal * 0.05;
  const total = subtotal + delivery + service;

  return (
    <>
      {/* backdrop */}
      <div onClick={onClose} style={{
        position: "fixed", inset: 0, zIndex: 90,
        background: open ? "rgba(20,16,12,0.32)" : "transparent",
        backdropFilter: open ? "blur(4px)" : "none",
        pointerEvents: open ? "auto" : "none",
        transition: "all 320ms var(--ease-out)",
      }}/>
      {/* panel */}
      <aside style={{
        position: "fixed", top: 0, right: 0, bottom: 0, zIndex: 100,
        width: "min(460px, 100vw)",
        background: "var(--bg-elevated)",
        boxShadow: "-30px 0 80px rgba(20,16,12,0.18)",
        transform: open ? "translateX(0)" : "translateX(105%)",
        transition: "transform 460ms var(--ease-out)",
        display: "flex", flexDirection: "column",
      }}>
        <header style={{
          padding: "22px 24px 18px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          borderBottom: "1px solid var(--line)",
        }}>
          <div>
            <div style={{ fontSize: 12, color: "var(--ink-3)", fontFamily: "var(--ff-mono)",
              letterSpacing: "0.08em", textTransform: "uppercase" }}>Tu pedido</div>
            <h2 className="t-display" style={{ margin: "4px 0 0", fontSize: 24 }}>
              Carrito <span className="num" style={{ color: "var(--ink-3)" }}>· {items.length}</span>
            </h2>
          </div>
          <button onClick={onClose} style={{
            width: 38, height: 38, borderRadius: 999,
            background: "var(--surface)",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
          }}>
            <Icon name="close" size={16}/>
          </button>
        </header>

        <div style={{ flex: 1, overflow: "auto", padding: "12px 16px" }}>
          {items.length === 0 && <EmptyCart/>}
          {items.map(item => (
            <CartItem key={item.id} item={item}
              onQty={(q) => setItems(items.map(i => i.id === item.id ? { ...i, qty: q } : i).filter(i => i.qty > 0))}
              onRemove={() => setItems(items.filter(i => i.id !== item.id))}
            />
          ))}

          {items.length > 0 && (
            <div style={{
              marginTop: 18, padding: 16, borderRadius: 16,
              background: "var(--surface-warm)",
              border: "1px dashed var(--line-strong)",
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <span style={{
                width: 36, height: 36, borderRadius: 999,
                background: "var(--brand)", color: "white",
                display: "inline-flex", alignItems: "center", justifyContent: "center",
              }}>
                <Icon name="sparkle" size={16}/>
              </span>
              <div style={{ flex: 1, fontSize: 13.5 }}>
                <div style={{ fontWeight: 600 }}>Te faltan $4.50</div>
                <div style={{ color: "var(--ink-3)", fontSize: 12.5 }}>para envío gratis en este pedido</div>
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <footer style={{
            padding: "18px 24px 24px",
            borderTop: "1px solid var(--line)",
            background: "rgba(247,242,234,0.5)",
          }}>
            <Row label="Subtotal" value={subtotal}/>
            <Row label="Envío" value={delivery}/>
            <Row label="Servicio (5%)" value={service}/>
            <div className="divider" style={{ margin: "12px 0" }}/>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <span style={{ fontSize: 15, fontWeight: 600 }}>Total</span>
              <Price value={total} size={24}/>
            </div>
            <button onClick={onCheckout} className="btn btn-primary btn-lg" style={{ width: "100%" }}>
              Continuar al checkout <Icon name="arrow-right" size={16}/>
            </button>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              marginTop: 12, fontSize: 12, color: "var(--ink-3)" }}>
              <Icon name="clock" size={12}/>
              Estimado <span className="num" style={{ color: "var(--ink-1)", fontWeight: 500 }}>18–22 min</span>
            </div>
          </footer>
        )}
      </aside>
    </>
  );
}

const Row = ({ label, value }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 0", fontSize: 13.5 }}>
    <span style={{ color: "var(--ink-2)" }}>{label}</span>
    <span className="num" style={{ fontWeight: 500 }}>${value.toFixed(2)}</span>
  </div>
);

function CartItem({ item, onQty, onRemove }) {
  return (
    <div style={{
      display: "flex", gap: 14, alignItems: "center",
      padding: 12, borderRadius: 18,
      transition: "background 180ms",
    }}
      onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface)"}
      onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
    >
      <FoodArt variant={item.art} style={{ width: 64, height: 64, borderRadius: 16, flexShrink: 0 }}/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 14.5, letterSpacing: "-0.01em" }}>{item.name}</div>
        <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>{item.chef}</div>
        <div style={{ marginTop: 8 }}>
          <Counter value={item.qty} onChange={onQty} size="sm" min={0}/>
        </div>
      </div>
      <div style={{ textAlign: "right" }}>
        <Price value={item.price * item.qty} size={15}/>
        <button onClick={onRemove} style={{
          marginTop: 6, fontSize: 11.5, color: "var(--ink-3)",
          textDecoration: "underline", textUnderlineOffset: 3,
        }}>Quitar</button>
      </div>
    </div>
  );
}

function EmptyCart() {
  return (
    <div style={{ textAlign: "center", padding: "60px 20px" }}>
      <div style={{
        width: 72, height: 72, margin: "0 auto 18px",
        borderRadius: 24,
        background: "var(--surface)",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        color: "var(--ink-3)",
      }}>
        <Icon name="bag" size={28}/>
      </div>
      <div style={{ fontSize: 16, fontWeight: 600 }}>Tu carrito está vacío</div>
      <div style={{ fontSize: 13.5, color: "var(--ink-3)", marginTop: 6 }}>
        Añade tus platos favoritos y empezamos a cocinar.
      </div>
    </div>
  );
}

/* ============================================================
   PRODUCT MODAL — quick view
   ============================================================ */
function ProductModal({ product, onClose, onAdd }) {
  const [qty, setQty] = useStateCart(1);
  const [size, setSize] = useStateCart("M");
  useEffectCart(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    if (product) {
      window.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [product]);

  if (!product) return null;

  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 150,
      background: "rgba(20,16,12,0.45)",
      backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 20,
      animation: "fade-in 220ms var(--ease-out)",
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: "min(880px, 100%)",
        maxHeight: "92vh",
        background: "var(--bg-elevated)",
        borderRadius: 32,
        boxShadow: "0 40px 100px rgba(20,16,12,0.3)",
        overflow: "hidden",
        animation: "float-up 380ms var(--ease-out)",
        display: "grid",
        gridTemplateColumns: "1.05fr 1fr",
      }}>
        <div style={{ position: "relative", minHeight: 480 }}>
          <FoodArt variant={product.art} style={{ position: "absolute", inset: 0 }}/>
          <button onClick={onClose} style={{
            position: "absolute", top: 18, left: 18,
            width: 40, height: 40, borderRadius: 999,
            background: "rgba(255,255,255,0.86)",
            backdropFilter: "blur(10px)",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
          }}>
            <Icon name="close" size={16}/>
          </button>
          <div style={{ position: "absolute", left: 18, bottom: 18, display: "flex", gap: 8 }}>
            <Badge kind="dark"><Icon name="flame" size={11}/> Recién hecho</Badge>
            {product.tag && <Badge kind="soft">{product.tag}</Badge>}
          </div>
        </div>

        <div style={{ padding: 32, display: "flex", flexDirection: "column", overflow: "auto" }}>
          <div style={{ fontSize: 12.5, color: "var(--ink-3)" }}>{product.chef}</div>
          <h2 className="t-display" style={{ margin: "6px 0 12px", fontSize: 30 }}>{product.name}</h2>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
            <Stars value={product.rating} size={14}/>
            <span style={{ fontSize: 12.5, color: "var(--ink-3)" }}>· {product.reviews} reseñas</span>
            <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--ink-4)" }}/>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12.5, color: "var(--ink-3)" }}>
              <Icon name="clock" size={11}/> <span className="num">{product.eta} min</span>
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12.5, color: "var(--ink-3)" }}>
              <Icon name="flame" size={11}/> <span className="num">{product.kcal} kcal</span>
            </span>
          </div>

          <p style={{ fontSize: 14.5, lineHeight: 1.55, color: "var(--ink-2)", margin: "0 0 22px" }}>
            {product.desc}
          </p>

          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 12, color: "var(--ink-3)", fontFamily: "var(--ff-mono)",
              letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>Tamaño</div>
            <div style={{ display: "flex", gap: 8 }}>
              {["S", "M", "L"].map(s => (
                <button key={s} onClick={() => setSize(s)} style={{
                  flex: 1, height: 44, borderRadius: 14,
                  background: size === s ? "var(--ink-1)" : "var(--surface)",
                  color: size === s ? "white" : "var(--ink-1)",
                  fontWeight: 600, fontSize: 14,
                  transition: "all 180ms",
                }}>{s}</button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 12, color: "var(--ink-3)", fontFamily: "var(--ff-mono)",
              letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>Extras</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["+ Aguacate $1.5", "+ Salsa picante", "+ Doble proteína $3.0", "Sin gluten"].map(x => (
                <span key={x} className="chip">{x}</span>
              ))}
            </div>
          </div>

          <div style={{ flex: 1 }}/>

          <div style={{
            marginTop: 8, padding: 14, borderRadius: 18,
            background: "var(--surface-warm)",
            display: "flex", alignItems: "center", gap: 14,
          }}>
            <Counter value={qty} onChange={setQty}/>
            <button onClick={() => { onAdd({ ...product, qty }); onClose(); }}
              className="btn btn-primary btn-lg" style={{ flex: 1 }}>
              Añadir <Price value={product.price * qty} size={15} color="white"/>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

window.CartDrawer = CartDrawer;
window.ProductModal = ProductModal;
