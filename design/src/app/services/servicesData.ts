export const services = [
  {
    id: "web-development",
    title: "Web Development",
    description:
      "High-performance websites and web applications designed around your business goals, usability and scalability.",
    image: "/images/work-hero-web-development.png",
    imageAlt: "Modern web application workspace showing code editor and framework UI",
    tags: ["SEO-ready", "Secure by default"],
    heroPrefix: "Build Websites",
    heroAccent: "That Perform.",
    features: [
      {
        title: "Business Websites",
        text: "Fast, responsive, SEO-ready websites that are easy to manage.",
        checks: [
          "Responsive, mobile-first pages",
          "SEO-ready structure",
          "Simple content management",
        ],
      },
      {
        title: "Web Applications",
        text: "Portals, dashboards and custom web apps built around your workflow.",
        checks: [
          "User accounts and roles",
          "Dashboards and portals",
          "Secure data handling",
        ],
      },
      {
        title: "Performance & Launch",
        text: "Speed optimization, testing, hosting setup and a smooth launch.",
        checks: [
          "Speed optimization",
          "Testing and quality checks",
          "Deployment and support",
        ],
      },
    ],
  },
  {
    id: "product-ui-ux",
    title: "Product & UI/UX",
    description:
      "Clear, intuitive digital experiences shaped around real people and real goals.",
    image: "/images/process-design-planning.jpg",
    imageAlt: "Design studio desk displaying wireframes, grid layouts, and interface systems",
    tags: ["UX research", "Product design", "Figma", "Prototyping", "Design systems"],
    heroPrefix: "Design Products",
    heroAccent: "People Understand.",
    features: [
      {
        title: "Research & Discovery",
        text: "Understand your users, goals and opportunities before choosing a direction.",
        checks: [
          "User and stakeholder interviews",
          "Journey mapping",
          "Clear product priorities",
        ],
      },
      {
        title: "Product & Interface Design",
        text: "Thoughtful user journeys and intuitive interfaces for web and mobile.",
        checks: [
          "Wireframes and prototypes",
          "Responsive interface design",
          "Accessible interactions",
        ],
      },
      {
        title: "Design Systems",
        text: "Consistent components and patterns that help teams move with clarity.",
        checks: [
          "Reusable UI components",
          "Practical design guidelines",
          "Developer-ready handoff",
        ],
      },
    ],
  },
  {
    id: "app-development",
    title: "App Development",
    description:
      "Purpose-built mobile products that keep your business close to your customers.",
    image: "/images/service-app-development.svg",
    imageAlt: "Dual mobile application interfaces showing analytics and quick actions",
    tags: ["iOS", "Android", "React Native", "API integration", "App release"],
    heroPrefix: "Build Apps",
    heroAccent: "People Keep Using.",
    features: [
      {
        title: "Mobile Applications",
        text: "Useful iOS and Android experiences built around your customers.",
        checks: [
          "iOS and Android delivery",
          "Clear mobile journeys",
          "Reliable everyday use",
        ],
      },
      {
        title: "Connected Services",
        text: "Reliable integrations that bring your product and business systems together.",
        checks: [
          "API integrations",
          "Account and data flows",
          "Scalable architecture",
        ],
      },
      {
        title: "Testing & Release",
        text: "Device testing, app store preparation and a considered launch.",
        checks: [
          "Real-device testing",
          "Store listing preparation",
          "Release support",
        ],
      },
    ],
  },
  {
    id: "digital-growth",
    title: "Digital Growth",
    description:
      "Connected campaigns and brand systems designed to compound over time.",
    image: "/images/process-launch-grow.svg",
    imageAlt: "Digital growth analytics curve and campaign performance dashboard",
    tags: ["SEO", "Digital strategy", "Content", "Analytics", "Social campaigns"],
    heroPrefix: "Grow Your Reach",
    heroAccent: "With Clear Direction.",
    features: [
      {
        title: "Search Visibility",
        text: "Technical SEO and useful content that help customers find you.",
        checks: [
          "Technical SEO foundations",
          "Search-focused content",
          "Local discovery",
        ],
      },
      {
        title: "Campaigns & Content",
        text: "Consistent digital campaigns shaped around your audience and goals.",
        checks: [
          "Campaign planning",
          "Social media content",
          "Brand-consistent creative",
        ],
      },
      {
        title: "Measure & Improve",
        text: "Clear reporting and ongoing optimization based on what works.",
        checks: [
          "Meaningful performance metrics",
          "Conversion insights",
          "Continuous improvement",
        ],
      },
    ],
  },
  {
    id: "ecommerce-cms",
    title: "E-commerce & CMS",
    description:
      "Online stores and content systems you can run yourself, from first product to growing catalogue.",
    image: "/images/service-ecommerce-cms.svg",
    imageAlt: "Online storefront product grid alongside content publishing blocks",
    tags: ["Online stores", "CMS", "Payments", "Product catalogue", "Integrations"],
    heroPrefix: "Make Selling Online",
    heroAccent: "Feel Simple.",
    features: [
      {
        title: "Online Stores",
        text: "A straightforward buying experience that works across devices.",
        checks: [
          "Product browsing and search",
          "Clear checkout journeys",
          "Responsive storefronts",
        ],
      },
      {
        title: "Content Management",
        text: "Flexible CMS tools that make it easy to keep your site up to date.",
        checks: [
          "Easy-to-edit pages",
          "Reusable content blocks",
          "Simple publishing workflows",
        ],
      },
      {
        title: "Payments & Operations",
        text: "Product, payment and delivery integrations built for your workflow.",
        checks: [
          "Payment setup",
          "Inventory and catalogue",
          "Useful integrations",
        ],
      },
    ],
  },
  {
    id: "branding-identity",
    title: "Branding & Identity",
    description:
      "A distinct, consistent identity so people recognise you everywhere they meet you.",
    image: "/images/service-branding-identity.svg",
    imageAlt: "Visual identity board featuring logo grid, typography, and brand palette",
    tags: ["Visual identity", "Brand strategy", "Guidelines", "Digital assets"],
    heroPrefix: "Build A Brand",
    heroAccent: "People Remember.",
    features: [
      {
        title: "Visual Identity",
        text: "A distinctive visual foundation that reflects what makes your business different.",
        checks: [
          "Logo and visual language",
          "Color and typography",
          "A consistent brand voice",
        ],
      },
      {
        title: "Brand Systems",
        text: "Guidelines and reusable elements that keep your brand consistent.",
        checks: [
          "Practical brand guidelines",
          "Reusable templates",
          "Flexible design elements",
        ],
      },
      {
        title: "Digital Expression",
        text: "Digital assets and experiences that bring your identity to life online.",
        checks: [
          "Web and social assets",
          "Campaign-ready visuals",
          "Consistent digital touchpoints",
        ],
      },
    ],
  },
];

export type StudioService = (typeof services)[number];
