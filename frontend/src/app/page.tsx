import Link from "next/link";
import {ArrowRight,ArrowUpRight,Code2,Globe2,Palette,Smartphone,ShoppingBag,TrendingUp} from "lucide-react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import {Reveal,HeroMotion,Drift,KineticWord} from "@/components/Motion";
import {api} from "@/lib/api";

type Item={id:string;title:string;name?:string;description:string;category?:string;tags?:string[];coverImage?:string};
async function getContent(){try{return await api<{services:Item[];projects:Item[]}>("/public/home")}catch{return{services:[],projects:[]}}}

export default async function Home(){
  const {services,projects}=await getContent();
  const icons=[<Globe2 key="1"/>,<Palette key="2"/>,<Code2 key="3"/>,<Smartphone key="4"/>,<ShoppingBag key="5"/>,<TrendingUp key="6"/>];
  return <>
    <section className="hero">
      <Container>
        <div className="hero-grid">
          <div className="hero-copy">
            <HeroMotion><span className="eyebrow"><i/> CREATIVE TECHNOLOGY STUDIO</span></HeroMotion>
            <h1 className="hero-title"><KineticWord>Ideas into</KineticWord><br/><KineticWord className="hero-title-accent">digital impact</KineticWord><b className="hero-title-dot">.</b></h1>
            <HeroMotion><p className="hero-description">We combine thoughtful design, dependable technology and digital strategy to help ambitious businesses move forward.</p>
              <div className="hero-actions"><Link className="button button-motion" href="/contact">Start a project <ArrowUpRight size={17}/></Link><Link className="text-link" href="/work">Explore our work <ArrowRight size={16}/></Link></div>
              <div className="hero-footnote"></div>
            </HeroMotion>
          </div>
          <div className="hero-art" aria-label="Abstract animated Ojas brand artwork">
            <Drift className="art-orbit orbit-one" duration={12}/>
            <Drift className="art-orbit orbit-two" duration={16} delay={1}/>
            <div className="art-ring ring-three"/>
            <Drift className="art-core-wrap" duration={7}><div className="art-core"><span>✳</span></div></Drift>
            <Drift className="art-chip chip-top" duration={6}>DIGITAL EXPERIENCES</Drift>
            <Drift className="art-chip chip-bottom" duration={7} delay={1}>DESIGN × TECHNOLOGY</Drift>
            <span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✦</span>
          </div>
        </div>
      </Container>
    </section>
    <div className="hero-about-bridge">
      <Container>
        <div className="hero-quote-card">
          <p>Strategy is only valuable <em>when it moves something.</em></p>
        </div>
      </Container>
    </div>
    <section className="intro-section">
      <Container><Reveal><SectionHeading eyebrow="A LITTLE ABOUT US" title="Good ideas deserve great execution." text="Ojas Tech Studio brings creative thinking and engineering together to build useful digital products, brands and experiences."/></Reveal>
        <Reveal delay={.12}><div className="intro-marquee" aria-label="Purpose, build with clarity, make it matter"><div className="marquee-track"><span>✳ PURPOSE <i>✳</i> BUILD WITH CLARITY <i>✳</i> MAKE IT MATTER <i>✳</i> DESIGN WITH PURPOSE <i>✳</i> BUILD WITH CLARITY <i>✳</i> MAKE IT MATTER <i>✳</i></span><span aria-hidden="true">✳ PURPOSE <i>✳</i> BUILD WITH CLARITY <i>✳</i> MAKE IT MATTER <i>✳</i> DESIGN WITH PURPOSE <i>✳</i> BUILD WITH CLARITY <i>✳</i> MAKE IT MATTER <i>✳</i></span></div></div></Reveal>
      </Container>
    </section>
    <section className="services-section ojas-services-section">
      <Container>
        <Reveal><SectionHeading eyebrow="OUR CAPABILITIES" title="From first idea to long-term growth." text="From first idea to long-term growth, we build the systems your brand needs to move forward."/></Reveal>
        <div className="ojas-services-grid">
          {[
            {number:"01",title:"Web development",description:"Fast, scalable websites engineered to turn attention into meaningful action.",icon:icons[0],visual:"web"},
            {number:"02",title:"Product & UI/UX",description:"Clear, intuitive digital experiences shaped around real people and real goals.",icon:icons[1],visual:"design"},
            {number:"03",title:"App development",description:"Purpose-built mobile products that keep your business close to your customers.",icon:icons[3],visual:"app"},
            {number:"04",title:"Digital growth",description:"Connected campaigns and brand systems designed to compound over time.",icon:icons[5],visual:"growth"},
            {number:"05",title:"E-commerce & CMS",description:"Online stores and content systems you can run yourself, from first product to growing catalogue.",icon:icons[4],visual:"commerce"},
            {number:"06",title:"Branding & identity",description:"A distinct, consistent identity so people recognise you everywhere they meet you.",icon:icons[2],visual:"brand"}
          ].map((s,i)=><Reveal key={s.number} delay={i*.07}>
            <Link href="/services" className={`ojas-service-card ojas-service-${s.visual}`}>
              <div className="ojas-service-card-head"><span>{s.number}</span><ArrowUpRight size={19}/></div>
              <div className="ojas-service-visual" aria-hidden="true">
                <div className="ojas-service-visual-orbit orbit-a"/><div className="ojas-service-visual-orbit orbit-b"/>
                <div className="ojas-service-visual-core">{s.icon}</div>
                <span className="ojas-service-visual-label">{s.visual==="web"?"WEB / DIGITAL":s.visual==="design"?"THINK / DESIGN":s.visual==="app"?"MOBILE / PRODUCT":s.visual==="growth"?"REACH / GROW":s.visual==="commerce"?"SELL / MANAGE":"IDENTITY / SYSTEM"}</span>
              </div>
              <div className="ojas-service-card-copy"><h3>{s.title}</h3><p>{s.description}</p></div>
              <div className="ojas-service-card-foot"><span>EXPLORE CAPABILITY</span><span className="ojas-service-card-arrow"><ArrowUpRight size={17}/></span></div>
            </Link>
          </Reveal>)}
        </div>
        <div className="services-section-footer"><span>HAVE A PROJECT IN MIND?</span><Link href="/contact">Let’s talk about it <ArrowUpRight size={17}/></Link></div>
      </Container>
    </section>
    <section className="work-section">
      <Container><Reveal><SectionHeading eyebrow="SELECTED WORK" title="Thoughtful work, made tangible." text="Explore selected projects and digital experiences from our studio."/></Reveal>
        <div className="project-grid">{projects.map((p,i)=><Reveal key={p.id} delay={i*.1}><article className="project-card"><div className="project-visual">{p.coverImage?<img src={p.coverImage} alt={p.title||p.name||"Project"} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<div className="project-window"><span>{p.category||"DIGITAL PROJECT"}</span><h3>{p.title||p.name}</h3><p>{p.description}</p></div>}<small>0{i+1}</small><span className="project-view">VIEW PROJECT ↗</span></div><div className="project-meta"><h3>{p.title||p.name}</h3><p>{p.description}</p></div></article></Reveal>)}</div>
        {!projects.length&&<p className="empty-note">Our portfolio is being prepared. Check back soon.</p>}<Link href="/work" className="text-link">View all work <ArrowRight/></Link>
      </Container>
    </section>
    <section className="approach-section"><Container><div className="approach-grid"><Reveal><SectionHeading light eyebrow="HOW WE WORK" title="From first thought to finished product." text="Discover. Define. Create. Launch and grow."/></Reveal><div className="steps-list">{["Discover","Define","Design & develop","Launch & grow"].map((s,i)=><Reveal key={s} delay={i*.1}><div className="step"><span>0{i+1}</span><h3>{s}</h3><ArrowUpRight/></div></Reveal>)}</div></div></Container></section>
    <section className="cta-section"><Container><Reveal><div className="cta-panel"><span className="eyebrow">HAVE SOMETHING IN MIND?</span><h2>Let’s make<br/>something matter.</h2><Link href="/contact" className="button button-motion">Tell us about your project <ArrowUpRight/></Link><span className="cta-decoration">✳</span></div></Reveal></Container></section>
  </>;
}
