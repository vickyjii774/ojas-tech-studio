import "reflect-metadata";
import "dotenv/config";
import bcrypt from "bcryptjs";
import { parseEnv } from "../config/env";
import { AppDataSource } from "./data-source";
import { AdminUser, Project, Service } from "./entities";

const starterServices = [
  {
    title: "Website Development",
    slug: "website-development",
    description:
      "Fast, responsive websites and web applications that make your business easier to discover, trust and choose.",
    tags: ["Business websites", "Web applications", "Landing pages"],
  },
  {
    title: "UI/UX & Graphic Design",
    slug: "ui-ux-graphic-design",
    description:
      "Clear digital experiences and visual identities that make every interaction intentional.",
    tags: ["Product design", "UI systems", "Brand visuals"],
  },
  {
    title: "Software Development",
    slug: "software-development",
    description:
      "Purpose-built software that streamlines operations and solves real business problems.",
    tags: ["Custom platforms", "Dashboards", "Integrations"],
  },
  {
    title: "Mobile App Development",
    slug: "mobile-app-development",
    description:
      "Useful mobile experiences designed around the people who use them.",
    tags: ["iOS", "Android", "App interfaces"],
  },
  {
    title: "E-commerce Development",
    slug: "ecommerce-development",
    description:
      "Online shopping experiences that help customers discover products and purchase confidently.",
    tags: ["Online stores", "Catalogues", "Checkout"],
  },
  {
    title: "Digital Marketing & SEO",
    slug: "digital-marketing-seo",
    description:
      "Connected search, marketing and social media efforts that strengthen your digital presence.",
    tags: ["SEO", "Social media", "Campaigns"],
  },
];

const demoProjects = [
  {
    slug: "northstar-digital",
    title: "Northstar Digital",
    category: "Web design / Business website",
    description:
      "A concept website for a strategy and consulting studio. The experience organises a broad service offering into a clear story, builds credibility through focused content and guides prospective clients towards an enquiry.",
    client: "Northstar Digital (fictional demo brand)",
    industry: "Professional services / Consulting",
    scope: "Brand-led website, UX strategy, responsive interface, service pages, enquiry journey",
    challenge:
      "The fictional consultancy needed a digital presence that could explain complex services without overwhelming visitors. The starting point for this concept was a generic, information-heavy website with no clear route from discovery to enquiry.",
    solution:
      "We developed a structured homepage, prioritised the service proposition, created a consistent visual hierarchy and designed responsive page patterns. Calls to action are placed at decision points so visitors can understand the offer and take the next step.",
    results:
      "Demo outcome: a clearer information architecture, a more consistent brand experience and a shorter path to the contact action. This is a portfolio concept, not a commissioned client project; no real business results or conversion figures are claimed.",
    coverImage:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85",
    gallery:
      "https://images.unsplash.com/photo-1559028006-448665bd7c7f?auto=format&fit=crop&w=1400&q=85\nhttps://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1400&q=85",
    projectUrl: "",
    published: true,
    featured: true,
    isDemo: true,
  },
  {
    slug: "form-and-field",
    title: "Form & Field",
    category: "Brand experience / Lifestyle storefront",
    description:
      "A fictional lifestyle brand storefront concept that pairs an editorial visual identity with an easy-to-browse product experience. The focus is on product storytelling, calm layouts and a straightforward shopping journey.",
    client: "Form & Field (fictional demo brand)",
    industry: "Lifestyle / Retail",
    scope: "Brand experience, e-commerce UI/UX, product catalogue, category browsing, responsive storefront",
    challenge:
      "The concept explores how a lifestyle retailer can present products with personality while keeping navigation and product discovery simple. A cluttered catalogue or inconsistent product presentation can make browsing feel difficult.",
    solution:
      "We designed an editorial storefront direction with clear category entry points, consistent product cards, generous imagery and a mobile-first layout. Product details and calls to action follow a predictable pattern to help visitors compare items and move through the shopping journey.",
    results:
      "Demo outcome: a cohesive storefront concept with a consistent catalogue structure and a more focused product-discovery flow. This is illustrative demo work, not a live client engagement; no sales or revenue uplift is claimed.",
    coverImage:
      "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1400&q=85",
    gallery:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=85\nhttps://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1400&q=85",
    projectUrl: "",
    published: true,
    featured: true,
    isDemo: true,
  },
  {
    slug: "aster-commerce",
    title: "Aster Commerce",
    category: "E-commerce / Digital product",
    description:
      "A fictional online retail platform concept designed around product discovery, clear product information and a simple path from browsing to checkout.",
    client: "Aster Commerce (fictional demo brand)",
    industry: "E-commerce / Online retail",
    scope: "Online store concept, UI/UX design, product catalogue, product detail pages, cart and checkout flow",
    challenge:
      "The concept addresses common friction in online shopping: visitors need to find relevant products quickly, understand the product before purchase and move through checkout without unnecessary distractions.",
    solution:
      "We mapped a simple shopping journey from category browsing to product detail and checkout. The interface uses consistent product information, clear hierarchy, responsive layouts and visible next-step actions. The work describes a design concept and does not represent a deployed payment system.",
    results:
      "Demo outcome: a connected e-commerce experience concept covering the main customer journey from discovery to checkout. This is a fictional portfolio demonstration; no real orders, customers or commercial metrics are associated with it.",
    coverImage:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85",
    gallery:
      "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1400&q=85\nhttps://images.unsplash.com/photo-1556742111-a301076d9d18?auto=format&fit=crop&w=1400&q=85",
    projectUrl: "",
    published: true,
    featured: true,
    isDemo: true,
  },
];

async function seed() {
  const env = parseEnv();
  if (!env.ADMIN_PASSWORD || env.ADMIN_PASSWORD.length < 12) {
    throw new Error("Set ADMIN_PASSWORD (minimum 12 characters) before seeding.");
  }

  await AppDataSource.initialize();
  try {
    const adminRepo = AppDataSource.getRepository(AdminUser);
    const serviceRepo = AppDataSource.getRepository(Service);
    const projectRepo = AppDataSource.getRepository(Project);

    const email = env.ADMIN_EMAIL.toLowerCase();
    const existingAdmin = await adminRepo.findOne({ where: { email } });
    const passwordHash = await bcrypt.hash(env.ADMIN_PASSWORD, 12);

    if (existingAdmin) {
      existingAdmin.name = env.ADMIN_NAME;
      existingAdmin.passwordHash = passwordHash;
      existingAdmin.role = "ADMIN";
      await adminRepo.save(existingAdmin);
    } else {
      await adminRepo.save(
        adminRepo.create({
          name: env.ADMIN_NAME,
          email,
          passwordHash,
          role: "ADMIN",
        }),
      );
    }

    for (let i = 0; i < starterServices.length; i++) {
      const s = starterServices[i];
      const existing = await serviceRepo.findOne({ where: { slug: s.slug } });
      if (!existing) {
        await serviceRepo.save(
          serviceRepo.create({
            ...s,
            order: i,
            published: true,
          }),
        );
      }
    }

    for (const p of demoProjects) {
      const existing = await projectRepo.findOne({ where: { slug: p.slug } });
      if (!existing) {
        await projectRepo.save(projectRepo.create(p));
      }
    }

    console.log("Seed complete: admin user, starter services, and demo portfolio saved to Postgres.");
  } finally {
    await AppDataSource.destroy();
  }
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
