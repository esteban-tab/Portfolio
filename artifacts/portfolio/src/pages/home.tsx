import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Terminal, Layout, Palette, CheckCircle2, Server, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { MAIN_PROJECTS, SIDE_PROJECTS, ALL_TYPES } from "@/data/projects";
import { useTheme } from "@/components/theme-provider";

const SUN = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4" /><line x1="12" y1="2" x2="12" y2="6" /><line x1="12" y1="18" x2="12" y2="22" />
    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" /><line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
    <line x1="2" y1="12" x2="6" y2="12" /><line x1="18" y1="12" x2="22" y2="12" />
    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" /><line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
  </svg>
);
const MOON = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const PREVIEW_COUNT = 6;

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary selection:text-primary-foreground">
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

/* ─── Navbar ────────────────────────────────────────────── */
function Navbar() {
  const { theme, toggle } = useTheme();
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-5 border-b border-transparent backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="font-display font-bold text-xl tracking-tight text-foreground">ER.</div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
            {["About", "Stack", "Portfolio", "Experience"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          <button
            data-testid="theme-toggle"
            onClick={toggle}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
          >
            {theme === "dark" ? <SUN /> : <MOON />}
          </button>
        </div>
      </div>
    </nav>
  );
}

/* ─── Hero ──────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="relative h-[100dvh] flex items-center justify-center pt-20 px-6 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/abstract-hero.png"
          alt=""
          className="w-full h-full object-cover opacity-40 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-start">
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-primary font-mono text-sm md:text-base tracking-widest uppercase mb-6 flex items-center gap-3"
        >
          <span className="w-8 h-px bg-primary inline-block" />
          Los Angeles, CA · 12 Yrs Experience
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-6xl md:text-8xl lg:text-[10rem] leading-[0.9] font-bold tracking-tighter mb-8"
        >
          Esteban<br />Restrepo<br />Tabares
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed max-w-3xl"
        >
          UI/UX & Brand Designer · No-Code Expert · React Developer
        </motion.p>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-12 left-6 md:left-auto flex items-center gap-3 text-sm font-mono tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
        >
          Scroll <ArrowDown className="w-4 h-4 animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}

/* ─── About ─────────────────────────────────────────────── */
function AboutSection() {
  return (
    <section id="about" className="py-32 px-6 relative bg-background">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            The Concept,<br />The Craft,<br />The Code.
          </h2>
          <div className="w-12 h-1 bg-primary mb-8" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-7 space-y-8 text-lg text-muted-foreground"
        >
          <p>
            I am a rare breed: a designer who grew up to speak fluent frontend code. For the past 12 years, I've bridged the gap between visual aesthetic and technical execution — from brand identity to Linux server configuration.
          </p>
          <p>
            I believe great design doesn't stop at a Figma file. The true craft is in the implementation — the micro-interactions, the performance, the pixel-perfect precision of a living application. I approach every project with the eye of a creative director and the rigor of a senior engineer.
          </p>
          <p className="text-foreground font-medium">
            No templates. No compromises. Just deliberate, cinematic digital experiences from concept to deployment.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Skills ────────────────────────────────────────────── */
function SkillsSection() {
  const skillCategories = [
    {
      title: "Design & UX",
      icon: <Palette className="w-6 h-6 mb-4 text-primary" />,
      skills: ["Figma", "Adobe CC", "Adobe Illustrator", "Sketch", "UI/UX Design", "Product Design", "Design Systems", "Brand Identity", "Logo Design", "Prototyping"],
    },
    {
      title: "Frontend & Backend Dev",
      icon: <Terminal className="w-6 h-6 mb-4 text-primary" />,
      skills: ["React", "TypeScript", "JavaScript", "PHP", "HTML5/CSS3", "Tailwind CSS", "jQuery", "Shopify Liquid", "Linux System Admin", "Nginx", "MySQL", "Bash Scripting"],
    },
    {
      title: "No-Code & E-commerce",
      icon: <Layout className="w-6 h-6 mb-4 text-primary" />,
      skills: ["Shopify Plus", "Webflow", "WordPress", "WooCommerce", "Wix", "Squarespace", "Contentful", "Klaviyo"],
    },
    {
      title: "Analytics & Growth",
      icon: <Server className="w-6 h-6 mb-4 text-primary" />,
      skills: ["GA4", "Core Web Vitals", "Conversion Optimization", "A/B Testing", "Lighthouse", "GTM", "Hotjar", "Maze"],
    },
  ];

  return (
    <section id="skills" className="py-32 px-6 bg-secondary/30 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-4">Skill Stack</h2>
          <p className="text-muted-foreground text-lg">From Figma to Linux — the full stack.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-card border border-border/50 p-8 rounded-2xl hover:border-primary/50 transition-colors group"
            >
              {cat.icon}
              <h3 className="font-display text-lg font-semibold mb-6">{cat.title}</h3>
              <ul className="space-y-3">
                {cat.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-muted-foreground group-hover:text-foreground transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-primary/50 flex-shrink-0" />
                    <span className="font-mono text-sm">{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Portfolio ─────────────────────────────────────────── */
function PortfolioSection() {
  const [tab, setTab] = useState<"main" | "side">("main");
  const [activeType, setActiveType] = useState("All");
  const [expanded, setExpanded] = useState(false);

  const isMain = tab === "main";
  const projects = isMain ? MAIN_PROJECTS : SIDE_PROJECTS;

  const filtered =
    activeType === "All"
      ? projects
      : projects.filter((p) => p.types.includes(activeType));

  const displayed = expanded ? filtered : filtered.slice(0, PREVIEW_COUNT);
  const hasMore = filtered.length > PREVIEW_COUNT;

  function switchTab(t: "main" | "side") {
    setTab(t);
    setActiveType("All");
    setExpanded(false);
  }

  return (
    <section id="portfolio" className="py-32 px-6 bg-background relative">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-4">Portfolio</h2>
          <p className="text-muted-foreground text-lg">
            {MAIN_PROJECTS.length + SIDE_PROJECTS.length}+ projects across design, development, and everything in between.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-10">
          {(["main", "side"] as const).map((t) => (
            <button
              key={t}
              data-testid={`tab-${t}`}
              onClick={() => switchTab(t)}
              className={`px-6 py-3 rounded-full font-mono text-sm font-medium transition-all duration-300 ${
                tab === t
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {t === "main" ? "Main Projects" : "Side Projects"}
              <span className="ml-2 opacity-60">
                ({(t === "main" ? MAIN_PROJECTS : SIDE_PROJECTS).length})
              </span>
            </button>
          ))}
        </div>

        {/* Type filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {ALL_TYPES.map((type) => (
            <button
              key={type}
              data-testid={`filter-${type}`}
              onClick={() => { setActiveType(type); setExpanded(false); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 border ${
                activeType === type
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab + activeType + String(expanded)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
          >
            {displayed.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-24 text-muted-foreground font-mono text-sm">
            No projects match this filter.
          </div>
        )}

        {/* Expand / Collapse */}
        {hasMore && (
          <div className="flex justify-center mt-10">
            <button
              data-testid="expand-toggle"
              onClick={() => setExpanded((e) => !e)}
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm font-mono text-muted-foreground hover:border-primary hover:text-primary transition-all"
            >
              {expanded ? (
                <>Show less <ChevronUp className="w-4 h-4" /></>
              ) : (
                <>Show all {filtered.length} projects <ChevronDown className="w-4 h-4" /></>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

import type { Project } from "@/data/projects";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [, setLocation] = useLocation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      onClick={() => setLocation(`/project/${project.id}`)}
      data-testid={`project-card-${project.id}`}
      className="group relative bg-card border border-border/50 rounded-2xl p-7 flex flex-col gap-5 hover:border-primary/40 transition-all duration-300 cursor-pointer hover:shadow-[0_0_40px_-12px_hsl(144,100%,50%,0.2)] hover:-translate-y-0.5"
    >
      {/* Header */}
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            {project.company && (
              <span className="text-primary font-mono text-xs font-bold uppercase tracking-widest">
                {project.company}
              </span>
            )}
            <span className="text-muted-foreground font-mono text-xs">{project.year}</span>
          </div>
          <h3 className="font-display text-lg font-bold leading-snug group-hover:text-primary transition-colors">
            {project.title}
          </h3>
        </div>
        {project.outcome && (
          <div className="flex-shrink-0 px-2.5 py-1 bg-primary/10 border border-primary/20 rounded-lg">
            <span className="text-primary font-mono text-xs font-bold whitespace-nowrap">
              {project.outcome}
            </span>
          </div>
        )}
      </div>

      {/* Types */}
      <div className="flex flex-wrap gap-1.5">
        {project.types.map((t) => (
          <span key={t} className="px-2 py-0.5 text-xs font-mono text-muted-foreground border border-border/60 rounded-md">
            {t}
          </span>
        ))}
      </div>

      {/* Tagline */}
      <p className="text-muted-foreground text-sm leading-relaxed flex-1">{project.tagline}</p>

      {/* Stack */}
      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/50">
        {project.stack.slice(0, 5).map((tech) => (
          <span key={tech} className="px-2.5 py-1 bg-secondary text-secondary-foreground text-xs font-mono rounded-md">
            {tech}
          </span>
        ))}
        {project.stack.length > 5 && (
          <span className="px-2.5 py-1 text-xs font-mono text-muted-foreground rounded-md">
            +{project.stack.length - 5}
          </span>
        )}
      </div>

      {/* "View details" hint */}
      <div className="absolute bottom-5 right-6 text-xs font-mono text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
        View details →
      </div>
    </motion.div>
  );
}

/* ─── Timeline ──────────────────────────────────────────── */
function TimelineSection() {
  const jobs = [
    {
      role: "Director of E-commerce & Frontend Strategy",
      company: "CartStars",
      url: "growarber.com / cartstars.com",
      date: "03/2025 – Present",
      location: "Los Angeles, CA",
      achievements: [
        "Architected a headless e-commerce storefront using Shopify Plus and React, increasing mobile conversion by 25%",
        "Developed custom Webflow modules to streamline marketing landing page deployment, reducing GTM time by 40%",
        "Optimized site performance and Core Web Vitals, achieving 90+ Lighthouse score across all product collections",
        "Lead cross-functional design-to-dev handoffs, ensuring pixel-perfect execution of complex brand interactions",
      ],
      stack: ["Shopify", "Webflow", "React", "Tailwind CSS", "JavaScript", "GA4"],
    },
    {
      role: "Head of Brand & Product Design",
      company: "ManiMe",
      url: "manime.co",
      date: "02/2020 – 02/2025",
      location: "Santa Monica, CA",
      achievements: [
        "Directed end-to-end UI/UX redesign of D2C platform, resulting in 15% lift in average order value (AOV)",
        "Engineered custom Shopify Liquid templates and JavaScript snippets to enhance 3D product customization tools",
        "Standardized the company's Design System, bridging Figma assets with reusable frontend components for scale",
        "Scaled digital storefront to handle 100k+ monthly active users through optimized asset delivery and clean code",
      ],
      stack: ["Shopify (Liquid)", "JavaScript", "Figma", "Adobe CC", "HTML5/CSS3", "Klaviyo"],
    },
    {
      role: "Senior Product & Visual Designer",
      company: "Bold.co",
      date: "02/2019 – 02/2020",
      location: "Bogotá, Colombia",
      achievements: [
        "Designed and deployed a responsive fintech marketing site using WordPress, PHP, and custom CSS/JS integrations",
        "Implemented interactive data visualizations to simplify complex financial product features for end-users",
      ],
      stack: ["WordPress", "PHP", "MySQL", "JavaScript", "CSS3", "Sketch"],
    },
    {
      role: "Digital Design Lead",
      company: "BRUJITA",
      url: "brujita.co",
      date: "11/2016 – 03/2019",
      location: "Bogotá, Colombia",
      achievements: [
        "Spearheaded digital transformation projects for diverse clients, utilizing Wix and Squarespace for rapid prototyping",
        "Developed custom frontend themes for high-traffic blogs, focusing on accessibility and semantic HTML",
      ],
      stack: ["Wix", "Squarespace", "jQuery", "HTML5", "Adobe CC"],
    },
    {
      role: "Visual Designer",
      company: "Mirona",
      date: "06/2014 – 11/2016",
      location: "Bogotá, Colombia",
      achievements: [
        "Created visual identities and digital assets for cross-platform marketing campaigns and social media",
        "Designed and maintained internal CMS portals, improving content management efficiency for the creative team",
      ],
      stack: ["Adobe Suite", "HTML/CSS", "Contentful"],
    },
  ];

  return (
    <section id="experience" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <img src="/tech-bg.png" alt="" className="w-full h-full object-cover mix-blend-screen" />
        <div className="absolute inset-0 bg-background/80" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-4">Experience</h2>
          <p className="text-muted-foreground text-lg">A timeline of craft and code.</p>
        </motion.div>

        <div className="space-y-24">
          {jobs.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="hidden md:block absolute left-[30%] top-0 bottom-[-6rem] w-px bg-border" />

              <div className="flex flex-col md:flex-row gap-8 md:gap-16">
                <div className="md:w-[30%] flex-shrink-0 relative">
                  <div className="hidden md:block absolute right-[-2.05rem] top-2 w-3 h-3 rounded-full bg-primary ring-4 ring-background" />
                  <div className="text-primary font-mono text-sm font-bold mb-2">{job.date}</div>
                  <div className="text-muted-foreground text-sm mb-4">{job.location}</div>
                  <h3 className="font-display text-2xl font-bold text-foreground">{job.company}</h3>
                  {job.url && <div className="text-xs text-muted-foreground mt-1">{job.url}</div>}
                </div>

                <div className="md:w-[70%]">
                  <h4 className="text-xl md:text-2xl font-semibold mb-6 text-foreground/90">{job.role}</h4>
                  <ul className="space-y-4 mb-8">
                    {job.achievements.map((acc, j) => (
                      <li key={j} className="text-muted-foreground leading-relaxed flex gap-3">
                        <span className="text-primary mt-1.5">•</span>
                        <span>{acc}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {job.stack.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-mono rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border bg-card">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="font-display font-bold text-xl tracking-tight">Esteban Restrepo Tabares</div>
        <div className="text-muted-foreground font-mono text-sm uppercase tracking-widest">
          Los Angeles, CA
        </div>
      </div>
    </footer>
  );
}
