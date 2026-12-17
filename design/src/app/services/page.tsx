import Link from "next/link";
import Container from "@/components/Container";
import { ArrowRight, ArrowUpRight, Check, CalendarDays, Layers3 } from "lucide-react";
import { services } from "./servicesData";
import ServiceFaq from "./ServiceFaq";

export const metadata = {
  title: "Services | Ojas Tech Studio",
  description: "Web development, product and UI/UX design, app development, digital growth, e-commerce, CMS and brand identity by Ojas Tech Studio.",
};

const faqs = [
  { q: "What services does Ojas Tech Studio offer?", a: "We bring web and app development, product and UI/UX design, e-commerce and CMS, branding, digital growth, training and technology consulting together in one studio." },
  { q: "Do I need every service, or can I start with one?", a: "You can start with one service. We’ll help define a practical scope around your current goals and bring in other capabilities when they add value." },
  { q: "Can one studio handle design, development and marketing together?", a: "Yes. Our team connects product and interface design, web and app development, and digital growth so the work stays aligned from first idea through launch." },
  { q: "Where is Ojas Tech Studio based, and who do you work with?", a: "We’re based in Kathmandu, Nepal, and work with businesses and teams locally and internationally." },
];

export default function Services() {
  return <>
    <section className="ojas-services-hero">
      <Container>
        <div className="ojas-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Services</span></div>
        <div className="ojas-services-hero-grid">
          <div className="ojas-services-hero-copy">
            <h1>Strategy is only valuable<br/><em>when it moves something.</em></h1>
            <p>From strategy and experience design to dependable development, we bring the capabilities your business needs into one connected team.</p>
            <div className="ojas-services-hero-points"><span><Check size={15}/> Plan around real people and goals</span><span><Check size={15}/> Build useful, reliable digital products</span><span><Check size={15}/> Keep improving after launch</span></div>
            <div className="ojas-services-hero-actions"><Link href="/contact" className="button"><CalendarDays size={16}/> Schedule a strategy call <ArrowRight size={16}/></Link><Link href="#all-services" className="ojas-services-outline-action"><Layers3 size={16}/> Explore all services</Link></div>
          </div>
          <div className="ojas-services-hero-showcase">
            <img src="/images/services-team-hero.png" alt="A digital product team working together around laptops"/>
            <div className="ojas-services-hero-highlights" aria-label="Our connected capabilities">
              <div><strong>Plan</strong><span>Strategy with direction</span></div>
              <div><strong>Design</strong><span>Experiences for people</span></div>
              <div><strong>Build</strong><span>Reliable technology</span></div>
              <div><strong>Grow</strong><span>Support beyond launch</span></div>
            </div>
          </div>
        </div>
      </Container>
    </section>

    <section className="ojas-services-list-section">
      <Container>
        <div id="all-services" className="ojas-services-list-anchor" aria-hidden="true"/>
        <div className="ojas-services-list-intro"></div>
        <div className="ojas-services-list">
          {services.map((service) => <article className="ojas-service-portrait-card" id={service.id} key={service.id}>
            <div className={`ojas-service-portrait-art art-${service.id}`} aria-hidden="true">
              <div className="ojas-service-art-orbit orbit-one"/><div className="ojas-service-art-orbit orbit-two"/>
              <div className="ojas-service-art-window"><div className="ojas-service-art-top"><i/><i/><i/><span/></div>
                <div className="ojas-service-art-screen"><div className="ojas-service-art-sidebar"><i/><i/><i/><i/></div><div className="ojas-service-art-content"><div className="ojas-service-art-lines"><i/><i/><i/></div><div className="ojas-service-art-main"><i/><i/><i/></div><div className="ojas-service-art-graph"><b/><b/><b/><b/><b/></div><div className="ojas-service-art-foot"><i/><i/><i/></div></div></div>
              </div>
              <div className="ojas-service-art-float float-one"/><div className="ojas-service-art-float float-two"/>
            </div>
            <div className="ojas-service-portrait-copy"><h2><Link href={`/services/${service.id}`}>{service.title}</Link></h2><p>{service.description}</p></div>
            <ul className="ojas-service-portrait-features">{service.features.map(feature=><li key={feature.title}><Check size={14}/><span>{feature.title}</span></li>)}</ul>
            <div className="ojas-service-portrait-footer">
              <div className="ojas-service-portrait-tags">{service.tags.slice(0,4).map(tag=><span key={tag}>{tag}</span>)}</div>
              <Link href={`/services/${service.id}`} className="ojas-service-portrait-link">Explore {service.title} <ArrowRight size={16}/></Link>
            </div>
          </article>)}
        </div>
      </Container>
    </section>

    <section className="ojas-services-faq-section">
      <Container>
        <div className="ojas-services-faq-box">
          <div className="ojas-services-faq-intro">
            <h2>About our<br/><span>services</span></h2>
            <p>Quick answers about what we do and how we work.</p>
            <Link href="/contact" className="ojas-services-faq-cta">Start a Project <ArrowUpRight size={17}/></Link>
          </div>
          <ServiceFaq items={faqs}/>
        </div>
      </Container>
    </section>
    <section className="ojas-services-bottom-cta ojas-idea-cta"><Container className="ojas-idea-cta-panel"><h2>Have an idea?<br/><em>Let’s build.</em></h2><Link href="/contact" className="ojas-services-cta-primary ojas-idea-cta-button">Start Your Project <ArrowRight size={16}/></Link></Container></section>
  </>;
}
