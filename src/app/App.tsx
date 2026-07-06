import React, { useState } from "react";
import { Routes, Route, Link, Navigate, useLocation } from "react-router";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Cell, PieChart, Pie, Legend, Tooltip, ResponsiveContainer } from "recharts";

/* ─── Design tokens ─── */
const C = {
  ink: "#1A1613",
  inkSoft: "#4A423A",
  inkMuted: "#857C70",
  gold: "#8C6A3F",
  goldDark: "#7a5c35",
  goldLight: "#B8956A",
  goldPale: "#D9C6A8",
  goldWash: "#EFE6D6",
  ivory: "#F5F1EA",
  sand: "#EDE8DF",
  white: "#FFFFFF",
  line: "#DED7C9",
  sage: "#6B8560",
  sageBg: "#E7EEE3",
  amber: "#B8862F",
  amberBg: "#F5EAD3",
  terra: "#B0654A",
  terraBg: "#F3E1DA",
  slate: "#5E6B78",
  slateBg: "#E5E9ED",
  chatBg: "#ECE5DD",
  chatOut: "#DCF8C6",
  waHeader: "#075E54",
};

const shadow = "0 1px 3px rgba(26,22,19,.08), 0 4px 16px rgba(26,22,19,.05)";
const shadowHover = "0 8px 28px rgba(26,22,19,.12)";
const radiusSm = "6px";
const radius = "10px";
const fontDisplay = "'Fraunces', Georgia, serif";
const fontBody = "'Inter', system-ui, sans-serif";

/* ══════════════════════════════════════════
   SHARED PRIMITIVES
══════════════════════════════════════════ */

function SecLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontFamily: fontDisplay,
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: "0.16em",
        textTransform: "uppercase",
        color: C.gold,
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 24,
      }}
    >
      {children}
      <span style={{ flex: 1, height: 1, background: C.line }} />
    </div>
  );
}

function Card({
  children,
  fullWidth = false,
  style,
}: {
  children: React.ReactNode;
  fullWidth?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        background: C.white,
        border: `1px solid ${C.line}`,
        borderRadius: radius,
        padding: "24px",
        boxShadow: shadow,
        gridColumn: fullWidth ? "1 / -1" : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontSize: 12,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: C.inkMuted,
        marginBottom: 18,
        fontFamily: fontBody,
      }}
    >
      {children}
    </div>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontSize: 12.5,
        color: C.inkMuted,
        marginTop: 10,
        fontStyle: "italic",
        fontFamily: fontBody,
      }}
    >
      {children}
    </p>
  );
}

type BadgeVariant = "sage" | "amber" | "terra" | "slate";
const badgeConfig: Record<BadgeVariant, { color: string; bg: string }> = {
  sage: { color: C.sage, bg: C.sageBg },
  amber: { color: C.amber, bg: C.amberBg },
  terra: { color: C.terra, bg: C.terraBg },
  slate: { color: C.slate, bg: C.slateBg },
};

function Badge({ variant, children }: { variant: BadgeVariant; children: React.ReactNode }) {
  const { color, bg } = badgeConfig[variant];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontSize: 12,
        fontWeight: 600,
        padding: "4px 11px",
        borderRadius: 100,
        color,
        background: bg,
        fontFamily: fontBody,
      }}
    >
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: color, flexShrink: 0 }} />
      {children}
    </span>
  );
}

function Btn({
  variant = "primary",
  children,
  style,
  onClick,
}: {
  variant?: "primary" | "secondary" | "ghost";
  children: React.ReactNode;
  style?: React.CSSProperties;
  onClick?: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const base: React.CSSProperties = {
    fontFamily: fontBody,
    fontSize: 14,
    fontWeight: 600,
    padding: "10px 20px",
    borderRadius: radiusSm,
    border: "none",
    cursor: "pointer",
    transition: "all .15s ease",
    letterSpacing: "0.01em",
  };
  const variants: Record<string, React.CSSProperties> = {
    primary: { background: hovered ? C.goldDark : C.gold, color: C.white, border: "none" },
    secondary: {
      background: hovered ? C.goldWash : "transparent",
      color: C.gold,
      border: `1.5px solid ${C.gold}`,
    },
    ghost: { background: hovered ? C.sand : "transparent", color: C.inkSoft, border: "none" },
  };
  return (
    <button
      style={{ ...base, ...variants[variant], ...style }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

/* ══════════════════════════════════════════
   DESIGN SYSTEM PAGE
══════════════════════════════════════════ */

const swatches = [
  { name: "Tinta grafito", hex: "#1A1613" },
  { name: "Tinta suave", hex: "#4A423A" },
  { name: "Oro viejo mate", hex: "#8C6A3F" },
  { name: "Oro claro", hex: "#B8956A" },
  { name: "Lavado oro", hex: "#EFE6D6" },
  { name: "Marfil", hex: "#F5F1EA", border: true },
  { name: "Arena", hex: "#EDE8DF" },
  { name: "Blanco", hex: "#FFFFFF", border: true },
];

function Swatches() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 14 }}>
      {swatches.map((s) => (
        <div key={s.hex} style={{ borderRadius: radiusSm, overflow: "hidden", border: `1px solid ${C.line}`, background: C.white }}>
          <div style={{ height: 76, background: s.hex, borderBottom: s.border ? `1px solid ${C.line}` : undefined }} />
          <div style={{ padding: "10px 12px" }}>
            <div style={{ fontSize: 13, fontWeight: 600, fontFamily: fontBody, color: C.ink }}>{s.name}</div>
            <div style={{ fontSize: 12, color: C.inkMuted, fontFamily: fontBody, letterSpacing: "0.02em" }}>{s.hex}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function FieldDs({
  label,
  placeholder,
  defaultValue,
  isSelect,
  options,
}: {
  label: string;
  placeholder?: string;
  defaultValue?: string;
  isSelect?: boolean;
  options?: string[];
}) {
  const [focused, setFocused] = useState(false);
  const inputStyle: React.CSSProperties = {
    fontFamily: fontBody,
    fontSize: 14,
    padding: "10px 12px",
    border: `1.5px solid ${focused ? C.gold : C.line}`,
    borderRadius: radiusSm,
    background: C.white,
    color: C.ink,
    outline: "none",
    transition: "border-color .15s",
    width: "100%",
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 12.5, fontWeight: 600, color: C.inkSoft, fontFamily: fontBody }}>{label}</label>
      {isSelect ? (
        <select style={inputStyle} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>
          {options?.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input
          type="text"
          placeholder={placeholder}
          defaultValue={defaultValue}
          style={inputStyle}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      )}
    </div>
  );
}

function ProductCardDs() {
  return (
    <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: radius, overflow: "hidden", width: 220, boxShadow: shadow }}>
      <div style={{ height: 150, background: `linear-gradient(135deg, ${C.goldWash}, ${C.sand})`, display: "flex", alignItems: "center", justifyContent: "center", color: C.goldLight, fontSize: 32 }}>◆</div>
      <div style={{ padding: "14px 16px 18px" }}>
        <div style={{ fontFamily: fontDisplay, fontSize: 17, fontWeight: 500, color: C.ink }}>Anillo Solitario</div>
        <div style={{ fontSize: 12.5, color: C.inkMuted, margin: "2px 0 10px", fontFamily: fontBody }}>Oro 18k · piedra central</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: C.gold, fontFamily: fontBody }}>Desde $ 480</div>
      </div>
    </div>
  );
}

function ChatBubbles() {
  const messages = [
    { text: "Hola, quisiera un anillo personalizado 💍", time: "10:24", out: false },
    { text: "¡Con gusto! ¿Me compartes tu nombre y para qué ocasión es?", time: "10:24", out: true },
    { text: "Soy Andrés, es para una propuesta", time: "10:25", out: false },
  ];
  return (
    <div style={{ background: C.chatBg, borderRadius: radius, padding: 18, width: "100%", maxWidth: 340 }}>
      {messages.map((m, i) => (
        <div
          key={i}
          style={{
            maxWidth: "82%",
            padding: "9px 13px",
            borderRadius: 12,
            fontSize: 14,
            marginBottom: 8,
            boxShadow: "0 1px 1px rgba(0,0,0,.06)",
            lineHeight: 1.45,
            background: m.out ? C.chatOut : C.white,
            marginLeft: m.out ? "auto" : undefined,
            borderTopLeftRadius: m.out ? undefined : 3,
            borderTopRightRadius: m.out ? 3 : undefined,
            fontFamily: fontBody,
            color: C.ink,
          }}
        >
          {m.text}
          <span style={{ fontSize: 10, color: C.inkMuted, display: "block", textAlign: "right", marginTop: 3 }}>{m.time}</span>
        </div>
      ))}
    </div>
  );
}

const navLinks = ["Conversaciones", "Clientes", "Órdenes", "Indicadores"];
function PanelBar() {
  const [active, setActive] = useState("Conversaciones");
  return (
    <div style={{ background: C.ink, color: C.white, borderRadius: radius, padding: "14px 20px", display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
      <div style={{ fontFamily: fontDisplay, fontSize: 18, fontWeight: 500, letterSpacing: "0.02em" }}>
        Joyería <span style={{ color: C.goldLight }}>Xavier</span>
      </div>
      <nav style={{ display: "flex", gap: 6, marginLeft: 12 }}>
        {navLinks.map((link) => (
          <a
            key={link}
            href="#"
            onClick={(e) => { e.preventDefault(); setActive(link); }}
            style={{
              color: active === link ? C.white : "rgba(255,255,255,.7)",
              fontSize: 13.5,
              fontWeight: 500,
              padding: "6px 12px",
              borderRadius: radiusSm,
              textDecoration: "none",
              background: active === link ? "rgba(255,255,255,.1)" : "transparent",
              fontFamily: fontBody,
              transition: "all .15s",
            }}
          >
            {link}
          </a>
        ))}
      </nav>
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 9, fontSize: 13, fontFamily: fontBody }}>
        <span>Olga Rojas</span>
        <div style={{ width: 30, height: 30, borderRadius: "50%", background: C.gold, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, color: C.white }}>OR</div>
      </div>
    </div>
  );
}

const orders = [
  { id: "#ORD-1042", cliente: "Andrés Suquilanda", producto: "Anillo solitario oro 18k", etapa: "Engaste", badge: "sage" as BadgeVariant, estado: "En producción" },
  { id: "#ORD-1043", cliente: "Carla Méndez", producto: "Cadena plata 925", etapa: "—", badge: "amber" as BadgeVariant, estado: "Pendiente de acuse" },
  { id: "#ORD-1039", cliente: "Luis Paredes", producto: "Aretes oro 18k", etapa: "Pulido", badge: "terra" as BadgeVariant, estado: "Entrega en riesgo" },
  { id: "#ORD-1031", cliente: "Sofía Torres", producto: "Pulsera personalizada", etapa: "Entregada", badge: "slate" as BadgeVariant, estado: "Completada" },
];

function DataTable() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const thStyle: React.CSSProperties = { textAlign: "left", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: C.inkMuted, padding: "10px 12px", borderBottom: `2px solid ${C.line}`, fontWeight: 600, fontFamily: fontBody };
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5, fontFamily: fontBody }}>
      <thead>
        <tr>{["Orden", "Cliente", "Producto", "Etapa", "Estado"].map((h) => <th key={h} style={thStyle}>{h}</th>)}</tr>
      </thead>
      <tbody>
        {orders.map((o, i) => (
          <tr key={o.id} onMouseEnter={() => setHoveredRow(i)} onMouseLeave={() => setHoveredRow(null)}>
            <td style={{ padding: 12, borderBottom: `1px solid ${C.sand}`, fontWeight: 700, color: C.gold, background: hoveredRow === i ? C.ivory : undefined }}>{o.id}</td>
            <td style={{ padding: 12, borderBottom: `1px solid ${C.sand}`, color: C.ink, background: hoveredRow === i ? C.ivory : undefined }}>{o.cliente}</td>
            <td style={{ padding: 12, borderBottom: `1px solid ${C.sand}`, color: C.ink, background: hoveredRow === i ? C.ivory : undefined }}>{o.producto}</td>
            <td style={{ padding: 12, borderBottom: `1px solid ${C.sand}`, color: C.ink, background: hoveredRow === i ? C.ivory : undefined }}>{o.etapa}</td>
            <td style={{ padding: 12, borderBottom: `1px solid ${C.sand}`, background: hoveredRow === i ? C.ivory : undefined }}><Badge variant={o.badge}>{o.estado}</Badge></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const typeRows = [
  { tag: "Display · Fraunces", style: { fontFamily: fontDisplay, fontSize: 40, fontWeight: 500, letterSpacing: "-0.01em" }, text: "Joya personalizada" },
  { tag: "Display 2 · Fraunces", style: { fontFamily: fontDisplay, fontSize: 28, fontWeight: 500 }, text: "Anillo de compromiso" },
  { tag: "Título · Inter 700", style: { fontSize: 22, fontWeight: 700, fontFamily: fontBody }, text: "Gestión de órdenes de producción" },
  { tag: "Subtítulo · Inter 600", style: { fontSize: 17, fontWeight: 600, fontFamily: fontBody }, text: "Conversaciones escaladas" },
  { tag: "Cuerpo · Inter 400", style: { fontSize: 15, fontFamily: fontBody }, text: "Texto de interfaz, descripciones y contenido general de las pantallas." },
  { tag: "Caption · Inter 400", style: { fontSize: 12.5, color: C.inkMuted, letterSpacing: "0.01em", fontFamily: fontBody }, text: "Etiquetas de datos, notas al pie y metadatos de tabla" },
];

function DesignSystemPage() {
  return (
    <div style={{ fontFamily: fontBody, color: C.ink, background: C.ivory, lineHeight: 1.5, padding: "48px 32px 96px", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <header style={{ marginBottom: 56, borderBottom: `2px solid ${C.gold}`, paddingBottom: 24 }}>
          <div style={{ fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", color: C.gold, fontWeight: 600, fontFamily: fontBody }}>
            Sistema de diseño · Prototipo de alta fidelidad
          </div>
          <h1 style={{ fontFamily: fontDisplay, fontSize: 44, fontWeight: 500, margin: "10px 0 6px", letterSpacing: "-0.01em", color: C.ink }}>
            Joyería Xavier
          </h1>
          <p style={{ color: C.inkMuted, fontSize: 15, maxWidth: 620, fontFamily: fontBody }}>
            Guía maestra de identidad visual y componentes reutilizables. Referencia para la construcción de todas las pantallas del prototipo (Sección 4.1, punto 5). Dirección: taller de orfebrería contemporáneo — sobrio, cálido, funcional.
          </p>
        </header>

        <section style={{ marginBottom: 64 }}>
          <SecLabel>Paleta cromática</SecLabel>
          <Swatches />
          <Note>Neutros cálidos + oro mate como acento preciso. El oro no se usa como fondo, solo en acciones y detalles — evita el "lujo genérico" y prioriza legibilidad operativa.</Note>
        </section>

        <section style={{ marginBottom: 64 }}>
          <SecLabel>Colores semánticos · estados de orden y conversación</SecLabel>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <Badge variant="sage">En producción</Badge>
            <Badge variant="amber">Pendiente de acuse</Badge>
            <Badge variant="terra">Entrega en riesgo</Badge>
            <Badge variant="slate">Completada</Badge>
            <Badge variant="sage">Conversación activa</Badge>
            <Badge variant="amber">Escalada</Badge>
            <Badge variant="slate">Cerrada</Badge>
          </div>
          <Note>Salvia #6B8560 · Ámbar #B8862F · Terracota #B0654A · Pizarra #5E6B78. Codifican estado sin recurrir al rojo/verde puro (accesibilidad y sobriedad).</Note>
        </section>

        <section style={{ marginBottom: 64 }}>
          <SecLabel>Tipografía</SecLabel>
          <Card>
            {typeRows.map((row, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 20,
                  padding: "16px 0",
                  borderBottom: i < typeRows.length - 1 ? `1px solid ${C.line}` : undefined,
                  flexWrap: "wrap",
                }}
              >
                <span style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: C.inkMuted, width: 130, flexShrink: 0, fontFamily: fontBody }}>{row.tag}</span>
                <span style={{ color: C.ink, ...row.style }}>{row.text}</span>
              </div>
            ))}
          </Card>
          <Note>Fraunces (serif contemporánea, carácter artesanal) para títulos con restraint · Inter (legible en densidad) para toda la interfaz y tablas del panel.</Note>
        </section>

        <section style={{ marginBottom: 64 }}>
          <SecLabel>Componentes base reutilizables</SecLabel>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 32 }}>
            <Card>
              <CardTitle>Botones</CardTitle>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
                  <Btn variant="primary" style={{ padding: "11px 20px" }}>Cotizar joya</Btn>
                  <Btn variant="secondary" style={{ padding: "11px 20px" }}>Contactar asesor</Btn>
                  <Btn variant="ghost" style={{ padding: "11px 20px" }}>Cancelar</Btn>
                </div>
                <Note>Primario (oro) para la acción principal de cada pantalla · Secundario (contorno) para alternativas · Fantasma para acciones menores.</Note>
              </div>
            </Card>

            <Card>
              <CardTitle>Campos de formulario</CardTitle>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <FieldDs label="Nombre del cliente" placeholder="Ej. María Flores" defaultValue="María Flores" />
                <FieldDs label="Material" isSelect options={["Oro 18k", "Plata 925"]} />
              </div>
            </Card>

            <Card>
              <CardTitle>Tarjeta de producto (plataforma web)</CardTitle>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <ProductCardDs />
              </div>
            </Card>

            <Card>
              <CardTitle>Burbuja de chat (flujo WhatsApp)</CardTitle>
              <ChatBubbles />
            </Card>

            <Card fullWidth>
              <CardTitle>Cabecera del panel administrativo</CardTitle>
              <PanelBar />
            </Card>

            <Card fullWidth>
              <CardTitle>Tabla de datos (órdenes / clientes)</CardTitle>
              <DataTable />
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   CATALOGUE PAGE
══════════════════════════════════════════ */

type FilterCategory = "Todo" | "Anillos" | "Cadenas" | "Pulseras" | "Aretes";
type FilterMaterial = "Oro 18k" | "Plata 925";

interface Product {
  icon: string;
  name: string;
  material: string;
  price: string;
  tag?: string;
  category: FilterCategory[];
  mat: FilterMaterial;
}

const products: Product[] = [
  { icon: "◆", name: "Anillo Solitario", material: "Oro 18k · piedra central", price: "Desde $480", tag: "Personalizable", category: ["Anillos"], mat: "Oro 18k" },
  { icon: "❋", name: "Anillo Trilogía", material: "Oro 18k · tres piedras", price: "Desde $690", tag: "Personalizable", category: ["Anillos"], mat: "Oro 18k" },
  { icon: "⬗", name: "Cadena Veneciana", material: "Plata 925 · 45 cm", price: "Desde $95", category: ["Cadenas"], mat: "Plata 925" },
  { icon: "◈", name: "Argollas Matrimonio", material: "Oro 18k · par grabable", price: "Desde $560", tag: "Personalizable", category: ["Anillos"], mat: "Oro 18k" },
  { icon: "✦", name: "Aretes Gota", material: "Oro 18k · circón", price: "Desde $220", category: ["Aretes"], mat: "Oro 18k" },
  { icon: "◇", name: "Pulsera Tejida", material: "Plata 925 · ajustable", price: "Desde $130", category: ["Pulseras"], mat: "Plata 925" },
  { icon: "❖", name: "Dije Personalizado", material: "Oro 18k · inicial o figura", price: "Desde $180", tag: "Personalizable", category: ["Anillos", "Aretes", "Pulseras", "Cadenas"], mat: "Oro 18k" },
  { icon: "⬖", name: "Cadena Cubana", material: "Oro 18k · eslabón grueso", price: "Desde $840", category: ["Cadenas"], mat: "Oro 18k" },
];

function FilterChip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontSize: 13.5,
        fontWeight: 500,
        padding: "8px 16px",
        borderRadius: 100,
        border: active ? `1.5px solid ${C.gold}` : `1.5px solid ${hovered ? C.goldLight : C.line}`,
        background: active ? C.gold : C.white,
        color: active ? C.white : C.inkSoft,
        cursor: "pointer",
        transition: "all .15s",
        fontFamily: fontBody,
      }}
    >
      {children}
    </button>
  );
}

function CatalogueProductCard({ p }: { p: Product }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: C.white,
        border: `1px solid ${C.line}`,
        borderRadius: radius,
        overflow: "hidden",
        boxShadow: hovered ? shadowHover : shadow,
        cursor: "pointer",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        transition: "transform .18s, box-shadow .18s",
      }}
    >
      <div
        style={{
          height: 210,
          background: `linear-gradient(135deg, ${C.goldWash}, ${C.sand})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 42,
          color: C.goldLight,
          position: "relative",
        }}
      >
        {p.icon}
        {p.tag && (
          <span
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              background: "rgba(255,255,255,.9)",
              color: C.gold,
              padding: "4px 10px",
              borderRadius: 100,
              fontFamily: fontBody,
            }}
          >
            {p.tag}
          </span>
        )}
      </div>
      <div style={{ padding: "16px 18px 20px" }}>
        <div style={{ fontFamily: fontDisplay, fontSize: 19, fontWeight: 500, color: C.ink }}>{p.name}</div>
        <div style={{ fontSize: 13, color: C.inkMuted, margin: "3px 0 12px", fontFamily: fontBody }}>{p.material}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 17, fontWeight: 700, color: C.gold, fontFamily: fontBody }}>{p.price}</span>
          <span style={{ fontSize: 12.5, fontWeight: 600, color: C.inkSoft, fontFamily: fontBody }}>Cotizar →</span>
        </div>
      </div>
    </div>
  );
}

const catFilters: FilterCategory[] = ["Todo", "Anillos", "Cadenas", "Pulseras", "Aretes"];
const matFilters: FilterMaterial[] = ["Oro 18k", "Plata 925"];
const catNavLinks = ["Catálogo", "Personalizadas", "Nosotros"];

function CataloguePage() {
  const [activeNav, setActiveNav] = useState("Catálogo");
  const [activeCat, setActiveCat] = useState<FilterCategory>("Todo");
  const [activeMat, setActiveMat] = useState<FilterMaterial | null>(null);

  const filtered = products.filter((p) => {
    const catMatch = activeCat === "Todo" || p.category.includes(activeCat);
    const matMatch = activeMat === null || p.mat === activeMat;
    return catMatch && matMatch;
  });

  return (
    <div style={{ fontFamily: fontBody, color: C.ink, background: C.ivory, lineHeight: 1.5, minHeight: "100vh" }}>

      {/* Sticky nav */}
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          gap: 32,
          padding: "20px 48px",
          background: C.ivory,
          borderBottom: `1px solid ${C.line}`,
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ fontFamily: fontDisplay, fontSize: 24, fontWeight: 500, letterSpacing: "0.02em", color: C.ink }}>
          Joyería <span style={{ color: C.gold }}>Xavier</span>
        </div>
        <div style={{ display: "flex", gap: 26, marginLeft: 8 }}>
          {catNavLinks.map((link) => (
            <a
              key={link}
              href="#"
              onClick={(e) => { e.preventDefault(); setActiveNav(link); }}
              style={{
                color: activeNav === link ? C.gold : C.inkSoft,
                textDecoration: "none",
                fontSize: 14.5,
                fontWeight: 500,
                fontFamily: fontBody,
                transition: "color .15s",
              }}
            >
              {link}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section style={{ padding: "64px 48px 48px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", color: C.gold, fontWeight: 600, fontFamily: fontBody }}>
          Joyería artesanal · Quito
        </div>
        <h1
          style={{
            fontFamily: fontDisplay,
            fontSize: 48,
            fontWeight: 500,
            letterSpacing: "-0.01em",
            margin: "12px 0 14px",
            maxWidth: 640,
            lineHeight: 1.08,
            color: C.ink,
          }}
        >
          Piezas en oro y plata, hechas a tu medida
        </h1>
        <p style={{ fontSize: 16.5, color: C.inkSoft, maxWidth: 520, fontFamily: fontBody }}>
          Explora el catálogo, personaliza tu joya y obtén una cotización al instante, sin esperar respuesta.
        </p>
      </section>

      {/* Catalogue */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "8px 48px 80px" }}>

        {/* Filters */}
        <div
          style={{
            display: "flex",
            gap: 10,
            alignItems: "center",
            flexWrap: "wrap",
            marginBottom: 32,
            paddingBottom: 24,
            borderBottom: `1px solid ${C.line}`,
          }}
        >
          <span style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: C.inkMuted, fontWeight: 600, marginRight: 6, fontFamily: fontBody }}>
            Categoría
          </span>
          {catFilters.map((f) => (
            <FilterChip key={f} active={activeCat === f} onClick={() => setActiveCat(f)}>{f}</FilterChip>
          ))}
          <span style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: C.inkMuted, fontWeight: 600, marginLeft: 16, fontFamily: fontBody }}>
            Material
          </span>
          {matFilters.map((f) => (
            <FilterChip key={f} active={activeMat === f} onClick={() => setActiveMat(activeMat === f ? null : f)}>{f}</FilterChip>
          ))}
          <span style={{ marginLeft: "auto", fontSize: 13.5, color: C.inkMuted, fontFamily: fontBody }}>
            {filtered.length} piezas
          </span>
        </div>

        {/* Product grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 28,
          }}
        >
          {filtered.map((p) => (
            <CatalogueProductCard key={p.name} p={p} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: C.ink,
          color: "rgba(255,255,255,.7)",
          padding: "32px 48px",
          fontSize: 13,
          textAlign: "center",
          fontFamily: fontBody,
        }}
      >
        Joyería <span style={{ color: C.goldLight }}>Xavier</span> · Diseño y fabricación artesanal · Quito, Ecuador
      </footer>
    </div>
  );
}

/* ══════════════════════════════════════════
   QUOTE PAGE — Anillo Solitario
══════════════════════════════════════════ */

interface OptItem { label: string; add: number; base?: number; }

function OptGroup({
  title,
  options,
  active,
  onSelect,
}: {
  title: string;
  options: OptItem[];
  active: number;
  onSelect: (idx: number) => void;
}) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.inkSoft, marginBottom: 9, fontFamily: fontBody }}>
        {title}
      </label>
      <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
        {options.map((o, i) => {
          const isActive = active === i;
          const [hovered, setHovered] = React.useState(false);
          return (
            <button
              key={o.label}
              onClick={() => onSelect(i)}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              style={{
                fontSize: 13.5,
                fontWeight: 500,
                padding: "9px 15px",
                borderRadius: radiusSm,
                border: `1.5px solid ${isActive ? C.gold : hovered ? C.goldLight : C.line}`,
                background: isActive ? C.goldWash : C.white,
                color: isActive ? C.gold : C.inkSoft,
                cursor: "pointer",
                transition: "all .15s",
                fontFamily: fontBody,
              }}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const materialOpts: OptItem[] = [
  { label: "Oro 18k",   add: 0,    base: 480 },
  { label: "Oro 14k",   add: -180, base: 480 },
  { label: "Plata 925", add: -320, base: 480 },
];
const piedraOpts: OptItem[] = [
  { label: "Circón",    add: 0   },
  { label: "Topacio",   add: 140 },
  { label: "Zafiro",    add: 380 },
  { label: "Sin piedra",add: 90  },
];
const grabadoOpts: OptItem[] = [
  { label: "Sin grabado", add: 0  },
  { label: "Con grabado", add: 25 },
];

const galleryThumbs = ["◆", "❋", "◈"];
const quoteNavLinks = ["Catálogo", "Personalizadas", "Nosotros"];

function QuotePage() {
  const [activeThumb, setActiveThumb] = useState(0);
  const [matIdx,     setMatIdx]     = useState(0);
  const [piedraIdx,  setPiedraIdx]  = useState(0);
  const [grabadoIdx, setGrabadoIdx] = useState(0);
  const [size,       setSize]       = useState(8);

  const base  = materialOpts[matIdx].base!;
  const total = base
    + materialOpts[matIdx].add
    + piedraOpts[piedraIdx].add
    + grabadoOpts[grabadoIdx].add
    + Math.max(0, (size - 8)) * 8;

  const quoteSummary = `Anillo Solitario · ${materialOpts[matIdx].label} · ${piedraOpts[piedraIdx].label} · Talla ${size} — $${total}`;

  const handleWhatsApp = () => {
    const msg = `Hola, vengo de la página web. Me interesa esta cotización:%0A${encodeURIComponent(quoteSummary)}`;
    window.open(`https://wa.me/593999999999?text=${msg}`, "_blank");
  };

  return (
    <div style={{ fontFamily: fontBody, color: C.ink, background: C.ivory, lineHeight: 1.5, minHeight: "100vh" }}>

      {/* Nav */}
      <nav style={{ display: "flex", alignItems: "center", gap: 32, padding: "20px 48px", background: C.ivory, borderBottom: `1px solid ${C.line}` }}>
        <div style={{ fontFamily: fontDisplay, fontSize: 24, fontWeight: 500, color: C.ink }}>
          Joyería <span style={{ color: C.gold }}>Xavier</span>
        </div>
        <div style={{ display: "flex", gap: 26, marginLeft: 8 }}>
          {quoteNavLinks.map((l) => (
            <a key={l} href="#" style={{ color: C.inkSoft, textDecoration: "none", fontSize: 14.5, fontWeight: 500, fontFamily: fontBody }}>
              {l}
            </a>
          ))}
        </div>
      </nav>

      {/* Breadcrumb */}
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "22px 48px 0", fontSize: 13, color: C.inkMuted, fontFamily: fontBody }}>
        <a href="#" style={{ color: C.gold, textDecoration: "none" }}>Catálogo</a>
        {" › "}
        <a href="#" style={{ color: C.gold, textDecoration: "none" }}>Anillos</a>
        {" › Anillo Solitario"}
      </div>

      {/* Detail grid */}
      <main
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "24px 48px 80px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 56,
        }}
      >
        {/* Gallery */}
        <div>
          <div
            style={{
              height: 440,
              background: `linear-gradient(135deg, ${C.goldWash}, ${C.sand})`,
              borderRadius: radius,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 96,
              color: C.goldLight,
              border: `1px solid ${C.line}`,
            }}
          >
            {galleryThumbs[activeThumb]}
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
            {galleryThumbs.map((sym, i) => (
              <button
                key={sym}
                onClick={() => setActiveThumb(i)}
                style={{
                  width: 76,
                  height: 76,
                  background: `linear-gradient(135deg, ${C.goldWash}, ${C.sand})`,
                  borderRadius: radiusSm,
                  border: `1.5px solid ${activeThumb === i ? C.gold : C.line}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 26,
                  color: C.goldLight,
                  cursor: "pointer",
                  transition: "border-color .15s",
                }}
              >
                {sym}
              </button>
            ))}
          </div>
        </div>

        {/* Info + quoter */}
        <div>
          <div style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: C.gold, fontWeight: 600, fontFamily: fontBody }}>
            Anillos · Personalizable
          </div>
          <h1 style={{ fontFamily: fontDisplay, fontSize: 38, fontWeight: 500, margin: "8px 0 10px", color: C.ink }}>
            Anillo Solitario
          </h1>
          <p style={{ fontSize: 15, color: C.inkSoft, marginBottom: 24, fontFamily: fontBody }}>
            Anillo clásico de una sola piedra central, elaborado artesanalmente en el taller. Personaliza material, piedra y talla para obtener tu cotización al instante.
          </p>

          {/* Quoter card */}
          <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: radius, padding: 26, boxShadow: shadow }}>
            <div style={{ fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: C.inkMuted, fontWeight: 600, marginBottom: 20, fontFamily: fontBody }}>
              Personaliza y cotiza
            </div>

            <OptGroup title="Material"        options={materialOpts} active={matIdx}     onSelect={setMatIdx}     />
            <OptGroup title="Piedra central"  options={piedraOpts}   active={piedraIdx}  onSelect={setPiedraIdx}  />
            <OptGroup title="Grabado interior"options={grabadoOpts}  active={grabadoIdx} onSelect={setGrabadoIdx} />

            {/* Size slider */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.inkSoft, marginBottom: 9, fontFamily: fontBody }}>
                Talla
              </label>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <input
                  type="range"
                  min={5}
                  max={15}
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  style={{ flex: 1, accentColor: C.gold }}
                />
                <span style={{ fontWeight: 700, color: C.gold, fontSize: 15, minWidth: 64, textAlign: "right", fontFamily: fontBody }}>
                  Talla {size}
                </span>
              </div>
            </div>

            {/* Price box */}
            <div style={{ marginTop: 24, paddingTop: 22, borderTop: `1px solid ${C.line}` }}>
              <div style={{ fontSize: 12.5, color: C.inkMuted, letterSpacing: "0.02em", fontFamily: fontBody }}>
                Precio estimado
              </div>
              <div style={{ fontFamily: fontDisplay, fontSize: 40, fontWeight: 600, color: C.gold, lineHeight: 1, margin: "6px 0 4px" }}>
                ${total}
              </div>
              <div style={{ fontSize: 12, color: C.inkMuted, fontFamily: fontBody }}>
                Cotización estándar. Piezas 100% personalizadas se confirman con un asesor.
              </div>

              <div style={{ display: "flex", gap: 12, marginTop: 22 }}>
                <Btn
                  variant="primary"
                  style={{ flex: 1, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 9, padding: "11px 20px" }}
                  onClick={handleWhatsApp}
                >
                  <span style={{ fontSize: 16 }}>✆</span> Continuar por WhatsApp
                </Btn>
              </div>
              <div style={{ marginTop: 16, fontSize: 13, color: C.inkMuted, textAlign: "center", fontFamily: fontBody }}>
                Un asesor retomará tu cotización en el chat para afinar los detalles.
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/* ══════════════════════════════════════════
   CONVERSATIONAL FLOW PAGE — Módulo 1 (WhatsApp)
══════════════════════════════════════════ */

type WaEntry =
  | { kind: "day"; label: string }
  | { kind: "msg"; out: boolean; text: string; time: string; link?: string }
  | { kind: "sys"; label: string };

const waMessages: WaEntry[] = [
  { kind: "day", label: "HOY" },
  { kind: "msg", out: true, text: "Buenas, vi sus anillos en Instagram y quisiera uno para pedir matrimonio 💍", time: "10:22" },
  { kind: "msg", out: false, text: "¡Hola! 👋 Soy el asistente de Joyería Xavier. ¡Qué gran momento! Con gusto te ayudo. ¿Me compartes tu nombre?", time: "10:22" },
  { kind: "msg", out: true, text: "Andrés", time: "10:23" },
  { kind: "msg", out: false, text: "Un placer, Andrés. Para orientarte mejor, ¿tienes en mente algún material en particular? Trabajamos oro 18k y plata 925 ✨", time: "10:23" },
  { kind: "msg", out: true, text: "Oro, y me gustaría con un zafiro", time: "10:24" },
  { kind: "msg", out: false, text: "Excelente elección. Un solitario en oro 18k con zafiro luce precioso. ¿Ya conoces la talla o te ayudamos a medirla?", time: "10:24" },
  { kind: "msg", out: true, text: "Creo que es talla 9", time: "10:25" },
  { kind: "msg", out: false, text: "Perfecto. Puedes ver el modelo y ajustar los detalles en nuestra página, con el precio actualizado en tiempo real 👇", time: "10:25" },
  { kind: "msg", out: false, text: "🔗", time: "10:25", link: "joyeriaxavier.com/anillo-solitario" },
  { kind: "msg", out: true, text: "Ya lo vi, me encanta. Me gustaría hablar con alguien para personalizar el grabado", time: "10:27" },
  { kind: "msg", out: false, text: "Claro, Andrés. Te comunico con una de nuestras asesoras para afinar el grabado y los detalles finales. En un momento te escribe 🙌", time: "10:27" },
  { kind: "sys", label: "Conversación transferida a un asesor" },
];

function WaBubble({ entry }: { entry: WaEntry }) {
  if (entry.kind === "day") {
    return (
      <div style={{ alignSelf: "center", background: "rgba(255,255,255,.7)", color: C.inkMuted, fontSize: 11, padding: "4px 12px", borderRadius: 8, margin: "2px 0 6px", fontFamily: fontBody }}>
        {entry.label}
      </div>
    );
  }
  if (entry.kind === "sys") {
    return (
      <div style={{ alignSelf: "center", background: C.amberBg, color: C.amber, fontSize: 11, fontWeight: 600, padding: "5px 12px", borderRadius: 8, textAlign: "center", maxWidth: "88%", fontFamily: fontBody }}>
        {entry.label}
      </div>
    );
  }
  return (
    <div
      style={{
        maxWidth: "80%",
        padding: "8px 11px",
        borderRadius: 9,
        fontSize: 13.5,
        lineHeight: 1.42,
        boxShadow: "0 1px 1px rgba(0,0,0,.06)",
        background: entry.out ? C.chatOut : C.white,
        alignSelf: entry.out ? "flex-end" : "flex-start",
        borderTopRightRadius: entry.out ? 2 : undefined,
        borderTopLeftRadius: entry.out ? undefined : 2,
        fontFamily: fontBody,
        color: C.ink,
      }}
    >
      {entry.link ? (
        <>
          {entry.text}{" "}
          <a href="#" onClick={(e) => e.preventDefault()} style={{ color: "#0a7cff", textDecoration: "none", wordBreak: "break-all" }}>
            {entry.link}
          </a>
        </>
      ) : (
        entry.text
      )}
      <span style={{ fontSize: 10, color: C.inkMuted, display: "block", textAlign: "right", marginTop: 2 }}>{entry.time}</span>
    </div>
  );
}

function PhoneMock() {
  return (
    <div style={{ width: 340, flexShrink: 0, background: C.ink, borderRadius: 34, padding: 10, boxShadow: "0 16px 50px rgba(26,22,19,.28)" }}>
      <div style={{ background: C.chatBg, borderRadius: 26, overflow: "hidden", height: 660, display: "flex", flexDirection: "column" }}>
        <div style={{ background: C.waHeader, color: C.white, padding: "14px 14px", display: "flex", alignItems: "center", gap: 11 }}>
          <span style={{ fontSize: 18, opacity: 0.9 }}>‹</span>
          <div style={{ width: 38, height: 38, borderRadius: "50%", background: C.gold, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15, color: C.white }}>
            JX
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.15, fontFamily: fontBody }}>Joyería Xavier</div>
            <div style={{ fontSize: 11.5, opacity: 0.8, fontFamily: fontBody }}>en línea</div>
          </div>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 12px", display: "flex", flexDirection: "column", gap: 8 }}>
          {waMessages.map((entry, i) => (
            <WaBubble key={i} entry={entry} />
          ))}
        </div>
        <div style={{ background: "#F0F0F0", padding: "9px 12px", display: "flex", alignItems: "center", gap: 9 }}>
          <div style={{ flex: 1, background: C.white, borderRadius: 20, padding: "9px 14px", fontSize: 13, color: C.inkMuted, fontFamily: fontBody }}>
            Escribe un mensaje…
          </div>
          <div style={{ width: 38, height: 38, borderRadius: "50%", background: C.waHeader, color: C.white, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
            ➤
          </div>
        </div>
      </div>
    </div>
  );
}

interface FlowStep { cu: string; title: string; desc: React.ReactNode; }

const flowSteps: FlowStep[] = [
  {
    cu: "CU-1.1 · Cualificar al cliente",
    title: "Cualificación progresiva",
    desc: "El agente recoge nombre, ocasión y talla de forma conversacional, no mediante un menú. Construye contexto mensaje a mensaje.",
  },
  {
    cu: "CU-1.2 · Redirigir a plataforma web",
    title: "Redirección activa",
    desc: "El agente envía al cliente a la web para explorar el modelo y cotizar en tiempo real. La web es el eje; el chat conduce hacia ella.",
  },
  {
    cu: "CU-1.4 · Escalar al asesor",
    title: "Escalamiento con contexto",
    desc: (
      <>
        Ante una necesidad que excede la cualificación (personalización del grabado), el agente transfiere a un asesor humano. La
        conversación pasa de <b>activa</b> a <b>escalada</b> y se genera la ficha de contexto →
      </>
    ),
  },
];

function FlowNotes() {
  return (
    <div style={{ maxWidth: 340 }}>
      <h2 style={{ fontFamily: fontDisplay, fontSize: 20, fontWeight: 500, marginBottom: 4, color: C.ink }}>Anatomía del flujo</h2>
      <div style={{ fontSize: 13, color: C.inkMuted, marginBottom: 22, fontFamily: fontBody }}>
        Cada tramo de la conversación corresponde a un caso de uso del Módulo 1.
      </div>
      {flowSteps.map((s, i) => (
        <div
          key={s.cu}
          style={{
            position: "relative",
            paddingLeft: 34,
            paddingBottom: i < flowSteps.length - 1 ? 24 : 0,
            borderLeft: `2px solid ${i < flowSteps.length - 1 ? C.line : "transparent"}`,
            marginLeft: 12,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: -9,
              top: 0,
              width: 18,
              height: 18,
              borderRadius: "50%",
              background: C.gold,
              color: C.white,
              fontSize: 10,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: fontBody,
            }}
          >
            {i + 1}
          </div>
          <div style={{ fontSize: 11, fontWeight: 600, color: C.gold, letterSpacing: "0.04em", fontFamily: fontBody }}>{s.cu}</div>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginTop: 3, marginBottom: 3, color: C.ink, fontFamily: fontBody }}>{s.title}</h3>
          <p style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 4, fontFamily: fontBody }}>{s.desc}</p>
        </div>
      ))}
    </div>
  );
}

interface FichaRow { k: string; v: string; gold?: boolean; }

const fichaRows: FichaRow[] = [
  { k: "Canal de origen", v: "WhatsApp" },
  { k: "Nombre preferido", v: "Andrés" },
  { k: "Intención detectada", v: "Personalización de pieza", gold: true },
  { k: "Modelo de interés", v: "Anillo Solitario" },
  { k: "Material", v: "Oro 18k · Zafiro" },
  { k: "Talla", v: "9" },
  { k: "Ocasión", v: "Propuesta de matrimonio" },
];

function ContextCard() {
  return (
    <div style={{ width: 340, flexShrink: 0, background: C.white, border: `1px solid ${C.line}`, borderRadius: radius, boxShadow: shadow, overflow: "hidden", alignSelf: "flex-start" }}>
      <div style={{ background: C.ink, color: C.white, padding: "16px 20px" }}>
        <div style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: C.goldLight, fontWeight: 600, fontFamily: fontBody }}>
          Ficha de contexto · escalamiento
        </div>
        <h2 style={{ fontFamily: fontDisplay, fontSize: 19, fontWeight: 500, marginTop: 3 }}>Andrés</h2>
      </div>
      <div style={{ padding: "8px 20px 18px" }}>
        {fichaRows.map((row) => (
          <div
            key={row.k}
            style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "11px 0", borderBottom: `1px solid ${C.sand}`, fontSize: 13, fontFamily: fontBody }}
          >
            <span style={{ color: C.inkMuted }}>{row.k}</span>
            <span style={{ fontWeight: 600, textAlign: "right", color: row.gold ? C.gold : C.ink }}>{row.v}</span>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "11px 0", fontSize: 13, fontFamily: fontBody }}>
          <span style={{ color: C.inkMuted }}>Estado</span>
          <Badge variant="amber">Escalada</Badge>
        </div>
      </div>
      <div style={{ padding: "14px 20px", background: C.ivory, borderTop: `1px solid ${C.line}`, fontSize: 11.5, color: C.inkMuted, fontStyle: "italic", fontFamily: fontBody }}>
        El asesor recibe esta ficha junto con el historial completo de mensajes previo al escalamiento.
      </div>
    </div>
  );
}

function ConversationalFlowPage() {
  return (
    <div style={{ fontFamily: fontBody, color: C.ink, background: C.ivory, lineHeight: 1.5, padding: "40px 24px 80px", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <header style={{ borderBottom: `2px solid ${C.gold}`, paddingBottom: 20, marginBottom: 12 }}>
          <div style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: C.gold, fontWeight: 600, fontFamily: fontBody }}>
            Módulo 1 · Agente conversacional
          </div>
          <h1 style={{ fontFamily: fontDisplay, fontSize: 34, fontWeight: 500, margin: "8px 0 6px", color: C.ink }}>
            Flujo conversacional — canal WhatsApp
          </h1>
          <p style={{ color: C.inkMuted, fontSize: 14.5, maxWidth: 680, fontFamily: fontBody }}>
            Recorrido del cliente desde su llegada por el canal hasta el escalamiento a un asesor humano. El agente cualifica
            progresivamente, redirige a la plataforma web y, al escalar, genera una ficha de contexto estructurada. No es un bot de
            menú: recoge datos de forma conversacional.
          </p>
        </header>

        <div style={{ display: "flex", gap: 40, alignItems: "flex-start", justifyContent: "center", flexWrap: "wrap", marginTop: 36 }}>
          <PhoneMock />
          <FlowNotes />
          <ContextCard />
        </div>

        <p style={{ textAlign: "center", fontSize: 12.5, color: C.inkMuted, marginTop: 16, fontStyle: "italic", fontFamily: fontBody }}>
          Figura X. Flujo conversacional del canal WhatsApp con cualificación, redirección y escalamiento. Elaboración propia, 2026.
        </p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   ESCALATED CONVERSATIONS PANEL — Admin inbox
══════════════════════════════════════════ */

function PanelTopBar({
  active = "Conversaciones",
  navItems = navLinks,
  userName = "Olga Rojas",
  userInitials = "OR",
  role,
}: {
  active?: string;
  navItems?: string[];
  userName?: string;
  userInitials?: string;
  role?: string;
}) {
  return (
    <div style={{ background: C.ink, color: C.white, padding: "0 22px", display: "flex", alignItems: "center", gap: 18, height: 58, flexShrink: 0 }}>
      <div style={{ fontFamily: fontDisplay, fontSize: 19, fontWeight: 500, letterSpacing: "0.02em" }}>
        Joyería <span style={{ color: C.goldLight }}>Xavier</span>
      </div>
      <nav style={{ display: "flex", gap: 4, marginLeft: 14 }}>
        {navItems.map((link) => (
          <a
            key={link}
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{
              color: link === active ? C.white : "rgba(255,255,255,.7)",
              fontSize: 13.5,
              fontWeight: 500,
              padding: "7px 13px",
              borderRadius: radiusSm,
              textDecoration: "none",
              background: link === active ? "rgba(255,255,255,.1)" : "transparent",
              fontFamily: fontBody,
            }}
          >
            {link}
          </a>
        ))}
      </nav>
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 9, fontSize: 13, fontFamily: fontBody }}>
        {role && (
          <span
            style={{
              fontSize: 10.5,
              background: "rgba(184,149,106,.25)",
              color: C.goldLight,
              padding: "2px 8px",
              borderRadius: 100,
              fontWeight: 600,
              letterSpacing: "0.03em",
              fontFamily: fontBody,
            }}
          >
            {role}
          </span>
        )}
        <span>{userName}</span>
        <div style={{ width: 30, height: 30, borderRadius: "50%", background: C.gold, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 12, color: C.white }}>
          {userInitials}
        </div>
      </div>
    </div>
  );
}

interface ConvItem { initial: string; name: string; channel: string; preview: string; time: string; active?: boolean; }

const conversations: ConvItem[] = [
  { initial: "A", name: "Andrés", channel: "WhatsApp", preview: "…personalizar el grabado", time: "10:27", active: true },
  { initial: "C", name: "Carla M.", channel: "Instagram", preview: "¿Hacen envíos a Guayaquil?", time: "09:51" },
  { initial: "L", name: "Luis P.", channel: "Facebook", preview: "Quisiera cotizar unos aretes…", time: "Ayer" },
];

function ConvRow({ c }: { c: ConvItem }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: c.active ? "13px 16px 13px 13px" : "13px 16px",
        borderBottom: `1px solid ${C.sand}`,
        cursor: "pointer",
        display: "flex",
        gap: 11,
        background: c.active ? C.goldWash : hovered ? C.ivory : undefined,
        borderLeft: c.active ? `3px solid ${C.gold}` : undefined,
        transition: "background .12s",
      }}
    >
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: "50%",
          background: c.active ? C.gold : C.sand,
          color: c.active ? C.white : C.inkSoft,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          fontSize: 14,
          flexShrink: 0,
          fontFamily: fontBody,
        }}
      >
        {c.initial}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, fontFamily: fontBody, color: C.ink }}>
          {c.name}
          <span style={{ fontSize: 10, fontWeight: 600, color: C.inkMuted, background: C.sand, padding: "1px 6px", borderRadius: 4, textTransform: "uppercase", letterSpacing: "0.03em" }}>
            {c.channel}
          </span>
        </div>
        <div style={{ fontSize: 12.5, color: C.inkMuted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", marginTop: 2, fontFamily: fontBody }}>
          {c.preview}
        </div>
      </div>
      <div style={{ fontSize: 11, color: C.inkMuted, flexShrink: 0, fontFamily: fontBody }}>{c.time}</div>
    </div>
  );
}

function ConversationList() {
  return (
    <div style={{ borderRight: `1px solid ${C.line}`, display: "flex", flexDirection: "column", minHeight: 0 }}>
      <div style={{ padding: "14px 16px", borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
        <span style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: C.inkMuted, fontWeight: 600, fontFamily: fontBody }}>Pendientes</span>
        <span style={{ background: C.amberBg, color: C.amber, fontSize: 11, fontWeight: 700, padding: "2px 9px", borderRadius: 100, fontFamily: fontBody }}>3 escaladas</span>
      </div>
      <div style={{ overflowY: "auto", flex: 1 }}>
        {conversations.map((c) => (
          <ConvRow key={c.name} c={c} />
        ))}
      </div>
    </div>
  );
}

const threadMessages: { fromCustomer: boolean; text: string; time: string }[] = [
  { fromCustomer: true, text: "Buenas, vi sus anillos en Instagram y quisiera uno para pedir matrimonio 💍", time: "10:22" },
  { fromCustomer: false, text: "¡Hola! 👋 Soy el asistente de Joyería Xavier. ¿Me compartes tu nombre?", time: "10:22" },
  { fromCustomer: true, text: "Andrés", time: "10:23" },
  { fromCustomer: false, text: "¿Tienes en mente algún material? Trabajamos oro 18k y plata 925 ✨", time: "10:23" },
  { fromCustomer: true, text: "Oro, y me gustaría con un zafiro", time: "10:24" },
  { fromCustomer: false, text: "Excelente. ¿Ya conoces la talla o te ayudamos a medirla?", time: "10:24" },
  { fromCustomer: true, text: "Creo que es talla 9", time: "10:25" },
  { fromCustomer: false, text: "Puedes ver el modelo y cotizar en tiempo real aquí 👇 joyeriaxavier.com/anillo-solitario", time: "10:25" },
  { fromCustomer: true, text: "Ya lo vi, me encanta. Me gustaría hablar con alguien para personalizar el grabado", time: "10:27" },
];

function MbsButton() {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: fontBody,
        fontSize: 12.5,
        fontWeight: 600,
        padding: "9px 13px",
        borderRadius: radiusSm,
        border: `1.5px solid ${C.slate}`,
        background: hovered ? C.slateBg : "transparent",
        color: C.slate,
        cursor: "pointer",
        flexShrink: 0,
        transition: "background .12s",
      }}
    >
      Abrir en Meta Business Suite
    </button>
  );
}

function ConversationThread() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: 0, background: C.chatBg }}>
      <div style={{ background: C.white, padding: "12px 18px", borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", gap: 11, flexShrink: 0 }}>
        <div style={{ width: 38, height: 38, borderRadius: "50%", background: C.gold, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, color: C.white, fontFamily: fontBody }}>
          A
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 600, fontFamily: fontBody, color: C.ink }}>Andrés</div>
          <Badge variant="amber">Escalada</Badge>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 18px", display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ alignSelf: "center", fontSize: 10, color: C.inkMuted, letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 2, fontFamily: fontBody }}>
          — Atendido por el agente —
        </div>
        {threadMessages.map((m, i) => (
          <div
            key={i}
            style={{
              maxWidth: "72%",
              padding: "8px 12px",
              borderRadius: 9,
              fontSize: 13.5,
              lineHeight: 1.42,
              boxShadow: "0 1px 1px rgba(0,0,0,.06)",
              background: m.fromCustomer ? C.white : C.chatOut,
              alignSelf: m.fromCustomer ? "flex-start" : "flex-end",
              borderTopLeftRadius: m.fromCustomer ? 2 : undefined,
              borderTopRightRadius: m.fromCustomer ? undefined : 2,
              fontFamily: fontBody,
              color: C.ink,
            }}
          >
            {m.text}
            <span style={{ fontSize: 10, color: C.inkMuted, display: "block", textAlign: "right", marginTop: 2 }}>{m.time}</span>
          </div>
        ))}
        <div style={{ alignSelf: "center", background: C.amberBg, color: C.amber, fontSize: 11, fontWeight: 600, padding: "5px 14px", borderRadius: 8, margin: "4px 0", textAlign: "center", fontFamily: fontBody }}>
          ▲ Conversación escalada a asesor · 10:27
        </div>
      </div>
      <div style={{ background: C.ivory, borderTop: `1px solid ${C.line}`, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
        <span style={{ width: 34, height: 34, borderRadius: 8, background: C.slateBg, color: C.slate, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, fontWeight: 700, flexShrink: 0 }}>
          ↗
        </span>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", lineHeight: 1.35 }}>
          <b style={{ fontSize: 12.5, fontFamily: fontBody, color: C.ink }}>La atención continúa en Meta Business Suite</b>
          <span style={{ fontSize: 11.5, color: C.inkMuted, fontFamily: fontBody }}>
            El asesor responde a Andrés desde el canal de origen (WhatsApp). Esta vista es solo de consulta del contexto.
          </span>
        </div>
        <MbsButton />
      </div>
    </div>
  );
}

interface CtxRow { k: string; v: string; gold?: boolean; }

const ctxRows: CtxRow[] = [
  { k: "Canal de origen", v: "WhatsApp" },
  { k: "Intención detectada", v: "Personalización de pieza", gold: true },
  { k: "Modelo de interés", v: "Anillo Solitario" },
  { k: "Material", v: "Oro 18k · Zafiro" },
  { k: "Talla", v: "9" },
  { k: "Ocasión", v: "Propuesta de matrimonio" },
];

function ContextPanel() {
  return (
    <div style={{ borderLeft: `1px solid ${C.line}`, overflowY: "auto", background: C.ivory }}>
      <div style={{ padding: "16px 18px 12px" }}>
        <div style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: C.gold, fontWeight: 700, fontFamily: fontBody }}>Ficha de contexto</div>
        <h2 style={{ fontFamily: fontDisplay, fontSize: 20, fontWeight: 500, marginTop: 3, color: C.ink }}>Andrés</h2>
        <div style={{ fontSize: 11.5, color: C.inkMuted, fontStyle: "italic", marginTop: 3, fontFamily: fontBody }}>Generada por el agente al escalar</div>
      </div>
      <div style={{ padding: "4px 18px 16px" }}>
        {ctxRows.map((row, i) => (
          <div key={row.k} style={{ padding: "10px 0", borderBottom: i < ctxRows.length - 1 ? `1px solid ${C.sand}` : undefined }}>
            <div style={{ fontSize: 11, letterSpacing: "0.04em", textTransform: "uppercase", color: C.inkMuted, fontWeight: 600, fontFamily: fontBody }}>{row.k}</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2, color: row.gold ? C.gold : C.ink, fontFamily: fontBody }}>{row.v}</div>
          </div>
        ))}
      </div>
      <div style={{ padding: "12px 18px 20px", display: "flex", flexDirection: "column", gap: 9 }}>
        <Btn variant="primary" style={{ padding: 11, fontSize: 13.5, width: "100%" }}>
          Crear orden para este cliente →
        </Btn>
        <Btn variant="secondary" style={{ padding: 11, fontSize: 13.5, width: "100%" }}>
          Marcar como cerrada
        </Btn>
        <div style={{ fontSize: 11, color: C.inkMuted, fontStyle: "italic", textAlign: "center", marginTop: 2, fontFamily: fontBody }}>
          El cliente se pre-selecciona en el formulario de órdenes.
        </div>
      </div>
    </div>
  );
}

function EscalatedConversationsPage() {
  return (
    <div style={{ fontFamily: fontBody, color: C.ink, background: C.sand, lineHeight: 1.5, display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
      <PanelTopBar />
      <div style={{ padding: "16px 22px 12px", flexShrink: 0 }}>
        <h1 style={{ fontFamily: fontDisplay, fontSize: 22, fontWeight: 500, color: C.ink }}>Conversaciones escaladas</h1>
        <div style={{ fontSize: 13, color: C.inkMuted, fontFamily: fontBody }}>
          Conversaciones transferidas por el agente que requieren atención de un asesor.
        </div>
      </div>
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "300px 1fr 300px",
          margin: "0 22px 22px",
          background: C.white,
          border: `1px solid ${C.line}`,
          borderRadius: radius,
          overflow: "hidden",
          boxShadow: shadow,
          minHeight: 0,
        }}
      >
        <ConversationList />
        <ConversationThread />
        <ContextPanel />
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   CREATE ORDER PAGE — Admin form
══════════════════════════════════════════ */

function OrderCard({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: radius, boxShadow: shadow, marginBottom: 20 }}>
      <div style={{ padding: "15px 20px", borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", gap: 10 }}>
        <span
          style={{
            width: 22,
            height: 22,
            borderRadius: "50%",
            background: C.ink,
            color: C.white,
            fontSize: 11,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: fontBody,
            flexShrink: 0,
          }}
        >
          {n}
        </span>
        <h2 style={{ fontSize: 14, fontWeight: 700, fontFamily: fontBody, color: C.ink }}>{title}</h2>
      </div>
      <div style={{ padding: 20 }}>{children}</div>
    </div>
  );
}

function OrderField({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 12.5, fontWeight: 600, color: C.inkSoft, fontFamily: fontBody }}>
        {label} {required && <span style={{ color: C.terra }}>*</span>}
      </label>
      {children}
      {hint && <span style={{ fontSize: 11, color: C.inkMuted, fontFamily: fontBody }}>{hint}</span>}
    </div>
  );
}

function OrderInput({
  type = "text",
  value,
  onChange,
  multiline,
  prefilled,
  placeholder,
}: {
  type?: string;
  value: string | number;
  onChange: (v: string) => void;
  multiline?: boolean;
  prefilled?: boolean;
  placeholder?: string;
}) {
  const [focused, setFocused] = useState(false);
  const style: React.CSSProperties = {
    fontFamily: fontBody,
    fontSize: 14,
    padding: "10px 12px",
    border: `1.5px solid ${focused ? C.gold : prefilled ? C.goldLight : C.line}`,
    borderRadius: radiusSm,
    background: prefilled ? C.goldWash : C.white,
    color: C.ink,
    outline: "none",
    transition: "border-color .15s",
    width: "100%",
  };
  if (multiline) {
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        style={{ ...style, resize: "vertical", minHeight: 64 }}
      />
    );
  }
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      placeholder={placeholder}
      style={style}
    />
  );
}

function ClientChip() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, background: C.ivory, border: `1.5px solid ${C.goldLight}`, borderRadius: radiusSm, padding: "12px 15px" }}>
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          background: C.gold,
          color: C.white,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          fontSize: 15,
          flexShrink: 0,
          fontFamily: fontBody,
        }}
      >
        A
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14.5, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, fontFamily: fontBody, color: C.ink }}>
          Andrés Suquilanda
          <span style={{ fontSize: 10, fontWeight: 600, color: C.inkMuted, background: C.sand, padding: "2px 7px", borderRadius: 4, textTransform: "uppercase" }}>WhatsApp</span>
        </div>
        <div style={{ fontSize: 12, color: C.inkMuted, fontFamily: fontBody }}>Registro seleccionado desde la base de datos operacional</div>
      </div>
      <button
        onClick={(e) => e.preventDefault()}
        style={{ fontSize: 12.5, color: C.gold, fontWeight: 600, cursor: "pointer", background: "none", border: "none", fontFamily: fontBody }}
      >
        Cambiar cliente
      </button>
    </div>
  );
}

function PhotoDrop() {
  return (
    <div
      style={{
        border: `1.5px dashed ${C.line}`,
        borderRadius: radiusSm,
        height: "100%",
        minHeight: 112,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        color: C.inkMuted,
        cursor: "pointer",
        background: C.ivory,
        fontFamily: fontBody,
      }}
    >
      <span style={{ fontSize: 26, color: C.goldLight }}>◆</span>
      <span style={{ fontSize: 12 }}>Arrastra o selecciona una imagen</span>
    </div>
  );
}

function formatUsd(n: number) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function CreateOrderPage() {
  const [code, setCode] = useState("ANL-SOL-018");
  const [features, setFeatures] = useState(
    "Anillo solitario · Oro 18k · Zafiro central · Talla 9 · Grabado interior personalizado (a definir con cliente)"
  );
  const [weight, setWeight] = useState("");
  const [issueDate, setIssueDate] = useState("2026-07-05");
  const [workshopDate, setWorkshopDate] = useState("2026-07-07");
  const [deliveryDate, setDeliveryDate] = useState("2026-07-18");
  const [total, setTotal] = useState(860);
  const [abono, setAbono] = useState(300);
  const saldo = Math.max(0, total - abono);

  return (
    <div style={{ fontFamily: fontBody, color: C.ink, background: C.sand, lineHeight: 1.5, minHeight: "100vh" }}>
      <PanelTopBar active="Órdenes" />
      <div style={{ maxWidth: 920, margin: "0 auto", padding: 22 }}>
        <div style={{ fontSize: 13, color: C.inkMuted, marginBottom: 10, fontFamily: fontBody }}>
          <a href="#" onClick={(e) => e.preventDefault()} style={{ color: C.gold, textDecoration: "none" }}>
            Órdenes
          </a>{" "}
          › Nueva orden de producción
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 8 }}>
          <h1 style={{ fontFamily: fontDisplay, fontSize: 24, fontWeight: 500, color: C.ink }}>Crear orden de producción</h1>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 11,
            background: C.goldWash,
            border: `1px solid ${C.goldLight}`,
            borderRadius: radiusSm,
            padding: "11px 15px",
            marginBottom: 22,
            fontSize: 13,
            fontFamily: fontBody,
            color: C.ink,
          }}
        >
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: 6,
              background: C.gold,
              color: C.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              flexShrink: 0,
            }}
          >
            ↳
          </div>
          <div>
            Orden iniciada desde la <b style={{ color: C.gold }}>conversación escalada de Andrés</b>. El cliente y los datos del
            producto se han pre-cargado desde la ficha de contexto.
          </div>
        </div>

        <OrderCard n={1} title="Cliente">
          <ClientChip />
        </OrderCard>

        <OrderCard n={2} title="Producto">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <OrderField label="Código de producto" required>
                <OrderInput value={code} onChange={setCode} prefilled />
              </OrderField>
              <OrderField label="Características" required>
                <OrderInput value={features} onChange={setFeatures} prefilled multiline />
              </OrderField>
              <OrderField label="Peso promedio (g)" hint="Peso estimado de material; se ajusta al finalizar la pieza.">
                <OrderInput value={weight} onChange={setWeight} placeholder="Ej. 4.5" />
              </OrderField>
            </div>
            <OrderField label="Fotografía de referencia">
              <PhotoDrop />
            </OrderField>
          </div>
        </OrderCard>

        <OrderCard n={3} title="Fechas comprometidas">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            <OrderField label="Emisión" required>
              <OrderInput type="date" value={issueDate} onChange={setIssueDate} />
            </OrderField>
            <OrderField label="Entrega al taller" required>
              <OrderInput type="date" value={workshopDate} onChange={setWorkshopDate} />
            </OrderField>
            <OrderField label="Entrega al cliente" required>
              <OrderInput type="date" value={deliveryDate} onChange={setDeliveryDate} />
            </OrderField>
          </div>
        </OrderCard>

        <OrderCard n={4} title="Datos financieros">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <OrderField label="Total de venta ($)" required>
              <OrderInput type="number" value={total} onChange={(v) => setTotal(Number(v) || 0)} />
            </OrderField>
            <OrderField label="Abono ($)">
              <OrderInput type="number" value={abono} onChange={(v) => setAbono(Number(v) || 0)} />
            </OrderField>
          </div>
          <div style={{ background: C.ivory, borderRadius: radiusSm, padding: "14px 16px", marginTop: 4 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, padding: "5px 0", fontFamily: fontBody }}>
              <span>Total de venta</span>
              <span>{formatUsd(total)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, padding: "5px 0", fontFamily: fontBody }}>
              <span>Abono recibido</span>
              <span>{formatUsd(abono)}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderTop: `1px solid ${C.line}`,
                marginTop: 6,
                paddingTop: 10,
                fontWeight: 700,
                fontSize: 15,
                fontFamily: fontBody,
              }}
            >
              <span>Saldo pendiente</span>
              <span style={{ color: C.gold }}>{formatUsd(saldo)}</span>
            </div>
          </div>
        </OrderCard>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, paddingBottom: 40 }}>
          <Btn variant="ghost" style={{ padding: "12px 24px" }}>
            Cancelar
          </Btn>
          <Btn variant="primary" style={{ padding: "12px 24px" }}>
            Crear orden y enviar al taller
          </Btn>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   WORKSHOP ORDERS PAGE — Production queue
══════════════════════════════════════════ */

interface SpecItem { k: string; v: string; }
interface StageItem { name: string; status: "done" | "current" | "pending"; time?: string; }

interface TraceEvent {
  kind: "create" | "ack" | "stage";
  title: string;
  description: string;
  at: string;
  by: string;
  byInitials: string;
  role: string;
  roleVariant: "asesor" | "taller";
  current?: boolean;
}

interface WorkOrder {
  id: string;
  customer: string;
  product: string;
  badge: BadgeVariant;
  badgeLabel: string;
  isNew?: boolean;
  createdBy: string;
  createdAt: string;
  emissionDate: string;
  deliveryDate: string;
  ack: { confirmed: boolean; confirmedBy?: string; confirmedAt?: string };
  specs: SpecItem[];
  stages: StageItem[];
  stageAction?: string;
  timeline: TraceEvent[];
}

const workOrders: WorkOrder[] = [
  {
    id: "#ORD-1044",
    customer: "Andrés Suquilanda",
    product: "Anillo solitario · Oro 18k · Zafiro",
    badge: "amber",
    badgeLabel: "Pendiente de acuse",
    isNew: true,
    createdBy: "Olga Rojas",
    createdAt: "05 jul 2026, 10:41",
    emissionDate: "05 jul 2026",
    deliveryDate: "18 jul 2026",
    ack: { confirmed: false },
    specs: [
      { k: "Producto", v: "Anillo solitario" },
      { k: "Material", v: "Oro 18k · Zafiro" },
      { k: "Talla", v: "9" },
      { k: "Peso estimado", v: "4.5 g" },
      { k: "Entrega al cliente", v: "18 jul 2026" },
      { k: "Grabado", v: "Personalizado" },
    ],
    stages: [
      { name: "Generación", status: "pending", time: "Pendiente — inicia tras confirmar el acuse" },
      { name: "Producción en taller", status: "pending" },
      { name: "Rollos y enchapes", status: "pending" },
      { name: "Revisión de calidad", status: "pending" },
      { name: "Entrega al cliente", status: "pending" },
    ],
    timeline: [
      {
        kind: "create",
        title: "Orden creada",
        description: "Registro digital de la orden a partir del pedido confirmado del cliente.",
        at: "05 jul 2026 · 10:41",
        by: "Olga Rojas",
        byInitials: "OR",
        role: "Asesor comercial",
        roleVariant: "asesor",
      },
    ],
  },
  {
    id: "#ORD-1042",
    customer: "Carla Méndez",
    product: "Cadena veneciana · Plata 925",
    badge: "sage",
    badgeLabel: "En producción",
    createdBy: "María Flores",
    createdAt: "01 jul 2026, 15:20",
    emissionDate: "01 jul 2026",
    deliveryDate: "10 jul 2026",
    ack: { confirmed: true, confirmedBy: "David Mora", confirmedAt: "01 jul 2026, 16:05" },
    specs: [
      { k: "Producto", v: "Cadena veneciana" },
      { k: "Material", v: "Plata 925" },
      { k: "Largo", v: "45 cm" },
      { k: "Peso estimado", v: "12 g" },
      { k: "Entrega al cliente", v: "10 jul 2026" },
      { k: "Grabado", v: "—" },
    ],
    stages: [
      { name: "Generación", status: "done", time: "02 jul 2026, 09:15 · David Mora" },
      { name: "Producción en taller", status: "current", time: "En curso desde 03 jul 2026, 11:00 · David Mora" },
      { name: "Rollos y enchapes", status: "pending" },
      { name: "Revisión de calidad", status: "pending" },
      { name: "Entrega al cliente", status: "pending" },
    ],
    stageAction: "Avanzar a «Rollos y enchapes»",
    timeline: [
      {
        kind: "create",
        title: "Orden creada",
        description: "Registro digital de la orden a partir del pedido confirmado del cliente.",
        at: "01 jul 2026 · 15:20",
        by: "María Flores",
        byInitials: "MF",
        role: "Asesor comercial",
        roleVariant: "asesor",
      },
      {
        kind: "ack",
        title: "Acuse de recibo confirmado",
        description: "El taller reconoce la recepción. La orden pasa a «en producción».",
        at: "01 jul 2026 · 16:05",
        by: "David Mora",
        byInitials: "DM",
        role: "Equipo de taller",
        roleVariant: "taller",
      },
      {
        kind: "stage",
        title: "Etapa: Generación",
        description: "Inicio de la fabricación de la pieza.",
        at: "02 jul 2026 · 09:15",
        by: "David Mora",
        byInitials: "DM",
        role: "Equipo de taller",
        roleVariant: "taller",
      },
      {
        kind: "stage",
        title: "Etapa: Producción en taller",
        description: "Elaboración de la cadena en curso.",
        at: "03 jul 2026 · 11:00",
        by: "David Mora",
        byInitials: "DM",
        role: "Equipo de taller",
        roleVariant: "taller",
        current: true,
      },
    ],
  },
  {
    // Derived from the same "en producción" pattern as #ORD-1042 — no dedicated mockup was provided for this order.
    id: "#ORD-1039",
    customer: "Luis Paredes",
    product: "Aretes gota · Oro 18k",
    badge: "sage",
    badgeLabel: "En producción",
    createdBy: "Olga Rojas",
    createdAt: "28 jun 2026, 12:00",
    emissionDate: "28 jun 2026",
    deliveryDate: "12 jul 2026",
    ack: { confirmed: true, confirmedBy: "David Mora", confirmedAt: "29 jun 2026, 09:30" },
    specs: [
      { k: "Producto", v: "Aretes gota" },
      { k: "Material", v: "Oro 18k · Circón" },
      { k: "Talla", v: "—" },
      { k: "Peso estimado", v: "3 g" },
      { k: "Entrega al cliente", v: "12 jul 2026" },
      { k: "Grabado", v: "—" },
    ],
    stages: [
      { name: "Generación", status: "done", time: "29 jun 2026, 09:45 · David Mora" },
      { name: "Producción en taller", status: "current", time: "En curso desde 01 jul 2026, 09:00 · David Mora" },
      { name: "Rollos y enchapes", status: "pending" },
      { name: "Revisión de calidad", status: "pending" },
      { name: "Entrega al cliente", status: "pending" },
    ],
    stageAction: "Avanzar a «Rollos y enchapes»",
    timeline: [
      {
        kind: "create",
        title: "Orden creada",
        description: "Registro digital de la orden a partir del pedido confirmado del cliente.",
        at: "28 jun 2026 · 12:00",
        by: "Olga Rojas",
        byInitials: "OR",
        role: "Asesor comercial",
        roleVariant: "asesor",
      },
      {
        kind: "ack",
        title: "Acuse de recibo confirmado",
        description: "El taller reconoce la recepción. La orden pasa a «en producción».",
        at: "29 jun 2026 · 09:30",
        by: "David Mora",
        byInitials: "DM",
        role: "Equipo de taller",
        roleVariant: "taller",
      },
      {
        kind: "stage",
        title: "Etapa: Generación",
        description: "Inicio de la fabricación de la pieza.",
        at: "29 jun 2026 · 09:45",
        by: "David Mora",
        byInitials: "DM",
        role: "Equipo de taller",
        roleVariant: "taller",
      },
      {
        kind: "stage",
        title: "Etapa: Producción en taller",
        description: "Elaboración de los aretes en curso.",
        at: "01 jul 2026 · 09:00",
        by: "David Mora",
        byInitials: "DM",
        role: "Equipo de taller",
        roleVariant: "taller",
        current: true,
      },
    ],
  },
  {
    // Derived "entregada" end-state — no dedicated mockup was provided for this order.
    id: "#ORD-1031",
    customer: "Sofía Torres",
    product: "Pulsera tejida · Plata 925",
    badge: "slate",
    badgeLabel: "Entregada",
    createdBy: "Olga Rojas",
    createdAt: "18 jun 2026, 10:00",
    emissionDate: "18 jun 2026",
    deliveryDate: "28 jun 2026",
    ack: { confirmed: true, confirmedBy: "David Mora", confirmedAt: "19 jun 2026, 08:00" },
    specs: [
      { k: "Producto", v: "Pulsera tejida" },
      { k: "Material", v: "Plata 925" },
      { k: "Talla", v: "Ajustable" },
      { k: "Peso estimado", v: "8 g" },
      { k: "Entrega al cliente", v: "28 jun 2026" },
      { k: "Grabado", v: "—" },
    ],
    stages: [
      { name: "Generación", status: "done", time: "19 jun 2026 · David Mora" },
      { name: "Producción en taller", status: "done", time: "22 jun 2026 · David Mora" },
      { name: "Rollos y enchapes", status: "done", time: "24 jun 2026 · David Mora" },
      { name: "Revisión de calidad", status: "done", time: "26 jun 2026 · David Mora" },
      { name: "Entrega al cliente", status: "done", time: "28 jun 2026 · David Mora" },
    ],
    timeline: [
      {
        kind: "create",
        title: "Orden creada",
        description: "Registro digital de la orden a partir del pedido confirmado del cliente.",
        at: "18 jun 2026 · 10:00",
        by: "Olga Rojas",
        byInitials: "OR",
        role: "Asesor comercial",
        roleVariant: "asesor",
      },
      {
        kind: "ack",
        title: "Acuse de recibo confirmado",
        description: "El taller reconoce la recepción. La orden pasa a «en producción».",
        at: "19 jun 2026 · 08:00",
        by: "David Mora",
        byInitials: "DM",
        role: "Equipo de taller",
        roleVariant: "taller",
      },
      {
        kind: "stage",
        title: "Etapa: Generación",
        description: "Inicio de la fabricación de la pieza.",
        at: "19 jun 2026 · 09:00",
        by: "David Mora",
        byInitials: "DM",
        role: "Equipo de taller",
        roleVariant: "taller",
      },
      {
        kind: "stage",
        title: "Etapa: Producción en taller",
        description: "Elaboración de la pulsera en curso.",
        at: "22 jun 2026 · 09:00",
        by: "David Mora",
        byInitials: "DM",
        role: "Equipo de taller",
        roleVariant: "taller",
      },
      {
        kind: "stage",
        title: "Etapa: Rollos y enchapes",
        description: "Acabado y enchapado de la pieza.",
        at: "24 jun 2026 · 09:00",
        by: "David Mora",
        byInitials: "DM",
        role: "Equipo de taller",
        roleVariant: "taller",
      },
      {
        kind: "stage",
        title: "Etapa: Revisión de calidad",
        description: "Control de calidad previo a la entrega.",
        at: "26 jun 2026 · 09:00",
        by: "David Mora",
        byInitials: "DM",
        role: "Equipo de taller",
        roleVariant: "taller",
      },
      {
        kind: "stage",
        title: "Etapa: Entrega al cliente",
        description: "Pieza entregada a la clienta.",
        at: "28 jun 2026 · 09:00",
        by: "David Mora",
        byInitials: "DM",
        role: "Equipo de taller",
        roleVariant: "taller",
      },
    ],
  },
];

function WorkOrderRow({ o, selected, onSelect }: { o: WorkOrder; selected: boolean; onSelect: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: selected ? "14px 16px 14px 13px" : "14px 16px",
        borderBottom: `1px solid ${C.sand}`,
        cursor: "pointer",
        background: selected ? C.goldWash : hovered ? C.ivory : undefined,
        borderLeft: selected ? `3px solid ${C.gold}` : undefined,
        transition: "background .12s",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ fontSize: 13.5, fontWeight: 700, color: C.gold, fontFamily: fontBody }}>{o.id}</span>
        {o.isNew && <span title="Nueva" style={{ width: 8, height: 8, borderRadius: "50%", background: C.terra, display: "inline-block" }} />}
      </div>
      <div style={{ fontSize: 13, color: C.ink, fontFamily: fontBody }}>{o.customer}</div>
      <div style={{ fontSize: 12, color: C.inkMuted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", marginTop: 2, fontFamily: fontBody }}>
        {o.product}
      </div>
      <div style={{ marginTop: 7 }}>
        <Badge variant={o.badge}>{o.badgeLabel}</Badge>
      </div>
    </div>
  );
}

function OrderQueue({ selectedId, onSelect }: { selectedId: string; onSelect: (id: string) => void }) {
  return (
    <div style={{ borderRight: `1px solid ${C.line}`, display: "flex", flexDirection: "column", minHeight: 0 }}>
      <div style={{ padding: "14px 16px", borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
        <span style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: C.inkMuted, fontWeight: 600, fontFamily: fontBody }}>Cola de taller</span>
        <span style={{ background: C.amberBg, color: C.amber, fontSize: 11, fontWeight: 700, padding: "2px 9px", borderRadius: 100, fontFamily: fontBody }}>1 nueva</span>
      </div>
      <div style={{ overflowY: "auto", flex: 1 }}>
        {workOrders.map((o) => (
          <WorkOrderRow key={o.id} o={o} selected={o.id === selectedId} onSelect={() => onSelect(o.id)} />
        ))}
      </div>
    </div>
  );
}

function SpecGrid({ specs }: { specs: SpecItem[] }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 26 }}>
      {specs.map((s) => (
        <div key={s.k} style={{ background: C.ivory, borderRadius: radiusSm, padding: "12px 14px" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.04em", textTransform: "uppercase", color: C.inkMuted, fontWeight: 600, fontFamily: fontBody }}>{s.k}</div>
          <div style={{ fontSize: 14, fontWeight: 600, marginTop: 3, color: C.ink, fontFamily: fontBody }}>{s.v}</div>
        </div>
      ))}
    </div>
  );
}

function Stepper({ stages, actionLabel }: { stages: StageItem[]; actionLabel?: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      {stages.map((s, i) => {
        const isLast = i === stages.length - 1;
        const afterActionedCurrent = i > 0 && stages[i - 1].status === "current" && actionLabel;
        const markerBg = s.status === "done" ? C.sage : s.status === "current" ? C.gold : C.sand;
        const markerColor = s.status === "pending" ? C.inkMuted : C.white;
        const railColor = s.status === "done" ? C.sage : C.line;
        return (
          <React.Fragment key={s.name}>
            <div
              style={{
                display: "flex",
                gap: 14,
                position: "relative",
                paddingBottom: isLast ? 0 : 18,
                marginTop: afterActionedCurrent ? 18 : 0,
              }}
            >
              {!isLast && <div style={{ position: "absolute", left: 13, top: 26, bottom: -4, width: 2, background: railColor }} />}
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13,
                  fontWeight: 700,
                  zIndex: 1,
                  background: markerBg,
                  color: markerColor,
                  border: s.status === "pending" ? `1.5px solid ${C.line}` : undefined,
                  boxShadow: s.status === "current" ? `0 0 0 4px ${C.goldWash}` : undefined,
                  fontFamily: fontBody,
                }}
              >
                {s.status === "done" ? "✓" : i + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: s.status === "pending" ? C.inkMuted : C.ink, fontFamily: fontBody }}>{s.name}</div>
                {s.time && <div style={{ fontSize: 11.5, color: C.inkMuted, marginTop: 1, fontFamily: fontBody }}>{s.time}</div>}
              </div>
            </div>
            {s.status === "current" && actionLabel && (
              <div style={{ marginLeft: 42, marginTop: 2 }}>
                <Btn variant="primary">{actionLabel}</Btn>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

function AckBanner({ order }: { order: WorkOrder }) {
  const hasCurrentStage = order.stages.some((s) => s.status === "current");

  if (order.ack.confirmed) {
    if (!hasCurrentStage) return null;
    return (
      <div style={{ background: C.sageBg, border: "1px solid #B4CBA8", borderRadius: radius, padding: "18px 20px", marginBottom: 24, display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ flex: 1 }}>
          <b style={{ fontSize: 14, fontFamily: fontBody, color: C.ink }}>Acuse de recibo confirmado</b>
          <span style={{ fontSize: 12.5, color: C.inkSoft, display: "block", marginTop: 2, fontFamily: fontBody }}>
            Recibida por {order.ack.confirmedBy} · {order.ack.confirmedAt}. La orden está en producción.
          </span>
        </div>
      </div>
    );
  }
  return (
    <div style={{ background: C.amberBg, border: "1px solid #E4C87A", borderRadius: radius, padding: "18px 20px", marginBottom: 24, display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ flex: 1 }}>
        <b style={{ fontSize: 14, fontFamily: fontBody, color: C.ink }}>Nueva orden asignada al taller</b>
        <span style={{ fontSize: 12.5, color: C.inkSoft, display: "block", marginTop: 2, fontFamily: fontBody }}>
          Confirma la recepción para iniciar producción. Al confirmar, la orden pasa a «en producción».
        </span>
      </div>
      <Btn variant="primary" style={{ background: C.sage }}>
        Confirmar acuse de recibo
      </Btn>
    </div>
  );
}

function ProductionDetail({ order }: { order: WorkOrder }) {
  const footNote = order.ack.confirmed
    ? "Cada transición de etapa se registra con marca de tiempo y responsable. El historial completo queda disponible en el registro de trazabilidad de la orden."
    : "Las etapas se habilitan una vez confirmado el acuse de recibo. El historial completo de transiciones queda disponible en el registro de trazabilidad de la orden.";

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: 0, overflowY: "auto" }}>
      <div style={{ padding: "20px 24px 16px", borderBottom: `1px solid ${C.line}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
          <h2 style={{ fontFamily: fontDisplay, fontSize: 22, fontWeight: 500, color: C.ink }}>{order.id}</h2>
          <Badge variant={order.badge}>{order.badgeLabel}</Badge>
        </div>
        <div style={{ fontSize: 13, color: C.inkMuted, fontFamily: fontBody }}>
          {order.customer} · creada por {order.createdBy} · {order.createdAt}
        </div>
      </div>

      <div style={{ padding: "20px 24px" }}>
        <AckBanner order={order} />
        <SpecGrid specs={order.specs} />

        <div>
          <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 4, color: C.ink, fontFamily: fontBody }}>Etapa productiva</h3>
          <div style={{ fontSize: 12.5, color: C.inkMuted, marginBottom: 18, fontFamily: fontBody }}>
            Actualiza el avance conforme progresa la fabricación. Cada transición se registra con marca de tiempo y responsable.
          </div>
          <div style={{ marginBottom: 22 }}>
            <Stepper stages={order.stages} actionLabel={order.stageAction} />
          </div>
          <div style={{ fontSize: 11.5, color: C.inkMuted, fontStyle: "italic", paddingTop: 14, borderTop: `1px solid ${C.sand}` }}>{footNote}</div>
        </div>
      </div>
    </div>
  );
}

function WorkshopQueuePage() {
  const [selectedId, setSelectedId] = useState(workOrders[0].id);
  const order = workOrders.find((o) => o.id === selectedId) ?? workOrders[0];

  return (
    <div style={{ fontFamily: fontBody, color: C.ink, background: C.sand, lineHeight: 1.5, display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
      <PanelTopBar active="Órdenes" navItems={["Órdenes"]} userName="David Mora" userInitials="DM" role="Equipo de taller" />
      <div style={{ padding: "16px 22px 12px", flexShrink: 0 }}>
        <h1 style={{ fontFamily: fontDisplay, fontSize: 22, fontWeight: 500, color: C.ink }}>Órdenes de producción</h1>
        <div style={{ fontSize: 13, color: C.inkMuted, fontFamily: fontBody }}>
          Cola de trabajo del taller. Confirma la recepción de nuevas órdenes y actualiza su etapa productiva.
        </div>
      </div>
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "340px 1fr",
          margin: "0 22px 22px",
          background: C.white,
          border: `1px solid ${C.line}`,
          borderRadius: radius,
          overflow: "hidden",
          boxShadow: shadow,
          minHeight: 0,
        }}
      >
        <OrderQueue selectedId={selectedId} onSelect={setSelectedId} />
        <ProductionDetail order={order} />
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   ORDER TRACEABILITY PAGE — Read-only history
══════════════════════════════════════════ */

function TraceEventRow({ event, stageIndex, isLast }: { event: TraceEvent; stageIndex?: number; isLast: boolean }) {
  const markerBg = event.kind === "create" ? C.gold : event.kind === "ack" ? C.slate : C.sage;
  const markerContent = event.kind === "create" ? "＋" : event.kind === "ack" ? "✓" : stageIndex;
  const roleBg = event.roleVariant === "asesor" ? C.goldWash : C.slateBg;
  const roleColor = event.roleVariant === "asesor" ? C.gold : C.slate;

  return (
    <div style={{ display: "flex", gap: 16, position: "relative", paddingBottom: isLast ? 0 : 22 }}>
      {!isLast && <div style={{ position: "absolute", left: 15, top: 30, bottom: -2, width: 2, background: C.sand }} />}
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          zIndex: 1,
          background: markerBg,
          color: C.white,
          fontFamily: fontBody,
        }}
      >
        {markerContent}
      </div>
      <div style={{ flex: 1, paddingTop: 3 }}>
        <div style={{ fontSize: 14.5, fontWeight: 600, color: C.ink, fontFamily: fontBody }}>{event.title}</div>
        <div style={{ fontSize: 13, color: C.inkSoft, marginTop: 2, fontFamily: fontBody }}>{event.description}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 7, fontSize: 12, color: C.inkMuted, fontFamily: fontBody }}>
          <span>{event.at}</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span
              style={{
                width: 20,
                height: 20,
                borderRadius: "50%",
                background: C.sand,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 9,
                fontWeight: 700,
                color: C.inkSoft,
              }}
            >
              {event.byInitials}
            </span>
            {event.by}
          </span>
          <span
            style={{
              fontSize: 10,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.03em",
              padding: "1px 7px",
              borderRadius: 4,
              background: roleBg,
              color: roleColor,
            }}
          >
            {event.role}
          </span>
        </div>
        {event.current && (
          <span
            style={{
              display: "inline-block",
              fontSize: 10.5,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.04em",
              background: C.gold,
              color: C.white,
              padding: "2px 9px",
              borderRadius: 100,
              marginTop: 5,
            }}
          >
            Etapa actual
          </span>
        )}
      </div>
    </div>
  );
}

function OrderTimeline({ events }: { events: TraceEvent[] }) {
  let stageCounter = 0;
  return (
    <div style={{ position: "relative" }}>
      {events.map((event, i) => {
        if (event.kind === "stage") stageCounter += 1;
        return (
          <TraceEventRow key={i} event={event} stageIndex={event.kind === "stage" ? stageCounter : undefined} isLast={i === events.length - 1} />
        );
      })}
    </div>
  );
}

function OrderHeadField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: 11, letterSpacing: "0.04em", textTransform: "uppercase", color: C.inkMuted, fontWeight: 600, fontFamily: fontBody }}>{label}</div>
      <div style={{ fontSize: 14, fontWeight: 600, marginTop: 3, color: C.ink, fontFamily: fontBody }}>{value}</div>
    </div>
  );
}

function OrderTraceabilityPage() {
  const order = workOrders.find((o) => o.id === "#ORD-1042") ?? workOrders[0];

  return (
    <div style={{ fontFamily: fontBody, color: C.ink, background: C.sand, lineHeight: 1.5, minHeight: "100vh" }}>
      <PanelTopBar active="Órdenes" navItems={["Órdenes"]} />
      <div style={{ maxWidth: 860, margin: "0 auto", padding: 22 }}>
        <div style={{ fontSize: 13, color: C.inkMuted, marginBottom: 10, fontFamily: fontBody }}>
          <a href="#" onClick={(e) => e.preventDefault()} style={{ color: C.gold, textDecoration: "none" }}>
            Órdenes
          </a>
          {" › "}
          <a href="#" onClick={(e) => e.preventDefault()} style={{ color: C.gold, textDecoration: "none" }}>
            {order.id}
          </a>
          {" › Historial de trazabilidad"}
        </div>

        <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: radius, boxShadow: shadow, padding: "22px 24px", marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
            <h1 style={{ fontFamily: fontDisplay, fontSize: 26, fontWeight: 500, color: C.ink }}>{order.id}</h1>
            <Badge variant={order.badge}>{order.badgeLabel}</Badge>
            <span style={{ marginLeft: "auto", fontSize: 11.5, color: C.inkMuted, display: "flex", alignItems: "center", gap: 6, fontStyle: "italic", fontFamily: fontBody }}>
              <span style={{ fontStyle: "normal" }}>🔒</span> Vista de solo consulta
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            <OrderHeadField label="Cliente" value={order.customer} />
            <OrderHeadField label="Producto" value={order.product} />
            <OrderHeadField label="Emisión" value={order.emissionDate} />
            <OrderHeadField label="Entrega al cliente" value={order.deliveryDate} />
          </div>
        </div>

        <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: radius, boxShadow: shadow, padding: "22px 24px 26px" }}>
          <h2 style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, color: C.ink, fontFamily: fontBody }}>Historial de transiciones</h2>
          <div style={{ fontSize: 12.5, color: C.inkMuted, marginBottom: 22, fontFamily: fontBody }}>
            Secuencia completa de eventos de la orden. Cada transición se conserva con marca de tiempo y responsable para garantizar la
            trazabilidad (RF-03).
          </div>
          <OrderTimeline events={order.timeline} />
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   INDICATORS PAGE — Operational dashboard
══════════════════════════════════════════ */

interface ChannelDatum { channel: string; value: number; color: string; }

const channelVolume: ChannelDatum[] = [
  { channel: "WhatsApp", value: 198, color: C.gold },
  { channel: "Instagram", value: 84, color: C.goldLight },
  { channel: "Facebook", value: 30, color: C.goldPale },
];

interface StageDatum { stage: string; value: number; color: string; }

const stageDistribution: StageDatum[] = [
  { stage: "Generación", value: 7, color: C.goldLight },
  { stage: "Producción en taller", value: 12, color: C.gold },
  { stage: "Rollos y enchapes", value: 5, color: C.sage },
  { stage: "Revisión de calidad", value: 4, color: C.slate },
];

interface KpiItem { label: string; value: string; sub: string; variant?: "good" | "alert"; }

const kpis: KpiItem[] = [
  { label: "Conversaciones entrantes", value: "312", sub: "registros · últimos 30 días" },
  { label: "Tasa de resolución autónoma del agente", value: "78%", sub: "sin escalar a asesor", variant: "good" },
  { label: "Órdenes confirmadas", value: "64", sub: "en el período" },
  { label: "Órdenes con entrega en riesgo", value: "3", sub: "requieren atención", variant: "alert" },
];

function KpiCard({ kpi }: { kpi: KpiItem }) {
  const isAlert = kpi.variant === "alert";
  const valueColor = kpi.variant === "good" ? C.sage : isAlert ? C.terra : C.ink;
  return (
    <div
      style={{
        background: isAlert ? `linear-gradient(180deg, ${C.terraBg}, ${C.white} 60%)` : C.white,
        border: `1px solid ${isAlert ? "#E0B4A4" : C.line}`,
        borderRadius: radius,
        padding: "18px 20px",
        boxShadow: shadow,
      }}
    >
      <div style={{ fontSize: 12, color: C.inkMuted, fontWeight: 600, lineHeight: 1.3, minHeight: 32, fontFamily: fontBody }}>{kpi.label}</div>
      <div style={{ fontFamily: fontDisplay, fontSize: 34, fontWeight: 600, marginTop: 6, lineHeight: 1, color: valueColor }}>{kpi.value}</div>
      <div style={{ fontSize: 12, color: C.inkMuted, marginTop: 4, fontFamily: fontBody }}>{kpi.sub}</div>
    </div>
  );
}

function DashboardFilter({ label, options }: { label: string; options: string[] }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <label style={{ fontSize: 10.5, letterSpacing: "0.06em", textTransform: "uppercase", color: C.inkMuted, fontWeight: 600, fontFamily: fontBody }}>
        {label}
      </label>
      <select
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          fontFamily: fontBody,
          fontSize: 13,
          padding: "8px 12px",
          border: `1.5px solid ${focused ? C.gold : C.line}`,
          borderRadius: radiusSm,
          background: C.white,
          color: C.ink,
          outline: "none",
          cursor: "pointer",
        }}
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

function ChartPanel({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: radius, padding: 20, boxShadow: shadow }}>
      <h2 style={{ fontSize: 14, fontWeight: 700, marginBottom: 2, color: C.ink, fontFamily: fontBody }}>{title}</h2>
      <div style={{ fontSize: 12, color: C.inkMuted, marginBottom: 16, fontFamily: fontBody }}>{subtitle}</div>
      <div style={{ position: "relative", height: 240 }}>{children}</div>
    </div>
  );
}

function ChannelBarChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={channelVolume} margin={{ top: 20, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke={C.sand} />
        <XAxis dataKey="channel" tickLine={false} axisLine={false} tick={{ fontSize: 12, fontFamily: fontBody, fill: C.inkMuted }} />
        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fontFamily: fontBody, fill: C.inkMuted }} />
        <Tooltip cursor={{ fill: C.ivory }} contentStyle={{ fontFamily: fontBody, fontSize: 13, border: `1px solid ${C.line}`, borderRadius: radiusSm }} />
        <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={54} label={{ position: "top", fontFamily: fontBody, fontSize: 12, fill: C.inkSoft }}>
          {channelVolume.map((d) => (
            <Cell key={d.channel} fill={d.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

function StageDonutChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={stageDistribution} dataKey="value" nameKey="stage" cx="38%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={2} stroke={C.white} strokeWidth={2}>
          {stageDistribution.map((d) => (
            <Cell key={d.stage} fill={d.color} />
          ))}
        </Pie>
        <Legend
          layout="vertical"
          verticalAlign="middle"
          align="right"
          iconType="circle"
          iconSize={10}
          formatter={(value) => <span style={{ fontFamily: fontBody, fontSize: 12, color: C.inkSoft }}>{value}</span>}
        />
        <Tooltip contentStyle={{ fontFamily: fontBody, fontSize: 13, border: `1px solid ${C.line}`, borderRadius: radiusSm }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

interface RiskRow {
  id: string;
  customer: string;
  product: string;
  dueDate: string;
  daysLeft: string;
  severity: "crit" | "warn";
  stage: string;
  stageBadge: BadgeVariant;
}

const riskOrders: RiskRow[] = [
  { id: "#ORD-1039", customer: "Luis Paredes", product: "Aretes gota · Oro 18k", dueDate: "06 jul 2026", daysLeft: "1 día", severity: "crit", stage: "Producción en taller", stageBadge: "amber" },
  { id: "#ORD-1042", customer: "Carla Méndez", product: "Cadena veneciana · Plata 925", dueDate: "07 jul 2026", daysLeft: "2 días", severity: "crit", stage: "Producción en taller", stageBadge: "amber" },
  { id: "#ORD-1047", customer: "Diego Salas", product: "Argollas · Oro 18k", dueDate: "08 jul 2026", daysLeft: "3 días", severity: "warn", stage: "Rollos y enchapes", stageBadge: "sage" },
];

function RiskTable() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const thStyle: React.CSSProperties = {
    textAlign: "left",
    fontSize: 11,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: C.inkMuted,
    padding: "11px 20px",
    borderBottom: `2px solid ${C.line}`,
    fontWeight: 600,
    fontFamily: fontBody,
  };
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5, fontFamily: fontBody }}>
      <thead>
        <tr>
          {["Orden", "Cliente", "Producto", "Entrega comprometida", "Días restantes", "Etapa vigente"].map((h) => (
            <th key={h} style={thStyle}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {riskOrders.map((r, i) => {
          const borderBottom = i < riskOrders.length - 1 ? `1px solid ${C.sand}` : undefined;
          const background = hoveredRow === i ? C.ivory : undefined;
          return (
            <tr key={r.id} onMouseEnter={() => setHoveredRow(i)} onMouseLeave={() => setHoveredRow(null)}>
              <td style={{ padding: "13px 20px", borderBottom, fontWeight: 700, color: C.gold, background }}>{r.id}</td>
              <td style={{ padding: "13px 20px", borderBottom, color: C.ink, background }}>{r.customer}</td>
              <td style={{ padding: "13px 20px", borderBottom, color: C.ink, background }}>{r.product}</td>
              <td style={{ padding: "13px 20px", borderBottom, color: C.ink, background }}>{r.dueDate}</td>
              <td style={{ padding: "13px 20px", borderBottom, background }}>
                <span style={{ fontWeight: 700, color: r.severity === "crit" ? C.terra : C.amber, fontFamily: fontBody }}>{r.daysLeft}</span>
              </td>
              <td style={{ padding: "13px 20px", borderBottom, background }}>
                <Badge variant={r.stageBadge}>{r.stage}</Badge>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function RiskPanel() {
  return (
    <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: radius, boxShadow: shadow, overflow: "hidden" }}>
      <div style={{ padding: "18px 20px", borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 8,
            background: C.terraBg,
            color: C.terra,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 17,
            flexShrink: 0,
          }}
        >
          ⚠
        </div>
        <div>
          <h2 style={{ fontSize: 14, fontWeight: 700, color: C.ink, fontFamily: fontBody }}>Órdenes con fecha de entrega en riesgo</h2>
          <div style={{ fontSize: 12, color: C.inkMuted, fontFamily: fontBody }}>Vista detallada del indicador · CU-5.3</div>
        </div>
        <div
          style={{
            marginLeft: "auto",
            fontSize: 11,
            color: C.inkMuted,
            background: C.ivory,
            border: `1px solid ${C.line}`,
            borderRadius: 100,
            padding: "5px 12px",
            fontFamily: fontBody,
          }}
        >
          Umbral: entrega en &lt; <b style={{ color: C.terra }}>3 días</b> y sin llegar a revisión de calidad
        </div>
      </div>
      <RiskTable />
    </div>
  );
}

function IndicatorsPage() {
  return (
    <div style={{ fontFamily: fontBody, color: C.ink, background: C.sand, lineHeight: 1.5, minHeight: "100vh" }}>
      <PanelTopBar active="Indicadores" navItems={["Indicadores"]} userName="Cristina Pavón" userInitials="CP" role="Dirección" />
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "20px 22px 60px" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 16, flexWrap: "wrap", marginBottom: 8 }}>
          <div>
            <h1 style={{ fontFamily: fontDisplay, fontSize: 24, fontWeight: 500, color: C.ink }}>Indicadores operacionales</h1>
            <div style={{ fontSize: 13, color: C.inkMuted, fontFamily: fontBody }}>Métricas del negocio derivadas de la base de datos operacional.</div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <DashboardFilter label="Canal" options={["Todos los canales", "WhatsApp", "Instagram", "Facebook"]} />
            <DashboardFilter label="Período" options={["Últimos 30 días", "Últimos 7 días", "Este mes", "Trimestre actual"]} />
          </div>
        </div>

        <div style={{ fontSize: 11.5, color: C.inkMuted, fontStyle: "italic", margin: "6px 0 20px", display: "flex", alignItems: "center", gap: 6, fontFamily: fontBody }}>
          ◷ Indicadores calculados sobre la base de datos operacional al momento de la consulta · 05 jul 2026, 11:32
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 16 }}>
          {kpis.map((k) => (
            <KpiCard key={k.label} kpi={k} />
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <ChartPanel title="Volumen de conversaciones por canal" subtitle="Registros de conversación entrantes en el período">
            <ChannelBarChart />
          </ChartPanel>
          <ChartPanel title="Distribución de órdenes activas por etapa" subtitle="Órdenes en producción agrupadas por etapa vigente">
            <StageDonutChart />
          </ChartPanel>
        </div>

        <RiskPanel />

        <div
          style={{
            textAlign: "center",
            fontSize: 11.5,
            color: C.inkMuted,
            fontStyle: "italic",
            marginTop: 22,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 7,
            fontFamily: fontBody,
          }}
        >
          🔒 Vista de solo consulta · acceso restringido al rol dirección (RNF-01) · sin creación ni modificación de datos
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   ROOT — PAGE SWITCHER
══════════════════════════════════════════ */

type Page = "quote" | "catalogue" | "design-system" | "flow" | "inbox" | "new-order" | "workshop" | "traceability" | "indicators";

const pageLabels: Record<Page, string> = {
  quote: "Cotizador",
  catalogue: "Catálogo",
  "design-system": "Design System",
  flow: "Flujo WhatsApp",
  inbox: "Panel Conversaciones",
  "new-order": "Nueva Orden",
  workshop: "Taller",
  traceability: "Trazabilidad",
  indicators: "Indicadores",
};

const pageComponents: Record<Page, React.ComponentType> = {
  quote: QuotePage,
  catalogue: CataloguePage,
  "design-system": DesignSystemPage,
  flow: ConversationalFlowPage,
  inbox: EscalatedConversationsPage,
  "new-order": CreateOrderPage,
  workshop: WorkshopQueuePage,
  indicators: IndicatorsPage,
  traceability: OrderTraceabilityPage,
};

const pagePaths: Record<Page, string> = {
  quote: "/cotizador",
  catalogue: "/catalogo",
  "design-system": "/design-system",
  flow: "/flujo-whatsapp",
  inbox: "/panel-conversaciones",
  "new-order": "/nueva-orden",
  workshop: "/taller",
  traceability: "/trazabilidad",
  indicators: "/indicadores",
};

const pageOrder: Page[] = ["quote", "catalogue", "design-system", "flow", "inbox", "new-order", "workshop", "traceability", "indicators"];

export default function App() {
  const location = useLocation();

  return (
    <div>
      {/* Dev page switcher */}
      <div
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          zIndex: 100,
          display: "flex",
          gap: 8,
          background: C.ink,
          borderRadius: radius,
          padding: "8px 12px",
          boxShadow: "0 4px 20px rgba(0,0,0,.25)",
        }}
      >
        {pageOrder.map((p) => (
          <Link
            key={p}
            to={pagePaths[p]}
            style={{
              fontFamily: fontBody,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "6px 14px",
              borderRadius: 6,
              border: "none",
              textDecoration: "none",
              background: location.pathname === pagePaths[p] ? C.gold : "rgba(255,255,255,.08)",
              color: location.pathname === pagePaths[p] ? C.white : "rgba(255,255,255,.6)",
              transition: "all .15s",
            }}
          >
            {pageLabels[p]}
          </Link>
        ))}
      </div>

      <Routes>
        <Route path="/" element={<Navigate to={pagePaths.quote} replace />} />
        {pageOrder.map((p) => {
          const PageComponent = pageComponents[p];
          return <Route key={p} path={pagePaths[p]} element={<PageComponent />} />;
        })}
      </Routes>
    </div>
  );
}
