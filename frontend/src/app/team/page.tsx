import Link from "next/link";
import Image from "next/image";
import Container from "@/components/Container";
import {ArrowLeft,ArrowUpRight,Linkedin,Mail,MapPin} from "lucide-react";

export const metadata={title:"Our Team | Ojas Tech Studio",description:"Meet the founder and leadership behind Ojas Tech Studio."};

const teamMembers=[
  {
    name:"Er. Dipsan Paudel",
    role:"Founder & CEO",
    location:"Nepal",
    bio:"Leads Ojas Tech Studio’s vision and direction, bringing expertise across artificial intelligence, robotics and emerging technologies. He guides the team in turning ambitious ideas into thoughtful digital products and practical solutions.",
    image:"/images/team/dipsan-paudel.webp",
    facebook:"https://www.facebook.com/paudel.dipsan"
  }
];

export default function TeamPage(){
  return <>
    <section className="page-hero ojas-team-hero">
      <Container>
        <Link href="/about" className="ojas-team-back"><ArrowLeft size={15}/> BACK TO ABOUT</Link>
        <h1>Meet the minds<br/><span>behind Ojas.</span></h1>
        <p>Good work comes from clear vision, curiosity and people who turn ideas into meaningful technology.</p>
      </Container>
    </section>
    <section className="ojas-team-page">
      <Container>
        <div className="ojas-team-grid">
          {teamMembers.map(person=><article className="ojas-team-card" key={person.name}>
            <div className="ojas-team-photo" style={{overflow:"hidden",background:"#e9edff"}}>
              <Image src={person.image} alt={person.name} width={720} height={720} style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"center 38%"}} />
            </div>
            <div className="ojas-team-card-copy">
              <div className="ojas-team-card-meta"><span>{person.role}</span><small><MapPin size={13}/>{person.location}</small></div>
              <h3>{person.name}</h3><p>{person.bio}</p>
              <div className="ojas-team-socials">
                <a href={person.facebook} target="_blank" rel="noreferrer" aria-label="Facebook profile"><span style={{fontSize:12,fontWeight:800}}>f</span></a>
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
