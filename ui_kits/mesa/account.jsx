/* eslint-disable */
const { useState: useStateAcc } = React;

/* ============================================================
   Mesa Web · Account flow
   - AccountHub  → identity + quick tiles → Addresses / Orders / Settings
   - AddressesScreen
   - OrdersScreen
   Shares window globals from components.jsx (Icon, FoodArt, Badge, Stars,
   Price, IconButton) + window helpers from app.jsx (Pillar, Footer, etc).
   ============================================================ */

const ACC_ADDRESSES = [
  { id: "a1", label: "Casa",        line: "Av. Reforma 222, Piso 8 · Cuauhtémoc, CDMX 06600", icon: "user",   default: true,  note: "Llamar al timbre" },
  { id: "a2", label: "Oficina",     line: "Calle Hamburgo 70, Piso 12 · Juárez, CDMX 06600",  icon: "wallet", default: false, note: "Lobby principal, preguntar por Andrea" },
  { id: "a3", label: "Casa de mamá", line: "Av. Universidad 1850 · Coyoacán, CDMX 04510",     icon: "heart",  default: false, note: "Edificio C, depto 304" },
];

const ACC_ORDERS = [
  { id: "M-2841", at: "Hoy · 13:24",     items: ["citrus","matcha"],        names: "Bowl Tiger Mango, Matcha Latte",    total: 20.70, status: "En camino",  tone: "brand", count: 2, eta: "14 min" },
  { id: "M-2832", at: "Mar 10 · 20:11", items: ["tomato","citrus"],         names: "Pizza Burrata, Cold Brew Naranja",  total: 22.40, status: "Entregado",  tone: "leaf",  count: 2 },
  { id: "M-2820", at: "Mar 09 · 13:05", items: ["green","choco"],           names: "Bowl Verde Tahini, Brownie 70%",    total: 18.30, status: "Entregado",  tone: "leaf",  count: 2 },
  { id: "M-2807", at: "Mar 06 · 19:42", items: ["berry"],                   names: "Sushi Omakase 10p",                 total: 28.00, status: "Entregado",  tone: "leaf",  count: 1 },
  { id: "M-2792", at: "Mar 02 · 14:18", items: ["berry","purple"],          names: "Bowl Poke Atún, Limonada Lavanda",  total: 20.70, status: "Entregado",  tone: "leaf",  count: 2 },
  { id: "M-2778", at: "Feb 27 · 21:03", items: ["choco","cream"],           names: "Pizza Funghi Trufa, Cheesecake",    total: 26.30, status: "Cancelado",  tone: "red",   count: 2 },
  { id: "M-2765", at: "Feb 22 · 19:48", items: ["citrus","matcha"],         names: "Bowl Tiger Mango × 2",              total: 29.00, status: "Entregado",  tone: "leaf",  count: 2 },
];

/* ============================================================
   ACCOUNT HUB
   ============================================================ */
function AccountHub({ go }) {
  return (
    <section style={{ padding: "120px 0 80px" }}>
      <div className="container">

        {/* breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--ink-3)", marginBottom: 22 }}>
          <button onClick={() => go("home")}>Inicio</button>
          <Icon name="chevron-right" size={12}/>
          <span style={{ color: "var(--ink-1)", fontWeight: 500 }}>Mi cuenta</span>
        </div>

        {/* IDENTITY HEADER */}
        <div style={{
          padding: 32, borderRadius: 32,
          background: "var(--bg-elevated)",
          boxShadow: "var(--shadow-md)",
          position: "relative", overflow: "hidden", marginBottom: 28,
        }}>
          <div style={{
            position: "absolute", right: -80, top: -80,
            width: 320, height: 320, borderRadius: 999,
            background: "radial-gradient(circle, rgba(255,122,0,0.16), transparent 70%)",
          }}/>
          <div style={{ position: "relative", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 28, alignItems: "center" }}>
            <div style={{
              width: 96, height: 96, borderRadius: 28,
              background: "linear-gradient(135deg, #FF9933, #E66B00)",
              color: "white", fontWeight: 600, fontSize: 36,
              fontFamily: "var(--ff-display)", letterSpacing: "-0.025em",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 14px 32px rgba(255,122,0,0.32), inset 0 1px 0 rgba(255,255,255,0.4)",
            }}>AR</div>

            <div>
              <div className="section-eyebrow">Hola, Andrea</div>
              <h1 className="t-display" style={{ margin: "8px 0 8px", fontSize: "clamp(36px, 4.4vw, 52px)" }}>
                Andrea Rivera.
              </h1>
              <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", color: "var(--ink-3)", fontSize: 13.5 }}>
                <span>andrea.rivera@mesa.mx</span>
                <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--ink-4)" }}/>
                <span>+52 55 4488 1102</span>
                <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--ink-4)" }}/>
                <Badge style={{ background: "var(--ink-1)", color: "white" }}>
                  <Icon name="sparkle" size={10}/> Mesa Plus desde Ene 2026
                </Badge>
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-glass">
                <Icon name="user" size={14}/> Editar perfil
              </button>
              <button className="btn btn-primary">
                Renovar Plus →
              </button>
            </div>
          </div>

          {/* stats row */}
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
            gap: 0, marginTop: 28, paddingTop: 22,
            borderTop: "1px solid var(--line)",
          }}>
            <HubStat label="Pedidos · año"  value="24"     sub="+18% vs 2025"/>
            <HubStat label="Total gastado"  value="$418"   sub="$62 vs mes pasado" leftRule/>
            <HubStat label="Mesa Points"    value="1,840"  sub="Plata · ↑"        leftRule brand/>
            <HubStat label="CO₂ evitado"    value="9.6 kg" sub="vs delivery std"   leftRule leaf/>
          </div>
        </div>

        {/* LIVE ORDER CALLOUT */}
        <div style={{
          padding: 22, borderRadius: 28, marginBottom: 28,
          background: "linear-gradient(135deg, #FFF6E9 0%, #FFE6CC 100%)",
          position: "relative", overflow: "hidden",
          display: "flex", alignItems: "center", gap: 22,
        }}>
          <div style={{
            position: "absolute", right: -30, bottom: -60,
            width: 220, height: 220, borderRadius: 999,
            background: "radial-gradient(circle, rgba(255,122,0,0.22), transparent 70%)",
          }}/>
          <span style={{
            position: "relative",
            width: 64, height: 64, borderRadius: 20,
            background: "var(--brand)", color: "white",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 14px 28px rgba(255,122,0,0.32)",
          }}><Icon name="truck" size={26}/></span>
          <div style={{ position: "relative", flex: 1 }}>
            <Badge kind="brand">
              <span style={{ width: 6, height: 6, borderRadius: 999, background: "white", animation: "pulse-soft 1.4s ease-in-out infinite" }}/>
              En camino
            </Badge>
            <h2 className="t-display" style={{ fontSize: 26, margin: "10px 0 4px" }}>
              Pedido <span className="num">#M-2841</span> · llega en <span className="num" style={{ color: "var(--brand)" }}>14</span> min
            </h2>
            <div style={{ color: "var(--ink-2)", fontSize: 13.5 }}>
              Diego Morales está a <span className="num" style={{ fontWeight: 600 }}>2.4 km</span> · Bowl Tiger Mango + Matcha Latte
            </div>
          </div>
          <button onClick={() => go("dashboard")} className="btn btn-secondary">
            Seguir pedido <Icon name="arrow-right" size={14}/>
          </button>
        </div>

        {/* QUICK TILES */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
          <AccountTile icon="map"     title="Direcciones"      sub="3 guardadas"          onClick={() => go("addresses")}/>
          <AccountTile icon="bag"     title="Pedidos"          sub="24 este año"          onClick={() => go("orders")}/>
          <AccountTile icon="wallet"  title="Pagos"            sub="Apple Pay · •• 4421"  onClick={() => {}}/>
          <AccountTile icon="sparkle" title="Invita y gana"    sub="$50 por cada amigo"   onClick={() => {}} tone="brand"/>
        </div>

        {/* TWO COLUMNS — Settings + Aside */}
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 24, alignItems: "start" }}>

          {/* Settings card */}
          <div style={{
            padding: 28, borderRadius: 28,
            background: "var(--bg-elevated)",
            boxShadow: "var(--shadow-sm)",
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
              <div>
                <div className="section-eyebrow">Cuenta</div>
                <h3 className="t-display" style={{ margin: "8px 0 0", fontSize: 26 }}>Preferencias</h3>
              </div>
            </div>

            <SettingItem icon="user"    title="Datos personales"     sub="Nombre, email, teléfono, foto"/>
            <SettingItem icon="map"     title="Direcciones"           sub="3 guardadas · Casa por defecto" onClick={() => go("addresses")}/>
            <SettingItem icon="wallet"  title="Métodos de pago"       sub="Apple Pay · Visa •• 4421"/>
            <SettingItem icon="sparkle" title="Mesa Plus"             sub="Renueva 14 Feb · $7.99/mes"     activeBadge="Activo"/>
            <SettingItem icon="leaf"    title="Preferencias dietarias" sub="Vegano · Sin gluten · Sin cebolla"/>
            <SettingItem icon="filter"  title="Notificaciones"        sub="Pedidos, ofertas, novedades"/>
            <SettingItem icon="scan"    title="Privacidad y datos"    sub="Exportar datos, eliminar cuenta"/>
            <SettingItem icon="close"   title="Cerrar sesión"          destructive last/>
          </div>

          {/* Aside */}
          <aside style={{ display: "flex", flexDirection: "column", gap: 18 }}>

            {/* Recent orders preview */}
            <div style={{
              padding: 24, borderRadius: 26,
              background: "var(--bg-elevated)",
              boxShadow: "var(--shadow-sm)",
            }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <h3 className="t-display" style={{ margin: 0, fontSize: 19 }}>Pedidos recientes</h3>
                <button onClick={() => go("orders")} style={{ fontSize: 13, color: "var(--brand)", fontWeight: 600 }}>Ver todos</button>
              </div>
              {ACC_ORDERS.slice(0, 3).map((o, i) => (
                <div key={o.id} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "12px 0",
                  borderBottom: i < 2 ? "1px solid var(--line)" : "none",
                }}>
                  <FoodArt variant={o.items[0]} style={{ width: 42, height: 42, borderRadius: 12 }}/>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{o.names}</div>
                    <div style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 2 }} className="num">{o.at}</div>
                  </div>
                  <Price value={o.total} size={13}/>
                </div>
              ))}
            </div>

            {/* Mesa Plus card */}
            <div style={{
              padding: 24, borderRadius: 26,
              background: "var(--ink-1)", color: "white",
              position: "relative", overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", right: -60, bottom: -60,
                width: 220, height: 220, borderRadius: 999,
                background: "radial-gradient(circle, rgba(255,122,0,0.4), transparent 70%)",
              }}/>
              <div style={{ position: "relative" }}>
                <Badge style={{ background: "rgba(255,255,255,0.14)", color: "white" }}>
                  <Icon name="sparkle" size={11}/> Mesa Plus · Activo
                </Badge>
                <h3 className="t-display" style={{ fontSize: 24, margin: "12px 0 6px", textWrap: "balance" }}>
                  Renovación el <span className="num">14 Feb</span>.
                </h3>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", margin: "0 0 18px" }}>
                  Has ahorrado <span className="num" style={{ color: "white", fontWeight: 600 }}>$184</span> en envíos este año.
                </p>
                <div style={{ display: "flex", gap: 8 }}>
                  <button style={{
                    height: 38, padding: "0 16px", borderRadius: 999,
                    background: "white", color: "var(--ink-1)",
                    fontWeight: 600, fontSize: 13,
                  }}>Gestionar plan</button>
                  <button style={{
                    height: 38, padding: "0 16px", borderRadius: 999,
                    background: "rgba(255,255,255,0.12)", color: "white",
                    fontWeight: 600, fontSize: 13,
                  }}>Cancelar</button>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div style={{ textAlign: "center", marginTop: 40, fontSize: 12, color: "var(--ink-3)" }} className="num">
          Mesa v 4.2.1 · build 8421
        </div>
      </div>
    </section>
  );
}

const HubStat = ({ label, value, sub, leftRule, brand, leaf }) => {
  const c = brand ? "var(--brand)" : leaf ? "#3D5E22" : "var(--ink-1)";
  return (
    <div style={{
      padding: "0 24px",
      borderLeft: leftRule ? "1px solid var(--line)" : "none",
    }}>
      <div className="num" style={{
        fontFamily: "var(--ff-display)", fontWeight: 600,
        fontSize: 36, letterSpacing: "-0.03em", color: c,
        lineHeight: 1,
      }}>{value}</div>
      <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 8 }}>{label}</div>
      <div style={{ fontSize: 12, color: c, marginTop: 4, fontWeight: 500 }}>{sub}</div>
    </div>
  );
};

function AccountTile({ icon, title, sub, onClick, tone }) {
  const isBrand = tone === "brand";
  return (
    <button onClick={onClick} style={{
      textAlign: "left", padding: 22, borderRadius: 22,
      background: isBrand ? "var(--ink-1)" : "var(--bg-elevated)",
      color: isBrand ? "white" : "var(--ink-1)",
      boxShadow: "var(--shadow-sm)",
      position: "relative", overflow: "hidden",
      transition: "all 240ms var(--ease-out)",
    }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "var(--shadow-md)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "var(--shadow-sm)"; }}
    >
      {isBrand && (
        <div style={{
          position: "absolute", right: -40, top: -40,
          width: 160, height: 160, borderRadius: 999,
          background: "radial-gradient(circle, rgba(255,122,0,0.4), transparent 70%)",
        }}/>
      )}
      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
        <span style={{
          width: 44, height: 44, borderRadius: 14,
          background: isBrand ? "rgba(255,255,255,0.14)" : "var(--surface)",
          display: "inline-flex", alignItems: "center", justifyContent: "center",
        }}>
          <Icon name={icon} size={20}/>
        </span>
        <Icon name="arrow-up-right" size={16} style={{ marginLeft: "auto", opacity: 0.6 }}/>
      </div>
      <div style={{ position: "relative" }}>
        <div style={{ fontFamily: "var(--ff-display)", fontWeight: 600, fontSize: 19, letterSpacing: "-0.015em" }}>{title}</div>
        <div style={{ fontSize: 12.5, color: isBrand ? "rgba(255,255,255,0.7)" : "var(--ink-3)", marginTop: 4 }}>{sub}</div>
      </div>
    </button>
  );
}

function SettingItem({ icon, title, sub, activeBadge, destructive, last, onClick }) {
  const [hover, setHover] = useStateAcc(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        width: "100%", display: "flex", alignItems: "center", gap: 16,
        padding: "16px 0",
        borderBottom: last ? "none" : "1px solid var(--line)",
        textAlign: "left", background: "transparent",
        transition: "all 180ms",
      }}>
      <span style={{
        width: 40, height: 40, borderRadius: 12,
        background: destructive ? "rgba(230,57,70,0.10)" : "var(--surface)",
        color: destructive ? "var(--warm-red)" : "var(--ink-1)",
        display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
      }}>
        <Icon name={icon} size={18}/>
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: destructive ? "var(--warm-red)" : "var(--ink-1)", letterSpacing: "-0.005em" }}>{title}</div>
        {sub && <div style={{ fontSize: 12.5, color: "var(--ink-3)", marginTop: 2 }}>{sub}</div>}
      </div>
      {activeBadge && <Badge kind="soft">{activeBadge}</Badge>}
      {!destructive && (
        <Icon name="chevron-right" size={16} stroke={1.4} style={{
          color: hover ? "var(--ink-1)" : "var(--ink-3)",
          transform: hover ? "translateX(2px)" : "translateX(0)",
          transition: "all 180ms",
        }}/>
      )}
    </button>
  );
}

/* ============================================================
   ADDRESSES SCREEN
   ============================================================ */
function AddressesScreen({ go }) {
  return (
    <section style={{ padding: "120px 0 80px" }}>
      <div className="container">

        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--ink-3)", marginBottom: 22 }}>
          <button onClick={() => go("home")}>Inicio</button>
          <Icon name="chevron-right" size={12}/>
          <button onClick={() => go("account")}>Mi cuenta</button>
          <Icon name="chevron-right" size={12}/>
          <span style={{ color: "var(--ink-1)", fontWeight: 500 }}>Direcciones</span>
        </div>

        <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", marginBottom: 36, flexWrap: "wrap", gap: 16 }}>
          <div>
            <div className="section-eyebrow">Tus lugares</div>
            <h1 className="t-display" style={{ margin: "8px 0 0", fontSize: "clamp(40px, 5vw, 60px)" }}>
              ¿A dónde llevamos la comida?
            </h1>
            <p style={{ margin: "16px 0 0", fontSize: 16, color: "var(--ink-2)", maxWidth: 540 }}>
              Guarda hasta 5 direcciones para pedir más rápido. La marcada como predeterminada se usa en cada checkout.
            </p>
          </div>
          <button className="btn btn-primary">
            <Icon name="plus" size={14}/> Añadir dirección
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: 24, alignItems: "start" }}>

          {/* MAP — left */}
          <div style={{
            position: "sticky", top: 100,
            aspectRatio: "1 / 1",
            borderRadius: 32, overflow: "hidden",
            background: "linear-gradient(135deg, #F7F2EA 0%, #FFE9D5 100%)",
            position: "relative",
            boxShadow: "var(--shadow-md)",
          }}>
            <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
              {/* streets — major */}
              <path d="M-20 250 Q 100 240 200 200 T 420 140" fill="none" stroke="rgba(20,16,12,0.08)" strokeWidth="4"/>
              <path d="M-20 180 Q 120 160 220 130 T 420 100" fill="none" stroke="rgba(20,16,12,0.06)" strokeWidth="3"/>
              <path d="M-20 320 Q 100 300 200 280 T 420 270" fill="none" stroke="rgba(20,16,12,0.06)" strokeWidth="3"/>
              <path d="M80 -20 L 80 420" stroke="rgba(20,16,12,0.05)" strokeWidth="2"/>
              <path d="M180 -20 L 200 420" stroke="rgba(20,16,12,0.05)" strokeWidth="2"/>
              <path d="M290 -20 L 310 420" stroke="rgba(20,16,12,0.05)" strokeWidth="2"/>
              {/* minor */}
              <path d="M-20 80 L 420 90" stroke="rgba(20,16,12,0.04)" strokeWidth="1"/>
              <path d="M-20 360 L 420 350" stroke="rgba(20,16,12,0.04)" strokeWidth="1"/>
              <path d="M40 -20 L 40 420" stroke="rgba(20,16,12,0.035)" strokeWidth="1"/>
              <path d="M140 -20 L 150 420" stroke="rgba(20,16,12,0.035)" strokeWidth="1"/>
              <path d="M340 -20 L 360 420" stroke="rgba(20,16,12,0.035)" strokeWidth="1"/>
              {/* blocks tint */}
              <rect x="40" y="80" width="100" height="100" fill="rgba(255,201,58,0.06)" rx="4"/>
              <rect x="200" y="200" width="90" height="80" fill="rgba(94,138,58,0.05)" rx="4"/>
              <rect x="310" y="270" width="80" height="80" fill="rgba(255,122,0,0.05)" rx="4"/>

              {/* pins — default (brand, halo) */}
              <circle cx="120" cy="180" r="22" fill="var(--brand)" opacity="0.18"/>
              <circle cx="120" cy="180" r="12" fill="var(--brand)"/>
              <circle cx="120" cy="180" r="4" fill="white"/>

              {/* secondary pins */}
              <circle cx="240" cy="240" r="9" fill="var(--ink-1)"/>
              <circle cx="240" cy="240" r="3" fill="white"/>
              <circle cx="340" cy="310" r="9" fill="var(--ink-1)"/>
              <circle cx="340" cy="310" r="3" fill="white"/>
            </svg>

            {/* map overlay chip */}
            <div className="glass" style={{
              position: "absolute", left: 18, top: 18,
              padding: "10px 16px 10px 12px", borderRadius: 999,
              display: "inline-flex", alignItems: "center", gap: 10,
              fontSize: 13, fontWeight: 500,
            }}>
              <Icon name="map" size={14}/>
              <span>3 direcciones en CDMX</span>
            </div>

            {/* map controls */}
            <div style={{ position: "absolute", right: 18, top: 18, display: "flex", flexDirection: "column", gap: 8 }}>
              <button style={{
                width: 42, height: 42, borderRadius: 14,
                background: "rgba(255,253,250,0.92)",
                backdropFilter: "saturate(180%) blur(20px)",
                boxShadow: "var(--shadow-sm)",
                display: "inline-flex", alignItems: "center", justifyContent: "center",
              }}><Icon name="plus" size={16}/></button>
              <button style={{
                width: 42, height: 42, borderRadius: 14,
                background: "rgba(255,253,250,0.92)",
                backdropFilter: "saturate(180%) blur(20px)",
                boxShadow: "var(--shadow-sm)",
                display: "inline-flex", alignItems: "center", justifyContent: "center",
              }}><Icon name="minus" size={16}/></button>
            </div>

            {/* coverage tooltip */}
            <div className="glass" style={{
              position: "absolute", left: 18, bottom: 18, right: 18,
              padding: 16, borderRadius: 20,
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <span style={{
                width: 38, height: 38, borderRadius: 12,
                background: "var(--leaf)", color: "white",
                display: "inline-flex", alignItems: "center", justifyContent: "center",
              }}><Icon name="check" size={16}/></span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>Las tres direcciones están en zona de cobertura.</div>
                <div style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 2 }}>Entrega bajo 25 min · sin cargo extra</div>
              </div>
            </div>
          </div>

          {/* RIGHT — address list */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {ACC_ADDRESSES.map(a => <AddressCard key={a.id} address={a}/>)}

            {/* add new — dashed */}
            <button style={{
              padding: 22, borderRadius: 22,
              background: "transparent",
              border: "1.5px dashed var(--line-strong)",
              color: "var(--ink-2)",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
              fontSize: 14, fontWeight: 500,
              transition: "all 200ms var(--ease-out)",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--surface)"; e.currentTarget.style.borderColor = "var(--brand)"; e.currentTarget.style.color = "var(--brand)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "var(--line-strong)"; e.currentTarget.style.color = "var(--ink-2)"; }}
            >
              <Icon name="plus" size={16}/> Añadir nueva dirección
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function AddressCard({ address }) {
  const a = address;
  const [hover, setHover] = useStateAcc(false);
  return (
    <div
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        padding: 22, borderRadius: 22,
        background: "var(--bg-elevated)",
        boxShadow: hover ? "var(--shadow-md)" : "var(--shadow-sm)",
        border: a.default ? "1.5px solid var(--brand)" : "1.5px solid transparent",
        transition: "all 240ms var(--ease-out)",
        transform: hover ? "translateY(-2px)" : "translateY(0)",
      }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
        <span style={{
          width: 48, height: 48, borderRadius: 15, flexShrink: 0,
          background: a.default ? "var(--brand-soft)" : "var(--surface)",
          color: a.default ? "var(--brand)" : "var(--ink-1)",
          display: "inline-flex", alignItems: "center", justifyContent: "center",
        }}>
          <Icon name={a.icon} size={22}/>
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div className="t-display" style={{ fontSize: 19, fontWeight: 600, letterSpacing: "-0.015em" }}>{a.label}</div>
            {a.default && (
              <Badge kind="soft">
                <Icon name="check" size={10}/> Por defecto
              </Badge>
            )}
          </div>
          <div style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.5, marginTop: 6 }}>
            {a.line}
          </div>
          <div style={{
            marginTop: 14, padding: "10px 14px",
            background: "var(--surface-warm)", borderRadius: 12,
            fontSize: 12.5, color: "var(--ink-2)",
            display: "inline-flex", alignItems: "center", gap: 8,
          }}>
            <Icon name="sparkle" size={12}/>
            <span><span style={{ fontWeight: 600 }}>Nota al rider:</span> {a.note}</span>
          </div>
        </div>
      </div>
      <div style={{
        display: "flex", gap: 8, marginTop: 18, paddingTop: 16,
        borderTop: "1px solid var(--line)",
      }}>
        <button className="btn btn-ghost btn-sm">
          <Icon name="filter" size={12}/> Editar
        </button>
        {!a.default && (
          <button className="btn btn-secondary btn-sm">
            <Icon name="check" size={12}/> Hacer predeterminada
          </button>
        )}
        <div style={{ flex: 1 }}/>
        <button style={{
          height: 36, padding: "0 14px", borderRadius: 999,
          background: "rgba(230,57,70,0.08)", color: "var(--warm-red)",
          fontSize: 13, fontWeight: 600,
          display: "inline-flex", alignItems: "center", gap: 6,
        }}>
          Eliminar
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   ORDERS SCREEN
   ============================================================ */
function OrdersScreen({ go }) {
  const [tab, setTab] = useStateAcc("all");
  const [search, setSearch] = useStateAcc("");
  const tabs = [
    { id: "all",  label: "Todos",      count: ACC_ORDERS.length },
    { id: "live", label: "En curso",   count: ACC_ORDERS.filter(o => o.status === "En camino").length },
    { id: "done", label: "Entregados", count: ACC_ORDERS.filter(o => o.status === "Entregado").length },
    { id: "cancel", label: "Cancelados", count: ACC_ORDERS.filter(o => o.status === "Cancelado").length },
  ];
  const list = ACC_ORDERS.filter(o => {
    if (tab === "live" && o.status !== "En camino") return false;
    if (tab === "done" && o.status !== "Entregado") return false;
    if (tab === "cancel" && o.status !== "Cancelado") return false;
    if (search && !o.names.toLowerCase().includes(search.toLowerCase()) && !o.id.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <section style={{ padding: "120px 0 80px" }}>
      <div className="container">

        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--ink-3)", marginBottom: 22 }}>
          <button onClick={() => go("home")}>Inicio</button>
          <Icon name="chevron-right" size={12}/>
          <button onClick={() => go("account")}>Mi cuenta</button>
          <Icon name="chevron-right" size={12}/>
          <span style={{ color: "var(--ink-1)", fontWeight: 500 }}>Pedidos</span>
        </div>

        <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", marginBottom: 36, flexWrap: "wrap", gap: 16 }}>
          <div>
            <div className="section-eyebrow">Historial</div>
            <h1 className="t-display" style={{ margin: "8px 0 0", fontSize: "clamp(40px, 5vw, 60px)" }}>
              <span className="num">24</span> pedidos este año.
            </h1>
            <p style={{ margin: "16px 0 0", fontSize: 16, color: "var(--ink-2)" }}>
              Has gastado <span className="num" style={{ color: "var(--ink-1)", fontWeight: 600 }}>$418.20</span> y evitado <span className="num" style={{ color: "var(--leaf)", fontWeight: 600 }}>9.6 kg</span> de CO₂ vs delivery tradicional.
            </p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-glass">
              <Icon name="filter" size={14}/> Últimos 30 días
            </button>
            <button className="btn btn-primary" onClick={() => go("menu")}>
              <Icon name="plus" size={14}/> Nuevo pedido
            </button>
          </div>
        </div>

        {/* Toolbar — tabs + search */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr auto", gap: 16,
          alignItems: "center", marginBottom: 20,
        }}>
          <div style={{ display: "flex", gap: 6 }}>
            {tabs.map(t => {
              const on = t.id === tab;
              return (
                <button key={t.id} onClick={() => setTab(t.id)} style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  height: 40, padding: "0 16px", borderRadius: 999,
                  background: on ? "var(--ink-1)" : "var(--bg-elevated)",
                  color: on ? "white" : "var(--ink-1)",
                  border: on ? "1px solid var(--ink-1)" : "1px solid var(--line)",
                  fontSize: 13, fontWeight: 500,
                  boxShadow: on ? "0 8px 20px rgba(20,16,12,0.18)" : "var(--shadow-xs)",
                  transition: "all 200ms",
                }}>
                  {t.label}
                  <span className="num" style={{
                    fontSize: 10.5, padding: "1px 7px", borderRadius: 999,
                    background: on ? "rgba(255,255,255,0.18)" : "var(--surface)",
                    color: on ? "white" : "var(--ink-3)",
                    fontWeight: 600,
                  }}>{t.count}</span>
                </button>
              );
            })}
          </div>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            height: 40, padding: "0 14px",
            background: "var(--bg-elevated)", border: "1px solid var(--line)",
            borderRadius: 999, minWidth: 280,
          }}>
            <Icon name="search" size={14}/>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar plato o #pedido…"
              style={{
                flex: 1, border: "none", outline: "none", background: "transparent",
                fontSize: 13.5,
              }}
            />
          </div>
        </div>

        {/* Orders table — header row */}
        <div style={{
          background: "var(--bg-elevated)", borderRadius: 24,
          boxShadow: "var(--shadow-sm)", overflow: "hidden",
        }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1.8fr 130px 130px 110px 160px",
            gap: 16, padding: "14px 22px",
            background: "var(--surface)",
            fontSize: 11, color: "var(--ink-3)",
            fontFamily: "var(--ff-mono)", letterSpacing: "0.08em", textTransform: "uppercase",
            fontWeight: 600,
          }}>
            <div>Pedido</div>
            <div>Detalle</div>
            <div>Estado</div>
            <div>Platos</div>
            <div>Total</div>
            <div style={{ textAlign: "right" }}>Acciones</div>
          </div>

          {list.map((o, i) => (
            <OrderRow key={o.id} order={o} last={i === list.length - 1}/>
          ))}

          {list.length === 0 && (
            <div style={{ textAlign: "center", padding: "80px 24px" }}>
              <div style={{
                width: 72, height: 72, margin: "0 auto 16px",
                borderRadius: 24, background: "var(--surface)",
                color: "var(--ink-3)",
                display: "inline-flex", alignItems: "center", justifyContent: "center",
              }}>
                <Icon name="bag" size={28}/>
              </div>
              <div style={{ fontSize: 17, fontWeight: 600 }}>Sin pedidos en esta categoría</div>
              <div style={{ fontSize: 14, color: "var(--ink-3)", marginTop: 6 }}>
                Cuando hagas un pedido, aparecerá aquí.
              </div>
            </div>
          )}
        </div>

        {/* small footer note */}
        <div style={{
          marginTop: 18, padding: "14px 18px", borderRadius: 16,
          background: "var(--surface-warm)",
          display: "flex", alignItems: "center", gap: 10,
          fontSize: 13, color: "var(--ink-2)",
        }}>
          <Icon name="sparkle" size={14}/>
          <span>Los pedidos se guardan por <span className="num" style={{ fontWeight: 600 }}>24 meses</span>. ¿Necesitas algo más antiguo? <button style={{ color: "var(--brand)", fontWeight: 600 }}>Contáctanos</button></span>
        </div>
      </div>
    </section>
  );
}

function OrderRow({ order, last }) {
  const o = order;
  const [hover, setHover] = useStateAcc(false);
  return (
    <div
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: "grid",
        gridTemplateColumns: "1.4fr 1.8fr 130px 130px 110px 160px",
        gap: 16, padding: "18px 22px",
        alignItems: "center",
        borderBottom: last ? "none" : "1px solid var(--line)",
        background: hover ? "var(--surface)" : "transparent",
        transition: "background 180ms",
      }}>
      <div>
        <div className="num" style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.06em" }}>#{o.id}</div>
        <div className="num" style={{ fontSize: 13.5, fontWeight: 500, marginTop: 4 }}>{o.at}</div>
        {o.eta && (
          <div style={{ fontSize: 11.5, color: "var(--brand)", marginTop: 4, display: "inline-flex", alignItems: "center", gap: 4 }} className="num">
            <Icon name="clock" size={11}/> {o.eta}
          </div>
        )}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
        <div style={{ display: "flex", flexShrink: 0 }}>
          {o.items.slice(0, 2).map((v, i) => (
            <FoodArt key={i} variant={v} style={{
              width: 40, height: 40, borderRadius: 12,
              border: "2px solid var(--bg-elevated)",
              marginLeft: i > 0 ? -10 : 0,
            }}/>
          ))}
        </div>
        <div style={{
          fontSize: 14, fontWeight: 500,
          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
          minWidth: 0,
        }}>{o.names}</div>
      </div>
      <div>
        <Badge kind={o.tone}>
          {o.status === "En camino" && (
            <span style={{ width: 5, height: 5, borderRadius: 999, background: "currentColor", animation: "pulse-soft 1.4s ease-in-out infinite" }}/>
          )}
          {o.status}
        </Badge>
      </div>
      <div className="num" style={{ fontSize: 13.5, color: "var(--ink-2)" }}>{o.count} {o.count === 1 ? "plato" : "platos"}</div>
      <Price value={o.total} size={15}/>
      <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
        {o.status === "Entregado" && (
          <button className="btn btn-secondary btn-sm">
            <Icon name="plus" size={11}/> Repetir
          </button>
        )}
        {o.status === "En camino" && (
          <button className="btn btn-primary btn-sm">
            <Icon name="truck" size={11}/> Seguir
          </button>
        )}
        {o.status === "Cancelado" && (
          <button className="btn btn-ghost btn-sm">
            Ver detalles
          </button>
        )}
        <button style={{
          width: 32, height: 32, borderRadius: 999,
          background: "var(--surface)",
          display: "inline-flex", alignItems: "center", justifyContent: "center",
        }}>
          <Icon name="more" size={14}/>
        </button>
      </div>
    </div>
  );
}

Object.assign(window, {
  AccountHub, AddressesScreen, OrdersScreen,
  ACC_ADDRESSES, ACC_ORDERS,
});
