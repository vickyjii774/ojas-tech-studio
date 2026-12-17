import Link from "next/link";
import Container from "@/components/Container";
import {ArrowUpRight} from "lucide-react";
import {api} from "@/lib/api";
import {designProjects} from "./projects";
import WhyOjas from "@/components/WhyOjas";
type Project={id:string;slug:string;title:string;name?:string;category?:string;description:string;coverImage?:string;projectUrl?:string;client?:string;industry?:string;scope?:string;published?:boolean};
export const metadata={title:"Our Work | Ojas Tech Studio",description:"Selected digital projects, websites and experiences by Ojas Tech Studio."};
async function getProjects(){try{const projects=await api<Project[]>("/public/projects");return projects.length?projects:designProjects}catch{return designProjects}}
export default async function Work(){
 const projects=(await getProjects()).filter(p=>p.published!==false);
 return <><section className="page-hero ojas-work-hero"><Container><div className="ojas-work-hero-layout"><div className="ojas-work-hero-copy"><h1>Good thinking.<br/><span>Made tangible.</span></h1><p>A closer look at digital experiences, products and platforms shaped by thoughtful design and purposeful technology.</p></div><div className="ojas-work-hero-visual"><img src="/images/work-hero-web-development.png" alt="A web development workspace with code, interface sketches and modern web technology"/></div></div></Container></section>
 <section className="work-page ojas-work-page"><Container><div className="ojas-work-intro"><div><h2>Ideas, brought <span>to life.</span></h2></div></div>
 {projects.length?<div className="ojas-work-grid">{projects.map(p=>{const title=p.title||p.name||"Untitled project";const projectSlug=p.slug||p.id;const coverImage=projectSlug==="atlas-flow"?"/images/atlas-flow-ai.png":p.coverImage;return <article className="ojas-case-card" key={p.id}><Link className="ojas-case-card-main" href={`/work/${projectSlug}`}><div className={`ojas-case-visual ojas-case-visual-${projectSlug}`}>{coverImage?<img src={coverImage} alt={title}/>:<div className="ojas-case-placeholder"><strong>{title}</strong></div>}</div><div className="ojas-case-meta"><div><h3>{title}</h3><p>{p.description}</p><span className="ojas-case-view-link">View project <ArrowUpRight size={16}/></span></div></div></Link></article>})}</div>:<div className="ojas-work-empty"><span>THE NEXT CHAPTER STARTS HERE</span><h2>Good work is<br/><em>in the making.</em></h2><p>We’re preparing our project showcase. Have something in mind? Let’s build it together.</p><Link href="/contact" className="button">Start a project <ArrowUpRight size={17}/></Link></div>}
 </Container></section><WhyOjas/><section className="ojas-work-cta ojas-idea-cta"><Container className="ojas-idea-cta-panel"><h2>Have an idea?<br/><em>Let’s build.</em></h2><Link className="ojas-idea-cta-button" href="/contact">Start your project <ArrowUpRight size={17}/></Link></Container></section></>
}
