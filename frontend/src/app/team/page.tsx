import Link from "next/link";
import Container from "@/components/Container";
import {ArrowLeft,ArrowUpRight,Instagram,Linkedin,Mail,MapPin} from "lucide-react";
import { api } from "@/lib/api";

export const metadata={title:"Our Team | Ojas Tech Studio",description:"Meet the people behind Ojas Tech Studio."};

type Member={id:string;name:string;role:string;location?:string;bio:string;photo?:string;linkedin?:string;instagram?:string;email?:string};

export default async function TeamPage(){
  let teamMembers:Member[]=[];
  try { teamMembers=await api<Member[]>("/public/team"); } catch {}
  return <>
    <section className="page-hero ojas-team-hero">
      <Container>
        <Link href="/about" className="ojas-team-back"><ArrowLeft size={15}/> BACK TO ABOUT</Link>
        <div className="ojas-team-hero-label"><span className="eyebrow">THE PEOPLE BEHIND THE WORK</span></div>
        <h1>Meet the minds<br/><span>behind Ojas.</span></h1>
        <p>Good work comes from different perspectives working toward the same purpose. Get to know the people who make the studio what it is.</p>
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
        </div>:<div className="ojas-team-empty"><span className="eyebrow">MEET THE TEAM</span><h3>Our people make the work.</h3><p>Team profiles will appear here as soon as they are added to the studio dashboard.</p><Link href="/contact" className="button">Get in touch <ArrowUpRight size={16}/></Link></div>}
      </Container>
    </section>
    <section className="ojas-team-bottom"><Container><p>Want to work with our team?</p><Link href="/contact" className="button">Start a conversation <ArrowUpRight size={16}/></Link></Container></section>
  </>;
}
