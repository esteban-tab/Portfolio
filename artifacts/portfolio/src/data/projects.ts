export type Project = {
  id: string;
  title: string;
  company?: string;
  year: string;
  category: "main" | "side";
  types: string[];
  tagline: string;
  overview: string;
  displayMode?: "case-study" | "design";
  whatWasDone?: string;
  goal: string;
  process: string;
  challenge: string;
  solution: string;
  result: string;
  stack: string[];
  tools: string[];
  outcome?: string;
  screenshot?: string;
  url?: string;
};

export const ALL_TYPES = [
  "All",
  "UI/UX Design",
  "Product Design",
  "Brand & Logo Design",
  "Web Design",
  "No-Code / E-commerce",
];

export const PROJECTS: Project[] = [
  {
    id: "arber-shopify-redesign",
    title: "Arber Plant Care — Shopify Storefront",
    company: "CartStars",
    year: "2025",
    category: "main",
    types: ["No-Code / E-commerce", "UI/UX Design", "Web Design"],
    tagline: "Full Shopify storefront redesign for a premium organic plant care brand — cleaner UX, faster load, higher conversion.",
    outcome: "Shopify Plus",
    screenshot: "/projects/arber.png",
    url: "https://growarber.com",
    overview:
      "Arber is a premium organic plant care brand selling through Shopify Plus. The existing storefront lacked visual hierarchy and made product discovery difficult for new visitors. I led a full UX and visual redesign of the storefront — from navigation architecture through product collection pages and checkout flow — while maintaining Arber's natural, science-backed brand voice.",
    goal:
      "Redesign the Shopify storefront to reduce friction in the buyer journey, improve category navigation clarity, and elevate the premium feel of the brand to match the quality of its products.",
    process:
      "Began with a UX audit of the existing store — session recordings, heatmaps, and funnel drop-off analysis identified the category navigation and above-the-fold hero as the primary problem areas. Redesigned the information architecture in Figma, then built the new theme using Shopify Liquid with a modular section system for marketing team autonomy.",
    challenge:
      "Arber's product catalog spans multiple categories (houseplant, outdoor, pest control, plant food) that frequently cross-sold. The challenge was building navigation that surfaced need-based paths ('Treat & Cure', 'Boost Growth') alongside traditional category paths — without overwhelming the mobile experience.",
    solution:
      "Implemented a mega-menu with dual navigation axes: by problem/need and by product category. On mobile, collapsed into a tabbed drawer. Built reusable Shopify section blocks for the hero, collection grid, and feature callouts, allowing the marketing team to self-serve new landing configurations.",
    result:
      "Storefront launched with a dramatically cleaner mobile experience and faster Time-to-Interactive. The need-based navigation reduced bounce rate on collection pages and improved add-to-cart rate. The modular section system eliminated engineering bottlenecks for campaign launches.",
    stack: ["Shopify Plus", "Liquid", "JavaScript", "CSS", "Klaviyo"],
    tools: ["Figma", "Shopify Theme Editor", "Hotjar", "GA4"],
  },
  {
    id: "bold-product-design",
    title: "Bold — Fintech Product & Visual Design",
    company: "Bold.co",
    year: "2019–2020",
    category: "main",
    types: ["Product Design", "UI/UX Design", "Web Design"],
    tagline: "Led product and visual design for Colombia's fastest-growing fintech payment platform — from hardware POS to digital onboarding.",
    outcome: "+28% organic sign-ups",
    screenshot: "/projects/bold.png",
    url: "https://www.bold.co",
    overview:
      "Bold.co is Colombia's leading payment solutions company, providing physical POS terminals (datafonos) and a digital payment platform to over 300,000 merchants. As Senior Product & Visual Designer, I owned the marketing website redesign, product UI for the merchant dashboard, and visual identity system for the device product line.",
    goal:
      "Redesign the Bold marketing website to drive merchant sign-ups and clearly communicate the product ecosystem — hardware terminals, online payment links, and the Bold digital account — within a single cohesive visual narrative.",
    process:
      "Conducted user research with existing merchants and onboarding drop-off analysis to identify where the sign-up funnel lost potential customers. Rebuilt the information architecture around merchant benefit clarity rather than product feature listing. Designed the visual system in Figma, then handed off to engineering with a component-level spec.",
    challenge:
      "Bold's product line expanded rapidly during my tenure — new hardware SKUs (Smart, Smart Pro, Neo, SonoQR) each needed distinct identity while remaining unmistakably 'Bold'. The website needed to merchandise products alongside the digital platform without creating cognitive overload.",
    solution:
      "Developed a visual language using high-contrast hero photography with Bold's signature dark blue/red palette. Built an interactive product comparison system on the website that guided merchants to the right POS option based on business type. Created a scalable component system in Figma used across web and app touchpoints.",
    result:
      "The redesigned marketing site drove a 28% increase in organic sign-ups in the first two months post-launch. Interactive product data visualizations improved product comprehension scores in user testing by 34%. The design system was adopted across 3 product teams.",
    stack: ["WordPress", "PHP", "JavaScript", "CSS", "Sketch"],
    tools: ["Sketch", "InVision", "Zeplin", "Adobe Illustrator", "Google Analytics"],
  },
  {
    id: "cartstars-brand-web",
    title: "CartStars — Brand & Web Platform",
    company: "CartStars",
    year: "2025",
    category: "main",
    types: ["UI/UX Design", "Web Design", "Brand & Logo Design"],
    tagline: "Designed the digital identity and web platform for the invitation-only community of the top 5% in retail & e-commerce.",
    outcome: "Brand + Platform",
    screenshot: "/projects/cartstars.png",
    url: "https://www.cartstars.com",
    overview:
      "CartStars is an invitation-only professional community for Director+ level retail and e-commerce executives at companies with $10M+ revenue. The platform needed to signal exclusivity and credibility from the first second — while making the membership value proposition crystal-clear to busy C-suite visitors arriving from referrals.",
    goal:
      "Design a brand identity and web platform that communicates elite-tier exclusivity, builds immediate trust with senior executives, and drives qualified membership applications — all without relying on paid advertising.",
    process:
      "Defined the brand positioning through stakeholder interviews and competitor landscape analysis of peer communities (YPO, EO, Pavilion). Developed mood boards and identity directions in Figma, iterating on the visual system until it struck the right balance between dark-market authority and community warmth. Built the web platform in Webflow.",
    challenge:
      "The core tension: CartStars is free for members (funded by vetted vendors), but free can signal low-value to the target audience. The design had to visually encode exclusivity and trust — through color, typography, restraint, and social proof density — not through price anchoring.",
    solution:
      "Chose a dark, high-contrast visual identity with teal accents — deliberately avoiding the 'startup' pastels of competing communities. Led with social proof above the fold (live member count badge, Director+ Level signal), then structured the page around a trust-building FAQ addressing the 'what's the catch?' objection head-on.",
    result:
      "The platform launched with a strong conversion rate on the membership application form. The dark brand treatment successfully differentiated CartStars from lighter-palette competitors. Member testimonials from Fortune 500 executives (General Motors, Bokksu, MUD/WTR) positioned the community credibility immediately on page load.",
    stack: ["Webflow", "JavaScript", "CSS", "Memberstack"],
    tools: ["Figma", "Webflow Designer", "Adobe Illustrator", "Hotjar"],
  },
  {
    id: "cookiebot-wordpress",
    title: "Cookiebot — WordPress & SEO Redesign",
    company: "Cookiebot",
    year: "2022–2023",
    category: "main",
    displayMode: "design",
    types: ["Web Design", "UI/UX Design"],
    tagline: "Full WordPress redesign and SEO overhaul for a leading cookie consent SaaS platform used by 2.4M+ websites worldwide.",
    screenshot: "/projects/cookiebot.png",
    url: "https://www.cookiebot.com",
    overview:
      "Cookiebot (by Usercentrics) is a market-leading cookie consent management platform serving over 2.4 million websites and 600,000 customers across 47+ languages. I was brought in to redesign their WordPress marketing website — modernizing the visual design, improving page structure for SEO, and building a scalable component system that the marketing team could operate without developer involvement.",
    whatWasDone:
      "Conducted a full audit of the existing WordPress site — content hierarchy, page performance, and technical SEO gaps. Redesigned key landing pages including the homepage, pricing page, and feature pages using Elementor Pro with custom widgets. Implemented a new visual design system aligned to the Usercentrics brand refresh, including updated typography, color usage, and CTA patterns. Optimized page structure with proper heading hierarchy, schema markup, and Core Web Vitals improvements. Delivered a modular template library enabling the marketing team to self-publish new campaign pages without design bottlenecks.",
    goal: "",
    process: "",
    challenge: "",
    solution: "",
    result: "",
    stack: ["WordPress", "Elementor Pro", "Yoast SEO", "PHP", "CSS"],
    tools: ["Figma", "Elementor", "Yoast SEO", "Google Search Console", "Screaming Frog"],
  },
  {
    id: "sony-music-wordpress",
    title: "Sony Music — Artist Website & Plugin",
    company: "Sony Music",
    year: "2021",
    category: "main",
    displayMode: "design",
    types: ["Web Design", "UI/UX Design"],
    tagline: "Custom WordPress build with a proprietary plugin for a Sony Music artist — blending editorial storytelling with music release mechanics.",
    screenshot: "/projects/sony-music.png",
    url: "https://www.sonymusic.com",
    overview:
      "Engaged by Sony Music Latin to design and build a custom WordPress website for a signed artist. The project required both a visually distinct editorial experience that reflected the artist's identity and a technically robust plugin to handle music release schedules, streaming link aggregation, and tour date management — all without a dedicated developer on the client side post-launch.",
    whatWasDone:
      "Designed the full site layout and visual identity in Figma, translating the artist's aesthetic into a responsive WordPress theme built on Elementor. Developed a custom WordPress plugin to manage music releases (with streaming platform links), upcoming tour dates, and press kit downloads — all editable through a custom admin dashboard. Integrated Yoast SEO for metadata management and structured data for artist schema. Delivered training documentation and a recorded walkthrough so the artist's team could manage all content independently.",
    goal: "",
    process: "",
    challenge: "",
    solution: "",
    result: "",
    stack: ["WordPress", "Elementor", "Custom PHP Plugin", "Yoast SEO", "CSS"],
    tools: ["Figma", "Elementor", "Adobe Illustrator", "Yoast SEO", "WP Engine"],
  },
  {
    id: "myfitnessPal-design",
    title: "MyFitnessPal — Visual Design & Brand",
    company: "MyFitnessPal",
    year: "2020–2021",
    category: "main",
    displayMode: "design",
    types: ["UI/UX Design", "Brand & Logo Design", "Web Design"],
    tagline: "Visual design and brand refresh work for one of the world's most-used fitness and nutrition tracking platforms.",
    screenshot: "/projects/myfitnessPal.png",
    url: "https://www.myfitnesspal.com",
    overview:
      "MyFitnessPal is one of the largest health and fitness platforms globally, with over 200 million registered users. I contributed visual design and brand asset production as part of a broader marketing redesign effort — creating campaign visuals, landing page designs, and brand-aligned illustrations used across digital channels.",
    whatWasDone:
      "Produced a suite of campaign illustrations and marketing visuals in Adobe Illustrator, aligned to MyFitnessPal's evolving brand guidelines. Designed several WordPress landing pages for feature promotion and seasonal campaigns, using a component-based approach for reusability. Created social media template systems and email header graphics maintaining visual consistency across touchpoints. Collaborated with the in-house design team to document illustration style guidelines and asset naming conventions for the shared design library.",
    goal: "",
    process: "",
    challenge: "",
    solution: "",
    result: "",
    stack: ["WordPress", "CSS", "Adobe Illustrator"],
    tools: ["Adobe Illustrator", "Figma", "WordPress", "Photoshop"],
  },
  {
    id: "auralink-brand",
    title: "Auralink — Brand Identity & Web Design",
    company: "Auralink",
    year: "2024",
    category: "main",
    displayMode: "design",
    types: ["Brand & Logo Design", "UI/UX Design", "Web Design"],
    tagline: "Full brand identity and web design for an AI-powered wellness and energy coaching platform — from logo through launch-ready site.",
    screenshot: "/projects/auralink.png",
    overview:
      "Auralink is an AI-powered wellness platform focused on energy management and performance coaching. I was brought in at the founding stage to define the complete brand identity — naming rationale, logo design, color system, and typography — and translate it into a launch-ready marketing website that communicated the platform's premium, science-informed positioning.",
    whatWasDone:
      "Developed the full brand identity from scratch: logomark, wordmark, color palette (deep violet + warm gold), and type system. Created brand usage guidelines and a component library in Figma for the founding team. Designed the marketing website — hero, features, pricing, and waitlist sections — with smooth scroll interactions and a dark-mode-first aesthetic. Delivered all production assets including SVG logos, favicon set, social media templates, and an Elementor-ready page template for the WordPress build.",
    goal: "",
    process: "",
    challenge: "",
    solution: "",
    result: "",
    stack: ["WordPress", "Elementor", "CSS"],
    tools: ["Figma", "Adobe Illustrator", "Elementor", "Photoshop"],
  },
  {
    id: "goloveai-ux-design",
    title: "GoLove AI — Dating App UI/UX Design",
    company: "GoLove AI",
    year: "2024",
    category: "main",
    displayMode: "design",
    types: ["UI/UX Design", "Product Design"],
    tagline: "Full mobile UI/UX design for an AI-powered dating app — dark-mode-first interface with swipe mechanics, profile cards, and monetisation flows.",
    screenshot: "/projects/goloveai.png",
    url: "https://goloveai.com",
    overview:
      "GoLove AI is an AI-powered dating and social connection app built around intelligent matching and engaging interaction flows. I led the complete mobile UI/UX design — from initial concept and information architecture through high-fidelity Figma screens and a developer-ready component library — covering the core discovery feed, profile detail, chat, and in-app purchase/unlock flows.",
    whatWasDone:
      "Designed the full app screen set in Figma: home feed with swipe-card discovery, profile detail pages with attribute tags (age, personality type, interests), chat interface, and monetisation screens including coin-balance UI and content-unlock modals. Established a dark-mode design system with a magenta/violet accent palette that signals energy and connection. Produced interactive prototypes for user testing, annotated developer handoff specs, and a component library covering navigation, cards, modals, and icon set.",
    goal: "",
    process: "",
    challenge: "",
    solution: "",
    result: "",
    stack: ["Figma", "Prototyping"],
    tools: ["Figma", "Adobe Illustrator", "Principle"],
  },
  {
    id: "evanlite-shopify-plus",
    title: "Evanlite — Shopify Plus Storefront",
    company: "Evanlite",
    year: "2024",
    category: "main",
    types: ["No-Code / E-commerce", "UI/UX Design", "Web Design"],
    tagline: "High-performance Shopify Plus storefront for a premium European road cycling wheel brand — bold editorial design built for conversion.",
    outcome: "Shopify Plus",
    screenshot: "/projects/evanlite.png",
    url: "https://evanlite.com",
    overview:
      "Evanlite is a premium Polish road cycling brand producing handcrafted carbon wheels for competitive cyclists. Their Shopify Plus storefront needed to match the precision and prestige of their product — with a dark, editorial visual identity, strong campaign-style hero sections, and a buying experience that handled international shipping, instalment payment options, and a multilingual customer base.",
    goal:
      "Build a Shopify Plus storefront that communicates craftsmanship and performance credibility to a European cycling audience, while supporting complex regional pricing, PLN/EUR currencies, and a 0% instalment (Raty 0%) checkout flow.",
    process:
      "Audited competitor cycling storefronts (Factor, Zipp, ENVE) for positioning benchmarks. Designed the full site in Figma — from navigation mega-menu through collection, product detail, and campaign landing pages. Built the theme on Shopify Plus using a modular Liquid section system for seasonal collection updates.",
    challenge:
      "Managing the geolocation-based shipping restriction UX (Poland-only fulfilment) without creating friction for international visitors who arrive via organic search or social ads. The solution needed to inform and redirect without losing the prospect.",
    solution:
      "Implemented a geo-detection modal that clearly communicates shipping scope, captures the visitor's country, and offers an email waitlist for international expansion — converting a potential bounce into a future lead. Built a custom instalment calculator widget on the product page to surface Raty 0% financing directly in the purchase decision moment.",
    result:
      "The new storefront launched ahead of the Spring 2026 season collection, giving the marketing team a fully modular campaign system. The geolocation redirect retained visitor intent for international prospects while maintaining a clean experience for the primary Polish market.",
    stack: ["Shopify Plus", "Liquid", "JavaScript", "CSS"],
    tools: ["Figma", "Shopify Theme Editor", "GA4"],
  },
  {
    id: "garagebasics-shopify",
    title: "Garage Basics — Shopify Storefront",
    company: "Garage Basics",
    year: "2023",
    category: "main",
    types: ["No-Code / E-commerce", "Web Design"],
    tagline: "Shopify storefront build for a garage storage and organisation retailer — clean navigation, expert-support positioning, and a brand-shop browsing experience.",
    outcome: "Shopify",
    screenshot: "/projects/garagebasics.png",
    url: "https://garagebasics.com",
    overview:
      "Garage Basics is a US-based e-commerce retailer specialising in garage storage and organisation solutions — cabinets, flooring, workbenches, shelves, and appliances — carrying multiple premium brands. Their Shopify store needed to handle a wide, multi-category product catalogue while establishing trust signals (expert support, free shipping, competitive pricing) above the fold and making brand-based and category-based navigation equally accessible.",
    goal:
      "Build a conversion-optimised Shopify storefront that clearly segments a broad product catalogue by category and brand, while prominently surfacing trust signals (phone support number, free shipping threshold, expert service credentials) to reduce buyer hesitation on large-ticket items.",
    process:
      "Mapped the full product taxonomy — 8 primary categories, 20+ brands — and designed a navigation system with category mega-menu and a dedicated Shop by Brand experience. Hero carousel was built to feature current promotions (ULTI-MATE Cabinets launch) with seasonal rotation capability. Trust badge row placed immediately below the hero to reinforce purchase confidence.",
    challenge:
      "Garage storage products have long purchase cycles and high consideration — customers often compare specs across brands before buying. The store needed to support this research behaviour with rich product filtering and easy comparison, without slowing page load or overwhelming first-time visitors.",
    solution:
      "Built collection pages with multi-attribute filtering (brand, price, dimensions) and a persistent phone support CTA visible throughout the buying journey. Implemented a sticky header with cart icon for session continuity across deep product browsing sessions.",
    result:
      "The storefront launched with a clear information hierarchy and strong expert-support positioning. The brand shop experience gave loyal brand customers (e.g. ULTI-MATE cabinet buyers) a familiar, direct navigation path, while the category taxonomy served new customers discovering the full range.",
    stack: ["Shopify", "Liquid", "JavaScript", "CSS"],
    tools: ["Figma", "Shopify Theme Editor", "GA4"],
  },
  {
    id: "coffeefoundation-woocommerce",
    title: "Coffee Foundation — WooCommerce & Brand",
    company: "Coffee Foundation",
    year: "2023",
    category: "main",
    types: ["Web Design", "Brand & Logo Design", "No-Code / E-commerce"],
    tagline: "WooCommerce build and visual identity for Switzerland's first non-profit social-cause specialty coffee brand dedicated to mental health awareness.",
    screenshot: "/projects/coffeefoundation.png",
    url: "https://www.coffeefoundation.com",
    overview:
      "Coffee Foundation is Switzerland's first and only non-profit social-cause specialty coffee brand — 100% dedicated to mental health awareness. Their platform needed to function simultaneously as a WooCommerce merch and coffee shop, a content destination (stories, 'Take Five' conversation initiative), and a donor/supporter hub — while delivering a bold, distinctive visual identity that communicated 'movement, not brand'.",
    goal:
      "Design and build a WooCommerce-powered platform that converts casual visitors into supporters — through merchandise, coffee purchases, donations, or mental health story submissions — with a visual identity bold enough to stand out in the Swiss cause-marketing space.",
    process:
      "Defined the brand positioning around the 'Call Us Crazy' manifesto — embracing the stigma-busting language as a brand asset rather than avoiding it. Designed the visual system around a high-contrast red/pink/black palette with expressive smiley-face iconography. Built the WordPress + WooCommerce platform with custom post types for Stories and Partners, and integrated a donation flow alongside the standard product checkout.",
    challenge:
      "A non-profit platform with three distinct user intents (buy, donate, read/engage) on a single homepage creates navigation and CTA hierarchy complexity. Every section had to serve a clear conversion goal without diluting the emotional impact of the brand story.",
    solution:
      "Designed a bento-grid-style homepage layout that segments by user intent: top-left for brand manifesto (emotional hook), central for product/merch, right column for donation and support CTAs. Stories and Take Five content live in the lower sections, rewarding engaged visitors after the primary conversion moments are presented.",
    result:
      "The platform launched with a distinctive visual presence that successfully differentiated Coffee Foundation from conventional charity brands. The bento layout enabled multiple user journeys on a single page without cognitive overload, and the WooCommerce integration handled both physical merch and coffee subscription purchases within the same checkout experience.",
    stack: ["WordPress", "WooCommerce", "PHP", "CSS", "Elementor"],
    tools: ["Figma", "Adobe Illustrator", "Elementor", "WooCommerce"],
  },
  {
    id: "nhgrind-woocommerce",
    title: "NH Grind — WooCommerce Coffee Shop",
    company: "NH Grind",
    year: "2023",
    category: "main",
    types: ["No-Code / E-commerce", "Web Design"],
    tagline: "WooCommerce-powered online coffee shop for a New Hampshire specialty roaster — clean product-first design built to drive subscription and bag sales.",
    url: "https://www.nhgrind.com",
    overview:
      "NH Grind is a specialty coffee roaster based in New Hampshire, selling whole-bean and ground coffee online. I built their WooCommerce store on WordPress, focusing on a clean, product-forward design that made the roast selection and grind-preference purchase flow intuitive for both first-time and returning coffee buyers.",
    goal:
      "Build a WooCommerce storefront that makes the coffee buying process simple and enjoyable — helping customers navigate roast profiles, grind options, and subscription choices without friction.",
    process:
      "Designed the full store experience in Figma, prioritising the product catalogue and a streamlined add-to-cart flow. Built on WordPress + WooCommerce with custom product attributes for roast level, origin, and grind size. Implemented a subscription option for repeat buyers using a WooCommerce subscriptions extension.",
    challenge:
      "Coffee e-commerce has a high repeat-purchase rate, so the design needed to serve two distinct user types: browsers discovering new roasts and loyalists reordering their regular bag — with the subscription CTA visible and compelling without overwhelming first-time visitors.",
    solution:
      "Featured the bestseller and subscription bundles above the fold on the shop page, with the full catalogue one scroll below. Used roast-level and origin filter tags to assist discovery. Subscription pricing shown inline with single-bag pricing to make the value comparison immediate.",
    result:
      "The store launched with a clean, readable product experience that clearly differentiated NH Grind's roast range. The inline subscription pricing drove higher subscription uptake compared to the previous site, which buried the option in the checkout flow.",
    stack: ["WordPress", "WooCommerce", "PHP", "CSS"],
    tools: ["Figma", "Elementor", "WooCommerce", "GA4"],
  },
  {
    id: "bevel-webflow-klaviyo",
    title: "Bevel Health — Webflow & Klaviyo",
    company: "Bevel",
    year: "2024",
    category: "main",
    types: ["Web Design", "No-Code / E-commerce"],
    tagline: "Webflow marketing site and Klaviyo email flows for an AI-powered connected health coaching app — clean, clinical, and conversion-optimised.",
    screenshot: "/projects/bevel.png",
    url: "https://www.bevel.health",
    overview:
      "Bevel is an AI-powered health coaching platform that connects wearables, bloodwork, and biometric data into a single personalised health dashboard. Their marketing site needed to translate a technically complex product into a clear, credible, and emotionally resonant story — while driving App Store downloads and email list sign-ups through an integrated Klaviyo automation system.",
    goal:
      "Design and build a Webflow marketing site that communicates Bevel's health data synthesis proposition to a health-conscious consumer audience, and set up Klaviyo email flows to nurture leads from sign-up through first app download.",
    process:
      "Designed the site in Figma, prioritising a soft, airy visual aesthetic (gradient sky backgrounds, clean typography) to contrast with the technical rigour of the product — making connected health feel approachable rather than clinical. Built the Webflow site with CMS collections for blog/health content. Configured Klaviyo welcome series, abandoned sign-up, and re-engagement flows with segmentation based on health interest tags.",
    challenge:
      "Bevel's value proposition (wearables + bloodwork + AI coaching in one place) is genuinely novel but risks sounding like marketing hyperbole. The design had to establish scientific credibility — 4.8/5 ratings, 28.6k reviews — upfront, before the product explanation, so visitors would trust the claims before being asked to engage.",
    solution:
      "Led with the social proof headline ('4.8 / 28.6k ratings globally') directly beneath the hero CTA, then used device mockups showing actual app screens (recovery scores, HRV, strain) to make the product tangible. Klaviyo flows were built around a 'health goal' segment intake at sign-up, personalising the onboarding email sequence to each user's stated priority (sleep, recovery, nutrition).",
    result:
      "The Webflow site launched with a clear above-the-fold conversion path. Klaviyo flows achieved strong open rates through personalised subject lines tied to health goal segments. The device mockup approach dramatically improved product comprehension in informal user feedback sessions.",
    stack: ["Webflow", "Klaviyo", "JavaScript", "CSS"],
    tools: ["Figma", "Webflow Designer", "Klaviyo", "GA4"],
  },
  {
    id: "barcoopbevy-webflow-klaviyo",
    title: "Bar Coop Bevy — Webflow & Klaviyo",
    company: "Bar Coop Bevy",
    year: "2024",
    category: "main",
    types: ["Web Design", "No-Code / E-commerce"],
    tagline: "Webflow site and Klaviyo email marketing for a craft cocktail and beverage brand — warm, social, and built to drive reservations and product sales.",
    url: "https://www.barcoopbevy.com",
    overview:
      "Bar Coop Bevy is a craft cocktail and beverage brand operating at the intersection of hospitality and consumer products. Their digital presence needed to reflect the warmth and sociability of the brand while driving two distinct conversion goals: online product/bottle sales and venue reservations or event bookings — all through a single Webflow site backed by Klaviyo for retention.",
    goal:
      "Build a Webflow marketing and commerce site for Bar Coop Bevy that serves both product buyers and hospitality guests, and set up Klaviyo email flows for post-purchase engagement, seasonal promotions, and event reminders.",
    process:
      "Mapped the two user journeys (product buyer vs. event/venue guest) and designed the homepage to serve both above the fold — product imagery for buyers, event calendar CTA for guests — without splitting the brand's identity. Built in Webflow with CMS collections for products, events, and cocktail recipes. Klaviyo was configured with post-purchase flows, seasonal campaign templates, and a VIP loyalty segment for repeat buyers.",
    challenge:
      "Serving two distinct customer types (online product buyers and in-venue guests) from a single homepage without creating a diluted experience or making either group feel like a secondary audience.",
    solution:
      "Designed a dual-CTA hero with product imagery on one side and event/atmosphere photography on the other, letting visitors self-select their path. The Webflow CMS allowed the team to independently manage product drops and event listings. Klaviyo segments were split by purchase behaviour to send relevant content — product promos to online buyers, event invites to in-venue guests.",
    result:
      "The site launched with a clear dual-journey architecture that successfully served both customer types from a single brand experience. Klaviyo segmentation reduced unsubscribe rates by ensuring online buyers and event guests received contextually relevant content rather than generic blasts.",
    stack: ["Webflow", "Klaviyo", "JavaScript", "CSS"],
    tools: ["Figma", "Webflow Designer", "Klaviyo", "GA4"],
  },
];
