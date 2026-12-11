"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BriefcaseBusiness, Compass, HeartHandshake, Lightbulb, Mail, Sparkles } from "lucide-react";
import Container from "@/components/Container";

const values = [
  { icon: Lightbulb, title: "Stay curious", text: "Ask questions, explore ideas and keep learning as technology and creative work evolve." },
  { icon: HeartHandshake, title: "Build together", text: "Share perspectives, communicate openly and make better work through collaboration." },
  { icon: Compass, title: "Make it meaningful", text: "Care about the details and focus on work that solves real problems for real people." },
];

export const metadata = {
  title: "Careers | Ojas Tech Studio",
  description: "Explore career opportunities and connect with Ojas Tech Studio.",
};

export default function CareersPage() {
  return (
    <main className="ojas-careers-page">
      <section className="ojas-careers-hero">
        <Container>
          <Link href="/about" className="ojas-careers-back"><ArrowLeft size={15}/> BACK TO ABOUT</Link>
          <div className="ojas-careers-hero-grid">
            <div>
              <span className="eyebrow">CAREERS AT OJAS</span>
              <h1>Do work that<br/><em>moves ideas forward.</em></h1>
              <p>We believe good digital experiences come from curious people who care about what they create. If that sounds like you, we’d love to hear from you.</p>
              <a className="ojas-careers-primary" href="mailto:hello@ojastechstudio.com?subject=Career%20Enquiry%20%E2%80%94%20Ojas%20Tech%20Studio">Introduce yourself <ArrowUpRight size={18}/></a>
            </div>
            <div className="ojas-careers-art" aria-hidden="true">
              <div className="ojas-careers-orbit ojas-careers-orbit-one"/>
              <div className="ojas-careers-orbit ojas-careers-orbit-two"/>
              <div className="ojas-careers-art-core"><Sparkles size={42}/><span>MAKE<br/>GOOD<br/>THINGS.</span></div>
              <i className="ojas-careers-star star-one"/><i className="ojas-careers-star star-two"/><i className="ojas-careers-star star-three"/>
            </div>
          </div>
        </Container>
      </section>

      <section className="ojas-careers-values">
        <Container>
          <div className="ojas-careers-section-heading">
            <span className="eyebrow">HOW WE WORK</span>
            <h2>Bring your perspective.<br/><em>Make an impact.</em></h2>
          </div>
          <div className="ojas-careers-values-grid">
            {values.map(({icon:Icon,title,text},index)=><article className="ojas-careers-value-card" key={title}>
              <span className="ojas-careers-value-number">0{index+1}</span>
              <span className="ojas-careers-value-icon"><Icon size={21}/></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>)}
          </div>
        </Container>
      </section>

      <section className="ojas-careers-openings">
        <Container>
          <div className="ojas-careers-openings-card">
            <div className="ojas-careers-openings-icon"><BriefcaseBusiness size={24}/></div>
            <span className="eyebrow">OPPORTUNITIES</span>
            <h2>No listed openings<br/><em>at the moment.</em></h2>
            <p>Even when a specific role isn’t listed, we’re happy to hear from thoughtful designers, developers and digital creatives. Tell us what you do well and what you’d love to work on.</p>
            <a href="mailto:hello@ojastechstudio.com?subject=Open%20Application%20%E2%80%94%20Ojas%20Tech%20Studio" className="ojas-careers-email"><Mail size={17}/> hello@ojastechstudio.com <ArrowUpRight size={16}/></a>
          </div>
        </Container>
      </section>

      <section className="ojas-careers-bottom">
        <Container>
          <div><span className="eyebrow">LET’S MAKE SOMETHING MATTER</span><h2>Your next chapter<br/><em>could start here.</em></h2></div>
          <Link href="/contact" className="ojas-careers-contact">Get in touch <ArrowUpRight size={17}/></Link>
        </Container>
      </section>
    </main>
  );
}
