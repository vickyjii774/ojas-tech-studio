import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import { ArrowRight, ArrowUpRight, Check, CalendarDays, Layers3 } from "lucide-react";
import { services } from "./servicesData";
import ServiceFaq from "./ServiceFaq";

export const metadata = {
  title: "Services | Ojas Tech Studio",
  description:
    "Web development, product and UI/UX design, app development, digital growth, e-commerce, CMS and brand identity by Ojas Tech Studio.",
};

const faqs = [
  {
    q: "What services does Ojas Tech Studio offer?",
    a: "We bring web and app development, product and UI/UX design, e-commerce and CMS, branding, digital growth, training and technology consulting together in one studio.",
  },
  {
    q: "Do I need every service, or can I start with one?",
    a: "You can start with one service. We’ll help define a practical scope around your current goals and bring in other capabilities when they add value.",
  },
  {
    q: "Can one studio handle design, development and marketing together?",
    a: "Yes. Our team connects product and interface design, web and app development, and digital growth so the work stays aligned from first idea through launch.",
  },
  {
    q: "Where is Ojas Tech Studio based, and who do you work with?",
    a: "We’re based in Kathmandu, Nepal, and work with businesses and teams locally and internationally.",
  },
];

export default function Services() {
  return (
    <>
      <section className="ojas-services-hero">
        <Container>
          <div className="ojas-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Services</span>
          </div>
          <div className="ojas-services-hero-grid">
            <div className="ojas-services-hero-copy">
              <h1>
                Strategy is only valuable
                <br />
                <em>when it moves something.</em>
              </h1>
              <p>
                From strategy and experience design to dependable development, we
                bring the capabilities your business needs into one connected team.
              </p>
              <div className="ojas-services-hero-points">
                <span>
                  <Check size={16} /> Plan around real people and goals
                </span>
                <span>
                  <Check size={16} /> Build useful, reliable digital products
                </span>
                <span>
                  <Check size={16} /> Keep improving after launch
                </span>
              </div>
              <div className="ojas-services-hero-actions">
                <Link href="/contact" className="button">
                  <CalendarDays size={16} /> Schedule a strategy call{" "}
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="#all-services"
                  className="ojas-services-outline-action"
                >
                  <Layers3 size={16} /> Explore all services
                </Link>
              </div>
            </div>
            <div className="ojas-services-hero-showcase">
              <img
                src="/images/services-team-hero.png"
                alt="A digital product team working together around laptops"
              />
              <div
                className="ojas-services-hero-highlights"
                aria-label="Our connected capabilities"
              >
                <div>
                  <strong>Plan</strong>
                  <span>Strategy with direction</span>
                </div>
                <div>
                  <strong>Design</strong>
                  <span>Experiences for people</span>
                </div>
                <div>
                  <strong>Build</strong>
                  <span>Reliable technology</span>
                </div>
                <div>
                  <strong>Grow</strong>
                  <span>Support beyond launch</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="ojas-services-list-section py-16 lg:py-20">
        <Container>
          <div
            id="all-services"
            className="ojas-services-list-anchor"
            aria-hidden="true"
          />
          <div className="ojas-services-list-intro mb-10 max-w-2xl">
            <span className="eyebrow">OUR CAPABILITIES</span>
            <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,2.85rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0f172a]">
              Services built to{" "}
              <em className="font-editorial-serif text-[#2d5bff] font-normal">
                move your business forward.
              </em>
            </h2>
          </div>

          <div className="ojas-services-cards-grid grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                id={service.id}
                key={service.id}
                className="ojas-service-card-v2 group flex flex-col overflow-hidden rounded-2xl border border-[#e3e8f4] bg-white shadow-[0_8px_28px_rgba(16,29,69,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#c8d5fa] hover:shadow-[0_18px_40px_rgba(37,56,149,0.11)]"
              >
                <Link
                  href={`/services/${service.id}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#e8edf8] bg-[#f2f5ff]"
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    unoptimized
                  />
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-[21px] font-bold leading-snug tracking-[-0.02em] text-[#0f172a]">
                    <Link
                      href={`/services/${service.id}`}
                      className="transition-colors hover:text-[#2d5bff]"
                    >
                      {service.title}
                    </Link>
                  </h2>

                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#475569]">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature.title}
                        className="flex items-center gap-2.5 text-[14.5px] font-medium text-[#27344f]"
                      >
                        <Check
                          size={15}
                          className="shrink-0 text-[#2d5bff]"
                          aria-hidden="true"
                        />
                        <span>{feature.title}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#e2e8f6] bg-[#f6f8ff] px-2.5 py-1 text-[12.5px] font-medium text-[#3c4c70]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-5">
                    <Link
                      href={`/services/${service.id}`}
                      className="ojas-service-card-cta inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2d5bff] px-4 py-2.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#1f48d8]"
                    >
                      Explore {service.title}
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="ojas-services-faq-section">
        <Container>
          <div className="ojas-services-faq-box">
            <div className="ojas-services-faq-intro">
              <h2>
                About our
                <br />
                <span>services</span>
              </h2>
              <p>Quick answers about what we do and how we work.</p>
              <Link href="/contact" className="ojas-services-faq-cta">
                Start a Project <ArrowUpRight size={17} />
              </Link>
            </div>
            <ServiceFaq items={faqs} />
          </div>
        </Container>
      </section>

      <section className="ojas-services-bottom-cta ojas-idea-cta">
        <Container className="ojas-idea-cta-panel">
          <h2>
            Have an idea?
            <br />
            <em>Let’s build.</em>
          </h2>
          <Link
            href="/contact"
            className="ojas-services-cta-primary ojas-idea-cta-button"
          >
            Start Your Project <ArrowRight size={16} />
          </Link>
        </Container>
      </section>
    </>
  );
}
