import Link from "next/link";
import Container from "@/components/Container";
import {ArrowUpRight,Compass,Target,Users,MoveUpRight} from "lucide-react";

export const metadata={title:"About | Ojas Tech Studio",description:"Discover the story, mission and direction behind Ojas Tech Studio."};

const principles=[
  {label:"01",title:"Research & strategy",body:"Understand the people, goals and opportunity before choosing a direction."},
  {label:"02",title:"Design & planning",body:"Shape the experience, agree the priorities and map the work together."},
  {label:"03",title:"Development & testing",body:"Build in focused steps, review early and test across real devices."},
  {label:"04",title:"Launch & grow",body:"Prepare the handover, launch with care and identify what to improve next."}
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
        <div className="ojas-about-offerings-intro">
          <h2>What we bring<br/><em>to the table.</em></h2>
          <p>Good digital work takes more than one skill. We connect the right capabilities around the outcome you need.</p>
        </div>
        <div className="ojas-about-offerings-grid">
          {[
            {title:"Build",description:"Websites, apps and digital products designed to work beautifully and reliably."},
            {title:"Train",description:"Practical digital learning for students, shaped around projects and real skills."},
            {title:"Consult",description:"Clear direction on digital strategy, product decisions and what to do next."},
            {title:"Uplift",description:"Improve the experience you already have through thoughtful design and steady iteration."}
          ].map(item=><article className="ojas-about-offering" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>)}
        </div>
      </Container>
    </section>

    <section className="ojas-about-direction">
      <Container>
        <div className="ojas-about-direction-heading">
          <span className="eyebrow">OUR VISION & MISSION</span>
          <h2>A clear vision.<br/><em>A meaningful mission.</em></h2>
        </div>
        <div className="ojas-about-direction-grid">
          <article className="ojas-about-direction-card">
            <span className="ojas-about-direction-icon"><Compass size={21}/></span>
            <small>OUR VISION</small>
            <h3>A more capable, collaborative studio.</h3>
            <p>We will explore emerging technology responsibly, expand our creative capabilities and help ambitious ideas reach more people.</p>
          </article>
          <article className="ojas-about-direction-card">
            <span className="ojas-about-direction-icon"><Target size={21}/></span>
            <small>OUR MISSION</small>
            <h3>Make digital work meaningful.</h3>
            <p>We make thoughtful digital solutions more accessible to growing businesses, combining good design, reliable engineering and honest collaboration to solve real problems.</p>
          </article>
        </div>
      </Container>
    </section>

    <section className="ojas-about-timeline ojas-principles-dark">
      <Container>
        <div className="ojas-timeline-heading">
          <span className="eyebrow">OUR PROCESS</span>
          <h2>From first insight <em>to lasting impact.</em></h2>
          <p>A connected process that keeps the people, priorities and outcomes in view at every stage.</p>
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
