/* eslint-disable */
/* ============================================================
   Mesa Mobile · Shared atoms (icons, food art, price, badges)
   ============================================================ */

const MMIcon = ({ name, size = 20, stroke = 1.6, ...rest }) => {
  const p = {
    width: size, height: size, viewBox: "0 0 24 24",
    fill: "none", stroke: "currentColor", strokeWidth: stroke,
    strokeLinecap: "round", strokeLinejoin: "round", ...rest,
  };
  switch (name) {
    case "search":        return <svg {...p}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
    case "bag":           return <svg {...p}><path d="M6 8h12l-1 12.5a2 2 0 0 1-2 1.5H9a2 2 0 0 1-2-1.5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>;
    case "user":          return <svg {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>;
    case "home":          return <svg {...p}><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1v-9z"/></svg>;
    case "compass":       return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="m15 9-4 1.5L9.5 15 14 13.5 15 9z"/></svg>;
    case "heart":         return <svg {...p}><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>;
    case "heart-fill":    return <svg {...p} fill="currentColor" stroke="none"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>;
    case "star":          return <svg {...p} fill="currentColor" stroke="none"><path d="M12 2l2.9 6.1 6.6.6-5 4.7 1.5 6.5L12 16.8 5.9 19.9l1.5-6.5-5-4.7 6.6-.6L12 2z"/></svg>;
    case "clock":         return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case "flame":         return <svg {...p}><path d="M12 22c4 0 7-3 7-7 0-2.5-1.5-4-3-6-1.5-2-1-4-1-4S9 7 8 11c-1 0-2-1-2-3 0 0-3 3-3 7 0 4 3 7 9 7z"/></svg>;
    case "leaf":          return <svg {...p}><path d="M4 20c0-10 6-16 16-16 0 10-6 16-16 16z"/><path d="M4 20 14 10"/></svg>;
    case "check":         return <svg {...p}><path d="M4 12l5 5L20 6"/></svg>;
    case "filter":        return <svg {...p}><path d="M4 6h16M7 12h10M10 18h4"/></svg>;
    case "sparkle":       return <svg {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>;
    case "mic":           return <svg {...p}><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>;
    case "map":           return <svg {...p}><path d="M12 22s-7-7-7-12a7 7 0 0 1 14 0c0 5-7 12-7 12z"/><circle cx="12" cy="10" r="3"/></svg>;
    case "wallet":        return <svg {...p}><path d="M3 8a2 2 0 0 1 2-2h12l4 4v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z"/><circle cx="17" cy="13" r="1.4"/></svg>;
    case "truck":         return <svg {...p}><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>;
    case "plus":          return <svg {...p}><path d="M12 5v14M5 12h14"/></svg>;
    case "minus":         return <svg {...p}><path d="M5 12h14"/></svg>;
    case "close":         return <svg {...p}><path d="M6 6l12 12M6 18L18 6"/></svg>;
    case "chevron-left":  return <svg {...p}><path d="m15 6-6 6 6 6"/></svg>;
    case "chevron-right": return <svg {...p}><path d="m9 6 6 6-6 6"/></svg>;
    case "chevron-down":  return <svg {...p}><path d="m6 9 6 6 6-6"/></svg>;
    case "arrow-right":   return <svg {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>;
    case "bowl":          return <svg {...p}><path d="M3 11h18a9 9 0 0 1-18 0zM7 7c0-1 1-2 2-2M12 5c0-1 1-2 2-2M16 7c0-1 1-2 2-2"/></svg>;
    case "salad":         return <svg {...p}><path d="M3 12h18a9 9 0 0 1-18 0z"/><path d="M7 9c1-2 4-3 5-1M13 8c1-2 4-2 5 0"/></svg>;
    case "pizza":         return <svg {...p}><path d="M12 3 3 21h18L12 3z"/><circle cx="10" cy="14" r="1"/><circle cx="14" cy="16" r="1"/></svg>;
    case "fish":          return <svg {...p}><path d="M3 12c4-5 11-5 15 0-4 5-11 5-15 0z"/><path d="M18 12c1-1 3-1 3 0s-2 1-3 0z"/></svg>;
    case "coffee":        return <svg {...p}><path d="M4 8h14v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8zM18 10h2a2 2 0 0 1 0 4h-2M8 3v2M12 3v2"/></svg>;
    case "dessert":       return <svg {...p}><path d="M6 11h12l-1 8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2l-1-8z"/><path d="M9 11a3 3 0 0 1 6 0M12 4v3"/></svg>;
    case "drink":         return <svg {...p}><path d="M7 4h10l-1 16a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2L7 4z"/><path d="M7.4 9h9.2"/></svg>;
    case "grid":          return <svg {...p}><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>;
    case "apple-pay":     return <svg {...p} fill="currentColor" stroke="none"><path d="M17 14.8c0-2 1.6-2.9 1.7-3-0.9-1.4-2.4-1.6-2.9-1.6-1.2-0.1-2.4 0.7-3 0.7-0.6 0-1.6-0.7-2.6-0.7-1.3 0-2.6 0.8-3.2 2-1.4 2.4-0.4 6 1 8 0.7 1 1.5 2.1 2.5 2 1 0 1.4-0.6 2.6-0.6 1.2 0 1.6 0.6 2.6 0.6 1.1 0 1.8-1 2.4-2 0.8-1.1 1.1-2.2 1.1-2.3-0.1 0-2.2-0.8-2.2-3.1zM15.4 8.5c0.5-0.6 0.8-1.5 0.7-2.4-0.8 0-1.7 0.5-2.2 1.2-0.4 0.6-0.8 1.4-0.7 2.3 0.9 0 1.8-0.5 2.2-1.1z"/></svg>;
    default: return null;
  }
};

const MMFA = ({ variant = "citrus", style, className = "" }) => (
  <div className={`mm-fa ${variant} ${className}`} style={style}/>
);

const MMBadge = ({ children, kind = "default", style }) => {
  const map = {
    default: { background: "rgba(20,16,12,0.07)", color: "var(--ink-1)" },
    brand:   { background: "var(--brand)", color: "white" },
    soft:    { background: "var(--brand-soft)", color: "var(--brand-ink)" },
    yellow:  { background: "rgba(255,201,58,0.22)", color: "#7A5500" },
    red:     { background: "rgba(230,57,70,0.12)", color: "#A21321" },
    leaf:    { background: "rgba(94,138,58,0.14)", color: "#3D5E22" },
    dark:    { background: "var(--ink-1)", color: "white" },
  };
  return <span className="mm-badge" style={{ ...map[kind], ...style }}>{children}</span>;
};

const MMStars = ({ value, size = 11 }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 3, color: "var(--warm-yellow)" }}>
    <MMIcon name="star" size={size}/>
    <span className="mm-num" style={{ color: "var(--ink-1)", fontSize: 12, fontWeight: 600 }}>{value.toFixed(1)}</span>
  </span>
);

const MMPrice = ({ value, size = 16, color = "var(--ink-1)" }) => (
  <span className="mm-num" style={{
    fontFamily: "var(--ff-display)", fontWeight: 600,
    fontSize: size, color, letterSpacing: "-0.02em",
  }}>
    <span style={{ fontSize: size * 0.72, marginRight: 1, opacity: 0.6 }}>$</span>{value.toFixed(2)}
  </span>
);

const MMCounter = ({ value, onChange, min = 0 }) => (
  <div style={{
    display: "inline-flex", alignItems: "center",
    background: "var(--surface)", borderRadius: 999, height: 36, padding: 4,
  }}>
    <button onClick={() => onChange(Math.max(min, value - 1))} style={{
      width: 28, height: 28, borderRadius: 999,
      color: value <= min ? "var(--ink-4)" : "var(--ink-1)",
      display: "inline-flex", alignItems: "center", justifyContent: "center",
    }}><MMIcon name="minus" size={13}/></button>
    <span className="mm-num" style={{ minWidth: 22, textAlign: "center", fontWeight: 600, fontSize: 14 }}>{value}</span>
    <button onClick={() => onChange(value + 1)} style={{
      width: 28, height: 28, borderRadius: 999,
      display: "inline-flex", alignItems: "center", justifyContent: "center",
    }}><MMIcon name="plus" size={13}/></button>
  </div>
);

const MMTopBar = ({ left, title, right, transparent }) => (
  <div style={{
    position: "sticky", top: 0, zIndex: 5,
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "8px 16px 12px",
    background: transparent ? "transparent" : "rgba(250,248,244,0.85)",
    backdropFilter: transparent ? "none" : "saturate(180%) blur(16px)",
    WebkitBackdropFilter: transparent ? "none" : "saturate(180%) blur(16px)",
    borderBottom: transparent ? "none" : "1px solid var(--line)",
  }}>
    <div style={{ width: 44, display: "flex", justifyContent: "flex-start" }}>{left}</div>
    <div style={{ flex: 1, textAlign: "center", fontWeight: 600, fontSize: 16, letterSpacing: "-0.01em" }}>{title}</div>
    <div style={{ width: 44, display: "flex", justifyContent: "flex-end" }}>{right}</div>
  </div>
);

const MMCircleBtn = ({ icon, onClick, badge, glass, dark }) => (
  <button onClick={onClick} style={{
    position: "relative",
    width: 40, height: 40, borderRadius: 999,
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    background: dark ? "var(--ink-1)" : glass ? "rgba(255,255,255,0.84)" : "rgba(20,16,12,0.05)",
    color: dark ? "white" : "var(--ink-1)",
    backdropFilter: glass ? "blur(14px)" : "none",
    WebkitBackdropFilter: glass ? "blur(14px)" : "none",
    boxShadow: glass ? "0 4px 14px rgba(20,16,12,0.08)" : "none",
  }}>
    <MMIcon name={icon} size={17}/>
    {badge != null && badge > 0 && (
      <span className="mm-num" style={{
        position: "absolute", top: -2, right: -2,
        background: "var(--brand)", color: "white",
        height: 17, minWidth: 17, padding: "0 5px",
        borderRadius: 999, fontSize: 10, fontWeight: 700,
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 0 0 2px var(--bg)",
      }}>{badge}</span>
    )}
  </button>
);

const MMTabBar = ({ active = "home", onChange = () => {} }) => {
  const tabs = [
    { id: "home", icon: "home" },
    { id: "search", icon: "search" },
    { id: "bag", icon: "bag", brand: true },
    { id: "fav", icon: "heart" },
    { id: "user", icon: "user" },
  ];
  return (
    <div className="mm-tabbar">
      {tabs.map(t => (
        <button key={t.id} onClick={() => onChange(t.id)} className={`mm-tab ${active === t.id ? "on" : ""} ${t.brand ? "brand" : ""}`}>
          <MMIcon name={t.icon} size={20} stroke={1.8}/>
        </button>
      ))}
    </div>
  );
};

/* shared product data — mirrors desktop */
const MM_PRODUCTS = [
  { id: "p01", name: "Bowl Tiger Mango",   chef: "Cocina Mesa",     price: 14.50, eta: 18, kcal: 540, tag: "Nuevo",   cat: "bowls",  art: "citrus", rating: 4.9, reviews: 312, desc: "Arroz jazmín, salmón curado, mango asado, sésamo negro y vinagreta yuzu." },
  { id: "p02", name: "Pizza Burrata Estate", chef: "Forno 612",     price: 16.90, eta: 22, kcal: 720, tag: "Top",      cat: "pizza",  art: "tomato", rating: 4.8, reviews: 488, desc: "Masa de fermentación lenta 48h, tomate San Marzano, burrata di bufala, albahaca." },
  { id: "p03", name: "Matcha Latte Helado", chef: "Casa Matcha",    price:  6.20, eta:  9, kcal: 180, tag: null,       cat: "drinks", art: "matcha", rating: 4.7, reviews: 201, desc: "Matcha ceremonial uji, leche de avena barista, vainilla de Madagascar." },
  { id: "p04", name: "Sushi Omakase 10p",   chef: "Itamae Daichi",  price: 28.00, eta: 28, kcal: 620, tag: "Premium",  cat: "sushi",  art: "berry",  rating: 5.0, reviews: 144, desc: "Selección del chef, pescado fresco del día, arroz akazu templado." },
  { id: "p05", name: "Bowl Verde Tahini",   chef: "Cocina Mesa",    price: 12.40, eta: 16, kcal: 460, tag: "Vegano",   cat: "bowls",  art: "green",  rating: 4.8, reviews: 276, desc: "Kale, quinoa negra, garbanzos crocantes, aguacate, tahini de limón." },
  { id: "p06", name: "Cheesecake Yuzu",     chef: "Pastelería Norte", price: 7.80, eta: 12, kcal: 410, tag: null,      cat: "dessert",art: "cream",  rating: 4.9, reviews: 359, desc: "Base de galleta tostada, queso fresco, gel de yuzu, frutos rojos." },
  { id: "p07", name: "Brownie 70%",         chef: "Pastelería Norte", price: 5.90, eta: 10, kcal: 520, tag: "Top",     cat: "dessert",art: "choco",  rating: 4.9, reviews: 401, desc: "Chocolate Valrhona 70%, sal Maldon, núcleo fluido." },
  { id: "p08", name: "Limonada Lavanda",    chef: "Casa Matcha",     price: 4.80, eta:  7, kcal: 110, tag: "Verano",   cat: "drinks", art: "purple", rating: 4.6, reviews: 156, desc: "Limón siciliano, lavanda fresca, agave, agua mineral con gas." },
];
const MM_CATEGORIES = [
  { id: "all", label: "Todo", icon: "grid" },
  { id: "bowls", label: "Bowls", icon: "bowl" },
  { id: "pizza", label: "Pizza", icon: "pizza" },
  { id: "sushi", label: "Sushi", icon: "fish" },
  { id: "drinks", label: "Bebidas", icon: "drink" },
  { id: "coffee", label: "Café", icon: "coffee" },
  { id: "dessert", label: "Postres", icon: "dessert" },
];

Object.assign(window, {
  MMIcon, MMFA, MMBadge, MMStars, MMPrice, MMCounter,
  MMTopBar, MMCircleBtn, MMTabBar,
  MM_PRODUCTS, MM_CATEGORIES,
});
