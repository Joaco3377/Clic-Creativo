import React, { useState, useEffect, useRef } from "react";

/* ============================================================
   CLICK CREATIVO — Prototipo de sitio
   Paleta: azul petróleo #123C4D · naranja #F0743A · beige #EDE5D8 · negro #1A1A1A
   Tipografías: Poppins (display) + Inter (texto)
   Concepto: "el clic" = movimiento + conexión. La intro es el logo
   (dos mitades) que se unen al hacer click. Ese es EL momento animado.
   ============================================================ */

// ---- Logo real de Click Creativo, vectorizado del original ----
// Dos ganchos entrelazados (path izquierdo azul + path derecho naranja).
// viewBox 0 0 200 135. En estado unido forman el eslabón; con split se separan.
const HOOK_L = "M 59.65,0.21 C 55.14,0.72 50.29,2.30 43.47,5.51 C 27.12,13.18 13.48,26.25 7.00,40.23 C -3.26,62.50 -2.19,87.47 9.87,105.67 C 21.37,123.04 37.89,132.50 59.36,134.08 C 64.77,134.48 74.36,133.63 80.50,132.28 C 99.55,127.94 116.86,114.24 128.81,94.06 C 131.46,89.61 133.99,83.30 133.37,82.73 C 132.70,82.06 103.89,69.60 103.56,69.77 C 103.33,69.94 102.99,70.84 102.77,71.74 C 102.26,74.05 97.64,81.04 94.26,84.48 C 86.70,92.32 76.56,95.36 65.73,93.10 C 58.29,91.53 48.99,84.25 45.16,77.04 C 40.54,68.36 40.54,57.09 45.10,48.52 C 48.94,41.36 59.76,33.24 67.31,32.00 C 70.81,31.38 71.43,31.16 71.20,30.42 C 71.09,30.03 69.45,23.15 67.48,15.09 C 65.56,7.03 63.87,0.27 63.65,0.10 C 63.48,-0.07 61.67,-0.01 59.65,0.21 Z";
const HOOK_R = "M 126.16,1.28 C 119.28,2.41 111.17,5.00 105.58,7.88 C 88.73,16.39 75.54,32.45 68.16,53.37 C 66.24,58.72 64.94,65.43 65.68,66.16 C 66.13,66.61 70.64,67.63 91.32,71.97 L 97.36,73.21 L 98.03,70.11 C 99.44,62.95 103.61,55.51 109.14,49.98 C 116.97,42.20 131.74,40.12 142.34,45.42 C 155.08,51.73 161.78,64.19 159.92,77.94 C 158.57,87.75 150.62,97.78 140.42,102.63 L 136.98,104.27 L 138.33,107.03 C 139.07,108.55 142.22,115.03 145.32,121.46 C 148.37,127.94 151.13,133.18 151.36,133.18 C 153.05,133.13 159.19,130.48 162.74,128.28 C 176.33,119.88 188.67,106.24 194.25,93.39 C 198.31,84.09 200.00,75.80 200.00,65.26 C 199.94,45.30 193.41,29.18 180.50,17.12 C 165.50,3.14 147.01,-2.27 126.16,1.28 Z";


function LogoClic(props) {
  const [split, setSplit] = useState(0);

  useEffect(() => {
    // Si la persona tiene activado "reducir movimiento" en su compu, no se anima
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let volver;
    const ciclo = setInterval(() => {
      setSplit(22);                              // se separa
      volver = setTimeout(() => setSplit(0), 1100); // y se vuelve a unir
    }, 3500);                                    // cada 3,5 segundos
    return () => { clearInterval(ciclo); clearTimeout(volver); };
  }, []);

  return <ClickLogo {...props} split={split} />;
}
function ClickLogo({ size = 120, split = 0, colorL = "#123C4D", colorR = "#F0743A", mono }) {
  // split: 0 = logo real entrelazado; >0 = ganchos separados en diagonal ("antes")
  const c = mono || null;
  // viewBox con padding simétrico (px) para que al separarse el logo no se
  // salga ni se descentre. El logo real ocupa 200x135; agregamos margen.
  const padX = 55, padY = 40;
  const vbW = 200 + padX * 2, vbH = 135 + padY * 2;
  const h = size * (vbH / vbW);
  return (
    <svg width={size} height={h} viewBox={`0 0 ${vbW} ${vbH}`} aria-label="Clic Creativo" style={{ display: "block", overflow: "visible" }}>
      <g transform={`translate(${padX} ${padY})`}>
        {/* gancho izquierdo — se aleja hacia arriba-izquierda al separarse */}
        <g style={{
          transform: `translate(${-split}px, ${-split * .5}px)`,
          transition: "transform .7s cubic-bezier(.34,1.3,.5,1)",
        }}>
          <path d={HOOK_L} fill={c || colorL} />
        </g>
        {/* gancho derecho — se aleja hacia abajo-derecha al separarse */}
        <g style={{
          transform: `translate(${split}px, ${split * .5}px)`,
          transition: "transform .7s cubic-bezier(.34,1.3,.5,1)",
        }}>
          <path d={HOOK_R} fill={c || colorL} />
        </g>
      </g>
    </svg>
  );
}

// ---- Hook: true si la pantalla es de celular (se actualiza al girar/redimensionar) ----
const MOBILE_Q = "(max-width: 760px)";
function useIsMobile() {
  const get = () => typeof window !== "undefined" && window.matchMedia(MOBILE_Q).matches;
  const [m, setM] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_Q);
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener ? mq.addEventListener("change", on) : mq.addListener(on);
    return () => (mq.removeEventListener ? mq.removeEventListener("change", on) : mq.removeListener(on));
  }, []);
  return m;
}
// En pantallas táctiles el "hover" queda pegado al tocar; solo lo usamos con mouse
const CAN_HOVER = typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// ---- Hook: revela un elemento cuando entra en viewport (una sola vez) ----
function useInView(options = { threshold: 0.2 }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setSeen(true); return; }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); obs.disconnect(); }
    }, options);
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, seen];
}

// ---- Hook: cuenta de 0 hasta un número cuando entra en viewport ----
function useCountUp(target, { duration = 1400, decimals = 0 } = {}) {
  const [val, setVal] = useState(0);
  const [ref, seen] = useInView({ threshold: 0.4 });
  useEffect(() => {
    if (!seen) return;
    let raf, start;
    const tick = (t) => {
      if (!start) start = t;
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setVal(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, target]);
  return [ref, val];
}

// ---- Título de sección con efecto de revelado tipo máscara ----
function RevealTitle({ children, color = "#123C4D", eyebrowText, eyebrowColor }) {
  const [ref, seen] = useInView({ threshold: 0.3 });
  return (
    <div ref={ref}>
      {eyebrowText && (
        <p style={{
          ...eyebrow(eyebrowColor || "#F0743A"),
          opacity: seen ? 1 : 0, transform: seen ? "none" : "translateY(8px)",
          transition: "opacity .5s ease, transform .5s ease",
        }}>{eyebrowText}</p>
      )}
      <div style={{ overflow: "hidden" }}>
        <h2 style={{
          ...h2, color,
          transform: seen ? "translateY(0)" : "translateY(105%)",
          transition: "transform .7s cubic-bezier(.22,1,.36,1) .1s",
        }}>{children}</h2>
      </div>
    </div>
  );
}

const NAV = ["Nosotros", "Servicios", "Clientes", "Resultados", "Contacto"];

const WHATSAPP = "5492646608412"; // 264 660 8412
const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

const FOUNDERS = [
  { name: "Candela Coll", role: "Cofundadora · Comunicación & Estrategia", img: "/Cande.jpg" },
  { name: "Clara Avellaneda", role: "Cofundadora · Contenido & Producción", img: "/Clari.jpg" },
];

const MISION = "Conectar marcas con personas a través de ideas creativas ejecutadas con precisión profesional en redes sociales, contenido, campañas y producción audiovisual.";

const VALORES = [
  { t: "Creatividad con propósito", d: "Cada idea busca un objetivo real." },
  { t: "Acompañamiento real", d: "Estamos con vos en cada etapa, con seguimiento constante y comunicación directa." },
  { t: "Resultados que impulsan", d: "Cada acción se mide contra un objetivo de negocio, no solo de likes." },
  { t: "Diferenciación", d: "Te ayudamos a construir una marca que se distinga de tu competencia." },
  { t: "Conexión genuina", d: " Nuestro proposito principal: que tu marca haga clic con las personas correctas." },
];

const SERVICES = [
  { n: "01", t: "Gestión de redes", d: "Instagram, Facebook y TikTok — nos encargamos de idear, planificar y publicar contenido estratégico para que tu marca mantenga una presencia activa, profesional y alineada con sus objetivos. Trabajamos cada red de manera personalizada para mejorar el alcance, la interacción y el posicionamiento de la marca.", tone: "beige", img: "Grilla de reels (Donata) — vertical", kind: "grid", src: "/gestion%20redes.jpg" },
  { n: "02", t: "Contenido orgánico", d: "Contenido visual y audiovisual — creamos contenido auténtico, dinámico y adaptado a cada marca. Desarrollamos fotos, videos, reels y piezas audiovisuales pensadas para conectar con el público y mostrar el valor real de tu empresa. Contenido estratégico que ayuda a generar cercanía, confianza y presencia digital.", tone: "orange", img: "Persona filmando con celular — vertical", kind: "photo", src: "/contenido.jpg" },
  { n: "03", t: "Cobertura aérea con dron", d: "Capturamos imágenes y videos aéreos de alta calidad para mostrar proyectos, instalaciones, eventos y espacios desde una perspectiva impactante y diferencial. Ideal para industrias, empresas, obras, eventos y marcas que buscan destacar visualmente.", tone: "blue", img: "VIDEO de dron — horizontal (pendiente)", kind: "video", yt: "UCWY9ylXE6E"  },
  { n: "04", t: "Fotografía profesional", d: "Realizamos producciones fotográficas de productos, espacios, equipos de trabajo y servicios. Imágenes de calidad profesional que potencian la identidad visual de tu marca y transmiten mayor confianza y profesionalismo.", tone: "beige", img: "Platos / botella Seis Luces / uvas — vertical", kind: "photo", src: "/fotografia.jpg" },
  { n: "05", t: "Análisis de experiencia", d: "Analizamos tu empresa desde la mirada real del cliente para detectar oportunidades de mejora. Evaluamos aspectos como atención, experiencia general, comunicación, presentación, servicio y detalles que impactan directamente en la percepción del consumidor. No solo mostramos qué mejorar, sino también cómo hacerlo y por qué puede ayudar al crecimiento de tu marca.", tone: "orange", img: "Sin imagen aún", kind: "none", src: "/analisis%20de%20experiencia.jpg" },
  { n: "06", t: "Cobertura de eventos", d: "Registramos eventos corporativos, empresariales y sociales a través de contenido dinámico y profesional. Capturamos los momentos más importantes para generar material de comunicación, difusión y posicionamiento de marca.", tone: "blue", img: "Cobertura de evento.PNG", kind: "photo", src: "/Cobertura%20de%20evento.PNG" },
  { n: "07", t: "Pauta publicitaria", d: "Realizamos la gestión y optimización de campañas publicitarias en Meta Ads (Facebook e Instagram), orientadas a aumentar el alcance, generar interacción y atraer potenciales clientes. Incluye configuración de campañas, segmentación de audiencias, monitoreo de resultados y optimización según el rendimiento.", tone: "beige", img: "Sin imagen aún", kind: "none", src: "/Pauta%20Publicitaria.webp" },
];

const CLIENTS = [
  "Donata del Desierto", "Punto Donata", "La Vereda Donata", "Refugio Donata",
  "Club Andino Mercedario", "Coldwell Banker Impacto Pro", "Seis Luces", "El Retorno",
  "Jarana Sanguchería", "Andalué", "Vasco Pescadería", "INAR Energía Solar",
  "Parador Corona", "ARG Carpas", "GEG Servicios", "Peñón del Águila",
  "Plug & Play", "Wabi Sabi", "Belle Pur", "Aurae Centro Holístico",
  "Session Pro", "Quintana House", "Black Pear", "Beable",
  "GR Consultora", "Doble Pe", "Agencia LJ",
  "RETO Fuera de Ruta", "Sumar Ingeniería",
];

const TESTIMONIALS = [
  { tag: "cobertura de evento", txt: "Chicas, ¿cómo andan? Quería agradecerles por el laburo que hicieron ayer, ¡me encantaron las fotos y los videos! Y gracias también por la buena onda y la predisposición.", who: "Cliente — Cobertura" },
  { tag: "gestión de redes", txt: "Se está re notando el laburo de todas, estamos teniendo muchísimas devoluciones positivas de la gente y eso es re lindo. Además se empezó a mover mucho y ya están saliendo presupuestos nuevos.", who: "Nani — Redes sociales" },
  { tag: "creación de contenido", txt: "Bueno, chicas no quiero dejar de darles las gracias por el trabajazo que han hecho, estamos completamente satisfechos con el trabajo, la verdad súper recomendable!", who: "Álvaro- creación de contenido" },
];

const STATS = [
  { num: 3, prefix: "+", suffix: "", l: "años de trayectoria" },
  { num: 20, prefix: "+", suffix: "", l: "marcas acompañadas" },
  { num: 436, prefix: "", suffix: "k", l: "visualizaciones en un mes" },
  { num: 8, prefix: "", suffix: "", l: "servicios integrales" },
];

export default function App() {
  const [entered, setEntered] = useState(false);
  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", color: "#123C4D", background: "#EDE5D8" }}>
      <StyleTag />
      {!entered && <Intro onEnter={() => setEntered(true)} />}
      {entered && <Site />}
    </div>
  );
}

/* ===================== INTRO ===================== */
function Intro({ onEnter }) {
  const [clicked, setClicked] = useState(false);
  const handle = () => {
    if (clicked) return;
    setClicked(true);
    setTimeout(onEnter, 850); // deja terminar la unión + fade
  };
  return (
    <div
      onClick={handle}
      className="intro"
      style={{
        position: "fixed", inset: 0, zIndex: 50,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        background: "#EDE5D8", cursor: "pointer",
        opacity: clicked ? 0 : 1, transition: "opacity .5s ease .35s",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div style={{ marginBottom: 34, display: "flex", justifyContent: "center" }}>
          <ClickLogo size={160} split={clicked ? 0 : 40} colorL="#123C4D" colorR="#F0743A" />
        </div>
        <h1 style={{
          fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: "clamp(38px,7vw,68px)",
          lineHeight: .92, letterSpacing: "-.02em", margin: 0,
        }}>
          <span style={{ color: "#123C4D" }}>Clic</span>{" "}
          <span style={{ color: "#F0743A" }}>Creativo</span>
        </h1>
        <p style={{ fontSize: 15, letterSpacing: ".18em", textTransform: "uppercase", marginTop: 14, color: "#123C4D", opacity: .7 }}>
          agencia de comunicación digital
        </p>

        <button
          onClick={(e) => { e.stopPropagation(); handle(); }}
          className="pulse"
          style={{
            marginTop: 46, border: "none", cursor: "pointer",
            background: "#F0743A", color: "#EDE5D8",
            fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18,
            padding: "18px 46px", borderRadius: 999,
            display: "inline-flex", alignItems: "center", gap: 12,
          }}
        >
          <span style={{
            width: 12, height: 12, borderRadius: 999, background: "#EDE5D8",
            boxShadow: clicked ? "0 0 0 8px rgba(237,229,216,.35)" : "none", transition: "box-shadow .3s",
          }} />
          Hacé clic para entrar
        </button>
        <p style={{ fontSize: 13, marginTop: 22, opacity: .55 }}>Estás a un clic de impulsar tu marca</p>
      </div>
    </div>
  );
}

/* ===================== SITE (router simple) ===================== */
function Site() {
  const [route, setRoute] = useState("home"); // "home" | "servicios" | "nosotros" | "clientes"
  // al cambiar de página, saltar arriba al instante (sin el scroll animado largo)
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); }, [route]);
  return (
    <div style={{ animation: "fadeIn .6s ease both" }}>
      <Header route={route} go={setRoute} />
      {route === "home" && (
        <>
          <Hero go={setRoute} />
          <NosotrosPreview go={setRoute} />
          <Concepto />
          <ServiciosPreview go={setRoute} />
          <MarcasCinta go={setRoute} />
          <Resultados />
          <Contacto />
        </>
      )}
      {route === "servicios" && <ServiciosPage go={setRoute} />}
      {route === "nosotros" && <NosotrosPage go={setRoute} />}
      {route === "clientes" && <ClientesPage go={setRoute} />}
      <Footer go={setRoute} />
    </div>
  );
}

function Header({ route, go }) {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // con el menú abierto no se scrollea la página de atrás
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menu]);
  const dark = solid || menu || route === "servicios" || route === "nosotros" || route === "clientes";
  const items = [
    { label: "Nosotras", to: "nosotros" },
    { label: "Servicios", to: "servicios" },
    { label: "Clientes", to: "clientes" },
    { label: "Contacto", to: "home", hash: "contacto" },
  ];
  const nav = (it) => {
    setMenu(false);
    if (it.to === "servicios" || it.to === "nosotros" || it.to === "clientes") { go(it.to); return; }
    if (route !== "home") { go("home"); setTimeout(() => document.getElementById(it.hash)?.scrollIntoView({ behavior: "smooth" }), 60); }
    else document.getElementById(it.hash)?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 40,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "14px clamp(18px,5vw,56px)",
      background: dark ? "rgba(18,60,77,.97)" : "transparent",
      transition: "background .3s",
    }}>
      <div onClick={() => { setMenu(false); go("home"); }} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", position: "relative", zIndex: 2 }}>
        <ClickLogo size={34} split={0} colorL={dark ? "#EDE5D8" : "#123C4D"} colorR="#F0743A" />
        <span style={{
          fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18,
          color: dark ? "#EDE5D8" : "#123C4D",
        }}>Clic Creativo</span>
      </div>
      <nav style={{ display: "flex", gap: 28, alignItems: "center" }} className="nav-desktop">
        {items.map((it) => {
          const active = (route === "servicios" && it.to === "servicios") || (route === "nosotros" && it.to === "nosotros") || (route === "clientes" && it.to === "clientes");
          return (
            <button key={it.label} onClick={() => nav(it)} style={{
              background: "none", border: "none", cursor: "pointer", padding: 0,
              fontFamily: "'Inter',sans-serif", fontSize: 14, fontWeight: 500,
              color: dark ? "#EDE5D8" : "#123C4D", opacity: active ? 1 : .9,
              borderBottom: active ? "2px solid #F0743A" : "2px solid transparent",
              paddingBottom: 3,
            }}>{it.label}</button>
          );
        })}
      </nav>

      {/* botón hamburguesa (solo celular) */}
      <button
        type="button"
        className="nav-mobile-btn"
        aria-label={menu ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menu}
        onClick={() => setMenu((v) => !v)}
        style={{
          display: "none", position: "relative", zIndex: 2,
          width: 44, height: 44, marginRight: -8, border: "none", background: "transparent",
          cursor: "pointer", padding: 0, alignItems: "center", justifyContent: "center",
        }}
      >
        <span style={{ position: "relative", width: 24, height: 16, display: "block" }}>
          {[0, 1, 2].map((n) => (
            <span key={n} style={{
              position: "absolute", left: 0, width: "100%", height: 2, borderRadius: 2,
              background: dark ? "#EDE5D8" : "#123C4D",
              top: menu ? 7 : n * 7,
              opacity: menu && n === 1 ? 0 : 1,
              transform: menu ? (n === 0 ? "rotate(45deg)" : n === 2 ? "rotate(-45deg)" : "none") : "none",
              transition: "transform .3s ease, top .3s ease, opacity .2s ease, background .3s",
            }} />
          ))}
        </span>
      </button>

      {/* menú desplegado (solo celular) */}
      <div className="nav-mobile-panel" style={{
        position: "fixed", inset: 0, zIndex: 1, background: "#123C4D",
        display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "90px 28px 40px", gap: 6,
        opacity: menu ? 1 : 0, visibility: menu ? "visible" : "hidden",
        transition: "opacity .3s ease, visibility .3s",
      }}>
        {items.map((it, i) => {
          const active = route === it.to && it.to !== "home";
          return (
            <button key={it.label} onClick={() => nav(it)} style={{
              background: "none", border: "none", cursor: "pointer", textAlign: "left",
              padding: "12px 0", fontFamily: "'Poppins',sans-serif", fontWeight: 800,
              fontSize: 38, letterSpacing: "-.02em", color: active ? "#F0743A" : "#EDE5D8",
              opacity: menu ? 1 : 0, transform: menu ? "none" : "translateY(14px)",
              transition: `opacity .35s ease ${menu ? .08 + i * .05 : 0}s, transform .35s ease ${menu ? .08 + i * .05 : 0}s`,
            }}>{it.label}</button>
          );
        })}
        <a href={waLink("Hola Clic Creativo, quiero impulsar mi marca")} target="_blank" rel="noreferrer"
          style={{ ...btnPrimary, marginTop: 30, alignSelf: "flex-start" }}>Escribinos por WhatsApp</a>
      </div>
    </header>
  );
}

function Hero({ go }) {
  const [on, setOn] = useState(false);
  const mobile = useIsMobile();
  useEffect(() => { const t = setTimeout(() => setOn(true), 100); return () => clearTimeout(t); }, []);
  const step = (d) => ({
    opacity: on ? 1 : 0, transform: on ? "none" : "translateY(24px)",
    transition: `opacity .7s ease ${d}s, transform .7s cubic-bezier(.22,1,.36,1) ${d}s`,
  });
  return (
    <section className="hero" style={{
      minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center",
      padding: mobile ? "100px 22px 60px" : "0 clamp(18px,6vw,90px)",
      background: "#EDE5D8", position: "relative", overflow: "hidden",
    }}>
      {mobile ? (
        /* en celular el logo va arriba del texto, más chico, para que no tape nada */
        <div style={{ marginBottom: 26, opacity: on ? 1 : 0, transition: "opacity .8s ease .1s", perspective: "800px", alignSelf: "flex-start" }}>
          <div className="tilt3d">
            <LogoClic size={150} split={0} colorL="#123C4D" colorR="#F0743A" />
          </div>
        </div>
      ) : (
        /* marca de agua: logo gigante */
        <div style={{ position: "absolute", right: "3%", top: "50%", transform: "translateY(-50%)", opacity: on ? .9 : 0, transition: "opacity 1.2s ease .4s", perspective: "1000px", pointerEvents: "none" }}>
          <div className="tilt3d">
            <LogoClic size={560} split={0} colorL="#123C4D" colorR="#F0743A" />
          </div>
        </div>
      )}
      <div style={{ position: "relative", maxWidth: 1100 }}>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 15, letterSpacing: ".22em", textTransform: "uppercase", color: "#F0743A", marginBottom: 20, ...step(0.1) }}>
          agencia de comunicación digital · san juan
        </p>
        <h1 style={{
          fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(44px,9vw,104px)",
          lineHeight: .95, letterSpacing: "-.03em", margin: 0, color: "#123C4D", ...step(0.22),
        }}>
          Estás a un clic<br />de impulsar<br />tu marca
        </h1>
        <p style={{ fontSize: "clamp(16px,2.2vw,21px)", lineHeight: 1.55, maxWidth: 560, marginTop: 30, color: "#123C4D", ...step(0.38) }}>
          Conectamos marcas con personas a través de ideas creativas ejecutadas con
          precisión profesional en redes, contenido, campañas y producción audiovisual.
        </p>
        <div className="hero-btns" style={{ display: "flex", gap: 16, marginTop: 40, flexWrap: "wrap", ...step(0.52) }}>
          <a href="#contacto" onClick={(e) => { e.preventDefault(); document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" }); }} style={btnPrimary}>Impulsá tu marca</a>
          <button onClick={() => go("servicios")} style={{ ...btnGhost, cursor: "pointer" }}>Ver servicios</button>
        </div>
      </div>
    </section>
  );
}

function StatCard({ s, i }) {
  const [ref, val] = useCountUp(s.num, { duration: 1300 });
  const display = s.suffix === "k" ? Math.round(val) + "k" : Math.round(val).toString();
  return (
    <div ref={ref} style={{
      background: "#123C4D", borderRadius: 18, padding: "clamp(20px,5vw,30px) clamp(16px,4.5vw,26px)", minWidth: 0,
    }}>
      <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(32px,9vw,42px)", color: "#F0743A", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
        {s.prefix}{display}
      </div>
      <div style={{ fontSize: 14, color: "#EDE5D8", marginTop: 8, opacity: .85 }}>{s.l}</div>
    </div>
  );
}

function NosotrosPreview({ go }) {
  const [ref, seen] = useInView();
  return (
    <section id="nosotros" ref={ref} style={{ background: "#F0743A", color: "#EDE5D8", padding: "clamp(70px,10vw,130px) clamp(18px,6vw,90px)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }} className="grid-2">
        <div>
          <RevealTitle color="#EDE5D8" eyebrowText="quiénes somos" eyebrowColor="#123C4D">
           El equipo detrás de cada clic
          </RevealTitle>
          <p style={{
            fontSize: 18, lineHeight: 1.6, marginTop: 24, maxWidth: 520,
            opacity: seen ? 1 : 0, transform: seen ? "none" : "translateY(16px)",
            transition: "opacity .6s ease .25s, transform .6s ease .25s",
          }}>
            Somos <strong>Candela Coll</strong> y <strong>Clara Avellaneda</strong>. Hace más de 3 años
            ayudamos a empresas a mejorar su presencia digital con contenido estratégico y una
            comunicación más profesional, cercana y efectiva. Trabajamos con más de 20 marcas de
            distintos rubros, adaptando cada estrategia a sus objetivos.
          </p>
          <button onClick={() => go("nosotros")} style={{
            marginTop: 30, background: "#123C4D", color: "#EDE5D8", border: "none", cursor: "pointer",
            fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 16, padding: "15px 32px", borderRadius: 999,
            opacity: seen ? 1 : 0, transition: "opacity .6s ease .4s",
          }}>Conocé más sobre nosotras</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(12px,3vw,18px)" }}>
          {STATS.map((s, i) => <StatCard key={s.l} s={s} i={i} />)}
        </div>
      </div>
    </section>
  );
}

// El "clic" — concepto de marca. El logo se une al entrar en pantalla.
function Concepto() {
  const [ref, seen] = useInView({ threshold: 0.4 });
  return (
    <section ref={ref} style={{ background: "#123C4D", color: "#EDE5D8", padding: "clamp(80px,12vw,150px) clamp(18px,6vw,90px)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
        <div style={{ display: "inline-block", marginBottom: 30 }}>
          <ClickLogo size={90} split={seen ? 0 : 30} colorL="#EDE5D8" colorR="#F0743A" />
        </div>
        <p style={{
          fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(24px,4vw,40px)", lineHeight: 1.3, letterSpacing: "-.01em",
          opacity: seen ? 1 : 0, transform: seen ? "none" : "translateY(20px)",
          transition: "opacity .7s ease .2s, transform .7s ease .2s",
        }}>
         Un clic es el momento en el que algo conecta. Nosotras logramos el clic entre el usuario y tu marca.

Hacé que tu marca haga clic. Empezá haciendo  <span style={{ color: "#F0743A" }}>clic</span>  con nosotras.
        </p>
        <p style={{
          fontSize: 17, lineHeight: 1.65, marginTop: 28, opacity: seen ? .8 : 0, maxWidth: 640, margin: "28px auto 0",
          transform: seen ? "none" : "translateY(16px)",
          transition: "opacity .7s ease .4s, transform .7s ease .4s",
        }}>

        </p>
      </div>
    </section>
  );
}

function ServiciosPreview({ go }) {
  return (
    <section id="servicios" style={{ background: "#EDE5D8", padding: "clamp(70px,10vw,130px) clamp(18px,6vw,90px)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <RevealTitle color="#123C4D" eyebrowText="qué hacemos" eyebrowColor="#F0743A">
          Siete servicios para que tu marca conecte de verdad
        </RevealTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(300px,100%),1fr))", gap: 20, marginTop: 50 }}>
          {SERVICES.map((s, i) => <ServiceCard key={s.n} s={s} i={i} />)}
        </div>
        <div style={{ textAlign: "center", marginTop: 50 }}>
          <button onClick={() => go("servicios")} style={{ ...btnPrimary, cursor: "pointer" }}>Ver todos los servicios en detalle</button>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ s, i }) {
  const mobile = useIsMobile();
  // en celular las tarjetas van una abajo de la otra: cada una entra sola, sin esperar a las demás
  const primeros = !mobile && i < 3; // servicios 1, 2 y 3
  const [ref, seen] = useInView({ threshold: primeros ? 0.5 : 0.15 });
  const [hov, setHov] = useState(false);
  const [entro, setEntro] = useState(!primeros);
  const demora = 0.2 + i * 0.18; // aparecen uno detrás del otro

  useEffect(() => {
    if (!primeros || !seen) return;
    const t = setTimeout(() => setEntro(true), (demora + 1) * 1000);
    return () => clearTimeout(t);
  }, [seen]);

  const palette = {
    beige: { bg: "#EDE5D8", fg: "#123C4D", accent: "#F0743A", border: "#123C4D" },
    orange: { bg: "#F0743A", fg: "#123C4D", accent: "#EDE5D8", border: "#F0743A" },
    blue: { bg: "#123C4D", fg: "#EDE5D8", accent: "#F0743A", border: "#123C4D" },
  }[s.tone];
  const isBeige = s.tone === "beige";

  return (
    <div
      ref={ref}
      onMouseEnter={CAN_HOVER ? () => setHov(true) : undefined}
      onMouseLeave={CAN_HOVER ? () => setHov(false) : undefined}
      style={{
        background: palette.bg, color: palette.fg,
        border: isBeige ? "1.5px solid rgba(18,60,77,.18)" : "none",
        borderRadius: 20, padding: mobile ? "28px 22px 24px" : "34px 30px 30px", minHeight: mobile ? 0 : 230,
        display: "flex", flexDirection: "column",
        opacity: seen ? 1 : 0,
        transform: seen
          ? (hov ? "translateY(-8px) scale(1.02)" : "none")
          : mobile ? "translateY(40px)" : (primeros ? "translateY(130px) scale(.8)" : "translateY(80px) scale(.85)"),
        transition: mobile
          ? "opacity .5s ease, transform .6s cubic-bezier(.22,1,.36,1)"
          : primeros && !entro
          ? `opacity .5s ease ${demora}s, transform .9s cubic-bezier(.2,1.8,.4,1) ${demora}s`
          : seen
            ? `opacity .5s ease ${(i % 3) * 0.12}s, transform .7s cubic-bezier(.2,1.8,.4,1) ${(i % 3) * 0.12}s`
            : "opacity .5s ease, transform .7s cubic-bezier(.2,1.8,.4,1)",
        boxShadow: hov ? "0 18px 40px -18px rgba(18,60,77,.5)" : "none",
      }}
    >
      <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: 15, color: palette.accent, letterSpacing: ".1em" }}>{s.n}</div>
            <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 23, margin: "10px 0 12px", lineHeight: 1.15 }}>{s.t}</h3>
      <p style={{ fontSize: 15, lineHeight: 1.55, opacity: .88, flexGrow: 1 }}>{s.d}</p>
    </div>
  );
}
function CintaLogo({ c }) {
  return (
    <div className="cinta-logo" style={{
      flexShrink: 0, width: 170, height: 90, borderRadius: 14, overflow: "hidden", marginRight: 24,
      background: LOGO_FONDO[c] || "#EDE5D8", border: "1.5px solid rgba(18,60,77,.12)",
      display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center",
      padding: "0 16px", color: "#123C4D",
      fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 14,
    }}>
      <LogoImagen c={c} maxW="85%" maxH="65%" />
    </div>
  );
}

function MarcasCinta({ go }) {
  const row = (dir) => (
    <div className={`marquee-track ${dir}`} style={{ display: "flex", width: "max-content", willChange: "transform" }}>
      {[...CLIENTS, ...CLIENTS].map((c, i) => (
        <CintaLogo key={dir + i} c={c} />
      ))}
    </div>
  );
  return (
    <section id="clientes" style={{ background: "#123C4D", color: "#EDE5D8", padding: "clamp(70px,10vw,120px) 0", overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(18px,6vw,90px)" }}>
        <RevealTitle color="#EDE5D8" eyebrowText="confían en nosotras" eyebrowColor="#F0743A">
          Marcas con las que trabajamos
        </RevealTitle>
        <p style={{ fontSize: 18, lineHeight: 1.6, marginTop: 20, maxWidth: 540, opacity: .85 }}>
          Más de 20 marcas de San Juan y la región ya hicieron clic con nosotras.
        </p>
      </div>
      <div style={{ marginTop: 50, display: "flex", flexDirection: "column", gap: 24 }}>
        <div className="marquee" style={{ overflow: "hidden" }}>{row("to-right")}</div>
      </div>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(18px,6vw,90px)", marginTop: 50 , textAlign: "center" }}>
        <button onClick={() => go("clientes")} style={{ ...btnPrimary, cursor: "pointer" }}>Ver todos los clientes y testimonios</button>
      </div>
    </section>
  );
}

function Resultados() {
  return (
    <section id="resultados" style={{ background: "#F0743A", color: "#EDE5D8", padding: "clamp(70px,10vw,130px) clamp(18px,6vw,90px)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <RevealTitle color="#EDE5D8" eyebrowText="resultados y testimonios" eyebrowColor="#123C4D">
          Lo que dicen las marcas que ya hicieron clic
        </RevealTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(300px,100%),1fr))", gap: 22, marginTop: 50 }}>
          {TESTIMONIALS.map((t, i) => <Testimonial key={i} t={t} i={i} />)}
        </div>
      </div>
    </section>
  );
}

function Testimonial({ t, i }) {
  const [ref, seen] = useInView({ threshold: 0.15 });
  // entran deslizando alternado: impares desde la derecha, pares desde la izquierda
  const mobile = useIsMobile();
  const fromX = i % 2 === 0 ? -40 : 40;
  return (
    <div ref={ref} style={{
      background: "#EDE5D8", color: "#123C4D", borderRadius: 22, padding: mobile ? "26px 22px" : "30px 28px",
      opacity: seen ? 1 : 0, transform: seen ? "none" : (mobile ? "translateY(30px)" : `translateX(${fromX}px)`),
      transition: `opacity .6s ease ${mobile ? 0 : i * 0.12}s, transform .6s cubic-bezier(.22,1,.36,1) ${mobile ? 0 : i * 0.12}s`,
    }}>
      <div style={{ display: "inline-block", background: "#F0743A", color: "#EDE5D8", fontSize: 12, fontWeight: 600, padding: "5px 12px", borderRadius: 999, marginBottom: 16 }}>{t.tag}</div>
      <p style={{ fontSize: 16, lineHeight: 1.6, fontStyle: "italic" }}>“{t.txt}”</p>
      <p style={{ fontSize: 13, fontWeight: 600, marginTop: 16, color: "#F0743A" }}>{t.who}</p>
    </div>
  );
}

const WHATSAPP_CLIC = "5492646608412";

function ContactoWhatsApp() {
  const [nombre, setNombre] = useState("");
  const [servicio, setServicio] = useState("");
  const [comentarios, setComentarios] = useState("");
  const [intentoEnviar, setIntentoEnviar] = useState(false);

  const faltaNombre = intentoEnviar && !nombre.trim();
  const faltaServicio = intentoEnviar && !servicio;

  const enviar = () => {
    setIntentoEnviar(true);
    if (!nombre.trim() || !servicio) return;
    let msg = `¡Hola Clic Creativo! 👋\nSoy ${nombre.trim()}.\nMe interesa: ${servicio}`;
    if (comentarios.trim()) msg += `\nComentarios: ${comentarios.trim()}`;
    window.open(`https://wa.me/${WHATSAPP_CLIC}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const label = { display: "block", fontWeight: 600, fontSize: 15, marginBottom: 8 };
  const campo = (error) => ({
    width: "100%", boxSizing: "border-box", padding: "14px 16px", borderRadius: 12,
    border: `1.5px solid ${error ? "#D93025" : "rgba(18,60,77,.2)"}`,
    background: "#FFFFFF", color: "#123C4D", fontSize: 16, fontFamily: "inherit",
  });
  const aviso = { color: "#D93025", fontSize: 13, marginTop: 6 };

  return (
    <section style={{ background: "#EDE5D8", color: "#123C4D", padding: "clamp(60px,9vw,110px) clamp(18px,6vw,90px)" }}>
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        <RevealTitle color="#123C4D" eyebrowText="contacto" eyebrowColor="#F0743A">
          Potenciá tu marca con Clic Creativo
        </RevealTitle>

        <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 22 }}>
          <div>
            <label htmlFor="cw-nombre" style={label}>Nombre</label>
            <input
              id="cw-nombre"
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Tu nombre"
              style={campo(faltaNombre)}
            />
            {faltaNombre && <p style={aviso}>Escribí tu nombre.</p>}
          </div>

          <div>
            <label htmlFor="cw-servicio" style={label}>Servicio que buscás</label>
            <select
              id="cw-servicio"
              value={servicio}
              onChange={(e) => setServicio(e.target.value)}
              style={{ ...campo(faltaServicio), cursor: "pointer" }}
            >
              <option value="" disabled>Elegí un servicio</option>
              {SERVICES.map((s) => (
                <option key={s.n} value={s.t}>{s.t}</option>
              ))}
              <option value="Otro / No estoy seguro">Otro / No estoy seguro</option>
            </select>
            {faltaServicio && <p style={aviso}>Elegí un servicio.</p>}
          </div>

          <div>
            <label htmlFor="cw-comentarios" style={label}>
              Comentarios <span style={{ fontWeight: 400, opacity: .6 }}>(opcional)</span>
            </label>
            <textarea
              id="cw-comentarios"
              value={comentarios}
              onChange={(e) => setComentarios(e.target.value)}
              placeholder="Contanos un poco sobre tu marca o lo que necesitás"
              rows={4}
              style={{ ...campo(false), resize: "vertical" }}
            />
          </div>

          <button
            type="button"
            onClick={enviar}
            style={{
              marginTop: 8, padding: "16px 28px", borderRadius: 999, border: "none",
              background: "#25D366", color: "#FFFFFF", fontFamily: "'Poppins',sans-serif",
              fontWeight: 700, fontSize: 17, cursor: "pointer", alignSelf: "flex-start",
            }}
            className="btn-full-mobile"
          >
            Pedí tu servicio por WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}

function Contacto() {
  return (
    <div id="contacto">
      <ContactoWhatsApp />
    </div>
  );
}
/* ===================== PÁGINA: SERVICIOS ===================== */
function ServiciosPage({ go }) {
  return (
    <div>
      {/* hero de la página */}
      <section style={{ background: "#123C4D", color: "#EDE5D8", padding: "clamp(120px,16vw,190px) clamp(18px,6vw,90px) clamp(50px,7vw,80px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={eyebrow("#F0743A")}>nuestros servicios</p>
          <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(38px,7vw,80px)", lineHeight: 1, letterSpacing: "-.03em", margin: 0, maxWidth: 800 }}>
            Todo lo que tu marca necesita para hacer clic
          </h1>
          <p style={{ fontSize: "clamp(16px,2.2vw,20px)", lineHeight: 1.6, maxWidth: 560, marginTop: 24, opacity: .85 }}>
            Ocho servicios integrales que combinamos según lo que tu marca necesita. Estrategia, contenido y producción, todo en un mismo equipo.
          </p>
        </div>
      </section>

      {/* franjas de servicios alternadas */}
      {SERVICES.map((s, i) => <ServiceStripe key={s.n} s={s} i={i} />)}

      {/* cierre */}
      <section style={{ background: "#F0743A", color: "#EDE5D8", padding: "clamp(70px,10vw,120px) clamp(18px,6vw,90px)", textAlign: "center" }}>
        <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(28px,5vw,52px)", lineHeight: 1.05, letterSpacing: "-.02em", margin: 0 }}>
          ¿No sabés cuál necesitás?
        </h2>
        <p style={{ fontSize: 18, marginTop: 18, opacity: .9, maxWidth: 520, margin: "18px auto 0" }}>
          Escribinos y armamos juntos el combo que mejor se adapta a tu marca.
        </p>
        <a href={waLink("Hola Clic Creativo, quiero que me asesoren sobre qué servicios necesito para mi marca")} target="_blank" rel="noreferrer"
          style={{ ...btnPrimary, background: "#123C4D", marginTop: 30 }}>Hablar por WhatsApp</a>
      </section>
    </div>
  );
}

function ServiceStripe({ s, i }) {
  const [ref, seen] = useInView({ threshold: 0.15 });
  const mobile = useIsMobile();
  const reversed = i % 2 === 1;
  const bg = i % 2 === 0 ? "#EDE5D8" : "#FFFFFF";
  const fg = "#123C4D";
  return (
    <section ref={ref} style={{ background: bg, color: fg, padding: "clamp(50px,8vw,90px) clamp(18px,6vw,90px)" }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto", display: "grid",
        gridTemplateColumns: "1fr 1fr", gap: "clamp(30px,5vw,70px)", alignItems: "center",
        direction: reversed ? "rtl" : "ltr",
      }} className="grid-2">
        {/* texto */}
        <div style={{
          direction: "ltr",
          opacity: seen ? 1 : 0, transform: seen ? "none" : (mobile ? "translateY(24px)" : `translateX(${reversed ? 30 : -30}px)`),
          transition: "opacity .6s ease, transform .6s cubic-bezier(.22,1,.36,1)",
        }}>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(44px,12vw,60px)", color: "#F0743A", lineHeight: 1, opacity: .25 }}>{s.n}</div>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(26px,3.5vw,40px)", lineHeight: 1.1, letterSpacing: "-.01em", margin: "6px 0 18px" }}>{s.t}</h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 480, opacity: .88 }}>{s.d}</p>
          <a href={waLink(`Hola Clic Creativo, me interesa el servicio de ${s.t}`)} target="_blank" rel="noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: 10, marginTop: 26, textDecoration: "none", color: "#F0743A", fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 16 }}>
            Consultar por WhatsApp
            <span style={{ fontSize: 20 }}>→</span>
          </a>
        </div>
        {/* imagen (placeholder que indica qué va) */}
        <div style={{
          direction: "ltr",
          opacity: seen ? 1 : 0, transform: seen ? "none" : "scale(.96)",
          transition: "opacity .7s ease .1s, transform .7s cubic-bezier(.22,1,.36,1) .1s",
        }}>
          <ImgPlaceholder s={s} />
        </div>
      </div>
    </section>
  );
}

function ImgPlaceholder({ s }) {
  const isVideo = s.kind === "video";
  const none = s.kind === "none";
  const vertical = s.kind === "photo" || s.kind === "grid" || (s.src && !isVideo);
  return (
        <div style={{
      width: "100%", aspectRatio: s.yt ? "16 / 9" : (vertical ? "4 / 5" : "16 / 10"),
      borderRadius: 20, overflow: "hidden", position: "relative",
      background: none && !s.src && !s.yt ? "repeating-linear-gradient(45deg, #EDE5D8, #EDE5D8 12px, #e4dccd 12px, #e4dccd 24px)" : "#123C4D",
      border: "1.5px solid rgba(18,60,77,.15)",
      display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: (s.src || s.yt) ? 0 : 24,
    }}>
      {s.yt
        ? <iframe loading="lazy" src={`https://www.youtube.com/embed/${s.yt}`} title={s.t} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen style={{ width: "100%", height: "100%", border: "none", display: "block" }} />
        : s.src
        ? <img src={s.src} alt={s.t} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        : (<>
            {isVideo && (
              <div style={{ position: "absolute", top: 14, left: 14, background: "#F0743A", color: "#EDE5D8", fontSize: 12, fontWeight: 700, padding: "5px 12px", borderRadius: 999 }}>▶ VIDEO</div>
            )}
            <div style={{ color: none ? "#123C4D" : "#EDE5D8", opacity: none ? .6 : .9 }}>
              <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 15 }}>{none ? "Imagen pendiente" : "IMAGEN"}</div>
              <div style={{ fontSize: 13, marginTop: 8, lineHeight: 1.4 }}>{s.img}</div>
            </div>
          </>)}
    </div>
  );
}


/* ===================== PÁGINA: CLIENTES ===================== */
function ClientesPage({ go }) {
  return (
    <div>
      {/* hero */}
      <section style={{ background: "#F0743A", color: "#EDE5D8", padding: "clamp(120px,16vw,190px) clamp(18px,6vw,90px) clamp(50px,7vw,80px)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <p style={eyebrow("#123C4D")}>nuestros clientes</p>
          <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(38px,7vw,80px)", lineHeight: 1, letterSpacing: "-.03em", margin: 0, maxWidth: 820 }}>
            Marcas que ya hicieron clic
          </h1>
          <p style={{ fontSize: "clamp(16px,2.2vw,20px)", lineHeight: 1.6, maxWidth: 560, marginTop: 24, opacity: .9 }}>
            Más de 20 empresas de distintos rubros de San Juan y la región confían en nosotras. Hacé clic en cada marca para ver su perfil.
          </p>
        </div>
      </section>

      {/* grilla de logos */}
      <ClientesGrid />

      {/* testimonios */}
      <section style={{ background: "#123C4D", color: "#EDE5D8", padding: "clamp(70px,10vw,120px) clamp(18px,6vw,90px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <RevealTitle color="#EDE5D8" eyebrowText="resultados y testimonios" eyebrowColor="#F0743A">
            Lo que dicen las marcas que ya hicieron clic
          </RevealTitle>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(300px,100%),1fr))", gap: 22, marginTop: 50 }}>
            {TESTIMONIALS.map((t, i) => <Testimonial key={i} t={t} i={i} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#EDE5D8", color: "#123C4D", padding: "clamp(70px,10vw,120px) clamp(18px,6vw,90px)", textAlign: "center" }}>
        <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(28px,5vw,52px)", lineHeight: 1.05, letterSpacing: "-.02em", margin: 0 }}>
          Tu marca es la próxima
        </h2>
        <a href={waLink("Hola Clic Creativo, quiero sumar mi marca")} target="_blank" rel="noreferrer" style={{ ...btnPrimary, marginTop: 30 }}>Escribinos por WhatsApp</a>
      </section>
    </div>
  );
}

function ClientesGrid() {
  return (
    <section style={{ background: "#EDE5D8", padding: "clamp(60px,9vw,100px) clamp(18px,6vw,90px)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="logos-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(150px,1fr))", gap: 18 }}>
          {CLIENTS.map((c, i) => <ClientLogo key={c} c={c} i={i} />)}
        </div>
        <p style={{ marginTop: 26, fontSize: 14, color: "#123C4D", opacity: .55 }}>* </p>
      </div>
    </section>
  );
}

// Nombre del cliente → nombre del archivo en /public
const CLIENT_LOGOS = {
  "Donata del Desierto": "donata-desierto",
  "Punto Donata": "punto-donata",
  "La Vereda Donata": "la-vereda",
  "Refugio Donata": "refugio-donata",
  "Club Andino Mercedario": "cam",
  "Coldwell Banker Impacto Pro": "coldwell-banker",
  "Seis Luces": "seis-luces",
  "El Retorno": "el-retorno",
  "Jarana Sanguchería": "jarana",
  "Andalué": "andalue",
  "Vasco Pescadería": "vasco",
  "INAR Energía Solar": "inar",
  "Parador Corona": "parador",
  "ARG Carpas": "arg",
  "GEG Servicios": "geg",
  "Peñón del Águila": "penon-aguila",
  "Plug & Play": "plug-play",
  "Belle Pur": "belle-pur",
  "Aurae Centro Holístico": "aurae",
  "Session Pro": "session",
  "Quintana House": "quintana-house",
  "Black Pear": "black-pear",
  "Beable": "beable",
  "GR Consultora": "gr-consultora",
  "Doble Pe": "doble-pe",
  "Agencia LJ": "agencia-lj",
  "RETO Fuera de Ruta": "reto-fuera-ruta",
  "Sumar Ingeniería": "sumar-ingenieria",
  "Wabi Sabi": "wabi.png", 
};
// Descripción de cada cliente (se muestra al tocar el logo). Texto entre acentos graves ` `.
const CLIENT_INFO = {
  "Donata del Desierto": `Una de las cervecerías artesanales más reconocidas y prestigiosas de San Juan. Combina fábrica, bar y restaurante, con un fuerte compromiso sustentable y una agenda cultural activa: bandas en vivo, DJs, trivias y bingo musical.`,
  "Punto Donata": `Sucursal céntrica de la cervecería Donata del Desierto en San Juan. Un espacio que combina cafetería, gastronomía, cerveza artesanal y coctelería, pensado para disfrutar tanto de día como de noche.`,
  "La Vereda Donata": `Espacio gastronómico de San Juan perteneciente a Donata del Desierto. Combina cafetería, bar y restaurante, con gastronomía variada, cerveza artesanal y coctelería.`,
  "Refugio Donata": `Proyecto de montaña en Barreal, perteneciente a Donata del Desierto. Integra alojamiento, fábrica de cerveza y bar, combinando turismo, gastronomía y producción cervecera.`,
  "Club Andino Mercedario": `Institución histórica y referente del montañismo sanjuanino. Se dedica a la formación integral de montañistas y escaladores de todas las edades, y cuenta con una brigada de rescate voluntario protagonista de operativos clave en la provincia.`,
  "Coldwell Banker Impacto Pro": `Oficina en Mendoza (Ana María Vignoni) de una de las redes inmobiliarias más grandes y reconocidas del mundo. Venta y alquiler de propiedades, con fuerte innovación tecnológica como los recorridos virtuales.`,
  "Seis Luces": `Proyecto de vino familiar y de autor en San Juan. Elabora líneas boutique de Torrontés, Bonarda, Malbec, Naranjo y Torrontés Dulce Natural.`,
  "El Retorno": `Casa de campo y alojamiento rural familiar en Barreal. Una propuesta de turismo rural auténtica que combina alojamiento, naturaleza y actividades de la vida de campo.`,
  "Jarana Sanguchería": `Propuesta gastronómica sanjuanina especializada en la pachata, el icónico sánguche de lomo en pan baguette de la provincia. Atención en local y delivery.`,
  "Andalué": `Centro Modelo de rehabilitación, gran referente en neurorehabilitación infantojuvenil y estimulación temprana en San Juan. Equipo interdisciplinario enfocado en el desarrollo integral de niños y adolescentes.`,
  "Vasco Pescadería": `Comercio tradicional y referente en la venta de pescados y mariscos frescos en San Juan. Provee productos de mar premium a restaurantes, mercados, supermercados, almacenes y comercios.`,
  "INAR Energía Solar": `Empresa de ingeniería sanjuanina líder en energías renovables. Se especializa en sistemas fotovoltaicos, eficiencia energética y soluciones sustentables a gran escala en varias provincias.`,
  "Parador Corona": `Bar y club nocturno de San Juan que combina gastronomía, coctelería y entretenimiento en un mismo espacio, con una agenda de eventos durante todo el año.`,
  "ARG Carpas": `Empresa sanjuanina líder a nivel nacional en soluciones textiles de alta resistencia para minería, industria, petróleo y agroindustria: carpas térmicas, ventilación, ductos, estructuras y soluciones a medida.`,
  "GEG Servicios": `Empresa sanjuanina especializada en servicios generales, mantenimiento integral y limpieza e higiene para empresas, oficinas, industrias, galpones, obras y campamentos mineros.`,
  "Peñón del Águila": `Franquicia sanjuanina de la reconocida marca nacional de cerveza artesanal Peñón del Águila. Combina cervezas de autor, coctelería de nivel y una gran oferta gastronómica.`,
  "Plug & Play": `Comercio de amplia trayectoria en el rubro tecnológico de San Juan. Servicio técnico especializado y venta de productos de computación, insumos de impresión y accesorios.`,
  "Wabi Sabi": `Centro de nutrición, estética y bienestar. Ofrece asesoramiento nutricional, tratamientos faciales y corporales, y una amplia variedad de servicios de belleza.`,
  "Belle Pur": `Centro de estética integral enfocado en el cuidado personal y la imagen. Tratamientos corporales, peluquería y cosmetología, junto a distintas propuestas de estética.`,
  "Aurae Centro Holístico": `Espacio dedicado al bienestar, el movimiento y el autoconocimiento en San Juan. Clases y sesiones de yoga, pilates, astrología, tarot y diversos talleres.`,
  "Session Pro": `Productora de eventos reconocida en el entretenimiento masivo de San Juan. Organiza recitales y fiestas, trayendo a la provincia a los artistas nacionales más importantes del rock, indie, electrónica y cuarteto.`,
  "Quintana House": `El primer y único bar de juegos y papas de San Juan. Combina gastronomía, coctelería y entretenimiento.`,
  "Black Pear": `Reconocido club nocturno y espacio de eventos en San Juan. Se destaca por su propuesta de entretenimiento, con fiestas, eventos y una programación orientada al público joven.`,
  "Beable": `Tienda de moda circular y sustentable que promueve un consumo de prendas más consciente, apostando por la reutilización y la sustentabilidad.`,
  "GR Consultora": `Consultora enfocada en la gestión del talento humano. Selección de personal, reclutamiento y asesoramiento en recursos humanos para optimizar equipos de trabajo.`,
  "Doble Pe": `Empresa de Villa La Angostura especializada en trabajos en altura, limpieza de vidrios y colocación de sistemas de anclaje, con foco en seguridad, precisión y soluciones profesionales.`,
  "Agencia LJ": `Agencia de marketing digital con presencia en Mendoza y Miami, especializada en potenciar las ventas de sus clientes mediante publicidad online, sistemas de gestión (CRM) y automatización con inteligencia artificial.`,   "Sumar Ingeniería": `Agrupación de la Facultad de Ingeniería de la Universidad Nacional de San Juan.`,
  "RETO Fuera de Ruta": `Propuesta de experiencias 4x4 en San Juan que invita a descubrir paisajes y rincones de la provincia a través de recorridos todoterreno. Ofrece aventuras únicas para disfrutar en familia o con amigos, combinando naturaleza, adrenalina y turismo en experiencias fuera de lo convencional.
`,
};
// Agrandar logos que se ven chicos (1 = tamaño normal, 2 = el doble)
const LOGO_ZOOM = {
  "Andalué": 1.3,
  "Plug & Play": 1.3,
  "Wabi Sabi": 2.3,
  "Quintana House": 1.3,
  "Sumar Ingeniería": 1.3,
};

// Fondo especial para logos blancos
const LOGO_FONDO = { 
};

const LOGO_EXTS = [".png", "", ".jpg", ".jpeg", ".svg", ".webp", ".PNG", ".JPG", ".JPEG"];

function logoSrcs(base) {
  if (!base) return [];
  const out = [];
  [base, base.normalize("NFD")].forEach((b) =>
    LOGO_EXTS.forEach((ext) => out.push(encodeURI("/" + b + ext)))
  );
  return [...new Set(out)];
}

function LogoImagen({ c, maxW, maxH }) {
  const [intento, setIntento] = useState(0);
  const srcs = logoSrcs(CLIENT_LOGOS[c]);
  if (intento >= srcs.length) return <>{c}</>;
  return (
    <img
      key={srcs[intento]}
      src={srcs[intento]}
      alt={c}
      loading="lazy"
      decoding="async"
      onError={() => setIntento((n) => n + 1)}
      style={{
        maxWidth: maxW, maxHeight: maxH, objectFit: "contain", display: "block",
        transform: `scale(${LOGO_ZOOM[c] || 1})`,
      }}
    />
  );
}

function ClientLogo({ c, i }) {
  const [ref, seen] = useInView({ threshold: 0.1 });
  const [hov, setHov] = useState(false);
  const [open, setOpen] = useState(false);
  // con la ficha abierta, la página de atrás no se mueve; se cierra con Esc
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [open]);

  return (
    <>
      <div
        ref={ref}
        onClick={() => setOpen(true)}
        onMouseEnter={CAN_HOVER ? () => setHov(true) : undefined}
        onMouseLeave={CAN_HOVER ? () => setHov(false) : undefined}
        title={c}
        style={{
          aspectRatio: "1 / 1", borderRadius: 16, background: LOGO_FONDO[c] || "#FFFFFF",
          border: "1.5px solid rgba(18,60,77,.12)", cursor: "pointer", overflow: "hidden",
          display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 14,
          color: "#123C4D", fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 14,
          opacity: seen ? 1 : 0,
          transform: seen ? (hov ? "translateY(-4px)" : "none") : "scale(.94)",
          transition: `opacity .5s ease ${(i % 6) * 0.05}s, transform .3s ease`,
          boxShadow: hov ? "0 14px 30px -14px rgba(18,60,77,.4)" : "none",
        }}
      >
        <LogoImagen c={c} maxW="80%" maxH="70%" />
      </div>
      {open && (
        <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(18,60,77,.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, zIndex: 100 }}>
                    <div onClick={(e) => e.stopPropagation()} style={{ background: "#EDE5D8", borderRadius: 20, maxWidth: 460, width: "100%", maxHeight: "85vh", overflowY: "auto", overscrollBehavior: "contain", padding: "clamp(24px,6vw,32px)", position: "relative", textAlign: "left", animation: "popIn .25s cubic-bezier(.22,1,.36,1) both" }}>
            <button onClick={() => setOpen(false)} aria-label="Cerrar" style={{ position: "absolute", top: 6, right: 6, width: 44, height: 44, border: "none", background: "transparent", fontSize: 28, cursor: "pointer", color: "#123C4D", lineHeight: 1 }}>×</button>
            <div style={{ height: 70, marginBottom: 18, display: "flex", alignItems: "center", overflow: "hidden" }}>
              <LogoImagen c={c} maxW={130} maxH={70} />
            </div>
            <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 22, color: "#123C4D", margin: "0 0 12px" }}>{c}</h3>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: "#123C4D", margin: 0 }}>{CLIENT_INFO[c] || "Pronto, más info sobre esta marca."}</p>
          </div>
        </div>
      )}
    </>
  );
}
/* ===================== PÁGINA: NOSOTROS ===================== */
function NosotrosPage({ go }) {
  return (
    <div>
      {/* hero */}
      <section style={{ background: "#EDE5D8", color: "#123C4D", padding: "clamp(120px,16vw,190px) clamp(18px,6vw,90px) clamp(50px,7vw,80px)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: "-8%", top: "20%", opacity: .05 }}>
          <ClickLogo size={560} split={0} mono="#123C4D" />
        </div>
        <div style={{ maxWidth: 1000, margin: "0 auto", position: "relative" }}>
          <p style={eyebrow("#F0743A")}>quiénes somos</p>
          <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(38px,7vw,82px)", lineHeight: 1, letterSpacing: "-.03em", margin: 0, maxWidth: 860 }}>
            Detrás de cada clic hay estrategia
          </h1>
        </div>
      </section>

      {/* historia */}
      <NosotrosHistoria />

      {/* fundadoras */}
      <NosotrosFundadoras />

      {/* misión */}
      <section style={{ background: "#F0743A", color: "#EDE5D8", padding: "clamp(70px,10vw,120px) clamp(18px,6vw,90px)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <p style={eyebrow("#123C4D")}>nuestra misión</p>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(24px,3.6vw,40px)", lineHeight: 1.3, letterSpacing: "-.01em", marginTop: 10 }}>
            {MISION}
          </p>
        </div>
      </section>

      {/* valores */}
      <NosotrosValores />

      {/* CTA cierre */}
      <section style={{ background: "#123C4D", color: "#EDE5D8", padding: "clamp(70px,10vw,120px) clamp(18px,6vw,90px)", textAlign: "center" }}>
        <div style={{ display: "inline-block", marginBottom: 24 }}>
          <ClickLogo size={70} split={0} colorL="#EDE5D8" colorR="#F0743A" />
        </div>
        <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(28px,5vw,52px)", lineHeight: 1.05, letterSpacing: "-.02em", margin: 0 }}>
          Hagamos que tu marca haga clic
        </h2>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 32, flexWrap: "wrap" }}>
          <a href={waLink("Hola Clic Creativo, quiero trabajar con ustedes")} target="_blank" rel="noreferrer" style={btnPrimary}>Escribinos por WhatsApp</a>
          <button onClick={() => go("servicios")} style={{ ...btnGhostLight, cursor: "pointer" }}>Ver servicios</button>
        </div>
      </section>
    </div>
  );
}

function NosotrosHistoria() {
  const [ref, seen] = useInView({ threshold: 0.25 });
  return (
    <section ref={ref} style={{ background: "#FFFFFF", color: "#123C4D", padding: "clamp(60px,9vw,110px) clamp(18px,6vw,90px)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: "clamp(30px,5vw,70px)", alignItems: "start" }} className="grid-2">
        <div style={{ opacity: seen ? 1 : 0, transform: seen ? "none" : "translateY(20px)", transition: "opacity .6s ease, transform .6s ease" }}>
          <RevealTitle color="#123C4D" eyebrowText="nuestra historia" eyebrowColor="#F0743A">
            Empezamos con una idea simple
          </RevealTitle>
        </div>
        <div style={{ opacity: seen ? 1 : 0, transform: seen ? "none" : "translateY(20px)", transition: "opacity .6s ease .15s, transform .6s ease .15s" }}>
          <p style={{ fontSize: 18, lineHeight: 1.7 }}>
            Somos dos estudiantes de Comunicación especializadas en comunicación digital, creación
            de contenido y estrategias para marcas. Hace más de tres años trabajamos ayudando a
            empresas y negocios a mejorar su presencia digital, creando contenido estratégico y
            desarrollando una comunicación más profesional, cercana y efectiva.
          </p>
          <p style={{ fontSize: 18, lineHeight: 1.7, marginTop: 20 }}>
            Contamos con experiencia junto a más de 20 empresas de distintos rubros, adaptando cada
            estrategia a las necesidades y objetivos de cada marca. En Clic Creativo buscamos que
            cada empresa pueda diferenciarse, conectar con su público y crecer a través de una
            comunicación auténtica y estratégica.
          </p>
        </div>
      </div>
    </section>
  );
}

const FOUNDER_BIOS = {
  "Candela Coll": {
    quien: "Estudio Comunicación Social en la Universidad Nacional de San Juan. Desde chica, me apasionan el marketing y la publicidad, y siempre me fascinó cómo las marcas logran emocionar, conectar con las personas y quedarse en su memoria. Hoy sueño con estar detrás de una de esas marcas que todos recuerdan",
    agencia: "Lidero la estrategia y la comunicación de cada marca. Combino creatividad y análisis para encontrar qué hace única a cada empresa, potenciar su diferencial y construir una identidad propia que la ayude a crecer",
    fuera: "Disfruto de las nuevas aventuras, viajar, sacar fotos y descubrir lugares. Me encanta compartir tiempo con mis seres queridos y convertir cada experiencia en un recuerdo",
  },
  "Clara Avellaneda": {
    quien: "Soy de San Juan y actualmente estoy estudiando la carrera de Comunicación Social en la Universidad Nacional de San Juan. Desde chica me apasiona la actuación y, a partir de ahí, fui desarrollando el gusto por la comunicación en distintos formatos y formas de expresión. Me considero una persona creativa, curiosa y resolutiva, siempre con ganas de aprender y probar cosas nuevas",
    agencia: "Lidero la producción y el contenido de cada marca. Me encargo de desarrollar piezas fotográficas y audiovisuales, además de realizar coberturas de eventos. Me gusta transformar ideas en contenido que transmita la esencia de cada marca, cuidando tanto lo visual como los detalles",
    fuera: "Me encanta la montaña y compartir tiempo con mis amigos. También disfruto de la actuación y de tomar clases de comedia musical, espacios que me permiten seguir explorando mi lado creativo",
  },
};

function NosotrosFundadoras() {
  const [abierta, setAbierta] = useState(null);
  const bio = abierta ? FOUNDER_BIOS[abierta] : null;
  const bioRef = useRef(null);
  // en celular el perfil aparece abajo de las fotos: lo llevamos a la vista
  useEffect(() => {
    if (!abierta || !bioRef.current || !window.matchMedia(MOBILE_Q).matches) return;
    const t = setTimeout(() => bioRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    return () => clearTimeout(t);
  }, [abierta]);

  const bloque = (titulo, texto) => (
    <div>
      <h4 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 18, margin: "0 0 10px" }}>{titulo}</h4>
      <p style={{ margin: 0, lineHeight: 1.65, opacity: .85 }}>{texto}</p>
    </div>
  );

  return (
    <section style={{ background: "#EDE5D8", color: "#123C4D", padding: "clamp(60px,9vw,110px) clamp(18px,6vw,90px)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center" }}>
          <RevealTitle color="#123C4D" eyebrowText="las fundadoras" eyebrowColor="#F0743A">
            Nosotras
          </RevealTitle>
        </div>

        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "30px 80px", marginTop: 50 }}>
          {FOUNDERS.map((f, i) => (
            <button
              key={f.name}
              type="button"
              onClick={() => setAbierta(abierta === f.name ? null : f.name)}
              aria-expanded={abierta === f.name}
              style={{
                background: "none", border: "none", padding: 0, font: "inherit", color: "inherit",
                textAlign: "left", cursor: "pointer",
                opacity: abierta && abierta !== f.name ? 0.5 : 1, transition: "opacity .2s",
              }}
            >
              <FounderCard f={f} i={i} />
            </button>
          ))}
        </div>

        {bio && (
          <div ref={bioRef} style={{ scrollMarginTop: 90, animation: "fadeIn .4s ease both", maxWidth: 880, margin: "60px auto 0", paddingTop: 40, borderTop: "2px solid #123C4D" }}>
            <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(28px,5vw,42px)", letterSpacing: "-.02em", margin: "0 0 32px" }}>
              {abierta}
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px,100%), 1fr))", gap: "28px 48px" }}>
              {bloque("Quién es", bio.quien)}
              {bloque("Qué hace en la agencia", bio.agencia)}
              {bloque("Fuera del trabajo", bio.fuera)}
            </div>
            <button
              type="button"
              onClick={() => setAbierta(null)}
              style={{ marginTop: 32, background: "none", border: "none", padding: 0, font: "inherit", fontWeight: 600, color: "#F0743A", textDecoration: "underline", cursor: "pointer" }}
            >
              Cerrar perfil
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function FounderCard({ f, i }) {
  const [ref, seen] = useInView({ threshold: 0.2 });
  const esFoto = f.img && f.img.startsWith("/");
  return (
    <div ref={ref} style={{
      display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", width: "min(280px, 80vw)",
      opacity: seen ? 1 : 0, transform: seen ? "none" : "translateY(24px)",
      transition: `opacity .6s ease ${i * 0.12}s, transform .6s cubic-bezier(.22,1,.36,1) ${i * 0.12}s`,
    }}>
      {/* foto completa, sin recortes */}
      <div style={{
        width: "100%", borderRadius: 20, overflow: "hidden",
        background: "#123C4D", color: "#EDE5D8", border: "3px solid #F0743A",
        minHeight: esFoto ? 0 : 320,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 13, fontWeight: 600, lineHeight: 1.3,
      }}>
        {esFoto
          ? <img src={f.img} alt={f.name} loading="lazy" decoding="async" style={{ width: "100%", height: "auto", display: "block" }} />
          : <span style={{ padding: 16 }}>{f.img}</span>}
      </div>
      <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 24, margin: "20px 0 0" }}>{f.name}</h3>
      <p style={{ fontSize: 15, color: "#F0743A", fontWeight: 600, marginTop: 6 }}>{f.role}</p>
    </div>
  );
}
function NosotrosValores() {
  return (
    <section style={{ background: "#FFFFFF", color: "#123C4D", padding: "clamp(60px,9vw,110px) clamp(18px,6vw,90px)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <RevealTitle color="#123C4D" eyebrowText="lo que nos guía" eyebrowColor="#F0743A">
          Nuestros valores
        </RevealTitle>
        <div style={{ marginTop: 40 }}>
          {VALORES.map((v, i) => <ValorRow key={v.t} v={v} i={i} />)}
        </div>
      </div>
    </section>
  );
}

function ValorRow({ v, i }) {
  const [ref, seen] = useInView({ threshold: 0.4 });
  return (
    <div ref={ref} style={{
      display: "grid", gridTemplateColumns: "auto 1fr", gap: "clamp(20px,4vw,50px)", alignItems: "baseline",
      padding: "26px 0", borderTop: "1.5px solid rgba(18,60,77,.14)",
      opacity: seen ? 1 : 0, transform: seen ? "none" : "translateX(-24px)",
      transition: "opacity .55s ease, transform .55s cubic-bezier(.22,1,.36,1)",
    }} className="valor-row">
      <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(20px,2.6vw,28px)", margin: 0, color: "#F0743A", minWidth: 260 }}>{v.t}</h3>
      <p style={{ fontSize: 17, lineHeight: 1.6, opacity: .88 }}>{v.d}</p>
    </div>
  );
}


function Footer({ go }) {
  return (
    <footer style={{ background: "#1A1A1A", color: "#EDE5D8", padding: "34px clamp(18px,6vw,90px)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
      <div onClick={() => go && go("home")} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
        <ClickLogo size={28} split={0} colorL="#EDE5D8" colorR="#F0743A" />
        <span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700 }}>Clic Creativo</span>
      </div>
      <p style={{ fontSize: 13, opacity: .6 }}>Estás a un clic de impulsar tu marca · San Juan, Argentina</p>
    </footer>
  );
}

/* ===================== estilos compartidos ===================== */
const h2 = { fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(28px,4.5vw,46px)", lineHeight: 1.05, letterSpacing: "-.02em", margin: 0 };
const eyebrow = (c) => ({ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13, letterSpacing: ".2em", textTransform: "uppercase", color: c, marginBottom: 16 });
const btnPrimary = { background: "#F0743A", color: "#EDE5D8", fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 16, padding: "16px 34px", borderRadius: 999, textDecoration: "none", display: "inline-block" };
const btnGhost = { background: "transparent", color: "#123C4D", border: "1.5px solid #123C4D", fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 16, padding: "16px 34px", borderRadius: 999, textDecoration: "none", display: "inline-block" };
const btnGhostLight = { background: "transparent", color: "#EDE5D8", border: "1.5px solid rgba(237,229,216,.5)", fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 16, padding: "16px 34px", borderRadius: 999, textDecoration: "none", display: "inline-block" };

function StyleTag() {
  return (
    <style>{`
      * { box-sizing: border-box; }
      html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
      body { margin: 0; background: #EDE5D8; -webkit-font-smoothing: antialiased; }
      /* evita que la página se corra de costado en el celular */
      html, body { overflow-x: hidden; }
      @supports (overflow: clip) { html, body { overflow-x: clip; } }
      button, a, [role="button"] { -webkit-tap-highlight-color: transparent; touch-action: manipulation; }
      img { max-width: 100%; }
      section[id], div[id] { scroll-margin-top: 70px; }
      @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
      @keyframes popIn { from { opacity: 0; transform: translateY(16px) scale(.97); } to { opacity: 1; transform: none; } }
      @keyframes tilt3d { 0%,100% { transform: rotateX(18deg) rotateY(-26deg); } 50% { transform: rotateX(-16deg) rotateY(26deg); } }
      .tilt3d { animation: tilt3d 6s ease-in-out infinite; transform-style: preserve-3d; will-change: transform; }
      @keyframes marqueeRight {
        0% { transform: translate3d(-50%,0,0); }
        100% { transform: translate3d(0,0,0); }
      }
      .marquee-track.to-right { animation: marqueeRight 40s linear infinite; }
      .pulse { animation: pulse 2s infinite; }
      @keyframes pulse {
        0%,100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(240,116,58,.4); }
        50% { transform: scale(1.03); box-shadow: 0 0 0 14px rgba(240,116,58,0); }
      }
      a { transition: opacity .2s; }
      @media (hover: hover) { a:hover { opacity: .82; } }
      /* alto real de pantalla en celulares (sin el salto de la barra del navegador) */
      @supports (min-height: 100svh) { .hero { min-height: 100svh !important; } }
      @media (max-width: 760px) {
        .grid-2 { grid-template-columns: 1fr !important; gap: 40px !important; }
        .nav-desktop { display: none !important; }
        .nav-mobile-btn { display: inline-flex !important; }
        .valor-row { grid-template-columns: 1fr !important; gap: 6px !important; }
        .valor-row h3 { min-width: 0 !important; }
        .hero-btns { flex-direction: column; align-items: stretch; max-width: 360px; }
        .hero-btns > * { text-align: center; }
        .btn-full-mobile { align-self: stretch !important; }
        .logos-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 12px !important; }
        .cinta-logo { width: 130px !important; height: 72px !important; margin-right: 14px !important; }
        .marquee-track.to-right { animation-duration: 32s; }
      }
      @media (min-width: 761px) { .nav-mobile-panel { display: none !important; } }
      @media (prefers-reduced-motion: reduce) {
        * { animation: none !important; transition: none !important; }
        html { scroll-behavior: auto; }
      }
    `}</style>
  );
}
