import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BriefcaseBusiness, Check, Clock3, MapPin } from "lucide-react";
import Container from "@/components/Container";
import { api } from "@/lib/api";
import { careerRoles } from "../roles";

export async function generateMetadata({ params }: { params: Promise<{slug:string}> }) {
  const { slug } = await params;
  const role = careerRoles.find((item) => item.slug === slug);
  return { title: role ? `${role.title} | Careers at Ojas` : "Career details | Ojas Tech Studio", description: role?.description || "Career details at Ojas Tech Studio." };
}

export default async function CareerRolePage({ params }: { params: Promise<{slug:string}> }) {
  const { slug } = await params;
  const role = careerRoles.find((item) => item.slug === slug);
  if (!role) notFound();

  let settings: Record<string,string> = {};
  try { settings = await api<Record<string,string>>("/public/settings"); } catch {}
  const careersEmail = settings.careersEmail || settings.contactEmail || settings.inquiryEmail || "hello@ojastechstudio.com";
  const otherRoles = careerRoles.filter((item) => item.slug !== role.slug).slice(0, 3);
  const applyHref = `mailto:${careersEmail}?subject=${encodeURIComponent(`Application — ${role.title}`)}`;

  return <main className="career-detail-page">
    <section className="career-detail-hero"><Container>
      <Link href="/careers" className="career-back-link"><ArrowLeft size={15}/> Careers <span>/</span> Role details</Link>
      <div className="career-detail-hero-row"><div>
        <span className="career-eyebrow">CAREERS AT OJAS</span>
        <h1>{role.title}</h1>
        <p>{role.description}</p>
        <div className="career-tags"><span>{role.type} · {role.level}</span><span>{role.department}</span><span>{role.experience}</span></div>
      </div><a className="career-apply-button" href={applyHref}>Apply for this position <ArrowUpRight size={16}/></a></div>
    </Container></section>

    <section className="career-detail-content"><Container>
      <div className="career-detail-layout"><div className="career-detail-main">
        <section className="career-detail-block"><h2>About the role</h2><p>{role.description}</p></section>
        <section className="career-detail-block"><h2>Key responsibilities</h2><ul className="career-detail-list">{role.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section className="career-detail-block"><h2>Requirements & qualifications</h2><ul className="career-detail-list">{role.requirements.map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section className="career-detail-panel"><h2>Key skills & tooling</h2><div className="career-skill-chips">{role.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></section>
        <section className="career-detail-panel"><h2>✳ What life at Ojas offers</h2><div className="career-perks-grid">{role.whyOjas.map((item) => <article key={item}><Check size={15}/><p>{item}</p></article>)}</div></section>
        <section className="career-detail-panel"><h2>◉ Our hiring process</h2><div className="career-process-grid">
          {["Application review", "Intro conversation", "Skills discussion", "Meet the team"].map((step, index) => <article key={step}><span>0{index + 1}</span><h3>{step}</h3><p>{["We review your experience and the work you share.", "A conversation about your interests and the role.", "Talk through your approach and relevant skills.", "Meet the people you’ll collaborate with."][index]}</p></article>)}
        </div></section>
      </div>
      <aside className="career-detail-aside">
        <div className="career-summary-card"><span className="career-eyebrow">ROLE SUMMARY</span><h2>{role.title}</h2>
          <dl><div><dt><BriefcaseBusiness size={14}/> Position</dt><dd>{role.type}</dd></div><div><dt><Clock3 size={14}/> Experience</dt><dd>{role.experience}</dd></div><div><dt>Level</dt><dd>{role.level}</dd></div><div><dt><MapPin size={14}/> Location</dt><dd>{role.location}</dd></div><div><dt>Department</dt><dd>{role.department}</dd></div></dl>
          <a className="career-apply-button" href={applyHref}>Apply for this position <ArrowUpRight size={15}/></a><small>We’ll get back to you as soon as we can.</small>
        </div>
        <div className="career-aside-note"><h3>Why Ojas?</h3><p>Do thoughtful work, keep learning and build useful digital experiences with a close, collaborative team.</p><Link href="/about">Meet the studio <ArrowUpRight size={14}/></Link></div>
      </aside></div>
    </Container></section>

    <section className="career-other-opportunities"><Container><div className="career-other-heading"><h2>Other opportunities</h2><Link href="/careers">View all opportunities <ArrowUpRight size={14}/></Link></div><div className="career-other-grid">
      {otherRoles.map((item) => <Link href={`/careers/${item.slug}`} className="career-other-card" key={item.slug}><span>{item.department} · {item.type}</span><h3>{item.title}</h3><p>{item.description}</p><b>View role details <ArrowUpRight size={14}/></b></Link>)}
    </div></Container></section>
  </main>;
}
