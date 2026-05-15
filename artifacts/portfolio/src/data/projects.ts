export type Project = {
  id: string;
  title: string;
  company?: string;
  year: string;
  category: "main" | "side";
  types: string[];
  tagline: string;
  overview: string;
  goal: string;
  process: string;
  challenge: string;
  solution: string;
  result: string;
  stack: string[];
  tools: string[];
  outcome?: string;
  liveUrl?: string;
  images?: string[];
};

export const ALL_TYPES = [
  "All",
  "UI/UX Design",
  "Product Design",
  "Brand & Logo Design",
  "Web Design",
  "No-Code / E-commerce",
  "Web Development",
];

export const PROJECTS: Project[] = [
  /* ── MAIN ──────────────────────────────────────────────── */
  {
    id: "cartstars-headless-storefront",
    title: "Headless Shopify + React Storefront",
    company: "CartStars",
    year: "2025",
    category: "main",
    liveUrl: "https://www.cartstars.com/",
    types: ["Web Design", "No-Code / E-commerce", "UI/UX Design"],
    tagline: "Architected a headless e-commerce experience that lifted mobile conversion by 25%.",
    outcome: "+25% mobile conversion",
    overview:
      "CartStars needed a next-generation storefront that could match the speed expectations of modern mobile shoppers while maintaining a premium brand feel. I led the full design-to-code arc, from information architecture through deployment.",
    goal:
      "Rebuild the e-commerce storefront as a headless application using Shopify Plus as the commerce backend and React as the presentation layer, dramatically reducing Time-to-Interactive and improving mobile conversion rates.",
    process:
      "I started with a full UX audit of the existing Shopify storefront — heatmaps, session recordings, and funnel analysis — to identify where mobile users were dropping off. After defining the IA and wireframes in Figma, I built the React frontend with component-level code splitting, image lazy loading, and Shopify Storefront API integration.",
    challenge:
      "The primary technical challenge was maintaining Shopify's native cart and checkout while building a completely custom React frontend. There were also significant performance bottlenecks caused by third-party scripts loaded synchronously on every page.",
    solution:
      "Implemented a headless architecture using the Shopify Storefront API and React with server-side rendering. Third-party scripts were deferred or replaced with lightweight alternatives. Custom cart state was managed client-side with optimistic UI updates, giving users an instant-feeling experience.",
    result:
      "Mobile conversion increased by 25% within the first 30 days of launch. The Lighthouse performance score reached 92 on mobile across all product collection pages, and Time-to-Interactive dropped from 6.8s to under 2s.",
    stack: ["Shopify Plus", "React", "Tailwind CSS", "JavaScript", "GA4"],
    tools: ["Figma", "Shopify Storefront API", "Google Lighthouse", "GA4"],
  },
  // {
  //   id: "cartstars-webflow-engine",
  //   title: "Webflow Marketing Engine",
  //   company: "CartStars",
  //   year: "2025",
  //   category: "main",
  //   types: ["Web Design", "No-Code / E-commerce"],
  //   tagline: "A modular Webflow CMS system that cut go-to-market time by 40%.",
  //   outcome: "−40% GTM time",
  //   overview:
  //     "The marketing team was bottlenecked by engineering for every new landing page. I designed and built a Webflow CMS architecture with reusable symbol components and custom JavaScript interactions, empowering marketers to ship pages autonomously.",
  //   goal:
  //     "Create a scalable Webflow infrastructure with pre-built, customizable section components so that the marketing team could independently launch campaign landing pages without developer involvement.",
  //   process:
  //     "Audited existing Figma design files and landing page patterns to identify repeating layouts. Rebuilt those patterns as Webflow CMS collections and global symbols. Created a 'component library' page in Webflow as an internal reference. Wrote custom JavaScript interactions for animations and form logic.",
  //   challenge:
  //     "Webflow's native component system had limitations with deeply nested symbol customization. Marketing also needed A/B testing capability, which required external tooling integration without slowing page load.",
  //   solution:
  //     "Used Webflow's custom code embeds strategically to override symbol behavior where needed. Integrated a lightweight A/B testing script that split traffic server-side using Cloudflare Workers, keeping Lighthouse scores intact.",
  //   result:
  //     "Marketing shipped 12 new landing pages in the first quarter after launch with zero engineering tickets. Go-to-market time for new campaigns dropped by 40%. Average landing page conversion also improved by 11% due to better UX consistency.",
  //   stack: ["Webflow", "JavaScript", "GA4", "CSS"],
  //   tools: ["Figma", "Webflow Designer", "GA4", "Cloudflare Workers"],
  // },
  // {
  //   id: "cartstars-brand-ui",
  //   title: "E-commerce Brand Direction & UI System",
  //   company: "CartStars",
  //   year: "2025",
  //   category: "main",
  //   types: ["UI/UX Design", "Brand & Logo Design"],
  //   tagline: "Defined the visual language and component library powering CartStars across every touchpoint.",
  //   outcome: "Unified brand system",
  //   overview:
  //     "Alongside the technical build, I owned the brand and UI direction for CartStars — establishing a visual identity system that worked seamlessly across the headless storefront, Webflow landing pages, and email campaigns.",
  //   goal:
  //     "Create a cohesive, scalable design system and brand identity that could be applied consistently across all CartStars digital touchpoints, from paid ads to the checkout flow.",
  //   process:
  //     "Conducted a competitive brand audit across the e-commerce tools landscape. Developed moodboards, typography pairings, and color palette options. Built the final system in Figma as a component library with auto-layout tokens, and documented usage guidelines for the wider team.",
  //   challenge:
  //     "The brand needed to appeal to two audiences simultaneously: sophisticated DTC brand clients (who value aesthetics) and performance-driven e-commerce operators (who value speed and results). Finding a visual language that felt premium but also practical was the core tension.",
  //   solution:
  //     "Settled on a restrained, confident aesthetic — dark backgrounds, sharp typography, generous white space, and electric accent colors that communicate performance. Every UI component was designed with conversion in mind, with primary CTAs always immediately scannable.",
  //   result:
  //     "The brand system was adopted across the full product suite within 2 months of delivery. It became the foundation for all marketing materials and was praised by clients for feeling both trustworthy and contemporary.",
  //   stack: ["Figma", "Adobe CC", "Shopify Plus"],
  //   tools: ["Figma", "Adobe Illustrator", "Adobe Fonts"],
  // },
  // {
  //   id: "manime-platform-redesign",
  //   title: "D2C Platform UI/UX Redesign",
  //   company: "ManiMe",
  //   year: "2024",
  //   category: "main",
  //   types: ["UI/UX Design", "Product Design", "No-Code / E-commerce"],
  //   tagline: "End-to-end redesign of a D2C Shopify platform that delivered a 15% AOV lift.",
  //   outcome: "+15% AOV",
  //   overview:
  //     "ManiMe's direct-to-consumer platform had grown organically and suffered from inconsistent UX, particularly in the product discovery and customization flows. I led the full redesign from UX research through Shopify implementation.",
  //   goal:
  //     "Redesign the ManiMe D2C storefront to reduce friction in the purchasing journey, increase average order value through better upsell placement, and modernize the visual identity to match the brand's premium positioning.",
  //   process:
  //     "Started with 3 weeks of UX research: customer interviews, session recordings (Hotjar), and funnel analysis in GA4. Identified that 60% of mobile drop-offs happened on the product detail page. Created wireframes, hi-fi Figma prototypes, and ran usability testing with 8 participants before handing off to Shopify Liquid development.",
  //   challenge:
  //     "ManiMe's unique product — custom nail sets — required a non-standard product page that simultaneously showed 3D previews, allowed customization, and clearly communicated sizing. Balancing that complexity with a simple, delightful UX was the central design challenge.",
  //   solution:
  //     "Designed a stepped product configuration flow that broke complexity into clear stages: choose base style → customize design → enter sizing. Each step used progressive disclosure to keep the UI clean. Mobile-first Liquid templates with swipe gestures for the 3D preview carousel.",
  //   result:
  //     "AOV increased 15% in the 60 days following launch. Mobile engagement with the product page increased by 38%. The new design also improved repeat purchase rate, as the cleaner sizing and customization flow reduced return rates by 9%.",
  //   stack: ["Figma", "Shopify (Liquid)", "JavaScript", "HTML/CSS"],
  //   tools: ["Figma", "Hotjar", "GA4", "Shopify Theme Editor"],
  // },
  // {
  //   id: "manime-3d-customizer",
  //   title: "3D Nail Customization Tool",
  //   company: "ManiMe",
  //   year: "2023",
  //   category: "main",
  //   types: ["Product Design", "UI/UX Design", "No-Code / E-commerce"],
  //   tagline: "A real-time 3D product customizer built in Shopify Liquid serving 100k+ monthly users.",
  //   outcome: "100k+ MAU",
  //   overview:
  //     "ManiMe's core product differentiator was the ability to visualize and customize nail sets in real-time before purchase. I designed the UX and engineered the Shopify Liquid and JavaScript implementation of the 3D customization experience.",
  //   goal:
  //     "Build a seamless, performant real-time product customization interface inside the Shopify storefront that allowed customers to personalize nail designs and instantly see 3D previews without leaving the product page.",
  //   process:
  //     "Worked closely with the 3D rendering team to define the API surface for the customizer. Designed interaction patterns in Figma — color swatches, shape selectors, length toggles — with micro-animation specifications. Built the Shopify Liquid sections and JavaScript event handlers that connected the UI to the 3D engine.",
  //   challenge:
  //     "Rendering performance on mid-range Android devices was a significant problem. The 3D preview canvas was causing frame drops that made the experience feel janky, particularly when users rapidly changed options.",
  //   solution:
  //     "Implemented a debounce-based render queue so rapid option changes would batch into a single render call. Added a lightweight skeleton animation during re-renders to mask the delay. Progressive WebP image fallbacks replaced WebGL previews for devices that couldn't support 60fps rendering.",
  //   result:
  //     "The customizer scaled to 100k+ monthly active users with a 99.2% uptime. Average session time on the product page increased by 4 minutes. Cart add-to-cart rate from the customizer was 42% — 2x the industry benchmark.",
  //   stack: ["Shopify (Liquid)", "JavaScript", "HTML/CSS", "Figma"],
  //   tools: ["Figma", "Shopify CLI", "Chrome DevTools"],
  // },
  // {
  //   id: "manime-design-system",
  //   title: "ManiMe Design System",
  //   company: "ManiMe",
  //   year: "2022",
  //   category: "main",
  //   types: ["UI/UX Design", "Brand & Logo Design"],
  //   tagline: "A full Figma-to-code design system that bridged design and engineering at scale.",
  //   outcome: "−60% handoff time",
  //   overview:
  //     "As ManiMe's team grew, inconsistency between design and code was slowing product velocity. I built a comprehensive design system — from Figma component library to reusable Shopify and React components — that became the single source of truth.",
  //   goal:
  //     "Standardize ManiMe's visual language and UI patterns into a documented, maintainable design system that designers and engineers could both reference, reducing design drift and handoff friction.",
  //   process:
  //     "Audited all existing UI across web and email. Identified ~120 unique components with 200+ variants. Rebuilt them from scratch in Figma with proper auto-layout, design tokens, and interactive states. Documented each component with usage guidelines. Collaborated with engineering to build coded equivalents in React and Shopify Liquid.",
  //   challenge:
  //     "The biggest challenge was adoption — engineers had built up their own component patterns over years, and designers were used to working freehand. Getting everyone to trust and contribute to a shared system required organizational buy-in, not just design work.",
  //   solution:
  //     "Ran internal workshops to onboard the team. Made the system living and collaborative — engineers could propose changes via Figma comments, and I conducted bi-weekly reviews. Created a 'system health' score that tracked adoption rate across active design files.",
  //   result:
  //     "Design-to-dev handoff time decreased by 60%. New features were shipped 35% faster in the 6 months after adoption. The system also reduced QA cycles because the coded components matched the Figma specs exactly.",
  //   stack: ["Figma", "React", "HTML/CSS", "Adobe CC", "Klaviyo"],
  //   tools: ["Figma", "Storybook", "Adobe Fonts", "Zeroheight (docs)"],
  // },
  // {
  //   id: "manime-klaviyo-email",
  //   title: "Klaviyo Email & SMS Campaign System",
  //   company: "ManiMe",
  //   year: "2021",
  //   category: "main",
  //   types: ["Brand & Logo Design", "UI/UX Design"],
  //   tagline: "A pixel-perfect email & SMS system driving repeat purchase across 100k+ subscribers.",
  //   outcome: "Increased LTV",
  //   overview:
  //     "ManiMe's lifecycle marketing was underperforming because email templates were inconsistent and not on-brand. I redesigned the entire Klaviyo email ecosystem — from abandoned cart to VIP loyalty flows — and hand-coded them for pixel-perfect rendering.",
  //   goal:
  //     "Design and implement a comprehensive lifecycle email and SMS program in Klaviyo that consistently represents the ManiMe brand and drives repeat purchase from an existing customer base of 100k+ subscribers.",
  //   process:
  //     "Mapped the full customer lifecycle: awareness, first purchase, onboarding, loyalty, re-engagement. Designed templates in Figma for each stage. Hand-coded responsive HTML emails using table-based layouts for cross-client compatibility. Configured automation flows and A/B tested subject lines and CTAs.",
  //   challenge:
  //     "Email rendering across clients (especially Outlook) was notoriously unpredictable. Some design elements that worked beautifully in modern clients broke completely in Outlook 2016, which still represented 18% of the subscriber base.",
  //   solution:
  //     "Built a robust fallback system: all emails used table-based HTML with inline CSS for maximum compatibility. MSO conditional comments handled Outlook-specific overrides. Used Litmus to test across 90+ client/device combinations before each send.",
  //   result:
  //     "Email open rates increased from 18% to 27% within 3 months. Abandoned cart recovery rate improved by 31%. The VIP loyalty flow became the top revenue-generating automation, contributing 22% of total email revenue.",
  //   stack: ["Klaviyo", "HTML/CSS", "Figma", "JavaScript"],
  //   tools: ["Figma", "Klaviyo", "Litmus", "Adobe CC"],
  // },
  // {
  //   id: "boldco-fintech-site",
  //   title: "Bold.co Fintech Marketing Website",
  //   company: "Bold.co",
  //   year: "2019",
  //   category: "main",
  //   types: ["Web Design", "UI/UX Design"],
  //   tagline: "A responsive fintech marketing site in WordPress that simplified complex products for everyday users.",
  //   outcome: "Responsive + accessible",
  //   overview:
  //     "Bold.co needed a marketing website that could communicate complex fintech products — payment processing, business loans, and POS solutions — to a non-technical audience across Colombia. I designed and built the full site in WordPress with custom PHP templates.",
  //   goal:
  //     "Design and develop a responsive, accessible marketing site that clearly communicates Bold.co's product offerings to SME business owners across Colombia, driving sign-up conversions and reducing customer support burden through clear self-service content.",
  //   process:
  //     "Conducted stakeholder interviews to understand target users and key value propositions. Built sitemaps and wireframes in Sketch, then developed high-fidelity designs. Built the WordPress site with custom PHP templates — no page builder, fully hand-coded for performance and flexibility.",
  //   challenge:
  //     "The product catalog was complex and the audience varied widely — from small market vendors to mid-size retail chains. A single UI needed to speak clearly to both segments without overwhelming either.",
  //   solution:
  //     "Designed a layered information architecture: simple hero messaging for quick scanners, expandable feature sections for curious visitors, and detailed product pages for those ready to decide. Used progressive disclosure and consistent visual language to guide users through the funnel.",
  //   result:
  //     "Site launched on time and within budget. Organic sign-ups increased 28% in the first quarter post-launch. Customer support ticket volume for basic product questions dropped by 20%, validating that the content was clearer.",
  //   stack: ["WordPress", "PHP", "MySQL", "JavaScript", "CSS3"],
  //   tools: ["Sketch", "WordPress", "PHP", "Adobe CC"],
  // },
  // {
  //   id: "boldco-data-viz",
  //   title: "Interactive Financial Data Visualizations",
  //   company: "Bold.co",
  //   year: "2019",
  //   category: "main",
  //   types: ["UI/UX Design", "Web Design"],
  //   tagline: "Custom JavaScript data visualizations that made complex fintech data feel approachable.",
  //   outcome: "Improved comprehension",
  //   overview:
  //     "Bold.co needed a way to help potential customers understand their own payment data and compare it against industry benchmarks. I designed and built interactive visualizations embedded in the marketing site and app dashboard.",
  //   goal:
  //     "Design interactive charts and infographics that translate complex financial metrics — transaction volumes, fee breakdowns, industry benchmarks — into intuitive, visually engaging UI components accessible to non-technical business owners.",
  //   process:
  //     "Studied the underlying data structures with the product team. Sketched visualization concepts for each data type: bar charts for comparisons, funnel charts for conversion, line charts for trends. Prototyped in Sketch, then built with vanilla JavaScript for lightweight performance.",
  //   challenge:
  //     "The data ranged widely in complexity — from simple revenue graphs to multi-variable fee comparison tools. Designing one visual system that could handle all levels of data depth without feeling inconsistent was the core UX challenge.",
  //   solution:
  //     "Created a base visualization component in JavaScript with a common API for data input and consistent styling. Each visualization type extended the base component. Color coding was designed to be consistent and accessible (WCAG AA contrast), and hover states always revealed the raw numbers behind the visual.",
  //   result:
  //     "Time-on-page for product feature sections increased by 2.4x. Sales team reported that prospects who engaged with the calculators had a significantly higher close rate. The visualizations were later adapted for the in-app dashboard.",
  //   stack: ["JavaScript", "CSS3", "PHP", "Sketch"],
  //   tools: ["Sketch", "Chrome DevTools", "Adobe CC"],
  // },
  // {
  //   id: "brujita-digital-transformation",
  //   title: "Digital Transformation — Multi-Client",
  //   company: "BRUJITA",
  //   year: "2018",
  //   category: "main",
  //   types: ["Web Design", "No-Code / E-commerce", "Brand & Logo Design"],
  //   tagline: "Led digital transformation for 15+ clients using Wix, Squarespace, and Webflow.",
  //   outcome: "15+ clients delivered",
  //   overview:
  //     "At BRUJITA, I spearheaded digital transformation engagements for a diverse client roster across retail, hospitality, real estate, and professional services — delivering modern websites that replaced outdated or nonexistent digital presences.",
  //   goal:
  //     "Deliver rapid, high-quality digital presences for diverse SME clients using the most appropriate no-code platform for each use case — Wix for quick turnarounds, Squarespace for portfolios and hospitality, and Webflow for clients needing more customization.",
  //   process:
  //     "Each engagement began with a brand discovery and digital audit. For clients without visual identities, I delivered brand guides before moving to web design. For those with existing brands, I translated them into cohesive digital experiences. Platforms were selected based on client budget, technical comfort, and growth roadmap.",
  //   challenge:
  //     "Managing multiple simultaneous client projects, each with different brand requirements, timelines, and platform constraints, required systematic processes. The biggest design challenge was maintaining unique, on-brand aesthetics across platforms that all have inherent visual tendencies.",
  //   solution:
  //     "Developed a standardized discovery-to-launch process with repeatable templates for kickoff, feedback, and handoff. Built a library of platform-specific CSS overrides for Wix and Squarespace that allowed deeper visual customization beyond native settings. Each client received a brand guide and CMS training session.",
  //   result:
  //     "Delivered 15+ client projects over 2.5 years with a 96% client satisfaction rate. Multiple clients saw measurable online lead generation within 60 days of launch. The systematic process reduced average project delivery time from 6 weeks to 3.5 weeks.",
  //   stack: ["Wix", "Squarespace", "Webflow", "HTML5", "jQuery", "Adobe CC"],
  //   tools: ["Adobe CC", "Figma", "Wix Editor", "Squarespace Designer", "Webflow Designer"],
  // },
  // {
  //   id: "brujita-blog-themes",
  //   title: "Custom High-Traffic Blog Themes",
  //   company: "BRUJITA",
  //   year: "2017",
  //   category: "main",
  //   types: ["Web Design", "Web Development"],
  //   tagline: "Hand-coded WordPress themes for high-traffic lifestyle blogs — semantic, accessible, fast.",
  //   outcome: "Accessible & semantic",
  //   overview:
  //     "Several BRUJITA clients ran high-traffic content blogs and needed custom WordPress themes that were fast, accessible, and on-brand — far beyond what stock themes could offer. I built fully custom themes from scratch.",
  //   goal:
  //     "Design and develop custom WordPress themes for high-traffic blogs that prioritize semantic HTML, accessibility, mobile performance, and editorial flexibility while expressing each client's unique brand identity.",
  //   process:
  //     "Designed mockups in Adobe CC and Sketch for key page types: homepage, article, category, and author pages. Built themes as child themes with a lightweight custom parent. Hand-coded PHP templates, custom post types, and a custom Customizer panel for non-technical editors to adjust colors, fonts, and layouts.",
  //   challenge:
  //     "One client blog was receiving 500k+ monthly visits, meaning any performance issue would immediately affect thousands of users. The WordPress environment also had legacy plugins creating conflicts with custom code.",
  //   solution:
  //     "Audited and pruned the plugin stack, replacing heavy plugins with lightweight custom functions. Implemented server-side rendering and minimal JavaScript. Organized the custom code into well-documented functions.php modules to avoid conflicts.",
  //   result:
  //     "All themes achieved sub-2s load times on mobile. WCAG AA accessibility compliance was confirmed via automated and manual audits. One client's bounce rate dropped 18% after launch due to improved mobile readability.",
  //   stack: ["WordPress", "PHP", "jQuery", "HTML5", "CSS3"],
  //   tools: ["Sketch", "Adobe CC", "WordPress", "PHP", "Chrome DevTools"],
  // },
  // {
  //   id: "mirona-brand-identity",
  //   title: "Brand Visual Identity System",
  //   company: "Mirona",
  //   year: "2016",
  //   category: "main",
  //   types: ["Brand & Logo Design"],
  //   tagline: "Comprehensive visual identities and multi-platform digital asset libraries for cross-channel campaigns.",
  //   outcome: "Multi-brand cohesion",
  //   overview:
  //     "As Visual Designer at Mirona, I was responsible for creating and maintaining brand visual identities for the company's client portfolio — from logo design through complete asset systems for social, web, and print.",
  //   goal:
  //     "Develop cohesive visual identity systems for each client brand that could scale consistently across digital and print touchpoints — social media, web banners, presentations, and offline materials.",
  //   process:
  //     "Each brand project began with a creative brief and competitive landscape analysis. Logo concepts were developed in Adobe Illustrator and presented in context mockups. Approved identities were then expanded into full brand guides covering logo usage, color system, typography, photography style, and layout principles.",
  //   challenge:
  //     "Working across multiple client brands simultaneously, it was critical that each brand felt distinct and genuinely owned its visual territory — not derivative of competitors or, worse, similar to other Mirona clients.",
  //   solution:
  //     "Developed a rigorous creative brief process that surfaced each brand's unique positioning before any visual work began. Used a competitor visual audit to identify what visual territories were already occupied, consciously designing into open space.",
  //   result:
  //     "Delivered brand systems for 8 clients during my tenure. Three client brands went on to use the identity systems for 5+ years post-delivery. One brand identity received recognition in a regional design publication.",
  //   stack: ["Adobe CC", "Adobe Illustrator", "Figma", "HTML/CSS"],
  //   tools: ["Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign", "Figma"],
  // },
  // {
  //   id: "mirona-cms-portals",
  //   title: "Internal CMS Editorial Portals",
  //   company: "Mirona",
  //   year: "2015",
  //   category: "main",
  //   types: ["Web Design", "UI/UX Design"],
  //   tagline: "Designed and maintained Contentful-powered internal portals that streamlined editorial workflows.",
  //   outcome: "Improved CMS efficiency",
  //   overview:
  //     "Mirona's creative team was spending excessive time on manual content management. I designed and implemented Contentful-based editorial portals to centralize and streamline content operations across multiple client accounts.",
  //   goal:
  //     "Design clean, intuitive internal editorial portals using Contentful as the CMS, giving non-technical team members the ability to publish and update content across client microsites without developer assistance.",
  //   process:
  //     "Mapped existing editorial workflows and identified pain points through team interviews. Designed the Contentful content model to mirror real editorial concepts — articles, campaigns, assets. Built lightweight HTML/CSS frontends that consumed the Contentful API for display.",
  //   challenge:
  //     "Non-technical content editors needed a zero-friction CMS experience, but the content models also needed to be flexible enough for diverse client needs. Balancing power with simplicity in the Contentful structure was the key design challenge.",
  //   solution:
  //     "Used Contentful's modular 'blocks' approach — editors composed pages from pre-defined content blocks rather than writing raw HTML. The Contentful UI was configured with clear field names, helpful descriptions, and validation rules that guided users toward correct entries.",
  //   result:
  //     "Content publishing time dropped by 45%. The team was able to onboard new editors in under 30 minutes. Two client microsites that had required developer support for every update became fully self-service within a week of launch.",
  //   stack: ["Contentful", "HTML/CSS", "JavaScript"],
  //   tools: ["Contentful", "Adobe CC", "Sketch"],
  // },

  // /* ── SIDE ──────────────────────────────────────────────── */
  // {
  //   id: "mobile-banking-ux",
  //   title: "Mobile Banking App UI/UX Design",
  //   year: "2024",
  //   category: "side",
  //   types: ["UI/UX Design", "Product Design"],
  //   tagline: "A full-fidelity mobile banking app concept — from UX research through interactive Figma prototype.",
  //   overview:
  //     "A personal passion project exploring how mobile banking could feel genuinely humane — not clinical or corporate. Designed a concept banking app with a focus on financial wellbeing and transparency, from account management to savings goals.",
  //   goal:
  //     "Design a mobile banking experience that prioritizes financial clarity, builds user trust through transparency, and reduces the anxiety commonly associated with personal finance apps.",
  //   process:
  //     "Conducted competitive analysis of 12 banking apps. Developed 3 user personas and mapped their key financial jobs-to-be-done. Created user flows, low-fidelity wireframes, and a complete hi-fi interactive prototype in Figma. Applied Material Design 3 and iOS Human Interface Guidelines selectively.",
  //   challenge:
  //     "Banking UX often sacrifices personality for perceived security. The challenge was designing something that felt modern and approachable without undermining user trust or feeling frivolous with their money.",
  //   solution:
  //     "Used a warm, grounded color palette — not the typical cold blues — with clear typographic hierarchy. Financial data was presented with clear trend context (not just raw numbers), and every action had visible confirmation patterns to reinforce a sense of control.",
  //   result:
  //     "Completed a 47-screen interactive prototype covering onboarding, dashboard, transactions, savings, and transfers. Used as a portfolio case study and received positive feedback from fintech hiring managers.",
  //   stack: ["Figma", "Adobe CC", "Sketch"],
  //   tools: ["Figma", "FigJam", "Maze (testing)", "Adobe CC"],
  // },
  // {
  //   id: "saas-dashboard-ux",
  //   title: "SaaS Analytics Dashboard UI/UX",
  //   year: "2024",
  //   category: "side",
  //   types: ["UI/UX Design", "Product Design"],
  //   tagline: "A complex data-heavy SaaS dashboard redesigned for clarity and operational speed.",
  //   overview:
  //     "A freelance UI/UX redesign project for an early-stage analytics SaaS startup. Their existing dashboard had been built by engineers without a designer and was functionally capable but visually chaotic. I redesigned it to be beautiful, fast to scan, and genuinely useful.",
  //   goal:
  //     "Redesign the analytics dashboard to transform dense, engineer-built UI into a clean, scannable product that users could navigate in under 10 seconds to their most important metrics.",
  //   process:
  //     "Began with user interviews with 6 power users to understand what metrics they checked first every morning and what information felt hidden or hard to find. Rebuilt the information hierarchy from the ground up: summary metrics → trends → drill-downs. Designed in Figma with a systematic dark-mode-first approach.",
  //   challenge:
  //     "The existing UI had accumulated 3 years of feature additions without architectural vision. Many features were deeply buried in menus that users didn't know existed. Surfacing everything without creating clutter was the core tension.",
  //   solution:
  //     "Designed a persistent sidebar with smart search and recently-used shortcuts. Key metrics were promoted to a command center-style header. Progressive disclosure hid advanced options behind secondary actions, keeping the default view clean for all user types.",
  //   result:
  //     "Prototype testing showed task completion time reduced by 58% for common workflows. The startup used the designs to close a $400k seed round, citing the redesigned product vision as a key investor talking point.",
  //   stack: ["Figma", "Adobe CC"],
  //   tools: ["Figma", "FigJam", "Maze", "Notion"],
  // },
  // {
  //   id: "healthcare-product-design",
  //   title: "Healthcare App Product Design",
  //   year: "2023",
  //   category: "side",
  //   types: ["Product Design", "UI/UX Design"],
  //   tagline: "A patient-facing telemedicine app designed around empathy and accessibility.",
  //   overview:
  //     "A personal concept project exploring telemedicine UX — specifically how to design a healthcare app that elderly and non-tech-savvy users could navigate confidently, while still feeling modern and capable.",
  //   goal:
  //     "Design a telemedicine app experience optimized for users aged 55+ who may have limited tech literacy, while maintaining a visual quality and feature set that satisfies younger users as well.",
  //   process:
  //     "Researched accessibility guidelines (WCAG 2.1 AA, iOS accessibility docs) and conducted 4 interviews with users 55+. Key insights: large tap targets, high contrast, minimal jargon, and visible progress indicators were non-negotiable. Wireframed in Figma, focusing on the appointment booking and video consult flows.",
  //   challenge:
  //     "Designing for accessibility without making the product look like a 'senior' app — which users found condescending. The app needed to feel modern and trustworthy to all age groups while being usable by the least tech-comfortable person.",
  //   solution:
  //     "Used an accessible-first design system with generous touch targets (minimum 48x48dp), high contrast ratios (7:1 for primary content), and clear language. Visual design was clean and contemporary — accessibility built into the system, not bolted on aesthetically.",
  //   result:
  //     "Completed a 38-screen prototype covering registration, appointment booking, video consult, and post-visit follow-up. Accessibility audit showed 100% compliance with WCAG 2.1 AA guidelines.",
  //   stack: ["Figma", "Adobe CC"],
  //   tools: ["Figma", "FigJam", "Stark (accessibility)", "Maze"],
  // },
  // {
  //   id: "food-delivery-ui",
  //   title: "Food Delivery App UI Design",
  //   year: "2023",
  //   category: "side",
  //   types: ["UI/UX Design"],
  //   tagline: "A food delivery app concept that made ordering feel as good as eating.",
  //   overview:
  //     "A UI design exploration for a premium food delivery app focused on independent restaurants — designed to compete with Uber Eats by emphasizing quality, local character, and a food-first visual experience.",
  //   goal:
  //     "Design a food delivery app UI that makes independent, quality-focused restaurants look as appealing as they deserve — elevating food photography and chef personality above the commoditized grid-of-logos experience.",
  //   process:
  //     "Analyzed the big delivery apps to find visual design gaps. Created a moodboard centered on food editorial photography and restaurant menus. Defined a warm, rich color system and editorial-style typography. Designed 5 key screens: home, restaurant page, menu, cart, and order tracking.",
  //   challenge:
  //     "Food delivery apps are inherently dense with information — restaurant cards, menu items, pricing, dietary tags, ratings. Designing for hierarchy and scannability while maintaining a premium, editorial feel required constant balancing.",
  //   solution:
  //     "Led with large, full-bleed food photography on restaurant cards. Used a card-within-card layout for menu items that prioritized the food image above metadata. Rating and pricing information was styled to feel editorial rather than utilitarian.",
  //   result:
  //     "5-screen concept prototype completed. Used as a personal portfolio piece. The visual style influenced the design language later applied to a client e-commerce project.",
  //   stack: ["Figma", "Adobe CC"],
  //   tools: ["Figma", "Unsplash", "Adobe CC"],
  // },
  // {
  //   id: "podcast-brand-motion",
  //   title: "Podcast Brand Identity + Motion Design",
  //   year: "2024",
  //   category: "side",
  //   types: ["Brand & Logo Design"],
  //   tagline: "Full podcast brand — logo, visual system, and animated intro motion graphics.",
  //   overview:
  //     "A complete brand identity project for an independent design and tech podcast. Delivered logo design, color system, typography, social media templates, podcast cover art, and animated intro/outro for video episodes.",
  //   goal:
  //     "Create a distinctive podcast brand that could stand out in a crowded market, work across audio platforms (Spotify, Apple Podcasts), social media, and YouTube — all while feeling cohesive.",
  //   process:
  //     "Ran a brand strategy session with the client to define their positioning, tone, and audience. Developed 3 logo concepts in Adobe Illustrator. After approval, expanded into a full brand guide. Animated the approved logo and intro sequence in Adobe After Effects.",
  //   challenge:
  //     "Podcast cover art lives at 3000×3000px on streaming platforms but also displays at 55×55px in list views. The logo needed to be immediately legible and distinctive at both extremes. Additionally, the animated intro had to work with a variable audio bed, so timing needed flexibility.",
  //   solution:
  //     "Designed a bold, typographic logo with an iconic symbol element that remained readable at tiny sizes. The animation was built as a modular After Effects composition with adjustable duration markers, allowing the host to swap different length versions for different episode formats.",
  //   result:
  //     "Brand launched with positive audience response. Podcast grew from 0 to 2,400 subscribers in the first 6 months partly due to strong visual brand recognition. The animated intro template continues to be used for new episodes.",
  //   stack: ["Adobe CC", "Adobe Illustrator", "Adobe After Effects", "Figma"],
  //   tools: ["Adobe Illustrator", "Adobe After Effects", "Figma", "Adobe Audition"],
  // },
  // {
  //   id: "streetwear-brand",
  //   title: "Streetwear Brand Identity + Packaging",
  //   year: "2023",
  //   category: "side",
  //   types: ["Brand & Logo Design"],
  //   tagline: "Edgy streetwear brand identity covering logo, lookbook layout, and retail packaging design.",
  //   overview:
  //     "A brand identity commission for an independent LA streetwear label targeting the premium end of the market. Delivered logo design, typography system, seasonal lookbook template, and retail packaging design for their debut collection.",
  //   goal:
  //     "Design a streetwear brand identity that communicates edge and exclusivity without relying on clichés — something that could hold its own next to established brands while having a genuinely original visual voice.",
  //   process:
  //     "Researched the competitive landscape across Supreme, Palace, and independent labels. Developed a graphic research phase pulling from archival sports photography, constructivist poster design, and Japanese typesetting. Proposed 3 distinct visual directions before entering production on the chosen direction.",
  //   challenge:
  //     "The client had strong aesthetic opinions and a clear reference point (Japanese streetwear) that risked making the brand look derivative. Honoring the inspiration while making something genuinely original required careful translation rather than imitation.",
  //   solution:
  //     "Used the Japanese typographic influence at the structural level (dense, compressed layouts, strong vertical rhythm) while building a visual identity from entirely original elements — a custom logotype, original graphic motifs, and an unexpected color palette that contradicted streetwear norms.",
  //   result:
  //     "Brand identity delivered and used for the debut collection launch. The lookbook design was featured by a streetwear media outlet. The packaging design contributed to a notable unboxing video that generated organic social reach.",
  //   stack: ["Adobe Illustrator", "Adobe CC", "Figma"],
  //   tools: ["Adobe Illustrator", "Adobe InDesign", "Figma", "Adobe Photoshop"],
  // },
  // {
  //   id: "fashion-woo-to-shopify",
  //   title: "Fashion Store: WooCommerce → Shopify Migration + Redesign",
  //   year: "2023",
  //   category: "side",
  //   types: ["Web Design", "No-Code / E-commerce", "UI/UX Design"],
  //   tagline: "Full migration from WooCommerce to Shopify with complete brand-aligned redesign.",
  //   overview:
  //     "A boutique fashion brand was struggling with a slow, high-maintenance WooCommerce store. I designed and executed a full platform migration to Shopify Plus, combined with a complete visual redesign that better reflected their premium positioning.",
  //   goal:
  //     "Migrate a 1,200-SKU WooCommerce store to Shopify Plus with zero data loss, while simultaneously redesigning the storefront to reflect the brand's premium aesthetic and improving mobile performance.",
  //   process:
  //     "Began with a full audit of the WooCommerce data structure — products, variants, customers, orders, and discount codes. Planned the migration schema mapping and tooling. In parallel, designed the new Shopify storefront in Figma. Built the custom Shopify Liquid theme while the migration script was developed and tested.",
  //   challenge:
  //     "WooCommerce and Shopify handle product data very differently, particularly for variable products with many attribute combinations. Mapping 1,200 products with their variants, metafields, and images without data corruption required careful scripting and multiple test runs.",
  //   solution:
  //     "Built a custom PHP migration script that transformed WooCommerce's data model into Shopify's CSV import format. Products were migrated in batches with automated validation. The new Shopify theme was built in Liquid with custom sections for the redesigned homepage, collection, and product pages.",
  //   result:
  //     "Migration completed with 0 data loss across 1,200 products, 8,400 orders, and 5,200 customers. The new Shopify store launched 3 weeks after migration. Page load time improved from 8.2s to 1.9s. Mobile sales increased 31% in the first month.",
  //   stack: ["WooCommerce", "Shopify", "Shopify (Liquid)", "PHP", "MySQL", "Figma", "JavaScript"],
  //   tools: ["Figma", "Shopify CLI", "MySQL Workbench", "PHP", "Chrome DevTools"],
  // },
  // {
  //   id: "artisan-shopify-brand",
  //   title: "Artisan Brand Identity + Shopify Store",
  //   year: "2022",
  //   category: "side",
  //   types: ["Brand & Logo Design", "Web Design", "No-Code / E-commerce"],
  //   tagline: "Logo to storefront — brand identity and custom Shopify build for an artisan goods brand.",
  //   overview:
  //     "An end-to-end project for an LA-based artisan goods brand: logo design, brand identity system, and a fully custom Shopify theme — from strategy to launch in one engagement.",
  //   goal:
  //     "Create a cohesive brand identity and e-commerce storefront for an artisan goods brand launching direct-to-consumer, designed to communicate handcrafted quality and stand out in a crowded Shopify marketplace.",
  //   process:
  //     "Brand strategy workshop → logo concepts (Adobe Illustrator) → brand guide → Figma storefront design → custom Shopify Liquid theme development → product photography art direction → launch.",
  //   challenge:
  //     "The brand's target customer valued authenticity and craft, but Shopify's built-in themes all communicated a certain corporate slickness. The custom theme needed to feel handmade without looking amateurish — a difficult balance in code.",
  //   solution:
  //     "Used custom Liquid sections with hand-drawn SVG accents, organic texture overlays, and intentionally imperfect layout asymmetries. Typography was set in a serif/display combination that communicated craft and warmth. Performance was maintained by keeping all textures as CSS or SVG rather than heavy images.",
  //   result:
  //     "Store launched to a pre-launch waitlist of 400 customers. First-day revenue exceeded the client's monthly target. The brand identity was later adapted for physical packaging and trade show materials.",
  //   stack: ["Shopify", "Shopify (Liquid)", "Figma", "Adobe Illustrator", "JavaScript", "CSS"],
  //   tools: ["Figma", "Adobe Illustrator", "Shopify CLI", "Adobe Photoshop"],
  // },
  // {
  //   id: "corporate-webflow-brand",
  //   title: "Corporate Rebrand + Webflow Build",
  //   year: "2022",
  //   category: "side",
  //   types: ["Brand & Logo Design", "Web Design", "No-Code / E-commerce"],
  //   tagline: "Full brand refresh and Webflow site for a B2B professional services firm.",
  //   overview:
  //     "A professional services firm was losing new business because their brand and website communicated 1995, not 2022. I led a complete rebrand and rebuilt their web presence in Webflow — from brand strategy through CMS launch.",
  //   goal:
  //     "Modernize a B2B professional services brand and rebuild their web presence in Webflow CMS, enabling the internal team to maintain and update content independently after launch.",
  //   process:
  //     "Brand audit → positioning workshops with leadership → logo redesign → brand guide → website IA and wireframes in Figma → Webflow build with CMS collections for case studies, team, and services → QA and client training.",
  //   challenge:
  //     "Leadership was conservative and skeptical of visual change — understandably protective of their existing client relationships. The rebrand needed to modernize without alienating their existing base, who associated the old brand with trust.",
  //   solution:
  //     "Evolved rather than replaced: kept the brand's core color (a deep navy) but updated it to a more sophisticated shade, introduced modern typography while maintaining a serious and formal tone, and built the website to lead with outcomes and case studies rather than services.",
  //   result:
  //     "Site launched to positive client feedback. New inbound inquiries increased 45% in the first quarter, which the sales team attributed to the more credible online presence. The Webflow CMS allowed the team to publish 3 case studies within the first month without any developer help.",
  //   stack: ["Webflow", "Figma", "Adobe CC", "JavaScript", "GA4"],
  //   tools: ["Figma", "Webflow Designer", "Adobe Illustrator", "GA4"],
  // },
  // {
  //   id: "beauty-wix-rebrand",
  //   title: "Beauty Salon Rebrand + Wix E-commerce",
  //   year: "2022",
  //   category: "side",
  //   types: ["Brand & Logo Design", "Web Design", "No-Code / E-commerce"],
  //   tagline: "Luxury beauty salon rebrand with Wix booking and retail e-commerce integration.",
  //   overview:
  //     "A high-end West Hollywood beauty salon wanted to match their in-person luxury experience online. I rebranded the salon and built their complete digital presence in Wix — including online booking, a product retail store, and a loyalty program.",
  //   goal:
  //     "Rebrand a luxury beauty salon and build an online presence that reflects the upscale in-store experience, enables online booking, and drives product retail sales through an integrated Wix e-commerce storefront.",
  //   process:
  //     "Brand discovery and competitor audit → logo and brand identity design → Wix site design in Figma → Wix build with Bookings, Stores, and Loyalty integrations → CSS/JS customization to override default Wix styling → client training and launch.",
  //   challenge:
  //     "Wix's visual flexibility has limits, and achieving a truly luxury aesthetic within those constraints required significant CSS injection and creative workarounds. The booking flow in particular had Wix-imposed UI that conflicted with the luxury brand feel.",
  //   solution:
  //     "Used Wix's Velo (JavaScript) platform to inject custom CSS overrides and custom booking confirmation logic. Applied custom fonts and spacing via Wix's global design settings, then refined with injected CSS for pixel-level control.",
  //   result:
  //     "Online bookings accounted for 40% of all appointments within 2 months of launch. The retail store drove $12k in product sales in the first quarter. The client reported multiple new customers who found them online specifically because the website communicated the right level of luxury.",
  //   stack: ["Wix", "Figma", "Adobe CC", "CSS", "JavaScript"],
  //   tools: ["Figma", "Wix Editor", "Adobe Illustrator", "Adobe Photoshop"],
  // },
  // {
  //   id: "real-estate-wordpress",
  //   title: "Real Estate Agency WordPress Site",
  //   year: "2022",
  //   category: "side",
  //   types: ["Web Design", "No-Code / E-commerce"],
  //   tagline: "Custom WordPress site with advanced property search, IDX integration, and brand redesign.",
  //   overview:
  //     "A Los Angeles real estate agency needed a custom WordPress site with advanced property search, agent profiles, market report publishing, and an IDX listing integration — all on a tight deadline and budget.",
  //   goal:
  //     "Design and build a high-performance real estate website in WordPress with custom PHP templates, IDX integration for live MLS listings, and an intuitive property search experience for buyers and sellers.",
  //   process:
  //     "Designed wireframes and mockups in Figma for all key page types. Built a fully custom WordPress theme with PHP — no Elementor or page builder, hand-coded for performance. Integrated a third-party IDX feed with a custom PHP data layer. Set up on a managed Linux (Ubuntu) server with Nginx and Redis caching.",
  //   challenge:
  //     "The IDX integration introduced thousands of dynamically-generated property pages that had to be properly indexed by Google without creating duplicate content issues. Performance was also a concern — property search pages loaded slowly due to the external data feed.",
  //   solution:
  //     "Implemented canonical tags on IDX pages and a custom caching layer with Redis that served cached property data for 15 minutes before re-fetching. Search results were paginated server-side with PHP to minimize frontend JavaScript weight.",
  //   result:
  //     "Site indexed 6,000+ property pages in Google within 30 days. Page speed score improved from 34 to 87 on mobile. Agent reported a 60% increase in online lead form submissions within 90 days of launch.",
  //   stack: ["WordPress", "PHP", "MySQL", "Figma", "HTML/CSS", "JavaScript", "Linux", "Nginx"],
  //   tools: ["Figma", "WordPress", "PHP", "MySQL Workbench", "Linux CLI"],
  // },
  // {
  //   id: "restaurant-woocommerce",
  //   title: "Restaurant Branding + WooCommerce Online Ordering",
  //   year: "2021",
  //   category: "side",
  //   types: ["Brand & Logo Design", "Web Design", "No-Code / E-commerce"],
  //   tagline: "Logo design, brand identity, and WooCommerce ordering system for an LA restaurant.",
  //   overview:
  //     "A Los Angeles restaurant launching during the pandemic needed a full brand identity and a way to take online orders without paying 30% commission to delivery apps. I built their brand and a custom WooCommerce ordering system.",
  //   goal:
  //     "Design a memorable restaurant brand and build a commission-free online ordering system using WooCommerce that would allow the restaurant to own their customer relationship and keep more revenue.",
  //   process:
  //     "Brand strategy → logo design → menu design → WordPress/WooCommerce build with custom PHP theme → custom checkout flow tuned for restaurant ordering (item notes, pickup time slots, curbside toggle) → deployed on Linux with Nginx.",
  //   challenge:
  //     "WooCommerce's default checkout was designed for product e-commerce, not food ordering. Customers needed to pick a pickup time slot, add special instructions per item, and receive clear order status updates — none of which WooCommerce handled natively.",
  //   solution:
  //     "Built a custom WooCommerce PHP plugin that added pickup time slot selection to checkout, per-item note fields, and a kitchen-facing order management view. Custom email templates confirmed orders in restaurant-friendly language.",
  //   result:
  //     "Restaurant processed $8k in direct orders in the first month, saving approximately $2,400 in delivery app commissions. The system handled the lunch rush (50+ simultaneous orders) without performance issues.",
  //   stack: ["WooCommerce", "WordPress", "PHP", "MySQL", "Figma", "Adobe CC", "Linux", "Nginx"],
  //   tools: ["Figma", "Adobe Illustrator", "WordPress", "PHP", "MySQL", "Linux CLI"],
  // },
  // {
  //   id: "wordpress-multisite-edu",
  //   title: "WordPress Multisite for Education Platform",
  //   year: "2024",
  //   category: "side",
  //   types: ["Web Development"],
  //   tagline: "Multi-campus WordPress Multisite network on a hardened Linux/Nginx server stack.",
  //   overview:
  //     "An independent education organization running 4 regional campuses needed a unified WordPress presence where each campus could manage its own content while sharing a global brand and plugin ecosystem.",
  //   goal:
  //     "Set up and configure a WordPress Multisite network on a production Linux server, enabling each campus to operate an independent site while the central team managed plugins, themes, and security at the network level.",
  //   process:
  //     "Provisioned Ubuntu 22.04 VPS → installed and configured Nginx, PHP-FPM, MySQL → installed WordPress Multisite → configured per-site domain mapping → installed and network-activated shared plugins → set up automated backups to S3 → configured SSL with Let's Encrypt for all 4 domains.",
  //   challenge:
  //     "WordPress Multisite has a complex database table structure that makes plugin compatibility tricky — not all plugins work correctly in a network context. Several essential plugins required custom PHP patches to behave correctly in the network environment.",
  //   solution:
  //     "Thoroughly audited each required plugin for Multisite compatibility before installation. For incompatible plugins, wrote mu-plugins (must-use plugins) that wrapped the problematic code with network-aware logic. Documented all customizations for future maintenance.",
  //   result:
  //     "Network of 4 campus sites launched on time. Total server resource usage was significantly lower than separate WordPress installations. Network admin reported saving 4+ hours per week on plugin and security updates by managing them at the network level.",
  //   stack: ["WordPress", "PHP", "MySQL", "Linux", "Nginx"],
  //   tools: ["Linux CLI", "MySQL Workbench", "WP-CLI", "Certbot", "Bash"],
  // },
  // {
  //   id: "linux-server-hardening",
  //   title: "Linux Production Server Hardening & Deployment",
  //   year: "2023",
  //   category: "side",
  //   types: ["Web Development"],
  //   tagline: "Full Ubuntu VPS setup — Nginx, PHP-FPM, MySQL, SSL, Fail2Ban, and automated backup scripts.",
  //   overview:
  //     "A complete production server setup for a multi-tenant web hosting environment: Ubuntu VPS hardening, Nginx virtual host configuration, PHP-FPM pool isolation, MySQL, SSL, and automated backup scripting.",
  //   goal:
  //     "Configure a secure, performant Ubuntu production server capable of hosting multiple PHP/WordPress sites in isolated environments with automated security monitoring and backups.",
  //   process:
  //     "Initial Ubuntu 22.04 setup → SSH key auth, disable password auth, UFW firewall rules → install Nginx with virtual host configs per site → PHP-FPM with isolated pools per site user → MySQL with per-site databases and restricted users → Let's Encrypt SSL with auto-renewal → Fail2Ban for brute force protection → Bash backup scripts to remote S3.",
  //   challenge:
  //     "PHP-FPM pool isolation was causing file permission issues between the web server and application code. Each site's pool ran as a separate Linux user, which conflicted with how WordPress handled file uploads.",
  //   solution:
  //     "Configured Nginx and PHP-FPM with matching user ownership. WordPress uploads were directed to a shared uploads directory with carefully scoped POSIX ACLs. Bash scripts handled file permission normalization after any core/plugin updates.",
  //   result:
  //     "Server has maintained 99.97% uptime over 14 months hosting 6 sites. Zero security incidents. All SSL certificates auto-renew. Backup system has successfully restored data twice during CMS update mishaps with zero data loss.",
  //   stack: ["Linux", "Nginx", "PHP", "MySQL", "Bash"],
  //   tools: ["Linux CLI", "Nginx", "Certbot", "Fail2Ban", "MySQL", "Bash"],
  // },
  // {
  //   id: "headless-wordpress-react",
  //   title: "Headless WordPress + React Blog",
  //   year: "2023",
  //   category: "side",
  //   types: ["Web Design", "Web Development"],
  //   tagline: "WordPress as a headless CMS powering a custom React frontend with sub-1s load times.",
  //   overview:
  //     "Rebuilt a personal blogging platform using WordPress as a headless CMS (REST API) with a completely custom React frontend, achieving dramatic performance improvements over a traditional WordPress theme.",
  //   goal:
  //     "Build a decoupled architecture that uses WordPress's familiar editorial experience on the backend while serving content through a React frontend with modern performance characteristics — static generation, optimized images, and near-instant navigation.",
  //   process:
  //     "Set up WordPress on Linux/Nginx with the REST API configured and locked down for public reads only. Built the React frontend with client-side routing, Axios for API fetching, and a custom caching layer. Designed a minimal editorial blog UI in Figma before building.",
  //   challenge:
  //     "The WordPress REST API exposes a lot of unnecessary data in its default responses, which was causing large payload sizes. Image handling was also non-trivial — WordPress URL structures had to be rewritten for the decoupled frontend.",
  //   solution:
  //     "Wrote a custom WordPress plugin that filtered REST API responses to only include necessary fields, cutting payload sizes by 68%. Built a custom image component that used WordPress's generated sizes with responsive srcset attributes.",
  //   result:
  //     "Lighthouse performance score: 98. Time-to-first-byte: 180ms. The architecture served as the template for two client project recommendations where traditional WordPress themes had been underperforming.",
  //   stack: ["WordPress", "PHP", "React", "JavaScript", "MySQL", "Linux", "Nginx"],
  //   tools: ["Figma", "WordPress", "PHP", "React", "Linux CLI"],
  // },
  // {
  //   id: "woocommerce-booking-plugin",
  //   title: "Custom WooCommerce Booking Plugin",
  //   year: "2023",
  //   category: "side",
  //   types: ["Web Development"],
  //   tagline: "A bespoke PHP plugin adding appointment booking, staff assignment, and calendar sync to WooCommerce.",
  //   overview:
  //     "A service business needed WooCommerce to function as a full appointment booking system — with service-specific time slots, staff assignment, customer SMS reminders, and Google Calendar sync. No existing plugin met all requirements.",
  //   goal:
  //     "Build a custom WooCommerce PHP plugin that transforms the standard e-commerce checkout into a sophisticated appointment booking system tailored to a service business's specific operational workflow.",
  //   process:
  //     "Mapped the client's booking workflow in detail — services, staff, availability rules, confirmation and reminder sequences. Designed the admin UI in Figma. Built the plugin as an OOP PHP plugin with custom WooCommerce hooks, a custom database table for appointments, and a REST API endpoint for the calendar sync.",
  //   challenge:
  //     "WooCommerce's inventory and order management system was not designed for time-based bookings. Preventing double-bookings when two customers simultaneously attempted to book the same slot required a database-level locking strategy.",
  //   solution:
  //     "Used MySQL row-level locking within a PHP transaction for the booking slot reservation step. A reservation table with 5-minute expiry handled provisional holds during checkout. Cron jobs cleared expired reservations and sent reminder notifications.",
  //   result:
  //     "Plugin deployed and handling 100+ bookings per week with zero double-booking incidents in 18 months of operation. Client replaced two external SaaS tools with this plugin, saving $180/month.",
  //   stack: ["WooCommerce", "PHP", "JavaScript", "MySQL", "WordPress"],
  //   tools: ["PHP", "MySQL", "WordPress", "Figma", "Postman"],
  // },
  // {
  //   id: "coffee-brand-identity",
  //   title: "Artisan Coffee Roaster Brand Identity",
  //   year: "2023",
  //   category: "side",
  //   types: ["Brand & Logo Design"],
  //   tagline: "Complete brand identity for an LA artisan coffee roaster — logo, packaging, and brand guide.",
  //   overview:
  //     "Brand identity project for a specialty coffee roaster launching in Los Angeles. Delivered logo design, packaging design for 3 coffee bag SKUs, brand guide, and digital asset library.",
  //   goal:
  //     "Create a brand identity for an artisan coffee roaster that communicates exceptional quality and local craft, while standing out on crowded specialty coffee shelves and resonating with the LA coffee culture.",
  //   process:
  //     "Brand positioning workshop → competitive visual landscape audit → logo concept development (3 directions) → client refinement → full brand guide → packaging design for 3 bag sizes → digital asset creation for social and web.",
  //   challenge:
  //     "The specialty coffee market has strong visual clichés — minimalist Scandinavian aesthetics, geographic maps, vintage serif typefaces. Designing something original that still felt credibly 'specialty coffee' required breaking from those conventions intentionally.",
  //   solution:
  //     "Drew inspiration from LA's multicultural energy rather than European coffee traditions. The logo incorporated a bold geometric icon inspired by Colombian geometric folk art (referencing the owner's heritage) with modern, clean typography. The color palette used warm terracotta and deep espresso tones.",
  //   result:
  //     "Brand launched at a local farmers market and attracted immediate retail partnership inquiries from 3 independent cafes. The packaging won a regional design award nomination. Client expanded from 1 roast to 4 within the first year.",
  //   stack: ["Figma", "Adobe Illustrator", "Adobe CC"],
  //   tools: ["Adobe Illustrator", "Adobe InDesign", "Figma", "Adobe Photoshop"],
  // },
  // {
  //   id: "figma-plugin-tokens",
  //   title: "Figma Plugin — Design Token Exporter",
  //   year: "2023",
  //   category: "side",
  //   types: ["UI/UX Design", "Web Development"],
  //   tagline: "A Figma plugin that exports design tokens from your file to CSS custom properties in one click.",
  //   overview:
  //     "Built a Figma plugin that scans a Figma file for defined color, spacing, and typography styles, then exports them as CSS custom properties or JSON for use in code — eliminating manual token documentation.",
  //   goal:
  //     "Automate the tedious process of manually copying design tokens from Figma to code, creating a one-click export that generates production-ready CSS custom properties from Figma local styles.",
  //   process:
  //     "Learned the Figma Plugin API. Scoped the token types to export: color styles → CSS custom properties, text styles → font-family/size/weight/line-height variables, effect styles → box-shadow variables. Built the plugin UI with vanilla JS/HTML within Figma's iframe sandbox. Implemented preview mode before export.",
  //   challenge:
  //     "Figma's color API returns values in RGBA float format (0–1 range), which required precise conversion to hex, RGB, and HSL for the CSS output. Typography values also had platform-specific formatting differences between Figma and CSS spec.",
  //   solution:
  //     "Built a comprehensive type conversion library as a standalone JS module with full test coverage. Added output format selection (hex, RGB, HSL, CSS custom properties, JSON) so the plugin could serve multiple workflow types.",
  //   result:
  //     "Plugin used across 3 active design systems. Saves approximately 2 hours of manual token documentation per design system update. Shared with the design community and received positive feedback on Figma Community.",
  //   stack: ["JavaScript", "Figma"],
  //   tools: ["Figma API", "JavaScript", "HTML/CSS"],
  // },
  // {
  //   id: "react-component-library",
  //   title: "React UI Component Library",
  //   year: "2023",
  //   category: "side",
  //   types: ["UI/UX Design", "Web Development"],
  //   tagline: "An open-source React + TypeScript component library with Tailwind and Storybook documentation.",
  //   overview:
  //     "Built a reusable UI component library in React with TypeScript that implements a clean, accessible design system. Used as the foundation for multiple client projects and published as an open-source package.",
  //   goal:
  //     "Create a well-documented, accessible React component library that accelerates frontend development on new projects while maintaining design consistency and code quality standards.",
  //   process:
  //     "Defined the component scope based on most-used patterns: buttons, inputs, cards, modals, navigation, data display. Designed the token system in Figma first. Built each component in TypeScript with full prop types, accessibility attributes, and keyboard navigation. Documented in Storybook with live examples.",
  //   challenge:
  //     "Balancing flexibility (allowing consumers to customize components) with consistency (maintaining design system integrity) is a constant tension in component library design. Too flexible and the library provides no value; too rigid and it can't serve real-world projects.",
  //   solution:
  //     "Adopted a compound component pattern for complex components, exposing sub-components that could be composed flexibly while maintaining structural integrity. Design tokens were exposed as CSS custom properties, allowing theme overrides without touching component code.",
  //   result:
  //     "Library is used in 4 active projects. Component count grew from 12 to 31 over 8 months. Time to scaffold a new UI feature on consuming projects is consistently 60% faster than building from scratch.",
  //   stack: ["React", "TypeScript", "Tailwind CSS", "JavaScript"],
  //   tools: ["Figma", "Storybook", "TypeScript", "VS Code"],
  // },
  // {
  //   id: "social-media-system",
  //   title: "Social Media Design System (80+ Templates)",
  //   year: "2022",
  //   category: "side",
  //   types: ["Brand & Logo Design"],
  //   tagline: "80+ branded social media templates in Figma covering Instagram, LinkedIn, and Stories.",
  //   overview:
  //     "Designed a comprehensive social media template system for a lifestyle brand — 80+ templates covering Instagram posts and carousels, LinkedIn posts, Instagram Stories, and Reels covers — all locked to brand guidelines and set up for easy duplication by non-designers.",
  //   goal:
  //     "Create a scalable social media template system that allows a non-designer marketing team to produce on-brand content at volume without compromising visual quality.",
  //   process:
  //     "Audited the brand guide and existing social content. Designed master templates for each format with locked brand elements (logo, colors, typefaces) and editable zones (text, images, backgrounds). Organized in a Figma library with clear naming and auto-layout for easy editing.",
  //   challenge:
  //     "The non-designer marketing team had varying levels of Figma proficiency. Templates needed to be designed so that even a first-time Figma user could swap an image and update text without breaking the layout.",
  //   solution:
  //     "Used auto-layout throughout with clearly labeled layers, visible edit zones, and hidden/locked structural layers. Created a tutorial doc with annotated screenshots covering the 5 most common template edits. Added component instances from the brand asset library so image swaps auto-snapped to correct proportions.",
  //   result:
  //     "Team went from producing 4–6 posts per week to 15–20 within the first month of using the system. Visual quality consistency across posts improved measurably. The system was onboarded to 3 team members with zero Figma training beyond the 10-minute doc.",
  //   stack: ["Figma", "Adobe CC"],
  //   tools: ["Figma", "Adobe Photoshop", "Adobe Illustrator"],
  // },
  // {
  //   id: "wellness-rebrand",
  //   title: "Wellness Startup Complete Rebrand",
  //   year: "2021",
  //   category: "side",
  //   types: ["Brand & Logo Design"],
  //   tagline: "Full rebrand from positioning through visual identity for a Series A wellness SaaS.",
  //   overview:
  //     "A wellness SaaS startup preparing for a Series A round needed a brand that could support both B2C marketing and enterprise B2B sales conversations. The existing brand felt consumer-generic. I led a complete rebrand from positioning strategy through final identity system.",
  //   goal:
  //     "Develop a new brand identity that positions the startup credibly in both the consumer wellness and enterprise wellness markets, supporting their Series A pitch deck and product launch.",
  //   process:
  //     "Stakeholder workshops to align on target segments and brand personality. Competitive brand mapping across wellness, SaaS, and health-tech sectors. Developed 4 strategic brand territories. Client selected one direction; expanded into full logo, typography, color system, illustration style, and brand guide.",
  //   challenge:
  //     "The dual B2C/B2B audience created real tension in the visual identity. B2C wellness brands typically lean warm, organic, and personal. B2B/enterprise brands lean cool, structured, and professional. Finding a visual language that could credibly work in both contexts was the core challenge.",
  //   solution:
  //     "Designed a modular identity with two visual modes: a warm, human expression for B2C channels (soft tones, organic shapes, lifestyle photography) and a structured, confident expression for B2B (grid-based layouts, clear data visualization aesthetic, business photography). Both modes shared the same logo and core palette.",
  //   result:
  //     "Brand launched 2 months before the Series A pitch. The company closed a $3.2M Series A round. Investors cited the brand's professional quality as contributing to their confidence in the team's execution ability.",
  //   stack: ["Figma", "Adobe CC", "Adobe Illustrator"],
  //   tools: ["Figma", "Adobe Illustrator", "Adobe InDesign", "FigJam"],
  // },
  // {
  //   id: "photographer-squarespace",
  //   title: "Photographer Portfolio — Custom Squarespace Design",
  //   year: "2021",
  //   category: "side",
  //   types: ["Web Design"],
  //   tagline: "A bespoke Squarespace portfolio with deep CSS/JS customization for a professional photographer.",
  //   overview:
  //     "A professional commercial photographer needed a portfolio site that did justice to their work — not the constrained, template-ish look of stock Squarespace. I designed the visual direction and applied deep CSS/JS customization to achieve a fully custom look within Squarespace.",
  //   goal:
  //     "Build a visually exceptional photography portfolio on Squarespace that far exceeds the platform's default aesthetic through custom CSS/JavaScript injection, while maintaining the client's ability to self-manage content.",
  //   process:
  //     "Photography review and curation with the client to select portfolio pieces. Designed the visual concept in Figma — full-bleed gallery, editorial navigation, hover effects. Built within Squarespace using the most flexible template as a base, then applied CSS and JavaScript overrides for every non-standard visual element.",
  //   challenge:
  //     "Squarespace's gallery component had rigid hover behavior and layout constraints that conflicted with the editorial layout I designed. Overriding it required reverse-engineering the platform's CSS specificity and animation system.",
  //   solution:
  //     "Injected a custom JavaScript module that intercepted Squarespace's gallery rendering and applied custom hover effects using CSS transitions. Used MutationObserver to handle Squarespace's dynamic content loading reliably.",
  //   result:
  //     "Portfolio launched and the photographer received 3 new commercial bookings within the first month from clients who found them online. One client specifically mentioned the website's visual quality as a deciding factor.",
  //   stack: ["Squarespace", "CSS", "JavaScript", "Figma"],
  //   tools: ["Figma", "Squarespace", "Chrome DevTools"],
  // },
  // {
  //   id: "membership-wordpress",
  //   title: "WordPress Membership Site",
  //   year: "2020",
  //   category: "side",
  //   types: ["Web Design", "Web Development"],
  //   tagline: "Gated membership site with tiered access, custom PHP hooks, and a branded member dashboard.",
  //   overview:
  //     "Built a gated membership platform using WordPress with a fully custom PHP theme, tiered membership access control, and a branded member dashboard — allowing the client to deliver digital content to paid subscribers.",
  //   goal:
  //     "Build a WordPress membership site with tiered access control that allows the client to sell digital content subscriptions at multiple price points, with a polished member experience that matches the premium brand.",
  //   process:
  //     "Designed wireframes for all membership tiers and member dashboard states in Figma. Built a fully custom WordPress theme in PHP with no page builder. Implemented membership access control with custom PHP logic and hooks. Set up Stripe payment integration through a lightweight WooCommerce Subscriptions setup.",
  //   challenge:
  //     "Custom PHP theme development with tiered membership access created complex conditional logic throughout the templates — every content piece needed to check user subscription level and render accordingly. Managing this cleanly across 40+ template files required careful architecture.",
  //   solution:
  //     "Built a central membership helper class in PHP that handled all access checks through a clean API (`is_member_tier($user_id, $tier)`) rather than scattered conditional checks. Every template called this helper, keeping business logic out of the presentation layer.",
  //   result:
  //     "Site launched with 3 membership tiers. Converted 120 subscribers in the first 2 months. Churn rate was minimal, which the client attributed to the polished member dashboard that made the premium experience feel tangible.",
  //   stack: ["WordPress", "PHP", "MySQL", "JavaScript", "CSS3"],
  //   tools: ["Figma", "WordPress", "PHP", "MySQL", "Stripe Dashboard"],
  // },
];

export const MAIN_PROJECTS = PROJECTS.filter((p) => p.category === "main");
export const SIDE_PROJECTS = PROJECTS.filter((p) => p.category === "side");
