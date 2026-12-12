import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BriefcaseBusiness, Compass, HeartHandshake, Lightbulb, Mail, Sparkles } from "lucide-react";
import Container from "@/components/Container";
import { api } from "@/lib/api";

const values = [
  { icon: Lightbulb, title: "Stay curious", text: "Ask questions, explore ideas and keep learning as technology and creative work evolve." },
  { icon: HeartHandshake, title: "Build together", text: "Share perspectives, communicate openly and make better work through collaboration." },
  { icon: Compass, title: "Make it meaningful", text: "Care about the details and focus on work that solves real problems for real people." },
];

export const metadata = { title: "Careers | Ojas Tech Studio", description: "Explore career opportunities and connect with Ojas Tech Studio." };

export default async function CareersPage() {
  let settings: Record<string,string> = {};
  try { settings = await api<Record<string,string>>("/public/settings"); } catch {}
  const careersEmail = settings.careersEmail || settings.contactEmail || settings.inquiryEmail || "hello@ojastechstudio.com";
  return (
    <main className="ojas-careers-page">
      <section className="ojas-careers-hero"><Container>
        <Link href="/about" className="ojas-careers-back"><ArrowLeft size={15}/> BACK TO ABOUT</Link>
        <div className="ojas-careers-hero-grid"><div>
          <h1>Do work that<br/><em>moves ideas forward.</em></h1>
          <p>{settings.careersIntro || "We believe good digital experiences come from curious people who care about what they create. If that sounds like you, we’d love to hear from you."}</p>
          <a className="ojas-careers-primary" href={`mailto:${careersEmail}?subject=Career%20Enquiry%20%E2%80%94%20Ojas%20Tech%20Studio`}>Introduce yourself <ArrowUpRight size={18}/></a>
        </div><div className="ojas-careers-art" aria-hidden="true">
          <div className="ojas-careers-orbit ojas-careers-orbit-one"/><div className="ojas-careers-orbit ojas-careers-orbit-two"/>
          <div className="ojas-careers-art-core"><Sparkles size={42}/><span>MAKE<br/>GOOD<br/>THINGS.</span></div>
          <i className="ojas-careers-star star-one"/><i className="ojas-careers-star star-two"/><i className="ojas-careers-star star-three"/>
        </div></div>
      </Container></section>
      <section className="ojas-careers-values"><Container>
        <div className="ojas-careers-section-heading"><h2>{settings.careersValuesHeading || <>Bring your perspective.<br/><em>Make an impact.</em></>}</h2></div>
        <div className="ojas-careers-values-grid">{values.map(({icon:Icon,title,text})=><article className="ojas-careers-value-card" key={title}>
          <div className="ojas-careers-value-heading flex items-center gap-3"><span className="ojas-careers-value-icon"><Icon size={21}/></span><h3>{title}</h3></div><p>{text}</p>
        </article>)}</div>
      </Container></section>
      <section className="ojas-careers-openings"><Container><div className="ojas-careers-openings-card">
        <div className="ojas-careers-openings-orbit" aria-hidden="true"><span/><span/><i/></div>
        <div className="ojas-careers-openings-content"><div className="ojas-careers-openings-icon"><BriefcaseBusiness size={23}/></div>
          <span className="ojas-careers-openings-status"><i/> {settings.careersStatus || "4 OPEN POSITIONS"}</span>
          <h2>{settings.careersOpeningsTitle || <>Find your<br/><em>place at Ojas.</em></>}</h2>
          <p>{settings.careersOpeningsText || "We’re growing our creative and technical team. Explore the sample openings below and reach out with your portfolio and a little about yourself."}</p>
          <div className="ojas-career-roles">
            <article><div className="ojas-career-role-top"><span>DESIGN · FULL-TIME</span><b>MID-LEVEL</b></div><h3>UI/UX Designer</h3><p>Design intuitive websites and products, from wireframes to polished prototypes.</p><a href={`mailto:${careersEmail}?subject=Application%20%E2%80%94%20UI%2FUX%20Designer`}>Apply for this role <ArrowUpRight size={15}/></a></article>
            <article><div className="ojas-career-role-top"><span>ENGINEERING · FULL-TIME</span><b>JUNIOR</b></div><h3>Frontend Developer</h3><p>Build responsive interfaces with React, Next.js and a strong eye for detail.</p><a href={`mailto:${careersEmail}?subject=Application%20%E2%80%94%20Frontend%20Developer`}>Apply for this role <ArrowUpRight size={15}/></a></article>
            <article><div className="ojas-career-role-top"><span>GROWTH · INTERNSHIP</span><b>INTERN</b></div><h3>Digital Marketing Associate</h3><p>Support content, social campaigns and digital growth through practical campaign work.</p><a href={`mailto:${careersEmail}?subject=Application%20%E2%80%94%20Digital%20Marketing`}>Apply for this role <ArrowUpRight size={15}/></a></article>
            <article><div className="ojas-career-role-top"><span>ENGINEERING · FULL-TIME</span><b>SENIOR</b></div><h3>Senior Full-Stack Developer</h3><p>Lead implementation across frontend and backend, guide technical decisions and ship reliable products.</p><a href={`mailto:${careersEmail}?subject=Application%20%E2%80%94%20Senior%20Full-Stack%20Developer`}>Apply for this role <ArrowUpRight size={15}/></a></article>
          </div>
          <p className="ojas-career-demo-note">Sample openings for website preview — confirm role details and availability before publishing.</p>
          <a href={`mailto:${careersEmail}?subject=Open%20Application%20%E2%80%94%20Ojas%20Tech%20Studio`} className="ojas-careers-email"><span className="ojas-careers-email-icon"><Mail size={17}/></span><span className="ojas-careers-email-label">Send an open application<small>{careersEmail}</small></span><span className="ojas-careers-email-arrow"><ArrowUpRight size={19}/></span></a>
        </div>
      </div></Container></section>
      <section className="ojas-careers-bottom"><Container><div><h2>{settings.careersBottomHeading || <>Your next chapter<br/><em>could start here.</em></>}</h2></div><Link href="/contact" className="ojas-careers-contact">Get in touch <ArrowUpRight size={17}/></Link></Container></section>
    </main>
  );
}
