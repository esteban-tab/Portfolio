import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowDown, Terminal, Layout, Palette, CheckCircle2, Server, ExternalLink, Filter } from "lucide-react";
import { useRef, useState } from "react";

/* ─── Data ─────────────────────────────────────────────── */

const MAIN_PROJECTS = [
  {
    title: "Headless Shopify + React Storefront",
    company: "CartStars",
    year: "2025",
    description: "Architected a headless e-commerce storefront using Shopify Plus and React with server-side rendering, increasing mobile conversion by 25% and cutting page load time in half.",
    stack: ["React", "Shopify Plus", "Tailwind CSS", "JavaScript", "GA4"],
    outcome: "+25% mobile conversion",
  },
  {
    title: "Webflow Marketing Engine",
    company: "CartStars",
    year: "2025",
    description: "Developed a modular Webflow CMS architecture that allowed the marketing team to ship landing pages autonomously, reducing go-to-market time by 40%.",
    stack: ["Webflow", "JavaScript", "CSS", "GA4"],
    outcome: "−40% GTM time",
  },
  {
    title: "Core Web Vitals Performance Overhaul",
    company: "CartStars",
    year: "2025",
    description: "Audited and optimized site-wide performance across all product collection pages, achieving 90+ Lighthouse score by refactoring asset delivery and lazy-loading strategies.",
    stack: ["React", "JavaScript", "HTML/CSS", "GA4"],
    outcome: "90+ Lighthouse score",
  },
  {
    title: "D2C Platform UI/UX Redesign",
    company: "ManiMe",
    year: "2024",
    description: "Led end-to-end UI/UX redesign of the direct-to-consumer Shopify storefront from research through implementation, resulting in a 15% lift in average order value.",
    stack: ["Figma", "Shopify (Liquid)", "JavaScript", "HTML/CSS"],
    outcome: "+15% AOV",
  },
  {
    title: "3D Nail Customization Tool",
    company: "ManiMe",
    year: "2023",
    description: "Engineered Shopify Liquid templates and JavaScript snippets to power a real-time 3D product customizer, enabling customers to visualize personalized nail designs before purchase.",
    stack: ["Shopify (Liquid)", "JavaScript", "HTML/CSS", "Figma"],
    outcome: "100k+ MAU",
  },
  {
    title: "Figma-to-Code Design System",
    company: "ManiMe",
    year: "2022",
    description: "Standardized the company's design language by bridging Figma components with reusable Shopify and frontend code, cutting design-to-dev handoff time by 60%.",
    stack: ["Figma", "JavaScript", "HTML/CSS", "Adobe CC", "Klaviyo"],
    outcome: "−60% handoff time",
  },
  {
    title: "Klaviyo Email & SMS Flows",
    company: "ManiMe",
    year: "2021",
    description: "Designed and coded pixel-perfect email and SMS automation flows in Klaviyo, contributing to a significant increase in lifecycle revenue from repeat customers.",
    stack: ["Klaviyo", "HTML/CSS", "JavaScript", "Figma"],
    outcome: "Increased LTV",
  },
  {
    title: "Fintech Marketing Website",
    company: "Bold.co",
    year: "2019",
    description: "Designed and built a fully responsive fintech marketing site in WordPress with custom PHP templates, integrated animations, and GA tracking for performance marketing.",
    stack: ["WordPress", "PHP", "JavaScript", "CSS3", "MySQL"],
    outcome: "Responsive + accessible",
  },
  {
    title: "Interactive Financial Data Visualizations",
    company: "Bold.co",
    year: "2019",
    description: "Implemented interactive charts and infographics using JavaScript to translate complex fintech product features into intuitive, digestible UI for non-technical users.",
    stack: ["JavaScript", "CSS3", "Sketch", "PHP"],
    outcome: "Improved clarity",
  },
  {
    title: "Digital Transformation Campaigns",
    company: "BRUJITA",
    year: "2018",
    description: "Spearheaded digital transformation projects for diverse Colombian clients using Wix and Squarespace, delivering rapid-turnaround responsive sites for SMEs across retail, hospitality, and services.",
    stack: ["Wix", "Squarespace", "HTML5", "jQuery", "Adobe CC"],
    outcome: "15+ clients",
  },
  {
    title: "Custom High-Traffic Blog Themes",
    company: "BRUJITA",
    year: "2017",
    description: "Developed custom frontend themes for high-traffic news and lifestyle blogs, focusing on semantic HTML, accessibility standards, and performance across devices.",
    stack: ["jQuery", "HTML5", "CSS3", "Adobe CC"],
    outcome: "Accessible & semantic",
  },
  {
    title: "Brand Visual Identity System",
    company: "Mirona",
    year: "2016",
    description: "Created comprehensive visual identities and multi-platform digital asset libraries for cross-platform marketing campaigns covering social, web, and print.",
    stack: ["Adobe CC", "HTML/CSS", "Figma"],
    outcome: "Brand cohesion",
  },
  {
    title: "Internal CMS Portals",
    company: "Mirona",
    year: "2015",
    description: "Designed and maintained internal editorial portals in Contentful, improving content management efficiency and publishing workflows for the creative team.",
    stack: ["Contentful", "HTML/CSS", "Adobe CC"],
    outcome: "Improved CMS efficiency",
  },
];

const SIDE_PROJECTS = [
  {
    title: "WordPress Multisite for Education Platform",
    year: "2024",
    description: "Set up a WordPress Multisite network on a Linux Ubuntu server with Nginx, PHP-FPM, and MySQL for a multi-campus online education platform with 2k+ users.",
    stack: ["WordPress", "PHP", "MySQL", "Linux", "Nginx"],
  },
  {
    title: "Custom WooCommerce Plugin — Booking",
    year: "2024",
    description: "Built a bespoke WooCommerce plugin for appointment booking with custom PHP classes, admin panels, and email notification hooks.",
    stack: ["WooCommerce", "PHP", "JavaScript", "MySQL", "WordPress"],
  },
  {
    title: "Linux Server Hardening & Deployment",
    year: "2024",
    description: "Configured and hardened a production Ubuntu VPS — SSH key auth, UFW firewall, Fail2Ban, Nginx reverse proxy, Let's Encrypt SSL, and automated backups.",
    stack: ["Linux", "Nginx", "PHP", "MySQL", "Bash"],
  },
  {
    title: "Headless WordPress + React Blog",
    year: "2023",
    description: "Built a headless CMS setup with WordPress REST API as backend and a custom React frontend with ISR, achieving fast load times and clean editorial UX.",
    stack: ["WordPress", "PHP", "React", "JavaScript", "MySQL"],
  },
  {
    title: "React Component Library",
    year: "2023",
    description: "Published a reusable UI component library in React with TypeScript and Storybook documentation, designed to integrate with Tailwind-based design systems.",
    stack: ["React", "TypeScript", "Tailwind CSS", "JavaScript"],
  },
  {
    title: "Brand Identity — Coffee Roaster",
    year: "2023",
    description: "Full brand identity: logo design, typography system, color palette, packaging mockups, and brand guidelines for an artisan LA coffee brand.",
    stack: ["Figma", "Adobe Illustrator", "Adobe CC"],
  },
  {
    title: "WooCommerce Fashion Store",
    year: "2023",
    description: "Built a full WooCommerce store with custom PHP theme, variable products, Stripe payments, inventory management, and server-side performance tuning on Linux.",
    stack: ["WooCommerce", "WordPress", "PHP", "Linux", "MySQL"],
  },
  {
    title: "Shopify Storefront for Artisan Brand",
    year: "2022",
    description: "Designed and developed a full custom Shopify theme from scratch using Liquid, with custom sections, metafields, and performance-first asset delivery.",
    stack: ["Shopify (Liquid)", "JavaScript", "CSS3", "Figma"],
  },
  {
    title: "Webflow Agency Portfolio Template",
    year: "2022",
    description: "Created a premium Webflow portfolio template for creative agencies, featuring CMS-driven case studies, animations, and a Webflow Marketplace launch.",
    stack: ["Webflow", "JavaScript", "CSS", "Figma"],
  },
  {
    title: "SaaS Marketing Landing Page",
    year: "2022",
    description: "Designed and built a high-conversion SaaS marketing page in Webflow with A/B-testable sections, embedded demos, and GA4 event tracking.",
    stack: ["Webflow", "JavaScript", "GA4", "Figma"],
  },
  {
    title: "Nginx Load Balancer & PHP App Server",
    year: "2022",
    description: "Designed a multi-server Linux setup with Nginx as a load balancer fronting two PHP-FPM app servers and a MySQL primary/replica cluster.",
    stack: ["Linux", "Nginx", "PHP", "MySQL", "Bash"],
  },
  {
    title: "Logo Design System for Tech Startup",
    year: "2022",
    description: "Developed a modular logo design system with primary, horizontal, icon-only, and monochrome variants, exported across print and digital specs.",
    stack: ["Figma", "Adobe Illustrator", "Adobe CC"],
  },
  {
    title: "WordPress Blog — Custom Theme",
    year: "2021",
    description: "Developed a fully custom WordPress theme from scratch using PHP, custom post types, ACF fields, and a hand-coded front-end with optimized asset loading.",
    stack: ["WordPress", "PHP", "MySQL", "JavaScript", "HTML/CSS"],
  },
  {
    title: "Local Restaurant Website + Online Ordering",
    year: "2021",
    description: "Built a WordPress + WooCommerce site for a Los Angeles restaurant with custom ordering flows, delivery zones, and Stripe integration.",
    stack: ["WordPress", "WooCommerce", "PHP", "JavaScript", "MySQL"],
  },
  {
    title: "Social Media Design System",
    year: "2021",
    description: "Designed a full social media template system across Instagram, Twitter, and LinkedIn for a lifestyle brand — 80+ templates with consistent visual language.",
    stack: ["Figma", "Adobe CC"],
  },
  {
    title: "Wix E-commerce for Beauty Salon",
    year: "2020",
    description: "Built a Wix eCommerce site with online booking, product store, and loyalty program integrations for a high-end Los Angeles beauty salon.",
    stack: ["Wix", "JavaScript", "CSS"],
  },
  {
    title: "Squarespace Portfolio for Photographer",
    year: "2020",
    description: "Designed and customized a Squarespace portfolio site with CSS/JS injection to override default styles, resulting in a unique editorial gallery layout.",
    stack: ["Squarespace", "CSS", "JavaScript"],
  },
  {
    title: "Figma Plugin — Design Token Exporter",
    year: "2020",
    description: "Built a Figma Plugin in JavaScript that extracts design tokens (colors, spacing, typography) from a Figma file and exports them to CSS custom properties.",
    stack: ["JavaScript", "Figma", "HTML/CSS"],
  },
  {
    title: "Brand Rebrand — Wellness Startup",
    year: "2019",
    description: "Complete rebrand from strategy through execution: positioning, logo design, color system, typography, and brand guidelines for a wellness SaaS startup.",
    stack: ["Figma", "Adobe CC", "Adobe Illustrator"],
  },
  {
    title: "WordPress Membership Site",
    year: "2019",
    description: "Built a gated membership site using WordPress and MemberPress plugin with custom PHP hooks, tiered access control, and a branded member dashboard.",
    stack: ["WordPress", "PHP", "JavaScript", "MySQL", "CSS3"],
  },
  {
    title: "Contentful-Powered Corporate Site",
    year: "2018",
    description: "Developed a corporate website with Contentful as a headless CMS, custom HTML/CSS front-end, and scripted content migration from a legacy CMS.",
    stack: ["Contentful", "HTML/CSS", "JavaScript"],
  },
  {
    title: "jQuery Interactive Infographic",
    year: "2017",
    description: "Built an award-winning interactive infographic for a nonprofit campaign using jQuery and SVG, animating data points to tell a social impact story.",
    stack: ["jQuery", "JavaScript", "HTML5", "Adobe CC"],
  },
];

/* ─── Helpers ───────────────────────────────────────────── */

const ALL_MAIN_STACKS = Array.from(
  new Set(MAIN_PROJECTS.flatMap((p) => p.stack))
).sort();

const ALL_SIDE_STACKS = Array.from(
  new Set(SIDE_PROJECTS.flatMap((p) => p.stack))
).sort();

/* ─── Page ──────────────────────────────────────────────── */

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
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-6 mix-blend-difference"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center text-white">
        <div className="font-display font-bold text-xl tracking-tight">ER.</div>
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#skills" className="hover:text-primary transition-colors">Stack</a>
          <a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a>
          <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
        </div>
      </div>
    </motion.nav>
  );
}

/* ─── Hero ──────────────────────────────────────────────── */

function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100dvh] flex items-center justify-center pt-20 px-6 overflow-hidden">
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <img
          src="/abstract-hero.png"
          alt=""
          className="w-full h-full object-cover opacity-40 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      </motion.div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-start">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-primary font-mono text-sm md:text-base tracking-widest uppercase mb-6 flex items-center gap-3">
            <span className="w-8 h-px bg-primary inline-block" />
            Los Angeles, CA · 12 Yrs Experience
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-6xl md:text-8xl lg:text-[10rem] leading-[0.9] font-bold tracking-tighter mb-8"
        >
          Esteban<br />Restrepo<br />Tabares
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col md:flex-row gap-6 md:items-center w-full max-w-3xl"
        >
          <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
            UI/UX & Brand Designer · No-Code Expert · React Developer
          </p>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-12 left-6 md:left-auto flex items-center gap-3 text-sm font-mono tracking-widest uppercase hover:text-primary transition-colors"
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
            I am a rare breed: a designer who grew up to speak fluent frontend code. For the past 12 years, I've bridged the gap between visual aesthetic and technical execution — from brand identity to server configuration.
          </p>
          <p>
            I believe great design doesn't stop at a Figma file. The true craft is in the implementation — the micro-interactions, the performance, the pixel-perfect precision of a living application. I approach every project with the eye of a creative director and the rigor of a senior engineer, including spinning up and hardening the Linux servers that power the products I build.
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
      skills: ["Figma", "Adobe CC", "Adobe Illustrator", "Sketch", "UI/UX Design", "Design Systems", "Brand Identity", "Logo Design", "Prototyping"],
    },
    {
      title: "Frontend Engineering",
      icon: <Terminal className="w-6 h-6 mb-4 text-primary" />,
      skills: ["React", "TypeScript", "JavaScript", "HTML5/CSS3", "Tailwind CSS", "jQuery", "Shopify Liquid", "PHP"],
    },
    {
      title: "No-Code & E-commerce",
      icon: <Layout className="w-6 h-6 mb-4 text-primary" />,
      skills: ["Shopify Plus", "Webflow", "WordPress", "WooCommerce", "Wix", "Squarespace", "Contentful", "Klaviyo"],
    },
    {
      title: "Systems & Infrastructure",
      icon: <Server className="w-6 h-6 mb-4 text-primary" />,
      skills: ["Linux (Ubuntu/Debian)", "Nginx", "MySQL", "PHP-FPM", "Bash Scripting", "SSH & Security", "Let's Encrypt SSL", "Server Hardening"],
    },
    {
      title: "Analytics & Growth",
      icon: <Terminal className="w-6 h-6 mb-4 text-primary" />,
      skills: ["GA4", "Core Web Vitals", "Conversion Optimization", "A/B Testing", "Lighthouse", "GTM"],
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
          <p className="text-muted-foreground text-lg">The tools I use to bring ideas to life — from Figma to Linux.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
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
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const isMain = tab === "main";
  const projects = isMain ? MAIN_PROJECTS : SIDE_PROJECTS;
  const allStacks = isMain ? ALL_MAIN_STACKS : ALL_SIDE_STACKS;

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.stack.includes(activeFilter));

  function switchTab(t: "main" | "side") {
    setTab(t);
    setActiveFilter("All");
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
            {MAIN_PROJECTS.length + SIDE_PROJECTS.length}+ projects spanning design, frontend, no-code, and systems.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-10">
          <button
            data-testid="tab-main"
            onClick={() => switchTab("main")}
            className={`px-6 py-3 rounded-full font-mono text-sm font-medium transition-all duration-300 ${
              isMain
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            Main Projects
            <span className="ml-2 opacity-60">({MAIN_PROJECTS.length})</span>
          </button>
          <button
            data-testid="tab-side"
            onClick={() => switchTab("side")}
            className={`px-6 py-3 rounded-full font-mono text-sm font-medium transition-all duration-300 ${
              !isMain
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            Side Projects
            <span className="ml-2 opacity-60">({SIDE_PROJECTS.length})</span>
          </button>
        </div>

        {/* Filter bar */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground font-mono text-xs uppercase tracking-widest">Filter by stack</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", ...allStacks].map((stack) => (
              <button
                key={stack}
                data-testid={`filter-${stack}`}
                onClick={() => setActiveFilter(stack)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 border ${
                  activeFilter === stack
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {stack}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab + activeFilter}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} isMain={isMain} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-24 text-muted-foreground font-mono text-sm">
            No projects match this filter.
          </div>
        )}
      </div>
    </section>
  );
}

type MainProject = typeof MAIN_PROJECTS[0];
type SideProject = typeof SIDE_PROJECTS[0];

function ProjectCard({
  project,
  index,
  isMain,
}: {
  project: MainProject | SideProject;
  index: number;
  isMain: boolean;
}) {
  const mainProj = project as MainProject;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.5 }}
      className="group relative bg-card border border-border/50 rounded-2xl p-7 flex flex-col gap-5 hover:border-primary/40 transition-all duration-300 hover:shadow-[0_0_40px_-12px_hsl(144,100%,50%,0.3)]"
    >
      {/* Header */}
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            {isMain && mainProj.company && (
              <span className="text-primary font-mono text-xs font-bold uppercase tracking-widest">
                {mainProj.company}
              </span>
            )}
            <span className="text-muted-foreground font-mono text-xs">
              {project.year}
            </span>
          </div>
          <h3 className="font-display text-lg font-bold leading-snug group-hover:text-primary transition-colors">
            {project.title}
          </h3>
        </div>
        {isMain && mainProj.outcome && (
          <div className="flex-shrink-0 px-3 py-1 bg-primary/10 border border-primary/20 rounded-lg">
            <span className="text-primary font-mono text-xs font-bold whitespace-nowrap">
              {mainProj.outcome}
            </span>
          </div>
        )}
      </div>

      {/* Description */}
      <p className="text-muted-foreground text-sm leading-relaxed flex-1">
        {project.description}
      </p>

      {/* Stack */}
      <div className="flex flex-wrap gap-2 pt-2 border-t border-border/50">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 bg-secondary text-secondary-foreground text-xs font-mono rounded-md"
          >
            {tech}
          </span>
        ))}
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
        "Designed and deployed a responsive fintech marketing site using WordPress and custom CSS/JS integrations",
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
