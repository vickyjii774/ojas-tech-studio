import Link from "next/link";
import Container from "@/components/Container";
import {ArrowLeft,ArrowUpRight,Instagram,Linkedin,Mail,MapPin,Users} from "lucide-react";

export const metadata={title:"Our Team | Ojas Tech Studio",description:"Meet the people behind Ojas Tech Studio."};

// Add verified team profiles here when names, roles, locations, bios and social links are ready.
const teamMembers:{name:string;role:string;location:string;bio:string;photo?:string;email?:string;linkedin?:string;instagram?:string}[]=[];

export default function TeamPage(){
  return <>
    <section className="page-hero ojas-team-hero">
      <Container>
        <Link href="/about" className="ojas-team-back"><ArrowLeft size={15}/> ABOUT OJAS</Link>
        <span className="eyebrow">THE PEOPLE BEHIND THE WORK</span>
        <h1>Meet the minds<br/><span>behind Ojas.</span></h1>
        <p>Good work comes from different perspectives working toward the same purpose. Get to know the people who make the studio what it is.</p>
      </Container>
    </section>
    <section className="ojas-team-page">
      <Container>
        <div className="ojas-team-intro">
          <div><span className="eyebrow">OUR PEOPLE</span><h2>People make<br/><em>the difference.</em></h2></div>
          <p>We value curiosity, care and collaboration. Every profile will share the person’s role, location, story and the best ways to connect.</p>
        </div>
        {teamMembers.length ? <div className="ojas-team-grid">
          {teamMembers.map(person=><article className="ojas-team-card" key={person.name}>
            <div className="ojas-team-photo">{person.photo?<img src={person.photo} alt={person.name}/>:<Users size={34}/>}</div>
            <div className="ojas-team-card-copy">
              <span>{person.role}</span><h3>{person.name}</h3><p>{person.bio}</p>
              <small><MapPin size={14}/>{person.location}</small>
              <div className="ojas-team-socials">
                {person.email&&<a href={`mailto:${person.email}`} aria-label={`Email ${person.name}`}><Mail size={16}/></a>}
                {person.linkedin&&<a href={person.linkedin} target="_blank" rel="noreferrer" aria-label={`${person.name} on LinkedIn`}><Linkedin size={16}/></a>}
                {person.instagram&&<a href={person.instagram} target="_blank" rel="noreferrer" aria-label={`${person.name} on Instagram`}><Instagram size={16}/></a>}
              </div>
            </div>
          </article>)}
        </div>:<div className="ojas-team-empty">
          <span className="ojas-team-empty-icon"><Users size={25}/></span>
          <span className="eyebrow">TEAM PROFILES COMING SOON</span>
          <h3>We’re getting the introductions ready.</h3>
          <p>We want every profile to be accurate and personal. Our team directory will include each person’s role, location, introduction, contact details and social links.</p>
          <Link href="/contact" className="button">Get in touch <ArrowUpRight size={16}/></Link>
        </div>}
      </Container>
    </section>
    <section className="ojas-team-bottom"><Container><p>Want to work with our team?</p><Link href="/contact" className="button">Start a conversation <ArrowUpRight size={16}/></Link></Container></section>
  </>;
}
