import Link from "next/link";
import Container from "@/components/Container";
import {ArrowLeft,ArrowUpRight,Instagram,Mail,MapPin,Palette,Code2,PenTool,Camera,MonitorSmartphone,Layers} from "lucide-react";
import { api } from "@/lib/api";

export const metadata={title:"Our Team | Ojas Tech Studio",description:"Meet the people behind Ojas Tech Studio."};

type Member={id:string;name:string;role:string;location?:string;bio:string;photo?:string;linkedin?:string;instagram?:string;email?:string;skills?:string[];focus?:string};
const studioTeam:Member[]=[
  {id:"biplov",name:"Biplov",role:"Creative & Brand Design",location:"Ojas Tech Studio",bio:"Brings ideas to life through visual direction, brand thinking and a consistent creative approach across digital projects.",skills:["Creative direction","Brand identity","Visual storytelling"],focus:"Making every brand feel clear and memorable"},
  {id:"bimu",name:"Bimu",role:"UI/UX Designer",location:"Ojas Tech Studio",bio:"Focuses on the people using each product, shaping clear page structures and easy-to-follow digital experiences.",skills:["UI design","UX thinking","Prototyping"],focus:"Making digital experiences simple to use"},
  {id:"manish",name:"Manish",role:"Frontend Developer",location:"Ojas Tech Studio",bio:"Turns design concepts into responsive website interfaces, with attention to usability, consistency and the details across screen sizes.",skills:["React","Next.js","Responsive UI"],focus:"Bringing designs to life on the web"},
  {id:"roshan",name:"Roshan",role:"Backend Developer",location:"Ojas Tech Studio",bio:"Works on the logic behind digital products, connecting interfaces with data, APIs and dependable application features.",skills:["Node.js","NestJS","API development"],focus:"Building the systems behind the experience"},
  {id:"rohan",name:"Rohan",role:"Full-Stack Developer",location:"Ojas Tech Studio",bio:"Works across frontend and backend development, helping turn product requirements into connected, working features.",skills:["Frontend development","Backend integration","Database workflows"],focus:"Connecting every part of the product"},
  {id:"rojesh",name:"Rojesh",role:"Digital Content & Marketing",location:"Ojas Tech Studio",bio:"Supports the way brands communicate online through content ideas, social media planning and consistent digital presentation.",skills:["Content planning","Social media","Digital campaigns"],focus:"Helping the right people discover the brand"},
  {id:"dipson",name:"Dipson",role:"Project & Quality Support",location:"Ojas Tech Studio",bio:"Helps keep project tasks organised, reviews details and supports smooth collaboration from planning through delivery.",skills:["Project coordination","Quality checks","Team collaboration"],focus:"Keeping the work clear and on track"}
];

const icons=[Palette,PenTool,Code2,Layers,MonitorSmartphone,Camera,Code2];
const studioEmail="hello@ojastechstudio.com";
const studioInstagram="https://www.instagram.com/ojastechstudio/";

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
        <p className="ojas-team-hero-lead">Meet the people who bring ideas, skills and care to every project.</p>
        <div className="ojas-team-hero-values" aria-label="How we work">
          <span>Curiosity</span><i aria-hidden="true"/><span>Collaboration</span><i aria-hidden="true"/><span>Craft</span>
        </div>
        <div className="ojas-team-orbit" aria-hidden="true"><span/><span/><b>O</b></div>
      </Container>
    </section>
    <section className="ojas-team-page">
      <Container>
        <div className="ojas-team-section-head">
          <span className="eyebrow">MEET OUR TEAM</span>
          <h2>The people behind each detail.</h2>
          <p>A closer look at the people, their work and the skills they bring to Ojas.</p>
        </div>
        <div className="ojas-team-grid">
          {members.map((person,index)=>{
            const Icon=icons[index%icons.length];
            const email=person.email||studioEmail;
            const instagram=person.instagram||studioInstagram;
            return <article className="ojas-team-card" key={person.id}>
              <div className="ojas-team-photo ojas-team-avatar">
                {person.photo?<img src={person.photo} alt={person.name}/>:<div className="ojas-team-card-symbol"><Icon size={29} strokeWidth={1.5}/><strong>{person.name.split(" ").map(part=>part[0]).slice(0,2).join("").toUpperCase()}</strong><span>OJAS TEAM</span></div>}
              </div>
              <div className="ojas-team-card-copy">
                <div className="ojas-team-card-meta"><span>{person.role}</span>{person.location&&<small><MapPin size={13}/>{person.location}</small>}</div>
                <h3>{person.name}</h3><p>{person.bio}</p>
                {person.focus&&<div className="ojas-team-focus"><span>WHAT THEY BRING</span>{person.focus}</div>}
                {person.skills?.length ? <div className="ojas-team-skills">{person.skills.map(skill=><span key={skill}>{skill}</span>)}</div>:null}
                <div className="ojas-team-socials">
                  {person.linkedin&&<a href={person.linkedin} target="_blank" rel="noreferrer" aria-label={person.name+" LinkedIn"}><Linkedin size={16}/></a>}
                  <a href={instagram} target="_blank" rel="noreferrer" aria-label="Ojas Tech Studio Instagram"><Instagram size={16}/></a>
                  <a href={"mailto:"+email+"?subject="+encodeURIComponent("Hello Ojas team")} aria-label="Contact Ojas Tech Studio"><Mail size={16}/></a>
                </div>
                <a className="ojas-team-contact-link" href={"mailto:"+email}>Contact the team <ArrowUpRight size={14}/></a>
              </div>
            </article>
          })}
        </div>
      </Container>
    </section>
    <section className="ojas-team-bottom"><Container><div><span className="eyebrow">LET'S MAKE SOMETHING MEANINGFUL</span><p>Have a good idea? Let's build it together.</p></div><Link href="/contact" className="button">Start a conversation <ArrowUpRight size={16}/></Link></Container></section>
  </>;
}
