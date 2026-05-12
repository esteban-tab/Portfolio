import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Code2, PenTool, Layout, Layers, Terminal, Server, Paintbrush, MonitorSmartphone, Palette, CheckCircle2 } from "lucide-react";
import { useRef } from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <TimelineSection />
      </main>
      <Footer />
    </div>
  );
}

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
          <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
        </div>
      </div>
    </motion.nav>
  );
}

function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100dvh] flex items-center justify-center pt-20 px-6 overflow-hidden">
      {/* Background Image */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="/abstract-hero.png" 
          alt="Abstract Dark Glassmorphism" 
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
          Esteban<br/>Restrepo<br/>Tabares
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
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">The Concept,<br/>The Craft,<br/>The Code.</h2>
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
            I am a rare breed: a designer who grew up to speak fluent frontend code. For the past 12 years, I've bridged the gap between visual aesthetic and technical execution.
          </p>
          <p>
            I believe that great design doesn't stop at a Figma file. The true craft is in the implementation—the micro-interactions, the performance, the pixel-perfect precision of a living application. I approach every project with the eye of a creative director and the rigor of a senior engineer.
          </p>
          <p className="text-foreground font-medium">
            No templates. No compromises. Just deliberate, cinematic digital experiences.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function SkillsSection() {
  const skillCategories = [
    {
      title: "Design & UX",
      icon: <Palette className="w-6 h-6 mb-4 text-primary" />,
      skills: ["Figma", "Adobe CC", "Sketch", "UI/UX Design", "Design Systems", "Prototyping"]
    },
    {
      title: "Frontend Engineering",
      icon: <Terminal className="w-6 h-6 mb-4 text-primary" />,
      skills: ["React", "JavaScript", "HTML/CSS", "Tailwind CSS", "jQuery", "Liquid"]
    },
    {
      title: "No-Code & E-commerce",
      icon: <Layout className="w-6 h-6 mb-4 text-primary" />,
      skills: ["Shopify Plus", "Webflow", "WordPress", "Wix", "Squarespace", "WooCommerce"]
    },
    {
      title: "Marketing & Strategy",
      icon: <Server className="w-6 h-6 mb-4 text-primary" />,
      skills: ["GA4", "Klaviyo", "Contentful", "Conversion Optimization", "Core Web Vitals"]
    }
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
          <p className="text-muted-foreground text-lg">The tools I use to bring ideas to life.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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
              <h3 className="font-display text-xl font-semibold mb-6">{cat.title}</h3>
              <ul className="space-y-3">
                {cat.skills.map(skill => (
                  <li key={skill} className="flex items-center gap-3 text-muted-foreground group-hover:text-foreground transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-primary/50" />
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
        "Lead cross-functional design-to-dev handoffs, ensuring pixel-perfect execution of complex brand interactions"
      ],
      stack: ["Shopify", "Webflow", "React", "Tailwind CSS", "JavaScript", "GA4"]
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
        "Scaled digital storefront to handle 100k+ monthly active users through optimized asset delivery and clean code"
      ],
      stack: ["Shopify (Liquid)", "JavaScript", "Figma", "Adobe CC", "HTML5/CSS3", "Klaviyo"]
    },
    {
      role: "Senior Product & Visual Designer",
      company: "Bold.co",
      date: "02/2019 – 02/2020",
      location: "Bogotá, Colombia",
      achievements: [
        "Designed and deployed a responsive fintech marketing site using WordPress and custom CSS/JS integrations",
        "Implemented interactive data visualizations to simplify complex financial product features for end-users"
      ],
      stack: ["WordPress", "PHP", "JavaScript", "CSS3", "Sketch"]
    },
    {
      role: "Digital Design Lead",
      company: "BRUJITA",
      url: "brujita.co",
      date: "11/2016 – 03/2019",
      location: "Bogotá, Colombia",
      achievements: [
        "Spearheaded digital transformation projects for diverse clients, utilizing Wix and Squarespace for rapid prototyping",
        "Developed custom frontend themes for high-traffic blogs, focusing on accessibility and semantic HTML"
      ],
      stack: ["Wix", "Squarespace", "jQuery", "HTML5", "Adobe CC"]
    },
    {
      role: "Visual Designer",
      company: "Mirona",
      date: "06/2014 – 11/2016",
      location: "Bogotá, Colombia",
      achievements: [
        "Created visual identities and digital assets for cross-platform marketing campaigns and social media",
        "Designed and maintained internal CMS portals, improving content management efficiency for the creative team"
      ],
      stack: ["Adobe Suite", "HTML/CSS", "Contentful"]
    }
  ];

  return (
    <section id="experience" className="py-32 px-6 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <img 
          src="/tech-bg.png" 
          alt="Tech Node Network" 
          className="w-full h-full object-cover mix-blend-screen"
        />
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
              {/* Timeline line */}
              <div className="hidden md:block absolute left-[30%] top-0 bottom-[-6rem] w-px bg-border group-last:bottom-0" />
              
              <div className="flex flex-col md:flex-row gap-8 md:gap-16">
                {/* Meta info */}
                <div className="md:w-[30%] flex-shrink-0 relative">
                  <div className="hidden md:block absolute right-[-2.05rem] top-2 w-3 h-3 rounded-full bg-primary ring-4 ring-background" />
                  <div className="text-primary font-mono text-sm font-bold mb-2">{job.date}</div>
                  <div className="text-muted-foreground text-sm mb-4">{job.location}</div>
                  <h3 className="font-display text-2xl font-bold text-foreground">{job.company}</h3>
                  {job.url && <div className="text-xs text-muted-foreground mt-1">{job.url}</div>}
                </div>

                {/* Content */}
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
                    {job.stack.map(tech => (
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
