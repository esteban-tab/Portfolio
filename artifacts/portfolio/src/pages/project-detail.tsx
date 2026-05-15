import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Building2, Layers, ExternalLink } from "lucide-react";
import { useEffect } from "react";
import { PROJECTS } from "@/data/projects";
import { useTheme } from "@/components/theme-provider";

const SUN = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/>
    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
    <line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/>
    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
  </svg>
);
const MOON = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.6 } }),
};

export default function ProjectDetail() {
  const [, params] = useRoute("/project/:id");
  const { theme, toggle } = useTheme();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [params?.id]);

  const project = PROJECTS.find((p) => p.id === params?.id);

  if (!project) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground font-mono text-sm mb-4">Project not found.</p>
          <Link href="/" className="text-primary underline text-sm font-mono">
            Back to portfolio
          </Link>
        </div>
      </div>
    );
  }

  const isDesignMode = project.displayMode === "design";

  const caseStudySections = [
    { label: "Overview", content: project.overview },
    { label: "Goal", content: project.goal },
    { label: "Process", content: project.process },
    { label: "Challenge", content: project.challenge },
    { label: "Solution", content: project.solution },
    { label: "Result", content: project.result },
  ];

  const designSections = [
    { label: "Overview", content: project.overview },
    ...(project.whatWasDone ? [{ label: "What Was Done", content: project.whatWasDone }] : []),
  ];

  const sections = isDesignMode ? designSections : caseStudySections;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-5 border-b border-border/40 backdrop-blur-md bg-background/80">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link
            href="/#portfolio"
            data-testid="back-button"
            className="flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-primary transition-colors group no-underline"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Portfolio
          </Link>
          <div className="flex items-center gap-4">
            <span className="font-display font-bold text-base tracking-tight">ER.</span>
            <button
              data-testid="theme-toggle-detail"
              onClick={toggle}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
            >
              {theme === "dark" ? <SUN /> : <MOON />}
            </button>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-32">
        {/* Hero */}
        <section className="px-6 pt-12 pb-16 border-b border-border/40">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              {/* Meta row */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                {project.company && (
                  <div className="flex items-center gap-1.5 text-primary font-mono text-sm font-bold">
                    <Building2 className="w-3.5 h-3.5" />
                    {project.company}
                  </div>
                )}
                <div className="flex items-center gap-1.5 text-muted-foreground font-mono text-sm">
                  <Calendar className="w-3.5 h-3.5" />
                  {project.year}
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground font-mono text-sm">
                  <Layers className="w-3.5 h-3.5" />
                  {project.types.join(" · ")}
                </div>
              </div>

              <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] mb-6">
                {project.title}
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                {project.tagline}
              </p>

              {project.outcome && (
                <div className="mt-8 inline-flex items-center gap-3 px-5 py-3 bg-primary/10 border border-primary/30 rounded-xl">
                  <span className="text-primary font-mono text-sm font-bold uppercase tracking-widest">Outcome</span>
                  <span className="text-primary font-display text-2xl font-bold">{project.outcome}</span>
                </div>
              )}

              {project.url && (
                <div className="mt-5">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-sm font-mono text-muted-foreground hover:text-primary hover:border-primary/50 transition-all group no-underline"
                  >
                    <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    Visit Live Website
                    <span className="text-muted-foreground/50">→ {project.url.replace(/^https?:\/\//, "")}</span>
                  </a>
                </div>
              )}
            </motion.div>
          </div>
        </section>

        {/* Screenshot */}
        {project.screenshot && (
          <section className="px-6 pt-10 pb-0">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="rounded-xl overflow-hidden border border-border/50 shadow-lg"
              >
                <img
                  src={project.screenshot}
                  alt={`${project.title} screenshot`}
                  className="w-full h-auto block"
                />
              </motion.div>
            </div>
          </section>
        )}

        {/* Sections */}
        <section className="px-6 pt-16">
          <div className="max-w-4xl mx-auto space-y-16">
            {sections.map((sec, i) => (
              <motion.div
                key={sec.label}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12"
              >
                <div className="md:col-span-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-primary font-mono text-xs font-bold uppercase tracking-widest">
                      0{i + 1}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-foreground">{sec.label}</h2>
                </div>
                <div className="md:col-span-9">
                  <p className="text-muted-foreground text-lg leading-relaxed">{sec.content}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-4xl mx-auto px-6 my-16 border-t border-border/40" />

        {/* Stack & Tools */}
        <section className="px-6">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            {project.stack.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-display text-xl font-bold mb-6">
                  {isDesignMode ? "Platform & Stack" : "Tech Stack"}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1.5 bg-primary/10 border border-primary/20 text-primary text-sm font-mono rounded-lg"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            {project.tools.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h2 className="font-display text-xl font-bold mb-6">Tools Used</h2>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 bg-secondary border border-border text-secondary-foreground text-sm font-mono rounded-lg"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </section>

        {/* Back CTA */}
        <div className="max-w-4xl mx-auto px-6 mt-24">
          <Link
            href="/#portfolio"
            className="group inline-flex items-center gap-3 text-sm font-mono text-muted-foreground hover:text-primary transition-colors no-underline"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to all projects
          </Link>
        </div>
      </main>
    </div>
  );
}
