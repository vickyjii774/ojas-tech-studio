import Link from "next/link";
import Container from "@/components/Container";
import {ArrowRight,Compass,Target,Users,MoveUpRight} from "lucide-react";

export const metadata={title:"About | Ojas Tech Studio",description:"Discover the story, mission and direction behind Ojas Tech Studio."};

const principles=[
  {title:"Research & strategy",body:"Understand the people, goals and opportunity before choosing a direction."},
  {title:"Design & planning",body:"Shape the experience, agree the priorities and map the work together."},
  {title:"Development & testing",body:"Build in focused steps, review early and test across real devices."},
  {title:"Launch & grow",body:"Prepare the handover, launch with care and identify what to improve next."}
];

export default function About(){
  return <>
    <section className="page-hero ojas-about-hero">
      <Container>
        <div className="ojas-about-hero-layout">
          <div className="ojas-about-hero-copy">
            <span className="eyebrow">WHO WE ARE</span>
            <h1>We build the technology that <span>grows your business.</span></h1>
            <p>Ojas Tech Studio is a technology and consulting partner based in Kathmandu, Nepal. We work with businesses to design, engineer and improve digital products, from websites and apps to connected platforms.</p>
            <p>Beyond building, we train teams and consult on technology strategy. We become the partner you can rely on as your digital needs grow.</p>
          </div>
          <div className="ojas-about-growth-art" aria-label="A digital growth curve illustrating build, scale and grow">
            <div className="ojas-growth-topline"><span><i/> OJAS / DIGITAL SYSTEMS</span><b>GROWTH, BY DESIGN</b></div>
            <svg viewBox="0 0 560 390" fill="none" aria-hidden="true">
              <defs><linearGradient id="ojasGrowthLine" x1="75" y1="323" x2="487" y2="53" gradientUnits="userSpaceOnUse"><stop stopColor="#4775FF"/><stop offset="1" stopColor="#A377FF"/></linearGradient><linearGradient id="ojasGrowthFill" x1="286" y1="53" x2="286" y2="350" gradientUnits="userSpaceOnUse"><stop stopColor="#5779FF" stopOpacity=".23"/><stop offset="1" stopColor="#5779FF" stopOpacity="0"/></linearGradient></defs>
              <path d="M55 318H515M55 248H515M55 178H515M55 108H515" stroke="#FFFFFF" strokeOpacity=".08"/>
              <path d="M72 314C134 305 160 282 205 277C264 270 299 235 339 210C385 180 401 139 435 116C462 97 480 74 499 52V344H72V314Z" fill="url(#ojasGrowthFill)"/>
              <path d="M72 314C134 305 160 282 205 277C264 270 299 235 339 210C385 180 401 139 435 116C462 97 480 74 499 52" stroke="url(#ojasGrowthLine)" strokeWidth="5" strokeLinecap="round"/>
              <circle cx="205" cy="277" r="6" fill="#111936" stroke="#7894FF" strokeWidth="3"/><circle cx="339" cy="210" r="6" fill="#111936" stroke="#7894FF" strokeWidth="3"/><circle cx="499" cy="52" r="7" fill="#A377FF" stroke="#fff" strokeWidth="3"/>
              <circle cx="455" cy="92" r="68" stroke="#8297FF" strokeOpacity=".28"/><circle cx="455" cy="92" r="47" stroke="#8297FF" strokeOpacity=".22"/><path d="M390 92C412 49 485 49 520 93M455 25C430 57 430 126 455 159M455 25C480 57 480 126 455 159" stroke="#8297FF" strokeOpacity=".2"/>
              <text x="187" y="260" fill="#C2D0FF" fontSize="11" fontWeight="700">BUILD</text><text x="323" y="192" fill="#C2D0FF" fontSize="11" fontWeight="700">SCALE</text><text x="446" y="81" fill="#C2D0FF" fontSize="11" fontWeight="700">GROW</text>
            </svg>
            <div className="ojas-growth-label growth-label-one"><span>✳</span><div><b>Thoughtful technology</b><small>Made to meet real needs</small></div></div>
            <div className="ojas-growth-label growth-label-two"><span>↗</span><div><b>Ready for what’s next</b><small>Built to adapt and grow</small></div></div>
            <div className="ojas-growth-location"><small>BASED IN</small><b>Kathmandu, Nepal</b></div>
            <div className="ojas-growth-caption">A DIGITAL FOUNDATION FOR GROWTH</div>
          </div>
        </div>
      </Container>
    </section>

    <section className="content-section ojas-about-content">
      <Container>
        <div className="ojas-about-offerings-layout">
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
        </div>
      </Container>
    </section>

    <section className="ojas-about-direction">
      <Container>
        <div className="ojas-about-direction-layout">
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
          {principles.map(item=><article className="ojas-principle-row" key={item.title}><div className="ojas-principle-copy"><h3>{item.title}</h3><p>{item.body}</p></div></article>)}
        </div>
      </Container>
    </section>

    <section className="ojas-about-team-cta">
      <Container>
        <div className="ojas-about-team-panels">
          <article className="ojas-about-team-panel">
            <div className="ojas-about-team-cta-copy">
              <h2>Good ideas are built<br/><em>by good people.</em></h2>
              <p>Meet the people, skills and perspectives that bring Ojas Tech Studio to life.</p>
            </div>
            <Link className="ojas-about-team-button" href="/team">Meet the team <Users size={17}/><MoveUpRight size={16}/></Link>
          </article>
          <article className="ojas-about-team-panel ojas-about-careers-panel">
            <div className="ojas-about-team-cta-copy">
              <h2>Good people.<br/><em>Meaningful work.</em></h2>
              <p>We’re building a thoughtful team. Explore current opportunities and find where you can make an impact.</p>
            </div>
            <Link className="ojas-about-team-button" href="/careers">View all opportunities <MoveUpRight size={16}/></Link>
          </article>
        </div>
      </Container>
    </section>

    <section className="simple-cta ojas-about-cta ojas-idea-cta">
      <Container className="ojas-idea-cta-panel"><h2>Have an idea?<br/><span>Let’s build.</span></h2><Link className="button ojas-idea-cta-button" href="/contact">Start Your Project <ArrowRight size={16}/></Link></Container>
    </section>
  </>;
}
