import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Menu, X, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { PROJECTS, ALL_TYPES } from "@/data/projects";
import type { Project } from "@/data/projects";
import { useTheme } from "@/components/theme-provider";

/* ── Icons ─────────────────────────────────────────── */
const SUN = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4" />
    <line x1="12" y1="2" x2="12" y2="6" /><line x1="12" y1="18" x2="12" y2="22" />
    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" /><line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
    <line x1="2" y1="12" x2="6" y2="12" /><line x1="18" y1="12" x2="22" y2="12" />
    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" /><line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
  </svg>
);
const MOON = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

/* ── Data ───────────────────────────────────────────── */
const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#skills" },
  { label: "Work", href: "#portfolio" },
  { label: "Experience", href: "#experience" },
];

const COMPANY_COLORS: Record<string, string> = {
  CartStars:  "#22c55e",
  ManiMe:     "#f43f5e",
  "Bold.co":  "#f59e0b",
  BRUJITA:    "#8b5cf6",
  Mirona:     "#0ea5e9",
};
const TYPE_COLORS: Record<string, string> = {
  "UI/UX Design":          "#a855f7",
  "Product Design":        "#3b82f6",
  "Brand & Logo Design":   "#f97316",
  "Web Design":            "#06b6d4",
  "No-Code / E-commerce":  "#6366f1",
  "Web Development":       "#10b981",
};
function accentFor(p: Project) {
  return p.company && COMPANY_COLORS[p.company]
    ? COMPANY_COLORS[p.company]
    : TYPE_COLORS[p.types[0]] ?? "#888";
}

/* ── Root ───────────────────────────────────────────── */
export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <PortfolioSection />
        <TimelineSection />
      </main>
      <Footer />
    </div>
  );
}

/* ── Navbar ─────────────────────────────────────────── */
function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-50 px-6 py-4 bg-background/90 backdrop-blur-md border-b border-border/50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src="/avatar.jpg" alt="Esteban Restrepo"
              className="w-7 h-7 rounded-full object-cover object-top border border-border/60 flex-shrink-0" />
            <span className="font-display font-bold text-sm tracking-tight select-none text-foreground">ER.</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-7">
              {NAV_LINKS.map((l) => (
                <a key={l.label} href={l.href}
                  className="text-xs font-medium tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors duration-150">
                  {l.label}
                </a>
              ))}
            </div>

            <button data-testid="theme-toggle" onClick={toggle} aria-label="Toggle theme"
              className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all">
              {theme === "dark" ? <SUN /> : <MOON />}
            </button>

            <button className="md:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
              <Menu className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[60] bg-background flex flex-col px-6 py-4">
            <div className="flex justify-between items-center mb-12">
              <span className="font-display font-bold text-sm">ER.</span>
              <button onClick={() => setOpen(false)}><X className="w-5 h-5 text-muted-foreground" /></button>
            </div>
            <nav className="flex flex-col gap-5">
              {NAV_LINKS.map((l, i) => (
                <motion.a key={l.label} href={l.href}
                  initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 + 0.05 }}
                  onClick={() => setOpen(false)}
                  className="font-display text-2xl font-bold hover:text-primary transition-colors">
                  {l.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Hero ───────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex items-center px-6 pt-16">
      {/* Subtle ambient glow */}
      <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-12">

        {/* ── Left: identity + value prop ── */}
        <div className="order-2 lg:order-1">
          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-primary font-mono text-[10px] tracking-[0.18em] uppercase">Available · Los Angeles</span>
          </motion.div>

          {/* Role — the headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold leading-[1.05] tracking-tight mb-3"
            style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}
          >
            UI/UX & Brand Designer
          </motion.h1>

          {/* Sub-specialty */}
          <motion.p
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-semibold text-primary mb-4"
            style={{ fontSize: "clamp(1.15rem, 2.2vw, 1.5rem)" }}
          >
            No-Code Platform Specialist
          </motion.p>

          {/* Name — visible, readable, secondary */}
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.42 }}
            className="font-display text-base font-medium text-foreground/65 tracking-wide mb-8"
          >
            Esteban Restrepo Tabares &nbsp;·&nbsp; 12 Years
          </motion.p>

          {/* Value proposition */}
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.48 }}
            className="text-muted-foreground text-base leading-relaxed max-w-sm mb-10 border-l-2 border-primary/40 pl-4"
          >
            Design systems that convert. No-code solutions that scale. From Figma to production without translation loss.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.58 }}
            className="flex items-center gap-8 pt-8 border-t border-border/50"
          >
            {[
              { n: "12", label: "Years" },
              { n: `${PROJECTS.length}+`, label: "Projects" },
              { n: "5", label: "Companies" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl font-bold tabular-nums">{s.n}</div>
                <div className="text-muted-foreground font-mono text-[10px] uppercase tracking-[0.15em] mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Right: photo ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end"
        >
          <div className="relative">
            {/* Photo */}
            <div className="relative overflow-hidden rounded-xl"
              style={{ width: "clamp(200px, 28vw, 300px)", height: "clamp(240px, 34vw, 360px)" }}>
              <img src="/avatar.jpg" alt="Esteban Restrepo"
                className="w-full h-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/15 to-transparent" />
            </div>
            {/* Offset frame */}
            <div className="absolute -bottom-2 -right-2 w-full h-full rounded-xl border border-primary/20 -z-10" />
            {/* Accent dot */}
            <div className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-primary" />
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a href="#about"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
        className="absolute bottom-7 left-6 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground hover:text-primary transition-colors">
        Scroll <ArrowDown className="w-3 h-3 animate-bounce" />
      </motion.a>
    </section>
  );
}

/* ── About / Value Props ────────────────────────────── */
function AboutSection() {
  const props = [
    {
      n: "01",
      title: "Designer Who Builds",
      body: "I don't hand off Figma files — I build them. Pixel-perfect, performant production code with zero translation loss between design intent and final output.",
      highlight: "12 years · design-to-code",
    },
    {
      n: "02",
      title: "No-Code Specialist",
      body: "Shopify Plus, Webflow, WordPress, Wix, Squarespace — I deliver enterprise-grade digital experiences without enterprise timelines or engineering overhead.",
      highlight: "15+ platforms mastered",
    },
    {
      n: "03",
      title: "Results on Record",
      body: "Every engagement is tied to a measurable outcome. Not just beautiful work — effective work that moves the metric that matters to your business.",
      highlight: "+25% conv · +15% AOV · −40% GTM",
    },
  ];

  return (
    <section id="about" className="py-24 md:py-32 px-6 border-t border-border/40">
      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.45 }}
          className="mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-4 h-px bg-primary" />
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-primary">About</span>
          </div>
          <h2 className="font-display text-xl md:text-2xl font-bold text-foreground max-w-lg">
            What separates a 12-year specialist from a generalist with a portfolio.
          </h2>
        </motion.div>

        {/* Value prop cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {props.map((p, i) => (
            <motion.div key={p.n}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-card border border-border/50 rounded-xl p-6 flex flex-col gap-4 hover:border-primary/30 transition-colors">
              <div className="font-mono text-[10px] text-primary tracking-[0.2em]">{p.n}</div>
              <h3 className="font-display text-lg font-bold leading-snug">{p.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1">{p.body}</p>
              <div className="pt-3 border-t border-border/40">
                <span className="font-mono text-[10px] text-primary/80 tracking-wide">{p.highlight}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Skills / Expertise ─────────────────────────────── */
function SkillsSection() {
  const primary = [
    {
      label: "Design & UX",
      note: "Core expertise",
      skills: ["UI/UX Design", "Product Design", "Design Systems", "Brand Identity", "Logo Design", "Prototyping", "Figma", "Adobe Illustrator", "Adobe CC", "Sketch"],
    },
    {
      label: "No-Code & E-commerce",
      note: "Core expertise",
      skills: ["Shopify Plus", "Webflow", "WordPress", "WooCommerce", "Wix", "Squarespace", "Contentful", "Klaviyo"],
    },
  ];

  const supporting = [
    {
      label: "Analytics & Growth",
      note: "Supporting capability",
      skills: ["GA4", "Core Web Vitals", "CRO", "A/B Testing", "Lighthouse", "GTM", "Hotjar", "Maze"],
    },
  ];

  return (
    <section id="skills" className="py-24 md:py-32 px-6 bg-secondary/25 border-t border-border/40">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.45 }}
          className="mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-4 h-px bg-primary" />
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-primary">Expertise</span>
          </div>
          <h2 className="font-display text-xl md:text-2xl font-bold">Skills & Tools</h2>
        </motion.div>

        {/* Primary: Design + No-Code */}
        <div className="mb-3">
          <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-foreground mb-3 pl-1">Core Expertise</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-10">
            {primary.map((cat, i) => (
              <motion.div key={cat.label}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.45 }}
                className="bg-card border border-primary/20 rounded-xl p-7 hover:border-primary/40 transition-colors">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-display text-base font-bold">{cat.label}</h3>
                  <span className="font-mono text-[9px] text-primary tracking-[0.15em] uppercase bg-primary/8 border border-primary/20 px-2 py-0.5 rounded-full">{cat.note}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((s) => (
                    <span key={s} className="px-2.5 py-1 text-xs font-mono bg-primary/6 border border-primary/15 text-foreground rounded hover:border-primary/35 transition-colors cursor-default">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Supporting: Dev + Analytics */}
        <div>
          <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-3 pl-1">Supporting Capabilities</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {supporting.map((cat, i) => (
              <motion.div key={cat.label}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 + 0.15, duration: 0.4 }}
                className="bg-secondary/40 border border-border/40 rounded-xl p-6 hover:border-border transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display text-sm font-semibold text-muted-foreground">{cat.label}</h3>
                  <span className="font-mono text-[9px] text-muted-foreground tracking-[0.12em] uppercase">{cat.note}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((s) => (
                    <span key={s} className="px-2 py-0.5 text-[11px] font-mono bg-secondary border border-border/50 text-muted-foreground rounded cursor-default">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Portfolio ───────────────────────────────────────── */
function PortfolioSection() {
  const [activeType, setActiveType] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const INITIAL = 9;

  const filtered = activeType === "All"
    ? PROJECTS
    : PROJECTS.filter((p) => p.types.includes(activeType));

  const displayed = showAll ? filtered : filtered.slice(0, INITIAL);

  function pick(t: string) { setActiveType(t); setShowAll(false); }

  return (
    <section id="portfolio" className="py-24 md:py-32 px-6 border-t border-border/40">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.45 }}
          className="flex items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-4 h-px bg-primary" />
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-primary">Work</span>
            </div>
            <h2 className="font-display text-xl md:text-2xl font-bold">Selected Projects</h2>
          </div>
          <span className="font-mono text-[10px] text-muted-foreground pb-0.5">{PROJECTS.length} total</span>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {ALL_TYPES.map((t) => (
            <button key={t} data-testid={`filter-${t}`} onClick={() => pick(t)}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono tracking-wide transition-all ${
                activeType === t
                  ? "bg-foreground text-background"
                  : "border border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
              }`}>
              {t}
            </button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div key={activeType}
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {displayed.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <p className="text-center py-16 text-muted-foreground font-mono text-xs tracking-widest uppercase">
            No projects match this filter
          </p>
        )}

        {filtered.length > INITIAL && (
          <div className="flex justify-center mt-10">
            <button data-testid="expand-toggle" onClick={() => setShowAll((v) => !v)}
              className="px-6 py-2.5 rounded-full border border-border text-xs font-mono text-muted-foreground hover:border-foreground/30 hover:text-foreground transition-all">
              {showAll ? "Show fewer" : `See all ${filtered.length} projects`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ── Project Thumbnail ───────────────────────────────── */
const THUMB_GRADIENTS: Record<string, [string, string]> = {
  CartStars:  ["#061510", "#0b2a1c"],
  ManiMe:     ["#180510", "#2a0a1c"],
  "Bold.co":  ["#15100a", "#291f0d"],
  BRUJITA:    ["#0e0815", "#1c0f2a"],
  Mirona:     ["#060e18", "#0c1c2e"],
};

function ProjectThumbnail({ project, accent }: { project: Project; accent: string }) {
  if (project.screenshot) {
    return (
      <div className="relative w-full overflow-hidden flex-shrink-0" style={{ height: 160 }}>
        <img
          src={project.screenshot}
          alt={project.title}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-px" style={{ backgroundColor: `${accent}80` }} />
      </div>
    );
  }

  const key = project.company ?? "";
  const [from, to] = THUMB_GRADIENTS[key] ?? ["#0c0c0c", "#181818"];
  const type = project.types[0];

  return (
    <div className="relative w-full h-28 overflow-hidden flex-shrink-0"
      style={{ background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)` }}>
      <div className="absolute inset-0"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }} />
      <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full blur-2xl opacity-30"
        style={{ backgroundColor: accent }} />
      <div className="absolute bottom-3 left-4 flex items-center gap-1.5">
        <div className="w-px h-3 rounded-full opacity-70" style={{ backgroundColor: accent }} />
        <span className="font-mono text-[9px] tracking-[0.14em] uppercase opacity-60"
          style={{ color: accent }}>{type}</span>
      </div>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ backgroundColor: `${accent}60` }} />
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const accent = accentFor(project);
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.35 }}>
      <Link href={`/project/${project.id}`} data-testid={`project-card-${project.id}`}
        className="group flex flex-col h-full bg-card border border-border/50 rounded-xl overflow-hidden hover:shadow-md hover:border-border transition-all duration-200 no-underline text-foreground block">
        {/* Mock thumbnail */}
        <ProjectThumbnail project={project} accent={accent} />

        <div className="p-5 flex flex-col gap-3 flex-1">
          {/* Header */}
          <div className="flex justify-between items-start gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1.5">
                {project.company && (
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.15em]"
                    style={{ color: accent }}>{project.company}</span>
                )}
                <span className="text-muted-foreground font-mono text-[9px]">{project.year}</span>
              </div>
              <h3 className="font-display text-sm font-bold leading-snug group-hover:text-primary transition-colors">
                {project.title}
              </h3>
            </div>
            {project.outcome && (
              <span className="flex-shrink-0 px-2 py-0.5 text-[9px] font-mono font-bold rounded border"
                style={{ color: accent, borderColor: `${accent}40`, backgroundColor: `${accent}0e` }}>
                {project.outcome}
              </span>
            )}
          </div>

          {/* Tagline */}
          <p className="text-muted-foreground text-xs leading-relaxed flex-1">{project.tagline}</p>

          {/* Footer */}
          <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-border/40">
            {project.types.slice(0, 2).map((t) => (
              <span key={t} className="px-1.5 py-0.5 text-[9px] font-mono text-muted-foreground border border-border/50 rounded">
                {t}
              </span>
            ))}
            {project.types.length > 2 && (
              <span className="text-[9px] font-mono text-muted-foreground">+{project.types.length - 2}</span>
            )}
            <span className="ml-auto flex items-center gap-0.5 text-[9px] font-mono text-muted-foreground/0 group-hover:text-muted-foreground transition-colors">
              View <ArrowRight className="w-2.5 h-2.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/* ── Experience ─────────────────────────────────────── */
function TimelineSection() {
  const jobs = [
    {
      role: "Director of E-commerce & Frontend Strategy",
      company: "CartStars",
      url: "cartstars.com",
      date: "03/2025 – Present",
      location: "Los Angeles, CA",
      color: COMPANY_COLORS.CartStars,
      wins: ["+25% mobile conversion via headless Shopify Plus + React storefront", "−40% GTM time with modular Webflow CMS system", "90+ Lighthouse score across all product collections"],
      stack: ["Shopify", "Webflow", "React", "Tailwind CSS", "GA4"],
    },
    {
      role: "Head of Brand & Product Design",
      company: "ManiMe",
      url: "manime.co",
      date: "02/2020 – 02/2025",
      location: "Santa Monica, CA",
      color: COMPANY_COLORS.ManiMe,
      wins: ["+15% AOV from full D2C platform redesign", "100k+ MAU on 3D nail customization tool", "−60% design-to-dev handoff time via unified design system"],
      stack: ["Shopify Liquid", "Figma", "Adobe CC", "Klaviyo", "JavaScript"],
    },
    {
      role: "Senior Product & Visual Designer",
      company: "Bold.co",
      date: "02/2019 – 02/2020",
      location: "Bogotá, Colombia",
      color: COMPANY_COLORS["Bold.co"],
      wins: ["+28% organic sign-ups via fintech marketing site", "Interactive data visualizations improving product comprehension"],
      stack: ["WordPress", "PHP", "JavaScript", "Sketch"],
    },
    {
      role: "Digital Design Lead",
      company: "BRUJITA",
      url: "brujita.co",
      date: "11/2016 – 03/2019",
      location: "Bogotá, Colombia",
      color: COMPANY_COLORS.BRUJITA,
      wins: ["15+ client digital transformations, 96% satisfaction rate", "Average project delivery reduced from 6 weeks to 3.5 weeks"],
      stack: ["Webflow", "Wix", "Squarespace", "jQuery", "Adobe CC"],
    },
    {
      role: "Visual Designer",
      company: "Mirona",
      date: "06/2014 – 11/2016",
      location: "Bogotá, Colombia",
      color: COMPANY_COLORS.Mirona,
      wins: ["Brand identity systems for multi-platform campaigns", "CMS portal design improving content team efficiency"],
      stack: ["Adobe Suite", "HTML/CSS", "Contentful"],
    },
  ];

  return (
    <section id="experience" className="py-24 md:py-32 px-6 bg-secondary/25 border-t border-border/40">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.45 }}
          className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-4 h-px bg-primary" />
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-primary">Experience</span>
          </div>
          <h2 className="font-display text-xl md:text-2xl font-bold">12 Years of Craft</h2>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute left-[160px] top-0 bottom-0 w-px bg-border/50" />

          <div className="space-y-14">
            {jobs.map((job, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5 }}
                className="flex flex-col md:flex-row gap-5 md:gap-10">

                {/* Date/location col */}
                <div className="md:w-[160px] flex-shrink-0 relative">
                  <div className="hidden md:block absolute right-[-1.45rem] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-background"
                    style={{ backgroundColor: job.color }} />
                  <p className="font-mono text-[10px] font-bold mb-0.5" style={{ color: job.color }}>{job.date}</p>
                  <p className="text-muted-foreground font-mono text-[10px]">{job.location}</p>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="mb-1">
                    <span className="font-display text-base font-bold">{job.company}</span>
                    {job.url && <span className="text-muted-foreground font-mono text-[10px] ml-2">{job.url}</span>}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{job.role}</p>

                  <ul className="space-y-2 mb-4">
                    {job.wins.map((w, j) => (
                      <li key={j} className="flex gap-2 text-sm text-muted-foreground leading-relaxed">
                        <span className="mt-2 w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: job.color }} />
                        {w}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {job.stack.map((t) => (
                      <span key={t} className="px-2.5 py-1 bg-secondary text-muted-foreground font-mono text-[10px] rounded-full border border-border/40">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Footer ─────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-border/50 bg-secondary/15">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
        <span className="font-display font-bold text-sm">Esteban Restrepo Tabares</span>
        <span className="text-muted-foreground font-mono text-[10px] uppercase tracking-[0.2em]">UI/UX · Brand · No-Code</span>
        <span className="text-muted-foreground font-mono text-[10px] uppercase tracking-[0.2em]">Los Angeles, CA</span>
      </div>
    </footer>
  );
}
