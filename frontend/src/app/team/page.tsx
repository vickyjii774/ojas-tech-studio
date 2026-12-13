import Link from "next/link";
import Container from "@/components/Container";
import {ArrowLeft,ArrowUpRight,Instagram,Linkedin,Mail,MapPin,Sparkles,Palette,Code2,Megaphone,Workflow} from "lucide-react";
import { api } from "@/lib/api";

export const metadata={title:"Our Team | Ojas Tech Studio",description:"Meet the disciplines and people behind Ojas Tech Studio."};

type Member={id:string;name:string;role:string;location?:string;bio:string;photo?:string;linkedin?:string;instagram?:string;email?:string;skills?:string[];focus?:string};
const studioTeam:Member[]=[
  {id:"studio-strategy",name:"Strategy & Creative",role:"Brand direction · Creative thinking",bio:"Turns business goals into clear ideas, useful stories and a direction every part of the project can follow.",skills:["Brand strategy","Research","Creative direction"],focus:"Making the right things clear"},
  {id:"studio-design",name:"UI/UX Design",role:"Research · Interface · Experience",bio:"Plans intuitive journeys and creates thoughtful visual systems that make digital products easier to use.",skills:["User experience","Wireframes","Visual design"],focus:"Making every interaction feel considered"},
  {id:"studio-development",name:"Web & Software",role:"Frontend · Backend · Engineering",bio:"Builds responsive websites and practical software, connecting polished interfaces with reliable functionality.",skills:["React & Next.js","NestJS & APIs","Performance"],focus:"Turning ideas into dependable products"},
  {id:"studio-growth",name:"Digital Growth",role:"Content · Marketing · SEO",bio:"Helps businesses communicate consistently, reach the right audience and improve their digital presence.",skills:["Digital marketing","SEO","Social content"],focus:"Helping good work get discovered"},
  {id:"studio-delivery",name:"Project & Client Success",role:"Planning · Communication · Delivery",bio:"Keeps people aligned, details organised and progress visible from the first conversation through launch.",skills:["Project planning","Client communication","Quality checks"],focus:"Making collaboration run smoothly"}
];
const icons=[Sparkles,Palette,Code2,Megaphone,Workflow];

export default async function TeamPage(){
  let teamMembers:Member[]=[];
  try { teamMembers=await api<Member[]>("/public/team"); } catch {}
  const hasRealProfiles=teamMembers.length>0;
  const members=hasRealProfiles?teamMembers:studioTeam;
  return <>
    <section className="page-hero ojas-team-hero">
      <Container>
        <Link href="/about" className="ojas-team-back"><ArrowLeft size={15}/> BACK TO ABOUT</Link>
        <div className="ojas-team-hero-label"><span className="eyebrow">THE PEOPLE BEHIND THE WORK</span></div>
        <h1>Good ideas are built<br/><span>by good people.</span></h1>
        <p className="ojas-team-hero-lead">Different minds. Shared purpose. Thoughtful digital work.</p>
        <div className="ojas-team-hero-values" aria-label="How we work">
          <span>Curiosity</span><i aria-hidden="true"/><span>Collaboration</span><i aria-hidden="true"/><span>Craft</span>
        </div>
        <div className="ojas-team-orbit" aria-hidden="true"><span/><span/><b>O</b></div>
      </Container>
    </section>
    <section className="ojas-team-page">
      <Container>
        <div className="ojas-team-section-head">
          <span className="eyebrow">{hasRealProfiles?"MEET THE TEAM":"HOW WE WORK TOGETHER"}</span>
          <h2>{hasRealProfiles?"The people behind each detail.":"A mix of skills. One connected team."}</h2>
          <p>{hasRealProfiles?"The people, skills and perspectives that bring each project to life.":"Our work brings these disciplines together, from the first idea to the final launch."}</p>
        </div>
        <div className="ojas-team-grid">
          {members.map((person,index)=>{
            const Icon=icons[index%icons.length];
            return <article className="ojas-team-card" key={person.id}>
              <div className="ojas-team-photo ojas-team-avatar">
                {person.photo?<img src={person.photo} alt={person.name}/>:<div className="ojas-team-card-symbol"><Icon size={29} strokeWidth={1.5}/><span>0{index+1}</span></div>}
                <i aria-hidden="true"/>
              </div>
              <div className="ojas-team-card-copy">
                <div className="ojas-team-card-meta"><span>{person.role}</span>{person.location&&<small><MapPin size={13}/>{person.location}</small>}</div>
                <h3>{person.name}</h3><p>{person.bio}</p>
                {person.focus&&<div className="ojas-team-focus"><span>OUR FOCUS</span>{person.focus}</div>}
                {person.skills?.length ? <div className="ojas-team-skills">{person.skills.map(skill=><span key={skill}>{skill}</span>)}</div>:null}
                <div className="ojas-team-socials">
                  {person.linkedin&&<a href={person.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16}/></a>}
                  {person.instagram&&<a href={person.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16}/></a>}
                  {person.email&&<a href={"mailto:"+person.email} aria-label={"Email "+person.name}><Mail size={16}/></a>}
                </div>
              </div>
            </article>
          })}
        </div>
      </Container>
    </section>
    <section className="ojas-team-bottom"><Container><div><span className="eyebrow">LET'S MAKE SOMETHING MEANINGFUL</span><p>Have a good idea? Let's build it together.</p></div><Link href="/contact" className="button">Start a conversation <ArrowUpRight size={16}/></Link></Container></section>
  </>;
}
