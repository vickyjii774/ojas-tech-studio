"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Check, MapPin } from "lucide-react";
import type { CareerRole } from "./roles";

export default function CareerListings({ roles, email }: { roles: CareerRole[]; email: string }) {
  const [activeTab, setActiveTab] = useState<"Full-time" | "Internship">("Full-time");
  const visibleRoles = roles.filter((role) => role.type === activeTab);

  return <>
    <div className="career-tabs" role="tablist" aria-label="Career opportunities">
      <button type="button" role="tab" aria-selected={activeTab === "Full-time"} className={activeTab === "Full-time" ? "is-active" : ""} onClick={() => setActiveTab("Full-time")}>
        <BriefcaseBusiness size={15}/> Job Openings <small>{roles.filter((role) => role.type === "Full-time").length}</small>
      </button>
      <button type="button" role="tab" aria-selected={activeTab === "Internship"} className={activeTab === "Internship" ? "is-active" : ""} onClick={() => setActiveTab("Internship")}>
        <span className="career-tab-dot"/> Internships <small>{roles.filter((role) => role.type === "Internship").length}</small>
      </button>
    </div>
    <div className="career-listing-heading">
      <div><span className="career-eyebrow">CAREERS AT OJAS</span><h2>{activeTab === "Full-time" ? "Career Openings" : "Internship Opportunities"}</h2><p>Find a role where you can do thoughtful work, keep learning and grow with the team.</p></div>
      <span className="career-location"><MapPin size={13}/> Kathmandu, Nepal</span>
    </div>
    <p className="career-demo-note">These listings are sample content for the website layout. Please confirm active roles, location and terms before publishing.</p>
    <div className="career-listings">
      {visibleRoles.map((role) => <article className="career-listing-card" key={role.slug}>
        <div className="career-listing-main">
          <div className="career-tags"><span>{role.type} · {role.level}</span><span>{role.department}</span><span>{role.experience}</span></div>
          <h3>{role.title}</h3>
          <p className="career-listing-description">{role.description}</p>
          <div className="career-highlights">{role.highlights.map((highlight) => <span key={highlight}><Check size={13}/>{highlight}</span>)}</div>
        </div>
        <div className="career-listing-actions">
          <Link className="career-detail-button" href={`/careers/${role.slug}`}>View role details <ArrowUpRight size={15}/></Link>
          <a className="career-apply-button" href={`mailto:${email}?subject=${encodeURIComponent(`Application — ${role.title}`)}`}>Apply now <ArrowUpRight size={15}/></a>
        </div>
        <div className="career-listing-sections">
          <div><h4><Check size={15}/> Key responsibilities</h4><ul>{role.responsibilities.slice(0, 3).map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div><h4><span className="career-requirements-mark">✳</span> Requirements</h4><ul>{role.requirements.slice(0, 3).map((item) => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <div className="career-skills"><span className="career-skills-label">SKILLS</span>{role.skills.map((skill) => <span key={skill}>{skill}</span>)}<small>⌖ {role.location} · {role.type}</small></div>
      </article>)}
      {!visibleRoles.length && <div className="career-empty">There are no current listings in this category. Check back soon.</div>}
    </div>
  </>;
}
