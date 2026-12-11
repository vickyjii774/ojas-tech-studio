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
  const clientName=(p.client||"").replace(/\s*\(fictional demo brand\)/i,"").trim();
  const facts=[
    ["Client",clientName],
    ["Industry",p.industry],
    ["Scope",p.scope]
  ].filter((x):x is [string,string]=>Boolean(x[1]));
  const story=[
    {label:"THE CHALLENGE",title:"What needed to change.",body:p.challenge},
    {label:"OUR APPROACH",title:"How we brought it to life.",body:p.solution},
    {label:"THE OUTCOME",title:"What came out of it.",body:p.results}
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

        {facts.length>0&&<section className="ojas-case-overview relative isolate overflow-hidden rounded-[28px] border border-blue-100 bg-gradient-to-br from-[#f7f9ff] via-white to-[#eaf0ff] px-6 py-10 shadow-[0_24px_70px_rgba(37,56,149,0.08)] sm:px-10 sm:py-14">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-blue-300/20 blur-3xl animate-pulse"/>
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-36 left-1/4 h-72 w-72 rounded-full bg-indigo-300/15 blur-3xl"/>
          <div aria-hidden="true" className="pointer-events-none absolute right-8 top-8 h-28 w-28 rounded-full border border-blue-200/60 opacity-70 sm:right-16 sm:top-12"/>
          <div aria-hidden="true" className="pointer-events-none absolute right-14 top-14 h-28 w-28 rounded-full border border-indigo-200/50 opacity-60 sm:right-22 sm:top-18"/>
          <div className="ojas-case-overview-heading relative z-10">
            <span className="eyebrow">PROJECT OVERVIEW</span>
            <h2>The details<br/><em>behind the work.</em></h2>
            {p.projectUrl&&<a className="button ojas-case-live-button" href={p.projectUrl} target="_blank" rel="noreferrer">VISIT LIVE SITE <ExternalLink size={15}/></a>}
          </div>
          <div className="ojas-case-fact-panel relative z-10 mt-8 rounded-2xl border border-blue-100/90 bg-white/75 px-5 py-3 shadow-[0_12px_35px_rgba(37,56,149,0.07)] backdrop-blur-md sm:mt-0">
            {facts.map(([label,value])=><div className="ojas-case-fact" key={label}>
              <div>{label!=="Client"&&<small>{label}</small>}<b>{value}</b></div>
            </div>)}
          </div>
        </section>}

        {story.length>0&&<section className="ojas-case-story-section relative isolate overflow-hidden py-12 sm:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -left-28 top-8 h-72 w-72 rounded-full bg-sky-200/25 blur-3xl"/>
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-indigo-200/25 blur-3xl"/>
          <div className="ojas-case-story relative z-10">
            {story.map(item=><article className="ojas-case-story-card group relative isolate overflow-hidden rounded-2xl border border-blue-100 bg-white/90 p-6 shadow-[0_14px_38px_rgba(37,56,149,0.07)] transition-all duration-500 hover:-translate-y-2 hover:border-blue-300 hover:shadow-[0_24px_55px_rgba(37,56,149,0.14)] sm:p-8" key={item.label}>
              <div className="ojas-case-story-card-top relative z-10"><small>{item.label}</small><span aria-hidden="true" className="ojas-case-card-orbit"/></div>
              <h3 className="relative z-10">{item.title}</h3>
              <ul className="relative z-10">{item.body?.split(/(?<=[.!?])\\s+/).filter(Boolean).map((point,index)=><li key={index}>{point}</li>)}</ul>
            </article>)}
          </div>
        </section>}


        <div className="ojas-case-end">
          <div><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let's make something<br/><em>that moves.</em></h2></div>
          <Link className="button" href="/contact">START A PROJECT <ArrowUpRight size={16}/></Link>
        </div>
      </Container>
    </section>
  </>;
}
