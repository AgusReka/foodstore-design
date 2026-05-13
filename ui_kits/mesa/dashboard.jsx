/* eslint-disable */
const { useState: useStateDash } = React;

/* ============================================================
   DASHBOARD — order tracker + recents
   ============================================================ */
function Dashboard({ go, onReorder }) {
  return (
    <section style={{ padding: "120px 0 80px" }}>
      <div className="container">
        <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
          <div>
            <div className="section-eyebrow">Hola, Andrea</div>
            <h1 className="t-display" style={{ fontSize: "clamp(36px, 5vw, 56px)", margin: "8px 0 0" }}>
              Tu cocina en vivo.
            </h1>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-glass">
              <Icon name="filter" size={14}/> Últimos 30 días
            </button>
            <button className="btn btn-primary">
              <Icon name="plus" size={14}/> Nuevo pedido
            </button>
          </div>
        </div>

        {/* Live tracker */}
        <div style={{
          padding: 28, borderRadius: 28,
          background: "linear-gradient(135deg, #FFF6E9 0%, #FFE6CC 100%)",
          marginBottom: 28,
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", right: -40, top: -40,
            width: 240, height: 240, borderRadius: 999,
            background: "radial-gradient(circle, rgba(255,122,0,0.18), transparent 70%)",
          }}/>
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 28, alignItems: "center" }}>
            <div>
              <Badge kind="brand">
                <span style={{
                  width: 6, height: 6, borderRadius: 999, background: "white",
                  animation: "pulse-soft 1.4s ease-in-out infinite",
                }}/>
                En camino
              </Badge>
              <h2 className="t-display" style={{ fontSize: 32, margin: "12px 0 8px" }}>
                Pedido #M-2841 llega en <span className="num" style={{ color: "var(--brand)" }}>14</span> min
              </h2>
              <div style={{ color: "var(--ink-2)", fontSize: 14, marginBottom: 20 }}>
                Tu rider Diego está a 2.4 km · Bowl Tiger Mango + 2 más
              </div>

              {/* progress */}
              <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 22 }}>
                {["Confirmado", "Cocinando", "En camino", "Entregado"].map((s, i) => (
                  <React.Fragment key={s}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                      <div style={{
                        width: 28, height: 28, borderRadius: 999,
                        background: i <= 2 ? "var(--brand)" : "rgba(255,255,255,0.6)",
                        color: i <= 2 ? "white" : "var(--ink-3)",
                        display: "inline-flex", alignItems: "center", justifyContent: "center",
                        boxShadow: i === 2 ? "0 0 0 6px rgba(255,122,0,0.2)" : "none",
                      }}>
                        {i < 2 ? <Icon name="check" size={14}/> : i === 2 ? <Icon name="truck" size={14}/> : <Icon name="bag" size={14}/>}
                      </div>
                      <span style={{ fontSize: 11, color: i <= 2 ? "var(--ink-1)" : "var(--ink-3)", fontWeight: i === 2 ? 600 : 500 }}>
                        {s}
                      </span>
                    </div>
                    {i < 3 && <div style={{ flex: 1, height: 2, background: i < 2 ? "var(--brand)" : "rgba(255,255,255,0.6)", margin: "0 6px 18px" }}/>}
                  </React.Fragment>
                ))}
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <button className="btn btn-secondary"><Icon name="map" size={14}/> Ver mapa</button>
                <button className="btn btn-glass">Contactar rider</button>
              </div>
            </div>

            {/* Rider card */}
            <div style={{
              padding: 18, borderRadius: 22,
              background: "rgba(255,255,255,0.7)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.6)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 999,
                  background: "linear-gradient(135deg, #FF9933, #E66B00)",
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  color: "white", fontWeight: 600,
                }}>DM</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>Diego Morales</div>
                  <div style={{ fontSize: 12, color: "var(--ink-3)", display: "flex", alignItems: "center", gap: 4 }}>
                    <Stars value={4.9} size={11}/> · Bici eléctrica
                  </div>
                </div>
              </div>

              {/* mock map */}
              <div style={{
                aspectRatio: "16 / 9", borderRadius: 14,
                background: "linear-gradient(135deg, #F7F2EA 0%, #FFE9D5 100%)",
                position: "relative", overflow: "hidden",
                marginBottom: 12,
              }}>
                <svg viewBox="0 0 200 110" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
                  <path d="M0 80 Q 60 70 100 50 T 200 30" fill="none" stroke="rgba(20,16,12,0.06)" strokeWidth="2"/>
                  <path d="M0 60 Q 50 50 100 40 T 200 50" fill="none" stroke="rgba(20,16,12,0.06)" strokeWidth="2"/>
                  <path d="M30 0 L 30 110" stroke="rgba(20,16,12,0.05)" strokeWidth="1"/>
                  <path d="M120 0 L 120 110" stroke="rgba(20,16,12,0.05)" strokeWidth="1"/>
                  {/* route */}
                  <path d="M20 90 Q 80 60 120 50 T 180 20" fill="none" stroke="var(--brand)" strokeWidth="2.5" strokeDasharray="4 3"/>
                  {/* rider */}
                  <circle cx="100" cy="58" r="6" fill="var(--brand)" />
                  <circle cx="100" cy="58" r="10" fill="var(--brand)" opacity="0.25" />
                  {/* destination */}
                  <circle cx="180" cy="20" r="5" fill="var(--ink-1)"/>
                </svg>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                <span style={{ color: "var(--ink-3)" }}>Distancia</span>
                <span className="num" style={{ fontWeight: 600 }}>2.4 km</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginTop: 4 }}>
                <span style={{ color: "var(--ink-3)" }}>ETA</span>
                <span className="num" style={{ fontWeight: 600 }}>14 min</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28,
        }}>
          <StatCard label="Pedidos este mes" value="24" delta="+18%" icon="bag"/>
          <StatCard label="Gastado" value="$418.20" delta="+$62" icon="wallet" mono/>
          <StatCard label="Mesa Points" value="1,840" delta="Plata · ↑" icon="sparkle" tone="brand"/>
          <StatCard label="CO₂ evitado" value="9.6 kg" delta="vs delivery std" icon="leaf" tone="leaf"/>
        </div>

        {/* Recent + favs */}
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 24 }}>
          <div style={{
            padding: 24, borderRadius: 24,
            background: "var(--bg-elevated)",
            boxShadow: "var(--shadow-sm)",
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
              <h3 className="t-display" style={{ margin: 0, fontSize: 22 }}>Pedidos recientes</h3>
              <button style={{ fontSize: 13, color: "var(--brand)", fontWeight: 600 }}>Ver todos</button>
            </div>
            <div>
              {[
                { date: "Hoy · 13:24",      items: "Bowl Tiger Mango, Matcha", total: 20.70, status: "En camino", tone: "brand", art: "citrus" },
                { date: "Mar 10 · 20:11",  items: "Pizza Burrata, Cold Brew",  total: 22.40, status: "Entregado", tone: "leaf", art: "tomato" },
                { date: "Mar 09 · 13:05",  items: "Bowl Verde, Brownie",       total: 18.30, status: "Entregado", tone: "leaf", art: "green" },
                { date: "Mar 06 · 19:42",  items: "Sushi Omakase 10p",         total: 28.00, status: "Entregado", tone: "leaf", art: "berry" },
              ].map((o, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 14,
                  padding: "14px 4px",
                  borderBottom: i < 3 ? "1px solid var(--line)" : "none",
                }}>
                  <FoodArt variant={o.art} style={{ width: 52, height: 52, borderRadius: 14 }}/>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{o.items}</div>
                    <div style={{ fontSize: 12, color: "var(--ink-3)" }} className="num">{o.date}</div>
                  </div>
                  <Badge kind={o.tone}>{o.status}</Badge>
                  <Price value={o.total} size={15}/>
                  <button onClick={() => onReorder()} style={{
                    width: 36, height: 36, borderRadius: 999,
                    background: "var(--surface)",
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Icon name="arrow-up-right" size={14}/>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div style={{
            padding: 24, borderRadius: 24,
            background: "var(--ink-1)",
            color: "white",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", right: -60, bottom: -60,
              width: 200, height: 200, borderRadius: 999,
              background: "radial-gradient(circle, rgba(255,122,0,0.4), transparent 70%)",
            }}/>
            <div style={{ position: "relative" }}>
              <Badge style={{ background: "rgba(255,255,255,0.14)", color: "white" }}>
                <Icon name="sparkle" size={11}/> Mesa Plus
              </Badge>
              <h3 className="t-display" style={{ fontSize: 28, margin: "14px 0 8px", textWrap: "balance" }}>
                Envío ilimitado y café gratis cada semana.
              </h3>
              <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.7)", margin: "0 0 22px" }}>
                $7.99/mes. Cancela cuando quieras.
              </p>
              <button style={{
                height: 46, padding: "0 22px", borderRadius: 999,
                background: "white", color: "var(--ink-1)",
                fontWeight: 600, fontSize: 14,
              }}>
                Probar 30 días gratis →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ label, value, delta, icon, tone, mono }) {
  const toneStyle = tone === "brand"
    ? { color: "var(--brand)", bg: "var(--brand-soft)" }
    : tone === "leaf"
    ? { color: "#3D5E22", bg: "rgba(94,138,58,0.14)" }
    : { color: "var(--ink-1)", bg: "var(--surface)" };
  return (
    <div style={{
      padding: 20, borderRadius: 22,
      background: "var(--bg-elevated)",
      boxShadow: "var(--shadow-sm)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <span style={{
          width: 32, height: 32, borderRadius: 10,
          background: toneStyle.bg, color: toneStyle.color,
          display: "inline-flex", alignItems: "center", justifyContent: "center",
        }}>
          <Icon name={icon} size={15}/>
        </span>
        <span style={{ fontSize: 12.5, color: "var(--ink-3)" }}>{label}</span>
      </div>
      <div className={mono ? "num" : ""} style={{
        fontSize: 28, fontWeight: 600, letterSpacing: "-0.025em",
        fontFamily: "var(--ff-display)",
      }}>{value}</div>
      <div style={{ fontSize: 12, color: toneStyle.color, marginTop: 6, fontWeight: 500 }}>{delta}</div>
    </div>
  );
}

window.Dashboard = Dashboard;
