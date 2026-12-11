import Link from "next/link";
import Container from "@/components/Container";
import { ArrowRight, ArrowUpRight, Code2, Globe2, Palette, Smartphone, ShoppingBag, TrendingUp, Check } from "lucide-react";

export const metadata = {
  title: "Services | Ojas Tech Studio",
  description: "Web development, product and UI/UX design, app development, digital growth, e-commerce, CMS and brand identity by Ojas Tech Studio.",
};

const services = [
  { id: "web-development", number: "01", title: "Web development", description: "Fast, scalable websites engineered to turn attention into meaningful action.", detail: "From business websites to custom web platforms, we create responsive, accessible experiences that help your business move forward.", icon: Globe2, visual: "web", tags: ["Business websites", "Custom platforms", "Responsive development"] },
  { id: "product-ui-ux", number: "02", title: "Product & UI/UX", description: "Clear, intuitive digital experiences shaped around real people and real goals.", detail: "We turn complex ideas into simple user journeys, thoughtful interfaces and consistent design systems.", icon: Palette, visual: "design", tags: ["Product design", "UX research", "Design systems"] },
  { id: "app-development", number: "03", title: "App development", description: "Purpose-built mobile products that keep your business close to your customers.", detail: "We plan and build mobile experiences around the way your customers use your service, from useful first releases to growing products.", icon: Smartphone, visual: "app", tags: ["Mobile apps", "Product development", "API integration"] },
  { id: "digital-growth", number: "04", title: "Digital growth", description: "Connected campaigns and brand systems designed to compound over time.", detail: "We help improve your digital visibility and connect your brand with the people looking for what you offer.", icon: TrendingUp, visual: "growth", tags: ["SEO", "Digital strategy", "Social campaigns"] },
  { id: "ecommerce-cms", number: "05", title: "E-commerce & CMS", description: "Online stores and content systems you can run yourself, from first product to growing catalogue.", detail: "We build manageable online stores and content platforms that make it easier to publish, sell and grow.", icon: ShoppingBag, visual: "commerce", tags: ["Online stores", "CMS", "Payment integration"] },
  { id: "branding-identity", number: "06", title: "Branding & identity", description: "A distinct, consistent identity so people recognise you everywhere they meet you.", detail: "We shape visual identities that give your business a recognisable voice across digital touchpoints.", icon: Code2, visual: "brand", tags: ["Visual identity", "Brand guidelines", "Digital assets"] },
];

const finder = [
  { prompt: "I need a website for my business", service: "Web development", id: "web-development" },
  { prompt: "I want customers to book or order from their phones", service: "App development", id: "app-development" },
  { prompt: "My website or app is confusing and needs a redesign", service: "Product & UI/UX", id: "product-ui-ux" },
  { prompt: "I want to sell products online", service: "E-commerce & CMS", id: "ecommerce-cms" },
  { prompt: "I need a logo and a consistent look", service: "Branding & identity", id: "branding-identity" },
  { prompt: "I want more customers to find me online", service: "Digital growth", id: "digital-growth" },
];

const faqs = [
  { q: "What services does Ojas Tech Studio offer?", a: "We bring website design and development, product and UI/UX design, mobile app development, e-commerce and CMS development, branding and identity, and digital growth together in one studio." },
  { q: "Do I need every service, or can I start with one?", a: "You can start with just one service. We’ll understand your immediate goal, recommend a practical scope and help you add other capabilities only when they make sense." },
  { q: "Can one studio handle design, development and marketing together?", a: "Yes. Our team brings design, engineering and digital growth together, helping keep the experience consistent from the first idea through launch and beyond." },
  { q: "Where is Ojas Tech Studio based, and who do you work with?", a: "Ojas Tech Studio is based in Nepal and works with businesses and teams locally and worldwide." },
];

export default function Services() {
  return <>
    <section className="ojas-services-hero">
      <Container>
        <div className="ojas-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Services</span></div>
        <div className="ojas-services-hero-grid">
          <div>
            <span className="eyebrow"><i/> WHAT WE DO</span>
            <h1>One studio for every <span>digital capability.</span></h1>
          </div>
          <div className="ojas-services-hero-aside">
            <p>Websites, mobile apps, UI/UX design, e-commerce, branding and digital growth, built around your business.</p>
            <Link href="/contact" className="button">Get a quote <ArrowUpRight size={17}/></Link>
          </div>
        </div>
        <div className="ojas-services-hero-mark" aria-hidden="true">OJAS<span> / SERVICES</span></div>
      </Container>
    </section>

    <section className="ojas-services-list-section">
      <Container>
        <div className="ojas-services-list-intro"><span>OUR CAPABILITIES</span><p>Thoughtful strategy, considered design and dependable technology — connected under one roof.</p></div>
        <div className="ojas-services-list">
          {services.map((service) => {
            const Icon = service.icon;
            return <article className="ojas-service-detail" id={service.id} key={service.id}>
              <div className="ojas-service-detail-visual">
                <div className="ojas-detail-grid" aria-hidden="true"/>
                <div className="ojas-detail-orbit detail-orbit-one"/>
                <div className="ojas-detail-orbit detail-orbit-two"/>
                <div className="ojas-detail-device detail-device-back"/>
                <div className="ojas-detail-device detail-device-front">
                  <div className="ojas-detail-device-top"><i/><i/><i/></div>
                  <div className="ojas-detail-device-content"><span>{service.number} / OJAS STUDIO</span><div className="ojas-detail-device-symbol"><Icon/></div><b>{service.title}</b><small>Ideas into digital impact.</small></div>
                </div>
                <span className="ojas-detail-visual-caption">{service.visual.toUpperCase()} / DIGITAL EXPERIENCE</span>
              </div>
              <div className="ojas-service-detail-copy">
                <span className="ojas-service-detail-number">{service.number} <i>/ 06</i></span>
                <h2>{service.title}</h2>
                <p className="ojas-service-detail-lead">{service.description}</p>
                <p className="ojas-service-detail-description">{service.detail}</p>
                <div className="ojas-service-detail-tags">{service.tags.map(tag=><span key={tag}><Check size={13}/>{tag}</span>)}</div>
                <Link href={`/contact?service=${encodeURIComponent(service.title)}`} className="ojas-service-learn">Learn more <ArrowUpRight size={17}/></Link>
              </div>
            </article>;
          })}
        </div>
      </Container>
    </section>

    <section className="ojas-service-finder-section">
      <Container>
        <div className="ojas-service-finder-heading"><span className="eyebrow"><i/> FIND YOUR STARTING POINT</span><h2>Which service do <span>you need?</span></h2><p>Not sure where to start? Find the line that sounds like you.</p></div>
        <div className="ojas-service-finder-grid">
          {finder.map((item,index)=><Link href={`#${item.id}`} className="ojas-service-finder-item" key={item.id}><span>0{index+1}</span><div><b>{item.prompt}</b><small>{item.service}</small></div><ArrowUpRight size={18}/></Link>)}
        </div>
      </Container>
    </section>

    <section className="ojas-services-faq-section">
      <Container>
        <div className="ojas-services-faq-grid">
          <div className="ojas-services-faq-intro"><span className="eyebrow"><i/> GOOD TO KNOW</span><h2>A few things you might be <span>wondering.</span></h2><p>Quick answers about what we do and how we work.</p><Link href="/contact" className="button">Start a project <ArrowUpRight size={17}/></Link></div>
          <div className="ojas-services-faq-list">
            {faqs.map((faq,index)=><details className="ojas-services-faq" key={faq.q} open={index===0}><summary><span>{faq.q}</span><i/></summary><p>{faq.a}</p></details>)}
          </div>
        </div>
      </Container>
    </section>
  </>;
}
