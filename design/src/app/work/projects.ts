export type WorkProject = {
  id: string;
  slug: string;
  title: string;
  name?: string;
  category: string;
  description: string;
  coverImage?: string;
  projectUrl?: string;
  tags?: string[];
  client: string;
  industry: string;
  scope: string;
  challenge: string;
  solution: string;
  results: string;
  gallery?: string;
  published: boolean;
};

// Self-initiated concepts keep the design portfolio populated while client work is being prepared.
export const designProjects: WorkProject[] = [
  {
    id: "morrow-market",
    slug: "morrow-market",
    title: "Morrow Market",
    category: "CONCEPT · E-COMMERCE",
    description: "A warm, considered storefront concept that gives independent makers room to tell their stories and sell with confidence.",
    client: "Self-initiated concept",
    industry: "Independent retail",
    scope: "Brand direction, e-commerce UX and responsive storefront",
    challenge: "Create an online shop that feels personal and easy to browse, even as a small collection grows.",
    solution: "Pair an editorial product layout with clear category paths, maker stories and a streamlined mobile checkout.",
    results: "The concept brings product discovery, brand storytelling and purchase actions into one consistent experience.",
    published: true,
  },
  {
    id: "naya-care",
    slug: "naya-care",
    title: "Naya Care",
    category: "CONCEPT · MOBILE PRODUCT",
    description: "A calm mobile care companion concept for finding services, preparing for appointments and keeping everyday details together.",
    client: "Self-initiated concept",
    industry: "Digital health",
    scope: "Product strategy, mobile UX and interface design",
    challenge: "Make a complex set of care tasks feel clear and manageable on a small screen.",
    solution: "Build a simple home view around the next useful action, with readable service details and accessible appointment flows.",
    results: "The concept demonstrates a friendly, focused mobile experience with clear navigation and reassuring visual hierarchy.",
    published: true,
  },
  {
    id: "atlas-flow",
    slug: "atlas-flow",
    title: "Atlas Flow",
    category: "CONCEPT · AI WORKFLOW",
    description: "An AI-assisted workflow concept that helps small teams see project status, ownership and next steps at a glance.",
    coverImage: "/images/atlas-flow-ai.png",
    client: "Self-initiated concept",
    industry: "AI and productivity software",
    scope: "AI workflow strategy, dashboard UX and web interface design",
    challenge: "Bring scattered project updates into one place and surface useful next steps without overwhelming teams with data.",
    solution: "Pair AI-assisted summaries with a concise overview, flexible project boards and clear activity details.",
    results: "The concept turns a dense operations view into a focused workspace with helpful automation and clearer next steps.",
    published: true,
  },
  {
    id: "vela-studio",
    slug: "vela-studio",
    title: "Vela Studio",
    category: "CONCEPT · BRAND & WEB",
    description: "A distinct visual identity and portfolio site concept for a creative studio built around thoughtful collaboration.",
    client: "Self-initiated concept",
    industry: "Creative services",
    scope: "Brand identity, art direction and responsive website design",
    challenge: "Give a small creative practice a confident identity that feels expressive without distracting from its work.",
    solution: "Combine a restrained typographic system, a warm color palette and flexible project-led page layouts.",
    results: "The concept creates a coherent brand system that carries from the first introduction through detailed case studies.",
    published: true,
  },
  {
    id: "solace-finance",
    slug: "solace-finance",
    title: "Solace Finance",
    category: "CONCEPT · FINTECH UX",
    description: "A personal finance app concept that makes monthly spending patterns easier to understand and plan around.",
    client: "Self-initiated concept",
    industry: "Personal finance",
    scope: "Mobile product UX, interface design and prototype flows",
    challenge: "Present budgets and spending information in a way that feels useful, approachable and easy to scan.",
    solution: "Organize the experience around clear monthly summaries, simple category views and practical planning prompts.",
    results: "The concept explores a calm, accessible interface for reviewing personal finances and deciding what to do next.",
    published: true,
  },
];
