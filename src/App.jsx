import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BellRing,
  Bot,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  Database,
  FileText,
  FlaskConical,
  Mail,
  Menu,
  MessageCircle,
  Send,
  ShieldCheck,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import citaMasterLogo from "./assets/citamaster.png";
import macroScanLogo from "./assets/macroscan.png";

// ─── DATOS DE CONTACTO ──────────────────────────────────────────────────────
// Cambia aquí tu correo o tu WhatsApp y se actualiza en toda la página.
const CONTACT_EMAIL = "cjfactorysoftware@gmail.com";
// WhatsApp en formato internacional, solo dígitos: 52 (México) + los 10 dígitos.
const WHATSAPP_NUMBER = "529211419496";
const WHATSAPP_DISPLAY = "+52 921 141 9496";
const WHATSAPP_MSG = encodeURIComponent(
  "Hola, quiero automatizar una tarea de mi negocio.",
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`;
const OPSAI_DEMO_MSG = encodeURIComponent(
  "Hola, quiero ver una demo de OpsAI Platform.",
);
const OPSAI_DEMO_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${OPSAI_DEMO_MSG}`;
const MAIL_SUBJECT = encodeURIComponent("Quiero automatizar una tarea de mi negocio");
const MAIL_BODY = encodeURIComponent(
  "Hola, me gustaría una asesoría gratuita.\n\nMe dedico a: \nLo que hago a mano y me quita tiempo: \n",
);
const MAILTO_URL = `mailto:${CONTACT_EMAIL}?subject=${MAIL_SUBJECT}&body=${MAIL_BODY}`;

const CITAMASTER_URL = "https://apps.apple.com/mx/app/cita-master/id6756986122";
const MACROSCAN_URL = "https://apps.apple.com/mx/app/macro-scan/id6748467443";
const TTNAG_DEMO_URL = "ttnag-demo.html";
const YEAR = new Date().getFullYear();

// ---------------------------------------------------------------------------
// Contenido (poco texto, palabras sencillas)
// ---------------------------------------------------------------------------

const navLinks = [
  { href: "#automatizaciones", label: "Automatizaciones" },
  { href: "#casos", label: "Casos" },
  { href: "#proceso", label: "Proceso" },
  { href: "#preguntas", label: "Preguntas" },
];

const flowSteps = [
  { icon: MessageCircle, title: "Llega una solicitud de cita" },
  { icon: CalendarCheck, title: "Se agenda y confirma sola" },
  { icon: Send, title: "Se envía el recordatorio" },
  { icon: CheckCircle2, title: "Tú solo ves la agenda llena" },
];

const services = [
  {
    icon: CalendarCheck,
    title: "Citas y reservas",
    desc: "Tus clientes agendan solos, a cualquier hora.",
    saves: "contestar mensajes a mano",
  },
  {
    icon: BarChart3,
    title: "Reportes automáticos",
    desc: "Tus números listos sin que nadie los arme.",
    saves: "armar Excel cada semana",
  },
  {
    icon: Bot,
    title: "Respuestas con IA",
    desc: "Contesta en español con tus datos reales.",
    saves: "buscar datos en reportes",
  },
  {
    icon: FileText,
    title: "Documentos",
    desc: "Resume PDFs y captura la información por ti.",
    saves: "leer informes completos",
  },
  {
    icon: Workflow,
    title: "Conexión entre apps",
    desc: "La información pasa de una herramienta a otra sola.",
    saves: "copiar y pegar entre sistemas",
  },
  {
    icon: BellRing,
    title: "Avisos y seguimiento",
    desc: "Te enteras cuando algo se atrasa o falta.",
    saves: "revisar todo a cada rato",
  },
];

const cases = [
  {
    name: "CitaMaster",
    type: "App para iPhone",
    desc: "Agenda automática: tus clientes reservan sin escribirte.",
    cta: "Ver en App Store",
    href: CITAMASTER_URL,
    image: citaMasterLogo,
    imageClass: "bg-white",
  },
  {
    name: "OpsAI Platform",
    type: "Plataforma con IA",
    desc: "Resume informes y responde preguntas con datos reales.",
    cta: "Quiero una demo",
    href: OPSAI_DEMO_URL,
    icon: Bot,
    iconClass: "bg-gradient-to-br from-blue-500 to-cyan-400 text-white",
    featured: true,
  },
  {
    name: "TTNAG Gantt",
    type: "Plataforma web",
    desc: "Cronogramas y costos de proyecto bajo control.",
    cta: "Probar la demo",
    href: TTNAG_DEMO_URL,
    icon: BarChart3,
    iconClass: "bg-indigo-400/10 text-indigo-300",
  },
  {
    name: "MacroScan",
    type: "App para iPhone",
    desc: "Escanea tus alimentos y cuenta los macros por ti.",
    cta: "Ver en App Store",
    href: MACROSCAN_URL,
    image: macroScanLogo,
    imageClass: "bg-[#e07b3a]",
  },
];

const trustItems = [
  { icon: FlaskConical, text: "Más de 160 pruebas automáticas antes de entregar" },
  { icon: Database, text: "La IA responde con datos reales, no inventa" },
  { icon: ShieldCheck, text: "La IA propone. Una persona decide." },
];

const steps = [
  {
    n: "1",
    title: "Nos cuentas",
    desc: "Qué haces a mano y qué te quita más tiempo.",
  },
  {
    n: "2",
    title: "Lo automatizamos",
    desc: "Construimos y probamos tu solución por partes.",
  },
  {
    n: "3",
    title: "Lo ves funcionando",
    desc: "Te la entregamos lista y te acompañamos en el arranque.",
  },
];

const faqs = [
  {
    q: "No sé de tecnología, ¿pueden ayudarme?",
    a: "Claro. Tú nos cuentas cómo trabajas hoy y nosotros nos encargamos del resto. Todo te lo explicamos en simple.",
  },
  {
    q: "¿Cuánto cuesta y cuánto tarda?",
    a: "Depende de lo que quieras automatizar. Después de platicar, te damos un precio y tiempos claros antes de empezar.",
  },
  {
    q: "¿Tengo que cambiar mis herramientas?",
    a: "No. Nos conectamos a lo que ya usas: WhatsApp, Excel, correo o tu sistema actual.",
  },
  {
    q: "¿Mis datos están seguros?",
    a: "Sí. Tu información se guarda en tu propia base de datos y la inteligencia artificial puede trabajar en tus servidores.",
  },
];

// ---------------------------------------------------------------------------
// Piezas reutilizables
// ---------------------------------------------------------------------------

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-bright/80 focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

// Marca de Maau: una "M" trazada como un flujo que termina en flecha ascendente.
function MaauMark({ id }) {
  return (
    <svg className="h-6 w-6" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="10" y1="54" x2="54" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#b8a3ff" />
          <stop offset="1" stopColor="#ff7a66" />
        </linearGradient>
      </defs>
      <path
        d="M15 47.5V28.5L29 41.5L43 28.5V15"
        stroke={`url(#${id})`}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36.5 21.5L43 15L49.5 21.5"
        stroke={`url(#${id})`}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Logo({ markId = "maau-mark" }) {
  return (
    <a
      href="#inicio"
      className={`flex items-center gap-2.5 rounded-lg ${focusRing}`}
      aria-label="MaAu, marketing y automatización, ir al inicio"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-panel-2 shadow-lg shadow-brand/25 ring-1 ring-inset ring-white/10">
        <MaauMark id={markId} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[19px] font-extrabold leading-none tracking-[-0.03em] text-slate-50">
          MaAu<span className="text-coral">.IA</span>
        </span>
        <span className="mt-1.5 text-[8.5px] font-semibold uppercase tracking-[0.16em] text-slate-400">
          Automatización
        </span>
      </span>
    </a>
  );
}

function SectionHeading({ eyebrow, title, lead }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">{eyebrow}</p>
      <h2 className="mt-3 text-[clamp(28px,4.2vw,44px)] font-extrabold leading-[1.1] tracking-tight text-balance text-slate-50">
        {title}
      </h2>
      {lead && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-[17px]">{lead}</p>
      )}
    </div>
  );
}

// Palabras destacadas con el degradado violeta → coral de la marca.
function Highlight({ children }) {
  return (
    <span className="bg-gradient-to-r from-brand-bright to-coral bg-clip-text text-transparent">
      {children}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Barra de navegación
// ---------------------------------------------------------------------------

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-ink/85 backdrop-blur-xl transition-colors duration-300 ${
        scrolled ? "border-line" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] w-full max-w-5xl items-center justify-between gap-3 px-5 sm:px-8">
        <Logo markId="maau-mark-nav" />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Secciones de la página">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:bg-panel-2 hover:text-slate-50 ${focusRing}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contacto"
            className={`hidden h-10 items-center gap-1.5 rounded-xl bg-brand px-4 text-sm font-bold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-coral hover:text-ink sm:inline-flex ${focusRing}`}
          >
            Hablemos
            <ArrowRight size={16} strokeWidth={2.6} />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-panel text-slate-200 transition hover:border-brand-bright/50 hover:text-brand-bright lg:hidden ${focusRing}`}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="menu-movil"
          aria-label="Menú móvil"
          className="border-t border-line bg-ink px-5 pb-5 pt-3 shadow-2xl shadow-black/50 lg:hidden"
        >
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-3 text-base font-medium text-slate-200 transition hover:bg-panel-2 hover:text-brand-bright"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#contacto"
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex h-12 items-center justify-center gap-2 rounded-xl bg-brand text-sm font-bold text-white transition hover:bg-coral hover:text-ink"
          >
            Hablemos
            <ArrowRight size={16} strokeWidth={2.6} />
          </a>
        </nav>
      )}
    </header>
  );
}

// ---------------------------------------------------------------------------
// Portada: automatización + flujo visual
// ---------------------------------------------------------------------------

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black,transparent)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(184,163,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(184,163,255,0.08) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />
        <div className="absolute -top-44 left-1/3 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-brand/25 blur-3xl" />
        <div className="absolute -right-20 top-28 h-80 w-80 rounded-full bg-coral/15 blur-3xl" />
      </div>

      <div className="mx-auto grid w-full max-w-5xl items-center gap-12 px-5 pb-16 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:pb-24 lg:pt-20">
        <div className="min-w-0">


          <h1 className="mt-6 text-[clamp(36px,5.6vw,62px)] font-black leading-[1.04] tracking-[-0.03em] text-balance text-slate-50">
            Lo que haces a mano, <Highlight>ahora se hace solo.</Highlight>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            Automatizamos citas, mensajes, reportes y datos de tu negocio. Tú recuperas tu tiempo.
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <a
              href="#contacto"
              className={`inline-flex h-12 items-center justify-center gap-1.5 rounded-xl bg-brand px-6 text-sm font-bold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-coral hover:text-ink ${focusRing}`}
            >
              Agendar asesoría gratuita
              <ArrowRight size={17} strokeWidth={2.6} />
            </a>
            <a
              href="#casos"
              className={`inline-flex h-12 items-center justify-center rounded-xl border border-line bg-panel px-6 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-brand-bright/50 hover:text-brand-bright ${focusRing}`}
            >
              Ver ejemplos
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
            {["Sin costo", "Sin compromiso", "Sin tecnicismos"].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Check size={15} strokeWidth={3} className="text-coral" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Ejemplo visual de una automatización */}
        <div className="min-w-0">
          <div className="rounded-3xl border border-line bg-[linear-gradient(155deg,rgba(112,72,255,0.16),rgba(19,16,30,0.92)_52%)] p-5 shadow-2xl shadow-black/40 sm:p-6">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-coral">
              <Zap size={14} />
              Así se ve una automatización
            </p>

            <ol className="mt-5 space-y-2.5">
              {flowSteps.map((step, index) => {
                const Icon = step.icon;
                const isLast = index === flowSteps.length - 1;
                return (
                  <li
                    key={step.title}
                    className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 ${
                      isLast
                        ? "border-coral/35 bg-coral/[0.08]"
                        : "border-line/80 bg-ink/60"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        isLast ? "bg-coral text-ink" : "bg-brand/20 text-brand-bright"
                      }`}
                    >
                      <Icon size={19} />
                    </span>
                    <p className="min-w-0 flex-1 text-sm font-semibold text-slate-100">
                      {step.title}
                    </p>
                    {isLast ? (
                      <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.14em] text-coral">
                        Tú
                      </span>
                    ) : (
                      <CheckCircle2 size={18} className="shrink-0 text-brand-bright" />
                    )}
                  </li>
                );
              })}
            </ol>


          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Qué automatizamos
// ---------------------------------------------------------------------------

function Services() {
  return (
    <section id="automatizaciones" className="scroll-mt-24 bg-panel/40 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Qué automatizamos"
          title={
            <>
              Tareas repetitivas, <Highlight>resueltas solas.</Highlight>
            </>
          }
          lead="Si haces algo a mano todos los días, probablemente se puede automatizar."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="rounded-2xl border border-line bg-panel p-6 transition duration-200 hover:-translate-y-0.5 hover:border-brand-bright/45"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/15 text-brand-bright ring-1 ring-inset ring-brand/30">
                  <Icon size={21} />
                </span>
                <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-50">
                  {service.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{service.desc}</p>
                <p className="mt-4 text-sm leading-snug text-slate-400">
                  <span className="font-semibold text-coral">Te ahorra horas de</span>{" "}
                  {service.saves}.
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Casos reales
// ---------------------------------------------------------------------------

function Cases() {
  return (
    <section id="casos" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Casos reales"
          title={
            <>
              Ya funcionando, <Highlight>no solo en teoría.</Highlight>
            </>
          }
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {cases.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.name}
                className={`flex flex-col rounded-2xl border p-6 transition duration-200 hover:-translate-y-0.5 hover:border-brand-bright/45 ${
                  item.featured
                    ? "border-coral/30 bg-[linear-gradient(160deg,rgba(255,122,102,0.10),rgba(19,16,30,1)_60%)]"
                    : "border-line bg-panel"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl ${
                      item.imageClass ?? item.iconClass
                    }`}
                  >
                    {item.image ? (
                      <img src={item.image} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <Icon size={22} />
                    )}
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-extrabold tracking-tight text-slate-50">
                      {item.name}
                    </h3>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
                      {item.type}
                    </p>
                  </div>
                </div>

                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-slate-400">
                  {item.desc}
                </p>

                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-5 inline-flex items-center gap-1.5 self-start rounded-lg text-sm font-bold transition ${
                    item.featured
                      ? "text-coral hover:text-coral-bright"
                      : "text-slate-200 hover:text-coral"
                  } ${focusRing}`}
                >
                  {item.cta}
                  <ArrowUpRight size={15} strokeWidth={2.6} />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Confianza: calidad e IA responsable (franja breve)
// ---------------------------------------------------------------------------

function Trust() {
  return (
    <section aria-label="Calidad y confianza" className="border-y border-line bg-panel/40">
      <div className="mx-auto grid w-full max-w-5xl gap-6 px-5 py-10 sm:grid-cols-3 sm:gap-8 sm:px-8">
        {trustItems.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.text} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand-bright ring-1 ring-inset ring-brand/30">
                <Icon size={19} />
              </span>
              <p className="text-sm font-medium leading-snug text-slate-200">{item.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Cómo funciona: 3 pasos
// ---------------------------------------------------------------------------

function Process() {
  return (
    <section id="proceso" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Cómo funciona"
          title={
            <>
              Tres pasos, <Highlight>sin complicaciones.</Highlight>
            </>
          }
        />

        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.n}
              className="rounded-2xl border border-line bg-panel p-6 transition duration-200 hover:border-brand-bright/40"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/15 text-sm font-extrabold text-brand-bright ring-1 ring-inset ring-brand/30">
                {step.n}
              </span>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-50">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Preguntas frecuentes
// ---------------------------------------------------------------------------

function Faq() {
  return (
    <section
      id="preguntas"
      className="scroll-mt-24 border-y border-line bg-panel/40 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Antes de empezar"
          title={
            <>
              Preguntas <Highlight>frecuentes.</Highlight>
            </>
          }
        />

        <div className="mt-10 max-w-2xl space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-2xl border border-line bg-panel px-5 py-4 transition open:border-brand/50 sm:px-6"
            >
              <summary
                className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg text-left text-base font-semibold text-slate-100 [&::-webkit-details-marker]:hidden ${focusRing}`}
              >
                {faq.q}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-panel-2 text-slate-300 ring-1 ring-inset ring-line transition group-open:rotate-180 group-open:bg-brand/20 group-open:text-brand-bright group-open:ring-brand/40">
                  <ChevronDown size={17} />
                </span>
              </summary>
              <p className="mt-3 pr-8 text-[15px] leading-relaxed text-slate-400">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Contacto
// ---------------------------------------------------------------------------

function Contact() {
  return (
    <section id="contacto" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 h-[24rem] w-[34rem] -translate-x-1/2 rounded-full bg-brand/20 blur-3xl" />
        <div className="absolute right-1/4 top-10 h-56 w-56 rounded-full bg-coral/10 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-2xl px-5 text-center sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">
          Asesoría gratuita
        </p>
        <h2 className="mt-3 text-[clamp(30px,4.6vw,50px)] font-extrabold leading-[1.08] tracking-tight text-balance text-slate-50">
          ¿Qué te gustaría <Highlight>automatizar?</Highlight>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-slate-400 sm:text-[17px]">
          Platícanos qué haces a mano y te decimos cómo automatizarlo. Sin tecnicismos y sin
          compromiso.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-coral px-6 text-sm font-bold text-ink shadow-lg shadow-coral/25 transition hover:-translate-y-0.5 hover:bg-coral-bright ${focusRing}`}
          >
            <MessageCircle size={18} />
            Escribir por WhatsApp
          </a>
          <a
            href={MAILTO_URL}
            className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-line bg-panel px-6 text-sm font-bold text-slate-100 transition hover:-translate-y-0.5 hover:border-brand-bright/60 hover:text-brand-bright ${focusRing}`}
          >
            <Mail size={17} />
            Enviar correo
          </a>
        </div>

        <p className="mt-5 flex flex-col items-center gap-1 text-sm text-slate-500 sm:flex-row sm:justify-center sm:gap-2">
          <span>{CONTACT_EMAIL}</span>
          <span className="hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span>WhatsApp {WHATSAPP_DISPLAY}</span>
        </p>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Pie de página
// ---------------------------------------------------------------------------

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:flex-row sm:px-8 sm:text-left">
        <Logo markId="maau-mark-footer" />
        <p className="text-xs text-slate-500">
          © {YEAR} MaAu · Hecho en Coatzacoalcos, Veracruz
        </p>
      </div>
    </footer>
  );
}

// ---------------------------------------------------------------------------
// Página completa
// ---------------------------------------------------------------------------

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-ink font-sans text-slate-100 selection:bg-brand selection:text-white">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-coral focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-ink"
      >
        Saltar al contenido
      </a>

      <Nav />

      <main id="contenido">
        <Hero />
        <Services />
        <Cases />
        <Trust />
        <Process />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
