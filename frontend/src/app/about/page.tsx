import Link from "next/link";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import {ArrowUpRight,Compass,Target,Sparkles,Users,MoveUpRight} from "lucide-react";

export const metadata={title:"About | Ojas Tech Studio",description:"Discover the story, mission and direction behind Ojas Tech Studio."};

const principles=[
  {label:"CURIOSITY",title:"Stay curious",body:"We ask thoughtful questions, listen closely and explore the problem before deciding what to build."},
  {label:"PURPOSE",title:"Make it matter",body:"Every choice has a reason. We focus on clear, useful experiences that move people and businesses forward."},
  {label:"CRAFT",title:"Care about craft",body:"We bring care to the details, balancing thoughtful design, dependable development and lasting quality."},
  {label:"TOGETHER",title:"Build together",body:"We keep communication open and work alongside our clients, from the first conversation to launch."}
];

export default function About(){
  return <>
    <section className="page-hero ojas-about-hero">
      <Container>
        <span className="eyebrow">WHO WE ARE</span>
        <h1>Curious minds.<br/><span>Considered solutions.</span></h1>
        <p>Ojas Tech Studio brings thoughtful design, dependable technology and clear thinking together to help ideas become meaningful digital experiences.</p>
      </Container>
    </section>

    <section className="content-section ojas-about-content">
      <Container>
        <div className="two-col">
          <SectionHeading eyebrow="OUR STORY" title="A studio built around better ideas."/>
          <div className="rich-copy">
            <p>Ojas Tech Studio exists for the moment an idea is ready to become something real. We bring creative thinking and technical capability into the same conversation, so businesses can move from uncertainty to a clear digital direction.</p>
            <p>Our work spans strategy, design and development. Rather than treating them as separate steps, we connect them around the people who will use the end result and the goals it needs to serve.</p>
            <p>We believe good technology should feel considered, useful and human — not complicated for the sake of looking impressive.</p>
          </div>
        </div>
      </Container>
    </section>

    <section className="ojas-about-direction">
      <Container>
        <div className="ojas-about-direction-heading">
          <span className="eyebrow">OUR PURPOSE & DIRECTION</span>
          <h2>Clear in what we do.<br/><em>Ambitious in where we’re going.</em></h2>
        </div>
        <div className="ojas-about-direction-grid">
          <article className="ojas-about-direction-card">
            <span className="ojas-about-direction-icon"><Target size={21}/></span>
            <small>OUR MISSION</small>
            <h3>Make digital work meaningful.</h3>
            <p>Our mission is to make thoughtful digital solutions more accessible to growing businesses — combining good design, reliable engineering and honest collaboration to solve real problems.</p>
          </article>
          <article className="ojas-about-direction-card">
            <span className="ojas-about-direction-icon"><Compass size={21}/></span>
            <small>OUR PLAN</small>
            <h3>Build with intention, grow with care.</h3>
            <p>We plan to grow through strong partnerships, a connected design-and-development process, continuous learning and work that earns trust through its quality and usefulness.</p>
          </article>
          <article className="ojas-about-direction-card">
            <span className="ojas-about-direction-icon"><Sparkles size={21}/></span>
            <small>OUR FUTURE</small>
            <h3>Keep creating what comes next.</h3>
            <p>Our future is a more capable, collaborative studio: exploring emerging technology responsibly, expanding our creative capabilities and helping ambitious ideas reach more people.</p>
          </article>
        </div>
      </Container>
    </section>

    <section className="ojas-about-timeline ojas-principles-dark">
      <Container>
        <div className="ojas-timeline-heading">
          <span className="eyebrow">WHAT GUIDES US</span>
          <h2>Good work isn’t accidental. <em>It’s built through.</em></h2>
          <p>Four principles shape how we think, collaborate and turn ideas into useful digital experiences.</p>
        </div>
        <div className="ojas-principles-vertical">
          <svg className="ojas-principles-line" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0 C50 90 50 110 50 180 S50 290 50 375 S50 500 50 625 S50 760 50 875 S50 950 50 1000"/></svg>
          {principles.map(item=><article className="ojas-principle-row" key={item.label}><div className="ojas-principle-copy"><span>{item.label}</span><h3>{item.title}</h3><p>{item.body}</p></div></article>)}
        </div>
      </Container>
    </section>

    <section className="ojas-about-team-cta">
      <Container>
        <div className="ojas-about-team-cta-copy">
          <span className="eyebrow">THE PEOPLE BEHIND THE WORK</span>
          <h2>Good ideas are built<br/><em>by good people.</em></h2>
          <p>Meet the people, skills and perspectives that bring Ojas Tech Studio to life.</p>
        </div>
        <Link className="ojas-about-team-button" href="/team">Meet the team <Users size={17}/><MoveUpRight size={16}/></Link>
      </Container>
    </section>

    <section className="simple-cta ojas-about-cta">
      <Container><h2>Have a good idea?<br/><span>Let’s explore it.</span></h2><Link className="button" href="/contact">Start a conversation <ArrowUpRight/></Link></Container>
    </section>
  </>;
}
