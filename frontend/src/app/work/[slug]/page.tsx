import Link from "next/link";
import {notFound} from "next/navigation";
import Container from "@/components/Container";
import {ArrowLeft,ArrowUpRight,ExternalLink} from "lucide-react";
import {api} from "@/lib/api";

type Project={
  id:string;slug:string;title:string;category?:string;description:string;
  client?:string;industry?:string;scope?:string;challenge?:string;
  solution?:string;results?:string;gallery?:string;coverImage?:string;
  projectUrl?:string;published?:boolean
};

async function getProject(slug:string){
  try{
    const projects=await api<Project[]>("/public/projects");
    return projects.find(p=>(p.slug||p.id)===slug&&p.published!==false);
  }catch{return undefined}
}

export default async function WorkDetail({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const p=await getProject(slug);
  if(!p)notFound();
  const facts=[
    ["Client",p.client],
    ["Industry",p.industry],
    ["Scope",p.scope]
  ].filter((x):x is [string,string]=>Boolean(x[1]));
  const story=[
    {number:"01",label:"THE CHALLENGE",title:"What needed to change.",body:p.challenge},
    {number:"02",label:"OUR APPROACH",title:"How we brought it to life.",body:p.solution},
    {number:"03",label:"THE OUTCOME",title:"What came out of it.",body:p.results}
  ].filter(item=>Boolean(item.body));
  const gallery=(p.gallery||"").split(/\\r?\\n/).map(x=>x.trim()).filter(Boolean);

  return <>
    <section className="ojas-case-detail-hero">
      <Container>
        <Link href="/work" className="ojas-case-back"><ArrowLeft size={15}/> BACK TO WORK</Link>
        <div className="ojas-case-hero-layout">
          <div className="ojas-case-hero-copy">
            <span className="eyebrow">{p.category||"CONCEPT PROJECT / WEB DESIGN"}</span>
            <h1>{p.title}</h1>
            <p>{p.description}</p>
            {p.projectUrl&&<a className="button" href={p.projectUrl} target="_blank" rel="noreferrer">VISIT LIVE WEBSITE <ExternalLink size={16}/></a>}
          </div>
          <div className="ojas-case-motion" aria-hidden="true">
            <span className="ojas-case-motion-orbit ojas-case-motion-orbit-one"/>
            <span className="ojas-case-motion-orbit ojas-case-motion-orbit-two"/>
            <span className="ojas-case-motion-core"><i/></span>
            <span className="ojas-case-motion-spark">✳</span>
          </div>
        </div>
      </Container>
    </section>

    <section className="ojas-case-detail">
      <Container>
        {p.coverImage&&<div className="ojas-case-cover"><img src={p.coverImage} alt={p.title}/></div>}

        {facts.length>0&&<section className="ojas-case-overview">
          <div className="ojas-case-overview-heading">
            <span className="eyebrow">PROJECT OVERVIEW</span>
            <h2>The details<br/><em>behind the work.</em></h2>
          </div>
          <div className="ojas-case-fact-panel">
            {facts.map(([label,value],index)=><div className="ojas-case-fact" key={label}>
              <span className="ojas-case-fact-number">0{index+1}</span>
              <div><small>{label}</small><b>{value}</b></div>
            </div>)}
          </div>
        </section>}

        {story.length>0&&<section className="ojas-case-story-section">
          <div className="ojas-case-story">
            {story.map(item=><article className="ojas-case-story-card" key={item.number}>
              <div className="ojas-case-story-card-top"><small>{item.label}</small></div>
              <h3>{item.title}</h3>
              <ul>{item.body?.split(/(?<=[.!?])\\s+/).filter(Boolean).map((point,index)=><li key={index}>{point}</li>)}</ul>
            </article>)}
          </div>
        </section>}

        {gallery.length>0&&<div className="ojas-case-gallery">
          <span className="eyebrow">MORE FROM THE PROJECT</span>
          <div>{gallery.map((src,i)=><figure key={src}><img src={src} alt={p.title+" project view "+(i+1)}/></figure>)}</div>
        </div>}

        <div className="ojas-case-end">
          <div><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let's make something<br/><em>that moves.</em></h2></div>
          <Link className="button" href="/contact">START A PROJECT <ArrowUpRight size={16}/></Link>
        </div>
      </Container>
    </section>
  </>;
}
