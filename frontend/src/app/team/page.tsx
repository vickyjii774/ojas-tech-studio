import Link from "next/link";
import Container from "@/components/Container";
import {ArrowLeft,ArrowUpRight,Instagram,Linkedin,Mail,MapPin,Users} from "lucide-react";

export const metadata={title:"Our Team | Ojas Tech Studio",description:"Meet the people behind Ojas Tech Studio."};

// Fictional demo profiles for layout preview only. Replace with verified team details before launch.
const teamMembers=[
  {name:"Aarav Sharma",role:"Founder & Creative Director",location:"Kathmandu, Nepal",bio:"Shapes the studio’s direction and brings strategy, creative thinking and client collaboration together.",initials:"AS",tone:"blue"},
  {name:"Maya Adhikari",role:"UI/UX Designer",location:"Kathmandu, Nepal",bio:"Turns complex ideas into clear, accessible interfaces through research, thoughtful design and detail.",initials:"MA",tone:"rose"},
  {name:"Rohan Karki",role:"Full-Stack Developer",location:"Pokhara, Nepal",bio:"Builds dependable web experiences, connecting polished frontend interfaces with robust backend systems.",initials:"RK",tone:"green"},
  {name:"Sanjana Thapa",role:"Brand & Digital Strategist",location:"Remote · Nepal",bio:"Helps brands find their voice and shape digital experiences around the people they want to reach.",initials:"ST",tone:"violet"}
];

export default function TeamPage(){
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
        <div className="ojas-team-intro">
          <div><span className="eyebrow">OUR PEOPLE</span><h2>People make<br/><em>the difference.</em></h2></div>
          <p>We value curiosity, care and collaboration. Every profile shares a role, location and introduction to the work they do.</p>
        </div>
        <div className="ojas-team-demo-note"><strong>DEMO TEAM</strong><span>These are fictional sample profiles for design preview only. Replace them with verified team details before publishing.</span></div>
        <div className="ojas-team-grid">
          {teamMembers.map(person=><article className="ojas-team-card" key={person.name}>
            <div className={`ojas-team-photo ojas-team-avatar ojas-team-avatar-${person.tone}`}><span>{person.initials}</span><i aria-hidden="true"/></div>
            <div className="ojas-team-card-copy">
              <div className="ojas-team-card-meta"><span>{person.role}</span><small><MapPin size={13}/>{person.location}</small></div><h3>{person.name}</h3><p>{person.bio}</p>
              <div className="ojas-team-socials">
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn (demo link)"><Linkedin size={16}/></a>
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram (demo link)"><Instagram size={16}/></a>
                <a href="/contact" aria-label="Contact Ojas Tech Studio"><Mail size={16}/></a>
              </div>
            </div>
          </article>)}
        </div>
      </Container>
    </section>
    <section className="ojas-team-bottom"><Container><p>Want to work with our team?</p><Link href="/contact" className="button">Start a conversation <ArrowUpRight size={16}/></Link></Container></section>
  </>;
}
