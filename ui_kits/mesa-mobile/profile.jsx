/* eslint-disable */
/* ============================================================
   Mesa Mobile · Profile flow
   Perfil · Direcciones · Pedidos
   Mismo shell pattern (mm-screen / mm-topbar / mm-scroll / mm-bottombar)
   ============================================================ */

const MM_ADDRESSES = [
  { id: "a1", label: "Casa",     line: "Av. Reforma 222, Piso 8 · Cuauhtémoc, CDMX 06600", icon: "home",   default: true,  note: "Llamar al timbre" },
  { id: "a2", label: "Oficina",  line: "Calle Hamburgo 70, Piso 12 · Juárez, CDMX 06600", icon: "wallet", default: false, note: "Lobby principal, preguntar por Andrea" },
  { id: "a3", label: "Casa de mamá", line: "Av. Universidad 1850 · Coyoacán, CDMX 04510", icon: "heart-fill", default: false, note: "Edificio C, depto 304" },
];

const MM_ORDERS = [
  { id: "M-2841", at: "Hoy · 13:24",     items: "Bowl Tiger Mango, Matcha Latte",   total: 20.70, status: "En camino",  tone: "brand", art: "citrus", count: 2 },
  { id: "M-2832", at: "Mar 10 · 20:11", items: "Pizza Burrata, Cold Brew",         total: 22.40, status: "Entregado",  tone: "leaf",  art: "tomato", count: 2 },
  { id: "M-2820", at: "Mar 09 · 13:05", items: "Bowl Verde Tahini, Brownie 70%",   total: 18.30, status: "Entregado",  tone: "leaf",  art: "green",  count: 2 },
  { id: "M-2807", at: "Mar 06 · 19:42", items: "Sushi Omakase 10p",                total: 28.00, status: "Entregado",  tone: "leaf",  art: "berry",  count: 1 },
  { id: "M-2792", at: "Mar 02 · 14:18", items: "Bowl Poke Atún, Limonada Lavanda", total: 20.70, status: "Entregado",  tone: "leaf",  art: "purple", count: 2 },
  { id: "M-2778", at: "Feb 27 · 21:03", items: "Pizza Funghi Trufa, Cheesecake",   total: 26.30, status: "Cancelado",  tone: "red",   art: "choco",  count: 2 },
];

/* ─────────── PROFILE ─────────── */
function MMProfile() {
  return (
    <div className="mm-screen mesa-mobile-root">
      <div className="mm-ambient"/>
      <div className="mm-topbar" style={{ background: "transparent", borderBottom: "none", backdropFilter: "none", WebkitBackdropFilter: "none" }}>
        <MMNavRow
          left={<MMCircleBtn icon="chevron-left"/>}
          title="Mi cuenta"
          right={<MMCircleBtn icon="filter"/>}
        />
      </div>

      <div className="mm-scroll has-tabbar-pad">
        {/* identity card */}
        <div style={{ padding: "8px 16px 0" }}>
          <div style={{
            padding: 20, borderRadius: 26,
            background: "var(--bg-elevated)",
            boxShadow: "var(--shadow-md)",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", right: -50, top: -50,
              width: 200, height: 200, borderRadius: 999,
              background: "radial-gradient(circle, rgba(255,122,0,0.18), transparent 70%)",
            }}/>
            <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{
                width: 64, height: 64, borderRadius: 22,
                background: "linear-gradient(135deg, #FF9933, #E66B00)",
                color: "white", fontWeight: 600, fontSize: 22,
                fontFamily: "var(--ff-display)", letterSpacing: "-0.02em",
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 8px 18px rgba(255,122,0,0.32), inset 0 1px 0 rgba(255,255,255,0.4)",
              }}>AR</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontFamily: "var(--ff-display)", fontWeight: 600,
                  fontSize: 22, letterSpacing: "-0.025em", lineHeight: 1.1,
                }}>Andrea Rivera</div>
                <div style={{ fontSize: 12.5, color: "var(--ink-3)", marginTop: 4 }}>
                  andrea.rivera@mesa.mx · CDMX
                </div>
                <div style={{ marginTop: 10, display: "flex", gap: 6, alignItems: "center" }}>
                  <MMBadge style={{ background: "var(--ink-1)", color: "white" }}>
                    <MMIcon name="sparkle" size={10}/> Mesa Plus
                  </MMBadge>
                  <span style={{ fontSize: 11.5, color: "var(--ink-3)" }}>desde Ene 2026</span>
                </div>
              </div>
            </div>

            {/* stats row */}
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
              gap: 0, marginTop: 18,
              borderTop: "1px solid var(--line)", paddingTop: 16,
            }}>
              <ProfileStat label="Pedidos" value="24" sub="este mes"/>
              <div style={{ borderLeft: "1px solid var(--line)" }}>
                <ProfileStat label="Points" value="1,840" sub="Plata · ↑" brand/>
              </div>
              <div style={{ borderLeft: "1px solid var(--line)" }}>
                <ProfileStat label="CO₂" value="9.6 kg" sub="evitado" leaf/>
              </div>
            </div>
          </div>
        </div>

        {/* live order callout */}
        <div style={{ padding: "14px 16px 0" }}>
          <div style={{
            padding: 14, borderRadius: 20,
            background: "linear-gradient(135deg, #FFF6E9 0%, #FFE6CC 100%)",
            position: "relative", overflow: "hidden",
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <div style={{
              position: "absolute", right: -30, bottom: -30,
              width: 140, height: 140, borderRadius: 999,
              background: "radial-gradient(circle, rgba(255,122,0,0.18), transparent 70%)",
            }}/>
            <span style={{
              position: "relative",
              width: 44, height: 44, borderRadius: 14,
              background: "var(--brand)", color: "white",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 8px 20px rgba(255,122,0,0.32)",
            }}><MMIcon name="truck" size={18}/></span>
            <div style={{ position: "relative", flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{
                  width: 6, height: 6, borderRadius: 999, background: "var(--brand)",
                  animation: "mm-pulse 1.4s ease-in-out infinite",
                }}/>
                <span style={{ fontSize: 11, fontWeight: 600, color: "var(--brand)", letterSpacing: "0.04em", textTransform: "uppercase" }}>En camino</span>
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>
                Pedido <span className="mm-num">#M-2841</span> · llega en <span className="mm-num">14</span> min
              </div>
            </div>
            <MMIcon name="chevron-right" size={16}/>
            <style>{`@keyframes mm-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }`}</style>
          </div>
        </div>

        {/* quick actions */}
        <div style={{ padding: "16px 16px 0" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <QuickAction icon="map"    title="Direcciones" count="3"/>
            <QuickAction icon="wallet" title="Métodos de pago" count="2"/>
            <QuickAction icon="heart"  title="Favoritos" count="12"/>
            <QuickAction icon="sparkle" title="Invita y gana" sub="$50 por amigo" tone="brand"/>
          </div>
        </div>

        {/* recent orders preview */}
        <div className="mm-section-h" style={{ marginTop: 26 }}>
          <div>
            <div className="mm-eyebrow">Pedidos</div>
            <h2>Tus últimos pedidos.</h2>
          </div>
          <button style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 13, fontWeight: 500 }}>
            Ver todos <MMIcon name="chevron-right" size={13}/>
          </button>
        </div>
        <div style={{ padding: "0 16px" }}>
          {MM_ORDERS.slice(0, 3).map(o => <MMOrderRow key={o.id} order={o} compact/>)}
        </div>

        {/* settings list */}
        <div className="mm-section-h" style={{ marginTop: 26 }}>
          <div>
            <div className="mm-eyebrow">Cuenta</div>
            <h2>Preferencias.</h2>
          </div>
        </div>
        <div style={{ padding: "0 16px" }}>
          <div style={{
            background: "var(--bg-elevated)", borderRadius: 20,
            boxShadow: "var(--shadow-sm)", overflow: "hidden",
          }}>
            <SettingRow icon="user"   label="Datos personales"   sub="Nombre, email, teléfono"/>
            <SettingRow icon="map"    label="Direcciones"        sub="3 guardadas"/>
            <SettingRow icon="wallet" label="Métodos de pago"    sub="Apple Pay · Visa •• 4421"/>
            <SettingRow icon="sparkle" label="Mesa Plus"          sub="Renueva 14 Feb · $7.99"  badge/>
            <SettingRow icon="leaf"   label="Preferencias"        sub="Vegano · Sin gluten · Sin cebolla"/>
            <SettingRow icon="filter" label="Notificaciones"      sub="Pedidos, ofertas, novedades"/>
            <SettingRow icon="close"  label="Cerrar sesión"      destructive last/>
          </div>
        </div>

        <div style={{ textAlign: "center", padding: "24px 0 4px", fontSize: 11, color: "var(--ink-3)" }} className="mm-num">
          v 4.2.1 · build 8421
        </div>
      </div>

      <MMTabBar active="user"/>
    </div>
  );
}

const ProfileStat = ({ label, value, sub, brand, leaf }) => {
  const c = brand ? "var(--brand)" : leaf ? "#3D5E22" : "var(--ink-1)";
  return (
    <div style={{ padding: "0 6px", textAlign: "center" }}>
      <div className="mm-num" style={{
        fontFamily: "var(--ff-display)", fontWeight: 600,
        fontSize: 22, letterSpacing: "-0.025em", color: c,
      }}>{value}</div>
      <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>{label}</div>
      <div style={{ fontSize: 10.5, color: c, marginTop: 1, fontWeight: 500 }}>{sub}</div>
    </div>
  );
};

const QuickAction = ({ icon, title, sub, count, tone }) => {
  const isBrand = tone === "brand";
  return (
    <button style={{
      textAlign: "left", padding: 14, borderRadius: 18,
      background: isBrand ? "var(--ink-1)" : "var(--bg-elevated)",
      color: isBrand ? "white" : "var(--ink-1)",
      boxShadow: "var(--shadow-sm)",
      display: "flex", alignItems: "center", gap: 12,
      position: "relative", overflow: "hidden",
    }}>
      {isBrand && (
        <div style={{
          position: "absolute", right: -30, top: -30,
          width: 120, height: 120, borderRadius: 999,
          background: "radial-gradient(circle, rgba(255,122,0,0.35), transparent 70%)",
        }}/>
      )}
      <span style={{
        position: "relative",
        width: 38, height: 38, borderRadius: 12,
        background: isBrand ? "rgba(255,255,255,0.14)" : "var(--surface)",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
      }}>
        <MMIcon name={icon} size={17}/>
      </span>
      <div style={{ position: "relative", flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13.5, fontWeight: 600 }}>{title}</div>
        <div style={{ fontSize: 11.5, color: isBrand ? "rgba(255,255,255,0.7)" : "var(--ink-3)", marginTop: 1 }}>
          {count ? <span className="mm-num">{count}</span> : sub}
        </div>
      </div>
    </button>
  );
};

const SettingRow = ({ icon, label, sub, destructive, last, badge }) => (
  <button style={{
    width: "100%", display: "flex", alignItems: "center", gap: 14,
    padding: "14px 16px",
    borderBottom: last ? "none" : "1px solid var(--line)",
    textAlign: "left",
  }}>
    <span style={{
      width: 34, height: 34, borderRadius: 11,
      background: destructive ? "rgba(230,57,70,0.12)" : "var(--surface)",
      color: destructive ? "var(--warm-red)" : "var(--ink-1)",
      display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
    }}>
      <MMIcon name={icon} size={16}/>
    </span>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 14, fontWeight: 500, color: destructive ? "var(--warm-red)" : "var(--ink-1)" }}>{label}</div>
      {sub && <div style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 1 }}>{sub}</div>}
    </div>
    {badge && <span style={{
      padding: "3px 9px", borderRadius: 999, background: "var(--brand-soft)", color: "var(--brand-ink)",
      fontSize: 10.5, fontWeight: 600,
    }}>Activo</span>}
    {!destructive && <MMIcon name="chevron-right" size={15} stroke={1.4}/>}
  </button>
);

/* ─────────── ADDRESSES ─────────── */
function MMAddresses() {
  return (
    <div className="mm-screen mesa-mobile-root">
      <div className="mm-ambient"/>
      <div className="mm-topbar">
        <MMNavRow
          left={<MMCircleBtn icon="chevron-left"/>}
          title="Direcciones"
          right={<MMCircleBtn icon="plus"/>}
        />
      </div>

      <div className="mm-scroll">
        <div style={{ padding: "12px 16px 6px" }}>
          <div className="mm-eyebrow">Tus lugares</div>
          <h1 style={{
            fontFamily: "var(--ff-display)", fontWeight: 600,
            fontSize: 28, lineHeight: 1.06, letterSpacing: "-0.03em",
            margin: "4px 0 6px", textWrap: "balance",
          }}>¿A dónde llevamos la comida?</h1>
          <div style={{ fontSize: 13, color: "var(--ink-3)" }}>
            Guarda hasta 5 direcciones para pedir más rápido.
          </div>
        </div>

        {/* map preview */}
        <div style={{ padding: "16px 16px 6px" }}>
          <div style={{
            aspectRatio: "16 / 8.5", borderRadius: 22,
            background: "linear-gradient(135deg, #F7F2EA 0%, #FFE9D5 100%)",
            position: "relative", overflow: "hidden",
            boxShadow: "var(--shadow-xs)",
          }}>
            <svg viewBox="0 0 240 130" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
              <path d="M0 80 Q 60 70 120 50 T 240 30" fill="none" stroke="rgba(20,16,12,0.08)" strokeWidth="2"/>
              <path d="M0 60 Q 50 50 120 40 T 240 50" fill="none" stroke="rgba(20,16,12,0.08)" strokeWidth="2"/>
              <path d="M30 0 L 30 130" stroke="rgba(20,16,12,0.05)" strokeWidth="1"/>
              <path d="M120 0 L 120 130" stroke="rgba(20,16,12,0.05)" strokeWidth="1"/>
              <path d="M200 0 L 200 130" stroke="rgba(20,16,12,0.05)" strokeWidth="1"/>
              <path d="M0 40 L 240 40" stroke="rgba(20,16,12,0.05)" strokeWidth="1"/>
              <path d="M0 90 L 240 90" stroke="rgba(20,16,12,0.05)" strokeWidth="1"/>
              {/* pins */}
              <circle cx="60" cy="55" r="6" fill="var(--brand)"/>
              <circle cx="60" cy="55" r="11" fill="var(--brand)" opacity="0.25"/>
              <circle cx="130" cy="78" r="5" fill="var(--ink-1)"/>
              <circle cx="190" cy="40" r="5" fill="var(--ink-1)"/>
            </svg>
            <div style={{
              position: "absolute", left: 14, top: 14,
              padding: "6px 10px", borderRadius: 999,
              background: "rgba(255,253,250,0.9)",
              backdropFilter: "saturate(180%) blur(14px)",
              fontSize: 11, fontWeight: 600,
              display: "inline-flex", alignItems: "center", gap: 6,
            }}>
              <MMIcon name="map" size={11}/>
              <span>3 direcciones en CDMX</span>
            </div>
            <button style={{
              position: "absolute", right: 14, bottom: 14,
              padding: "8px 14px", borderRadius: 999,
              background: "var(--ink-1)", color: "white",
              fontSize: 12, fontWeight: 600,
              display: "inline-flex", alignItems: "center", gap: 6,
              boxShadow: "0 8px 20px rgba(20,16,12,0.25)",
            }}>
              <MMIcon name="map" size={12}/> Ver mapa
            </button>
          </div>
        </div>

        {/* address cards */}
        <div style={{ padding: "16px 16px 6px" }}>
          {MM_ADDRESSES.map((a, i) => (
            <MMAddressCard key={a.id} address={a} last={i === MM_ADDRESSES.length - 1}/>
          ))}
        </div>

        {/* add new */}
        <div style={{ padding: "8px 16px 24px" }}>
          <button style={{
            width: "100%", height: 56, borderRadius: 18,
            background: "transparent",
            border: "1.5px dashed var(--line-strong)",
            color: "var(--ink-2)",
            display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
            fontSize: 14, fontWeight: 500,
          }}>
            <MMIcon name="plus" size={16}/> Añadir nueva dirección
          </button>
        </div>
      </div>
    </div>
  );
}

function MMAddressCard({ address, last }) {
  const a = address;
  return (
    <div style={{
      padding: 16, borderRadius: 20, marginBottom: last ? 0 : 10,
      background: "var(--bg-elevated)", boxShadow: "var(--shadow-sm)",
      border: a.default ? "1.5px solid var(--brand)" : "1.5px solid transparent",
      position: "relative",
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
        <span style={{
          width: 40, height: 40, borderRadius: 13, flexShrink: 0,
          background: a.default ? "var(--brand-soft)" : "var(--surface)",
          color: a.default ? "var(--brand)" : "var(--ink-1)",
          display: "inline-flex", alignItems: "center", justifyContent: "center",
        }}>
          <MMIcon name={a.icon} size={18}/>
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ fontWeight: 600, fontSize: 14.5, letterSpacing: "-0.01em" }}>{a.label}</div>
            {a.default && (
              <MMBadge kind="soft">
                <MMIcon name="check" size={9}/> Por defecto
              </MMBadge>
            )}
          </div>
          <div style={{ fontSize: 12.5, color: "var(--ink-3)", lineHeight: 1.45, marginTop: 4 }}>
            {a.line}
          </div>
          {a.note && (
            <div style={{
              marginTop: 10, padding: "6px 10px",
              background: "var(--surface-warm)", borderRadius: 10,
              fontSize: 11.5, color: "var(--ink-2)",
              display: "inline-flex", alignItems: "center", gap: 6,
            }}>
              <MMIcon name="sparkle" size={11}/> {a.note}
            </div>
          )}
        </div>
      </div>
      <div style={{
        display: "flex", gap: 8, marginTop: 14, paddingTop: 12,
        borderTop: "1px solid var(--line)",
      }}>
        <button style={{
          flex: 1, height: 36, borderRadius: 12,
          background: "var(--surface)", color: "var(--ink-1)",
          fontSize: 12.5, fontWeight: 600,
          display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6,
        }}>
          Editar
        </button>
        {!a.default && (
          <button style={{
            flex: 1, height: 36, borderRadius: 12,
            background: "var(--ink-1)", color: "white",
            fontSize: 12.5, fontWeight: 600,
            display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6,
          }}>
            <MMIcon name="check" size={12}/> Usar
          </button>
        )}
        <button style={{
          width: 40, height: 36, borderRadius: 12,
          background: "rgba(230,57,70,0.08)", color: "var(--warm-red)",
          display: "inline-flex", alignItems: "center", justifyContent: "center",
        }}>
          <MMIcon name="close" size={14} stroke={1.8}/>
        </button>
      </div>
    </div>
  );
}

/* ─────────── ORDERS ─────────── */
function MMOrders() {
  const [tab, setTab] = React.useState("all");
  const tabs = [
    { id: "all",  label: "Todos",     count: MM_ORDERS.length },
    { id: "live", label: "En curso",  count: MM_ORDERS.filter(o => o.status === "En camino").length },
    { id: "done", label: "Entregados", count: MM_ORDERS.filter(o => o.status === "Entregado").length },
  ];
  const list = tab === "live"
    ? MM_ORDERS.filter(o => o.status === "En camino")
    : tab === "done"
    ? MM_ORDERS.filter(o => o.status === "Entregado")
    : MM_ORDERS;

  return (
    <div className="mm-screen mesa-mobile-root">
      <div className="mm-ambient"/>
      <div className="mm-topbar">
        <MMNavRow
          left={<MMCircleBtn icon="chevron-left"/>}
          title="Mis pedidos"
          right={<MMCircleBtn icon="filter"/>}
        />
      </div>

      <div className="mm-scroll has-tabbar-pad">
        <div style={{ padding: "12px 16px 6px" }}>
          <div className="mm-eyebrow">Historial</div>
          <h1 style={{
            fontFamily: "var(--ff-display)", fontWeight: 600,
            fontSize: 28, lineHeight: 1.06, letterSpacing: "-0.03em",
            margin: "4px 0 6px", textWrap: "balance",
          }}>24 pedidos este año.</h1>
          <div style={{ fontSize: 13, color: "var(--ink-3)" }}>
            Has gastado <span className="mm-num" style={{ color: "var(--ink-1)", fontWeight: 600 }}>$418.20</span> · ahorraste <span className="mm-num" style={{ color: "var(--leaf)", fontWeight: 600 }}>9.6 kg</span> de CO₂.
          </div>
        </div>

        {/* tabs */}
        <div style={{ display: "flex", gap: 6, padding: "16px 16px 4px" }}>
          {tabs.map(t => {
            const on = t.id === tab;
            return (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                flex: 1, height: 38, borderRadius: 12,
                background: on ? "var(--ink-1)" : "var(--bg-elevated)",
                color: on ? "white" : "var(--ink-1)",
                border: on ? "1px solid var(--ink-1)" : "1px solid var(--line)",
                fontWeight: 600, fontSize: 13,
                display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6,
              }}>
                {t.label}
                <span className="mm-num" style={{
                  fontSize: 10.5, padding: "1px 6px", borderRadius: 999,
                  background: on ? "rgba(255,255,255,0.18)" : "var(--surface)",
                  color: on ? "white" : "var(--ink-3)",
                  fontWeight: 600,
                }}>{t.count}</span>
              </button>
            );
          })}
        </div>

        {/* list */}
        <div style={{ padding: "14px 16px 6px" }}>
          {list.map(o => <MMOrderRow key={o.id} order={o}/>)}
        </div>

        {/* empty state inside tab */}
        {list.length === 0 && (
          <div style={{ textAlign: "center", padding: "40px 24px" }}>
            <div style={{
              width: 60, height: 60, margin: "0 auto 14px", borderRadius: 18,
              background: "var(--surface)", color: "var(--ink-3)",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
            }}>
              <MMIcon name="bag" size={24}/>
            </div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Sin pedidos en esta categoría</div>
            <div style={{ fontSize: 13, color: "var(--ink-3)", marginTop: 4 }}>
              Cuando hagas un pedido, aparecerá aquí.
            </div>
          </div>
        )}
      </div>

      <MMTabBar active="user"/>
    </div>
  );
}

function MMOrderRow({ order, compact }) {
  const o = order;
  return (
    <div style={{
      padding: compact ? 12 : 14, borderRadius: 18, marginBottom: 8,
      background: "var(--bg-elevated)", boxShadow: "var(--shadow-xs)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <MMFA variant={o.art} style={{ width: compact ? 44 : 52, height: compact ? 44 : 52, borderRadius: 14, flexShrink: 0 }}/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <span className="mm-num" style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.04em" }}>#{o.id}</span>
            <span style={{ width: 2, height: 2, borderRadius: 999, background: "var(--ink-4)" }}/>
            <span className="mm-num" style={{ fontSize: 11, color: "var(--ink-3)" }}>{o.at}</span>
          </div>
          <div style={{ fontWeight: 600, fontSize: 13.5, letterSpacing: "-0.01em", lineHeight: 1.25, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{o.items}</div>
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <MMPrice value={o.total} size={14}/>
        </div>
      </div>
      {!compact && (
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12, paddingTop: 12, borderTop: "1px solid var(--line)" }}>
          <MMBadge kind={o.tone}>
            {o.status === "En camino" && (
              <span style={{ width: 5, height: 5, borderRadius: 999, background: "currentColor", animation: "mm-pulse 1.4s ease-in-out infinite" }}/>
            )}
            {o.status}
          </MMBadge>
          <span style={{ fontSize: 11, color: "var(--ink-3)" }} className="mm-num">{o.count} {o.count === 1 ? "plato" : "platos"}</span>
          <div style={{ flex: 1 }}/>
          {o.status === "Entregado" && (
            <button style={{
              height: 32, padding: "0 12px", borderRadius: 999,
              background: "var(--ink-1)", color: "white",
              fontSize: 12, fontWeight: 600,
              display: "inline-flex", alignItems: "center", gap: 6,
            }}>
              <MMIcon name="plus" size={11}/> Repetir
            </button>
          )}
          {o.status === "En camino" && (
            <button style={{
              height: 32, padding: "0 12px", borderRadius: 999,
              background: "var(--brand)", color: "white",
              fontSize: 12, fontWeight: 600,
              display: "inline-flex", alignItems: "center", gap: 6,
            }}>
              <MMIcon name="truck" size={11}/> Seguir
            </button>
          )}
          {o.status === "Cancelado" && (
            <button style={{
              height: 32, padding: "0 12px", borderRadius: 999,
              background: "var(--surface)", color: "var(--ink-1)",
              fontSize: 12, fontWeight: 600,
            }}>
              Ver detalles
            </button>
          )}
        </div>
      )}
      {compact && (
        <div style={{ marginTop: 8 }}>
          <MMBadge kind={o.tone}>{o.status}</MMBadge>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { MMProfile, MMAddresses, MMOrders, MMOrderRow, MMAddressCard, MM_ADDRESSES, MM_ORDERS });
