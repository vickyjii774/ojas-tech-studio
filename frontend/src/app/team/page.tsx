import Link from "next/link";
import Container from "@/components/Container";
import {ArrowLeft,ArrowUpRight,Instagram,Linkedin,Mail,MapPin} from "lucide-react";
import { api } from "@/lib/api";

export const metadata={title:"Our Team | Ojas Tech Studio",description:"Meet the people behind Ojas Tech Studio."};

type Member={id:string;name:string;role:string;location?:string;bio:string;photo?:string;linkedin?:string;instagram?:string;email?:string};

export default async function TeamPage(){
  const sampleTeam:Member[]=[
    {id:"sample-01",name:"Aarav Sharma",role:"Creative Director",location:"Kathmandu, Nepal",bio:"Brings brand thinking, visual direction and a clear creative point of view to every project."},
    {id:"sample-02",name:"Maya Karki",role:"UI/UX Designer",location:"Kathmandu, Nepal",bio:"Turns complex ideas into thoughtful interfaces and easy-to-use digital experiences."},
    {id:"sample-03",name:"Rohan Thapa",role:"Frontend Developer",location:"Kathmandu, Nepal",bio:"Builds responsive, accessible interfaces with an eye for performance and detail."},
    {id:"sample-04",name:"Nisha Adhikari",role:"Full-Stack Developer",location:"Kathmandu, Nepal",bio:"Connects polished frontend experiences with reliable backend systems and APIs."},
    {id:"sample-05",name:"Sujal Gurung",role:"Digital Marketing Strategist",location:"Kathmandu, Nepal",bio:"Shapes content and campaigns that help brands reach the right people."},
    {id:"sample-06",name:"Prakriti Rai",role:"Project Coordinator",location:"Kathmandu, Nepal",bio:"Keeps collaboration clear, timelines moving and project details connected."}
  ];
  let teamMembers:Member[]=[];
  try { teamMembers=await api<Member[]>("/public/team"); } catch {}
  if(!teamMembers.length) teamMembers=sampleTeam;
  return <>
    <section className="page-hero ojas-team-hero">
      <Container>
        <Link href="/about" className="ojas-team-back"><ArrowLeft size={15}/> BACK TO ABOUT</Link>
        <div className="ojas-team-hero-label"><span className="eyebrow">THE PEOPLE BEHIND THE WORK</span></div>
        <h1>Good ideas are built<br/><span>by good people.</span></h1>
        <p className="ojas-team-hero-lead">A studio is more than the work it puts out. It is the people who ask better questions, bring different perspectives and care about the details.</p>
        <p className="ojas-team-hero-support">At Ojas, strategy, design and technology come together through open collaboration. Get to know the people and the thinking behind the work — and the shared curiosity that keeps us moving forward.</p>
        <div className="ojas-team-hero-values" aria-label="How we work">
          <span>Different perspectives</span><i aria-hidden="true"/><span>Shared curiosity</span><i aria-hidden="true"/><span>Thoughtful collaboration</span>
        </div>
      </Container>
    </section>
    <section className="ojas-team-page">
      <Container>
        {teamMembers.length ? <div className="ojas-team-grid">
          {teamMembers.map(person=><article className="ojas-team-card" key={person.id}>
            <div className="ojas-team-photo ojas-team-avatar">{person.photo?<img src={person.photo} alt={person.name}/>:<span>{person.name.split(" ").map(n=>n[0]).slice(0,2).join("").toUpperCase()}</span>}<i aria-hidden="true"/></div>
            <div className="ojas-team-card-copy">
              <div className="ojas-team-card-meta"><span>{person.role}</span>{person.location&&<small><MapPin size={13}/>{person.location}</small>}</div><h3>{person.name}</h3><p>{person.bio}</p>
              <div className="ojas-team-socials">
                {person.linkedin&&<a href={person.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16}/></a>}
                {person.instagram&&<a href={person.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16}/></a>}
                {person.email&&<a href={`mailto:${person.email}`} aria-label={`Email ${person.name}`}><Mail size={16}/></a>}
              </div>
            </div>
          </article>)}
        </div>:<div className="ojas-team-empty"><span className="eyebrow">MEET THE TEAM</span><h3>Our people make the work.</h3><p>These are temporary sample profiles for layout preview. Replace them with your real team details before deployment.</p><Link href="/contact" className="button">Get in touch <ArrowUpRight size={16}/></Link></div>}
      </Container>
    </section>
    <section className="ojas-team-bottom"><Container><p>Want to work with our team?</p><Link href="/contact" className="button">Start a conversation <ArrowUpRight size={16}/></Link></Container></section>
  </>;
}
