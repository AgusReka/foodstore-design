/* eslint-disable */
const { useState: useStateCk } = React;

/* ============================================================
   CHECKOUT
   ============================================================ */
function CheckoutScreen({ items, onPlace, go }) {
  const [step, setStep] = useStateCk(0);
  const [addr, setAddr] = useStateCk("Av. Reforma 222, Piso 8 · CDMX");
  const [pay, setPay] = useStateCk("apple");
  const [tip, setTip] = useStateCk(10);
  const [delivery, setDelivery] = useStateCk("standard");

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0) || 38.40;
  const deliveryFee = delivery === "express" ? 4.90 : 2.90;
  const service = subtotal * 0.05;
  const tipAmount = subtotal * (tip / 100);
  const total = subtotal + deliveryFee + service + tipAmount;

  const steps = ["Entrega", "Pago", "Revisión"];

  return (
    <section style={{ padding: "120px 0 80px" }}>
      <div className="container">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
          <button onClick={() => go("home")} style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            fontSize: 14, color: "var(--ink-2)",
          }}>
            <Icon name="chevron-right" size={16} style={{ transform: "rotate(180deg)" }}/> Seguir comprando
          </button>
          <h1 className="t-display" style={{ fontSize: 36, margin: 0 }}>Checkout</h1>
          <div style={{ width: 140, textAlign: "right", fontSize: 12.5, color: "var(--ink-3)" }}>
            Paso <span className="num" style={{ color: "var(--ink-1)", fontWeight: 600 }}>{step + 1}</span> de 3
          </div>
        </div>

        {/* progress */}
        <div style={{ display: "flex", gap: 8, marginBottom: 36 }}>
          {steps.map((_, i) => (
            <div key={i} style={{
              flex: 1, height: 4, borderRadius: 999,
              background: i <= step ? "var(--brand)" : "var(--line)",
              transition: "background 320ms",
            }}/>
          ))}
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr",
          gap: 28, alignItems: "start",
        }}>
          {/* LEFT */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <Section title="Entrega" icon="map" active={step === 0} onClick={() => setStep(0)}>
              {step === 0 ? (
                <div>
                  <div style={{
                    padding: 16, borderRadius: 18,
                    background: "var(--surface-warm)",
                    display: "flex", alignItems: "center", gap: 12, marginBottom: 14,
                  }}>
                    <Icon name="map" size={18}/>
                    <input value={addr} onChange={(e) => setAddr(e.target.value)} className="input" style={{
                      background: "transparent", border: "none", padding: 0, height: "auto",
                      fontSize: 14, fontWeight: 500,
                    }}/>
                    <button style={{ fontSize: 12, color: "var(--brand)", fontWeight: 600 }}>Cambiar</button>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <DeliveryOpt
                      selected={delivery === "standard"}
                      onClick={() => setDelivery("standard")}
                      title="Estándar"
                      eta="18–22 min"
                      price="$2.90"
                      icon="truck"
                    />
                    <DeliveryOpt
                      selected={delivery === "express"}
                      onClick={() => setDelivery("express")}
                      title="Express"
                      eta="10–14 min"
                      price="$4.90"
                      icon="flame"
                    />
                  </div>

                  <button onClick={() => setStep(1)} className="btn btn-primary" style={{ marginTop: 18, width: "100%", height: 50 }}>
                    Continuar al pago <Icon name="arrow-right" size={16}/>
                  </button>
                </div>
              ) : (
                <CollapsedRow icon="map" title="Entrega estándar · 18–22 min" sub={addr}/>
              )}
            </Section>

            <Section title="Pago" icon="wallet" active={step === 1} onClick={() => step >= 1 && setStep(1)}>
              {step === 1 ? (
                <div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 }}>
                    <PayOpt selected={pay === "apple"} onClick={() => setPay("apple")} title="Apple Pay" detail="Touch ID" />
                    <PayOpt selected={pay === "card"} onClick={() => setPay("card")} title="Tarjeta" detail="•• 4421" />
                    <PayOpt selected={pay === "cash"} onClick={() => setPay("cash")} title="Efectivo" detail="Contra entrega" />
                  </div>

                  {pay === "card" && (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                      <Field label="Número de tarjeta" value="4242 4242 4242 4421" style={{ gridColumn: "1 / -1" }}/>
                      <Field label="Expira" value="08 / 28"/>
                      <Field label="CVV" value="•••"/>
                    </div>
                  )}

                  <div style={{ marginTop: 18 }}>
                    <div style={{ fontSize: 12, color: "var(--ink-3)", fontFamily: "var(--ff-mono)",
                      letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>Propina al rider</div>
                    <div style={{ display: "flex", gap: 8 }}>
                      {[0, 5, 10, 15, 20].map(t => (
                        <button key={t} onClick={() => setTip(t)} style={{
                          flex: 1, height: 44, borderRadius: 14,
                          background: tip === t ? "var(--ink-1)" : "var(--surface)",
                          color: tip === t ? "white" : "var(--ink-1)",
                          fontWeight: 600, fontSize: 14,
                          transition: "all 180ms",
                        }} className="num">{t}%</button>
                      ))}
                    </div>
                  </div>

                  <button onClick={() => setStep(2)} className="btn btn-primary" style={{ marginTop: 22, width: "100%", height: 50 }}>
                    Revisar pedido <Icon name="arrow-right" size={16}/>
                  </button>
                </div>
              ) : step > 1 ? (
                <CollapsedRow icon="wallet" title={pay === "apple" ? "Apple Pay · Touch ID" : pay === "card" ? "Visa ·· 4421" : "Efectivo"} sub={`Propina ${tip}%`}/>
              ) : (
                <div style={{ fontSize: 13, color: "var(--ink-3)" }}>Completa la entrega para continuar.</div>
              )}
            </Section>

            <Section title="Revisión" icon="check" active={step === 2}>
              {step === 2 ? (
                <div>
                  <div style={{ fontSize: 13.5, color: "var(--ink-2)", marginBottom: 14 }}>
                    Confirma que todo está correcto antes de realizar el pedido. Recibirás actualizaciones
                    en tiempo real.
                  </div>
                  <label style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13.5, marginBottom: 16 }}>
                    <span style={{
                      width: 20, height: 20, borderRadius: 6,
                      background: "var(--brand)", color: "white",
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                    }}><Icon name="check" size={12}/></span>
                    Llamar al timbre al llegar
                  </label>
                  <button onClick={onPlace} className="btn btn-primary btn-lg" style={{ width: "100%" }}>
                    Confirmar pedido · <Price value={total} size={15} color="white"/>
                  </button>
                </div>
              ) : (
                <div style={{ fontSize: 13, color: "var(--ink-3)" }}>Aún no listo. Completa los pasos previos.</div>
              )}
            </Section>
          </div>

          {/* RIGHT — order summary */}
          <aside style={{
            position: "sticky", top: 100,
            padding: 24, borderRadius: 24,
            background: "var(--bg-elevated)",
            boxShadow: "var(--shadow-md)",
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <h3 className="t-display" style={{ margin: 0, fontSize: 19 }}>Tu pedido</h3>
              <span className="num" style={{ fontSize: 12.5, color: "var(--ink-3)" }}>
                {(items.length || 3)} platos
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 14 }}>
              {(items.length ? items : PRODUCTS.slice(0, 3).map(p => ({ ...p, qty: 1 }))).map(it => (
                <div key={it.id} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <FoodArt variant={it.art} style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0 }}/>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 13.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.name}</div>
                    <div style={{ fontSize: 11.5, color: "var(--ink-3)" }} className="num">× {it.qty || 1}</div>
                  </div>
                  <Price value={(it.price) * (it.qty || 1)} size={14}/>
                </div>
              ))}
            </div>

            <div className="divider" style={{ margin: "14px 0" }}/>
            <Row label="Subtotal" value={subtotal}/>
            <Row label="Envío" value={deliveryFee}/>
            <Row label="Servicio" value={service}/>
            <Row label={`Propina ${tip}%`} value={tipAmount}/>
            <div className="divider" style={{ margin: "12px 0" }}/>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 15, fontWeight: 600 }}>Total</span>
              <Price value={total} size={22}/>
            </div>

            <div style={{
              marginTop: 18, padding: 12, borderRadius: 14,
              background: "var(--surface)",
              display: "flex", alignItems: "center", gap: 10,
              fontSize: 12.5, color: "var(--ink-2)",
            }}>
              <Icon name="leaf" size={14} />
              <span>Tu pedido evita <span className="num" style={{ fontWeight: 600 }}>0.4 kg</span> de CO₂ vs delivery tradicional.</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

const Section = ({ title, icon, active, onClick, children }) => (
  <div onClick={onClick} style={{
    padding: 22, borderRadius: 24,
    background: "var(--bg-elevated)",
    boxShadow: active ? "var(--shadow-md)" : "var(--shadow-xs)",
    border: active ? "1px solid var(--line)" : "1px solid transparent",
    transition: "all 280ms var(--ease-out)",
    cursor: active ? "default" : "pointer",
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: active ? 16 : 0 }}>
      <span style={{
        width: 32, height: 32, borderRadius: 10,
        background: active ? "var(--brand)" : "var(--surface)",
        color: active ? "white" : "var(--ink-2)",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        transition: "all 240ms",
      }}>
        <Icon name={icon} size={16}/>
      </span>
      <h3 className="t-display" style={{ margin: 0, fontSize: 19 }}>{title}</h3>
    </div>
    {active && <div>{children}</div>}
  </div>
);

const CollapsedRow = ({ icon, title, sub }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 0" }}>
    <div style={{ flex: 1 }}>
      <div style={{ fontWeight: 500, fontSize: 14 }}>{title}</div>
      <div style={{ fontSize: 12.5, color: "var(--ink-3)" }}>{sub}</div>
    </div>
    <span style={{ fontSize: 12, color: "var(--brand)", fontWeight: 600 }}>Editar</span>
  </div>
);

const DeliveryOpt = ({ selected, onClick, title, eta, price, icon }) => (
  <button onClick={onClick} style={{
    textAlign: "left",
    padding: 16, borderRadius: 18,
    background: selected ? "var(--brand-soft)" : "var(--surface)",
    border: "2px solid " + (selected ? "var(--brand)" : "transparent"),
    transition: "all 220ms",
    display: "flex", alignItems: "center", gap: 12,
  }}>
    <span style={{
      width: 38, height: 38, borderRadius: 12,
      background: selected ? "var(--brand)" : "var(--bg-elevated)",
      color: selected ? "white" : "var(--ink-1)",
      display: "inline-flex", alignItems: "center", justifyContent: "center",
    }}>
      <Icon name={icon} size={16}/>
    </span>
    <div style={{ flex: 1 }}>
      <div style={{ fontWeight: 600, fontSize: 14 }}>{title}</div>
      <div style={{ fontSize: 12, color: "var(--ink-3)" }} className="num">{eta}</div>
    </div>
    <span className="num" style={{ fontSize: 13, fontWeight: 600 }}>{price}</span>
  </button>
);

const PayOpt = ({ selected, onClick, title, detail }) => (
  <button onClick={onClick} style={{
    padding: 14, borderRadius: 16,
    background: selected ? "var(--ink-1)" : "var(--surface)",
    color: selected ? "white" : "var(--ink-1)",
    border: "2px solid " + (selected ? "var(--ink-1)" : "transparent"),
    transition: "all 200ms",
    textAlign: "left",
  }}>
    <div style={{ fontWeight: 600, fontSize: 13.5 }}>{title}</div>
    <div style={{ fontSize: 11.5, opacity: 0.7, marginTop: 2 }}>{detail}</div>
  </button>
);

const Field = ({ label, value, style }) => (
  <div style={style}>
    <div style={{ fontSize: 11, color: "var(--ink-3)", fontFamily: "var(--ff-mono)",
      letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6 }}>{label}</div>
    <input defaultValue={value} className="input"/>
  </div>
);

window.CheckoutScreen = CheckoutScreen;
