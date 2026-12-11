import Link from "next/link";
import Container from "@/components/Container";
import {ArrowUpRight,ExternalLink} from "lucide-react";
import {api} from "@/lib/api";
type Project={id:string;slug:string;title:string;name?:string;category?:string;description:string;coverImage?:string;projectUrl?:string;client?:string;industry?:string;scope?:string;published?:boolean};
export const metadata={title:"Our Work | Ojas Tech Studio",description:"Selected digital projects, websites and experiences by Ojas Tech Studio."};
async function getProjects(){try{return await api<Project[]>("/public/projects")}catch{return[]}}
export default async function Work(){
 const projects=(await getProjects()).filter(p=>p.published!==false);
 return <><section className="page-hero ojas-work-hero"><Container><span className="eyebrow">SELECTED WORK</span><h1>Good thinking.<br/><span>Made tangible.</span></h1><p>A closer look at digital experiences, products and platforms shaped by thoughtful design and purposeful technology.</p></Container></section>
 <section className="work-page ojas-work-page"><Container><div className="ojas-work-intro"><div><span className="eyebrow">THE WORK / 01—{String(projects.length).padStart(2,"0")}</span><h2>Ideas, brought <span>to life.</span></h2></div><p>Explore the thinking, craft and details behind each project.</p></div>
 {projects.length?<div className="ojas-work-grid">{projects.map((p,i)=>{const title=p.title||p.name||"Untitled project";return <article className="ojas-case-card" key={p.id}><Link className="ojas-case-card-main" href={`/work/${p.slug||p.id}`}><div className="ojas-case-visual">{p.coverImage?<img src={p.coverImage} alt={title}/>:<div className="ojas-case-placeholder"><span>{p.category||"DIGITAL EXPERIENCE"}</span><strong>{title}</strong><small>OJAS / STUDIO</small></div>}<span className="ojas-case-index">{String(i+1).padStart(2,"0")}</span><span className="ojas-case-open">EXPLORE CASE STUDY <ArrowUpRight size={16}/></span></div><div className="ojas-case-meta"><div><span className="ojas-work-kicker">{p.category||"DIGITAL PROJECT"}</span><h3>{title}</h3><p>{p.description}</p></div><span className="ojas-work-arrow"><ArrowUpRight size={19}/></span></div></Link></article>})}</div>:<div className="ojas-work-empty"><span>THE NEXT CHAPTER STARTS HERE</span><h2>Good work is<br/><em>in the making.</em></h2><p>We’re preparing our project showcase. Have something in mind? Let’s build it together.</p><Link href="/contact" className="button">Start a project <ArrowUpRight size={17}/></Link></div>}
 <div className="ojas-work-bottom"><p>Have an idea that deserves to be out in the world?</p><Link href="/contact" className="button">LET'S BUILD IT <ArrowUpRight size={16}/></Link></div></Container></section></>
}
