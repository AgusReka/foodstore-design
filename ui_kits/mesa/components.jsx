/* eslint-disable */
const { useState, useEffect, useRef, useMemo, useCallback } = React;

/* ============================================================
   ICONS — minimal stroke set
   ============================================================ */
const Icon = ({ name, size = 20, stroke = 1.6, ...rest }) => {
  const props = {
    width: size, height: size, viewBox: "0 0 24 24",
    fill: "none", stroke: "currentColor", strokeWidth: stroke,
    strokeLinecap: "round", strokeLinejoin: "round", ...rest,
  };
  switch (name) {
    case "search": return <svg {...props}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
    case "bag": return <svg {...props}><path d="M6 8h12l-1 12.5a2 2 0 0 1-2 1.5H9a2 2 0 0 1-2-1.5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>;
    case "user": return <svg {...props}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>;
    case "menu": return <svg {...props}><path d="M4 7h16M4 12h16M4 17h16"/></svg>;
    case "close": return <svg {...props}><path d="M6 6l12 12M6 18L18 6"/></svg>;
    case "arrow-right": return <svg {...props}><path d="M5 12h14M13 5l7 7-7 7"/></svg>;
    case "arrow-up-right": return <svg {...props}><path d="M7 17 17 7M9 7h8v8"/></svg>;
    case "plus": return <svg {...props}><path d="M12 5v14M5 12h14"/></svg>;
    case "minus": return <svg {...props}><path d="M5 12h14"/></svg>;
    case "heart": return <svg {...props}><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>;
    case "star": return <svg {...props} fill="currentColor" stroke="none"><path d="M12 2l2.9 6.1 6.6.6-5 4.7 1.5 6.5L12 16.8 5.9 19.9l1.5-6.5-5-4.7 6.6-.6L12 2z"/></svg>;
    case "clock": return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case "flame": return <svg {...props}><path d="M12 22c4 0 7-3 7-7 0-2.5-1.5-4-3-6-1.5-2-1-4-1-4S9 7 8 11c-1 0-2-1-2-3 0 0-3 3-3 7 0 4 3 7 9 7z"/></svg>;
    case "leaf": return <svg {...props}><path d="M4 20c0-10 6-16 16-16 0 10-6 16-16 16z"/><path d="M4 20 14 10"/></svg>;
    case "check": return <svg {...props}><path d="M4 12l5 5L20 6"/></svg>;
    case "filter": return <svg {...props}><path d="M4 6h16M7 12h10M10 18h4"/></svg>;
    case "sparkle": return <svg {...props}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>;
    case "mic": return <svg {...props}><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>;
    case "scan": return <svg {...props}><path d="M4 8V6a2 2 0 0 1 2-2h2M20 8V6a2 2 0 0 0-2-2h-2M4 16v2a2 2 0 0 0 2 2h2M20 16v2a2 2 0 0 1-2 2h-2M7 12h10"/></svg>;
    case "map": return <svg {...props}><path d="M12 22s-7-7-7-12a7 7 0 0 1 14 0c0 5-7 12-7 12z"/><circle cx="12" cy="10" r="3"/></svg>;
    case "credit": return <svg {...props}><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h3"/></svg>;
    case "wallet": return <svg {...props}><path d="M3 8a2 2 0 0 1 2-2h12l4 4v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z"/><circle cx="17" cy="13" r="1.4"/></svg>;
    case "truck": return <svg {...props}><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>;
    case "spark-dot": return <svg {...props} fill="currentColor" stroke="none" viewBox="0 0 8 8"><circle cx="4" cy="4" r="2"/></svg>;
    case "sun": return <svg {...props}><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/></svg>;
    case "trending": return <svg {...props}><path d="M3 17 9 11l4 4 8-8M14 5h7v7"/></svg>;
    case "grid": return <svg {...props}><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>;
    case "bowl": return <svg {...props}><path d="M3 11h18a9 9 0 0 1-18 0zM7 7c0-1 1-2 2-2M12 5c0-1 1-2 2-2M16 7c0-1 1-2 2-2"/></svg>;
    case "coffee": return <svg {...props}><path d="M4 8h14v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8zM18 10h2a2 2 0 0 1 0 4h-2M8 3v2M12 3v2"/></svg>;
    case "salad": return <svg {...props}><path d="M3 12h18a9 9 0 0 1-18 0z"/><path d="M7 9c1-2 4-3 5-1M13 8c1-2 4-2 5 0"/></svg>;
    case "pizza": return <svg {...props}><path d="M12 3 3 21h18L12 3z"/><circle cx="10" cy="14" r="1"/><circle cx="14" cy="16" r="1"/><circle cx="12" cy="10" r="1"/></svg>;
    case "dessert": return <svg {...props}><path d="M6 11h12l-1 8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2l-1-8z"/><path d="M9 11a3 3 0 0 1 6 0M12 4v3"/></svg>;
    case "fish": return <svg {...props}><path d="M3 12c4-5 11-5 15 0-4 5-11 5-15 0z"/><path d="M18 12c1-1 3-1 3 0s-2 1-3 0zM10 12h.01"/></svg>;
    case "drink": return <svg {...props}><path d="M7 4h10l-1 16a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2L7 4z"/><path d="M7.4 9h9.2"/></svg>;
    case "chevron-down": return <svg {...props}><path d="m6 9 6 6 6-6"/></svg>;
    case "chevron-right": return <svg {...props}><path d="m9 6 6 6-6 6"/></svg>;
    case "more": return <svg {...props}><circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/></svg>;
    default: return null;
  }
};

/* ============================================================
   DATA
   ============================================================ */
const CATEGORIES = [
  { id: "all", label: "Todo", icon: "grid" },
  { id: "bowls", label: "Bowls", icon: "bowl" },
  { id: "salads", label: "Ensaladas", icon: "salad" },
  { id: "pizza", label: "Pizza", icon: "pizza" },
  { id: "sushi", label: "Sushi", icon: "fish" },
  { id: "drinks", label: "Bebidas", icon: "drink" },
  { id: "coffee", label: "Café", icon: "coffee" },
  { id: "dessert", label: "Postres", icon: "dessert" },
];

const PRODUCTS = [
  { id: "p01", name: "Bowl Tiger Mango", chef: "Cocina Mesa",  price: 14.50, eta: 18, kcal: 540, tag: "Nuevo",      cat: "bowls",  art: "citrus", rating: 4.9, reviews: 312, desc: "Arroz jazmín, salmón curado, mango asado, sésamo negro y vinagreta yuzu." },
  { id: "p02", name: "Pizza Burrata Estate", chef: "Forno 612",   price: 16.90, eta: 22, kcal: 720, tag: "Top",       cat: "pizza",  art: "tomato", rating: 4.8, reviews: 488, desc: "Masa de fermentación lenta 48h, tomate San Marzano, burrata di bufala, albahaca." },
  { id: "p03", name: "Matcha Latte Helado", chef: "Casa Matcha",   price:  6.20, eta:  9, kcal: 180, tag: null,        cat: "drinks", art: "matcha", rating: 4.7, reviews: 201, desc: "Matcha ceremonial uji, leche de avena barista, vainilla de Madagascar." },
  { id: "p04", name: "Sushi Omakase 10p", chef: "Itamae Daichi",  price: 28.00, eta: 28, kcal: 620, tag: "Premium",   cat: "sushi",  art: "berry",  rating: 5.0, reviews: 144, desc: "Selección del chef, pescado fresco del día, arroz akazu templado." },
  { id: "p05", name: "Bowl Verde Tahini", chef: "Cocina Mesa",   price: 12.40, eta: 16, kcal: 460, tag: "Vegano",    cat: "bowls",  art: "green",  rating: 4.8, reviews: 276, desc: "Kale, quinoa negra, garbanzos crocantes, aguacate, tahini de limón." },
  { id: "p06", name: "Cheesecake Yuzu",   chef: "Pastelería Norte", price: 7.80, eta: 12, kcal: 410, tag: null,        cat: "dessert",art: "cream",  rating: 4.9, reviews: 359, desc: "Base de galleta tostada, queso fresco, gel de yuzu, frutos rojos." },
  { id: "p07", name: "Cold Brew Naranja", chef: "Casa Matcha",  price:  5.50, eta:  8, kcal:  20, tag: null,        cat: "coffee", art: "citrus", rating: 4.6, reviews: 188, desc: "Café etíope cold brew 16h, jugo de naranja sanguina, hielo cristal." },
  { id: "p08", name: "Ensalada César 2.0", chef: "Cocina Mesa",  price: 11.80, eta: 14, kcal: 380, tag: null,        cat: "salads", art: "matcha", rating: 4.7, reviews: 232, desc: "Lechuga romana, parmesano 24m, anchoas, crouton sourdough, alioli." },
  { id: "p09", name: "Brownie Chocolate 70%", chef: "Pastelería Norte", price: 5.90, eta: 10, kcal: 520, tag: "Top", cat: "dessert", art: "choco", rating: 4.9, reviews: 401, desc: "Chocolate Valrhona 70%, sal Maldon, núcleo fluido." },
  { id: "p10", name: "Pizza Funghi Trufa", chef: "Forno 612",    price: 18.50, eta: 22, kcal: 760, tag: null,        cat: "pizza", art: "choco",  rating: 4.8, reviews: 197, desc: "Crema de hongos, mozzarella fior di latte, aceite de trufa negra." },
  { id: "p11", name: "Limonada Lavanda",  chef: "Casa Matcha",  price:  4.80, eta:  7, kcal: 110, tag: "Verano",    cat: "drinks", art: "purple", rating: 4.6, reviews: 156, desc: "Limón siciliano, lavanda fresca, agave, agua mineral con gas." },
  { id: "p12", name: "Bowl Poke Atún",    chef: "Itamae Daichi", price: 15.90, eta: 18, kcal: 580, tag: null,        cat: "bowls", art: "berry",  rating: 4.8, reviews: 268, desc: "Atún rojo, arroz sushi, edamame, pepino, mayo picante, furikake." },
];

const CHEFS = [
  { id: "c1", name: "Cocina Mesa", spec: "Bowls & Saludable", art: "green" },
  { id: "c2", name: "Forno 612", spec: "Pizza Napolitana", art: "tomato" },
  { id: "c3", name: "Casa Matcha", spec: "Café & Bebidas", art: "matcha" },
  { id: "c4", name: "Itamae Daichi", spec: "Sushi Omakase", art: "berry" },
];

/* ============================================================
   ATOMS
   ============================================================ */
const FoodArt = ({ variant = "citrus", label, style, className = "" }) => (
  <div className={`food-art ${variant} ${className}`} style={style}>
    {label && <span className="label">{label}</span>}
  </div>
);

const Badge = ({ children, kind = "default", style }) => {
  const stylesByKind = {
    default: { background: "rgba(20,16,12,0.07)", color: "var(--ink-1)" },
    brand: { background: "var(--brand)", color: "white" },
    soft: { background: "var(--brand-soft)", color: "var(--brand-ink)" },
    yellow: { background: "rgba(255,201,58,0.22)", color: "#7A5500" },
    red: { background: "rgba(230,57,70,0.12)", color: "#A21321" },
    leaf: { background: "rgba(94,138,58,0.14)", color: "#3D5E22" },
    dark: { background: "var(--ink-1)", color: "white" },
  };
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      height: 24, padding: "0 10px",
      borderRadius: 999,
      fontSize: 11.5, fontWeight: 600, letterSpacing: "-0.005em",
      ...stylesByKind[kind],
      ...style,
    }}>{children}</span>
  );
};

const Stars = ({ value, size = 12 }) => {
  return (
    <span style={{ color: "var(--warm-yellow)", display: "inline-flex", alignItems: "center", gap: 3 }}>
      <Icon name="star" size={size} />
      <span style={{ color: "var(--ink-1)", fontWeight: 600, fontSize: 13 }} className="num">{value.toFixed(1)}</span>
    </span>
  );
};

const Price = ({ value, size = 18, color = "var(--ink-1)" }) => (
  <span className="num" style={{ fontWeight: 600, fontSize: size, color, letterSpacing: "-0.02em" }}>
    <span style={{ fontSize: size * 0.7, marginRight: 2, opacity: 0.6 }}>$</span>{value.toFixed(2)}
  </span>
);

const Counter = ({ value, onChange, min = 1, max = 99, size = "md" }) => {
  const dims = size === "sm"
    ? { h: 32, w: 28, font: 13 }
    : { h: 40, w: 36, font: 15 };
  return (
    <div style={{
      display: "inline-flex", alignItems: "center",
      background: "var(--surface)",
      borderRadius: 999,
      height: dims.h, padding: 4,
    }}>
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        style={{
          width: dims.w, height: dims.h - 8, borderRadius: 999,
          display: "inline-flex", alignItems: "center", justifyContent: "center",
          color: value <= min ? "var(--ink-4)" : "var(--ink-1)",
          transition: "background 180ms",
        }}
        onMouseEnter={(e) => value > min && (e.currentTarget.style.background = "rgba(255,255,255,0.7)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
      >
        <Icon name="minus" size={14} />
      </button>
      <span className="num" style={{ minWidth: 24, textAlign: "center", fontWeight: 600, fontSize: dims.font }}>
        {value}
      </span>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        style={{
          width: dims.w, height: dims.h - 8, borderRadius: 999,
          display: "inline-flex", alignItems: "center", justifyContent: "center",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.7)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
      >
        <Icon name="plus" size={14} />
      </button>
    </div>
  );
};

const IconButton = ({ icon, badge, onClick, label, size = 44 }) => (
  <button
    onClick={onClick}
    aria-label={label}
    style={{
      position: "relative",
      width: size, height: size, borderRadius: 999,
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      background: "rgba(20,16,12,0.04)",
      transition: "all 180ms var(--ease-out)",
      color: "var(--ink-1)",
    }}
    onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(20,16,12,0.08)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
    onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(20,16,12,0.04)"; e.currentTarget.style.transform = "translateY(0)"; }}
  >
    <Icon name={icon} size={18} />
    {badge != null && badge > 0 && (
      <span style={{
        position: "absolute", top: -2, right: -2,
        background: "var(--brand)", color: "white",
        height: 18, minWidth: 18, padding: "0 5px",
        borderRadius: 999, fontSize: 10.5, fontWeight: 700,
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 0 0 2px var(--bg)",
      }} className="num">{badge}</span>
    )}
  </button>
);

/* expose */
Object.assign(window, {
  Icon, FoodArt, Badge, Stars, Price, Counter, IconButton,
  CATEGORIES, PRODUCTS, CHEFS,
});
