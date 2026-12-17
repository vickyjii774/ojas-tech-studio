import Link from "next/link";
import {ArrowRight,ArrowUpRight,Code2,Globe2,Palette,Smartphone,ShoppingBag,TrendingUp,Zap,HeartHandshake,LifeBuoy,Lightbulb} from "lucide-react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import {HeroMotion,Drift,LetterReveal} from "@/components/Motion";
import {api} from "@/lib/api";
import {designProjects} from "./work/projects";

type Item={id:string;slug?:string;title?:string;name?:string;description:string;category?:string;coverImage?:string};
async function getContent(){
  try{
    const [home,settings]=await Promise.all([
      api<{projects:Item[]}> ("/public/home"),
      api<Record<string,string>>("/public/settings"),
    ]);
    const labels=(settings.heroArtLabels||"").split(/\r?\n/).map((item)=>item.trim()).filter(Boolean).slice(0,2);
    return {projects:home.projects?.length?home.projects:designProjects,heroArtLabels:labels.length?labels:["DIGITAL EXPERIENCES","DESIGN × TECHNOLOGY"]};
  }catch{return {projects:designProjects,heroArtLabels:["DIGITAL EXPERIENCES","DESIGN × TECHNOLOGY"]};}
}

const serviceCards=[
  {id:"web-development",title:"Web development",description:"Fast, reliable websites and web applications built around your goals.",icon:Globe2},
  {id:"product-ui-ux",title:"Product & UI/UX",description:"Clear digital experiences designed around real people and their needs.",icon:Palette},
  {id:"app-development",title:"App development",description:"Mobile products that make your services easier to reach and use.",icon:Smartphone},
  {id:"digital-growth",title:"Digital growth",description:"Connected marketing that helps the right people find your business.",icon:TrendingUp},
  {id:"ecommerce-cms",title:"E-commerce & CMS",description:"Manageable online stores and content platforms ready to grow.",icon:ShoppingBag},
  {id:"branding-identity",title:"Branding & identity",description:"A distinctive brand system people can recognise and remember.",icon:Code2},
];
const qualities=[
  {title:"Innovation",icon:Lightbulb},
  {title:"Fast & reliable",icon:Zap},
  {title:"Client centered",icon:HeartHandshake},
  {title:"Dedicated support",icon:LifeBuoy},
];
const clientMarks=[
  {name:"Morrow Market",mark:"m / m",tone:"market"},
  {name:"Naya Care",mark:"naya",tone:"care"},
  {name:"Atlas Flow",mark:"atlas",tone:"atlas"},
  {name:"Vela Studio",mark:"VELA",tone:"vela"},
  {name:"Solace Finance",mark:"solace",tone:"solace"},
];

export default async function Home(){
  const {projects,heroArtLabels}=await getContent();
  const preferred=projects.filter((project)=>["morrow-market","atlas-flow"].includes(project.slug||project.id)).slice(0,2);
  const featuredProjects=[...preferred,...projects.filter((project)=>!preferred.includes(project))].slice(0,2);

  return <>
    <section className="hero">
      <Container>
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title"><LetterReveal text="Ideas into" delay={0.12} stagger={0.032}/><br/><LetterReveal text="digital impact" className="hero-title-accent" delay={0.44} stagger={0.028}/><b className="hero-title-dot">.</b></h1>
            <HeroMotion><p className="hero-description">We combine thoughtful design, dependable technology and digital strategy to help ambitious businesses move forward.</p>
              <div className="hero-actions"><Link className="button button-motion" href="/contact">Start a project <ArrowUpRight size={17}/></Link><Link className="button button-motion hero-secondary-button" href="/work">Explore our work <ArrowRight size={16}/></Link></div>
            </HeroMotion>
          </div>
          <div className="hero-art" aria-label="Abstract animated Ojas brand artwork">
            <Drift className="art-orbit orbit-one" duration={12}/><Drift className="art-orbit orbit-two" duration={16} delay={1}/><div className="art-ring ring-three"/>
            <Drift className="art-core-wrap" duration={7}><div className="art-core"><span>✳</span></div></Drift>
            {heroArtLabels.map((label,index)=><Drift key={`${label}-${index}`} className={`art-chip ${index%2===0?"chip-top":"chip-bottom"}`} duration={6+index} delay={index*.45}>{label}</Drift>)}
            <span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✦</span>
          </div>
        </div>
      </Container>
    </section>

    <div className="ojas-home-purpose-marquee" aria-label="Purpose, build with clarity, make it matter">
      <div className="ojas-home-purpose-track">
        {[0,1,2,3].map((copy)=><span key={copy} aria-hidden={copy>0}>✳ PURPOSE <i>✳</i> BUILD WITH CLARITY <i>✳</i> MAKE IT MATTER <i>✳</i> DESIGN WITH PURPOSE <i>✳</i></span>)}
      </div>
    </div>

    <section className="work-section ojas-home-work">
      <Container>
        <div className="ojas-home-section-heading"><div><h2>Selected work</h2><p>A couple of projects shaped with care, clarity and useful ideas.</p></div><Link href="/work" className="ojas-home-more-link">See more work <ArrowUpRight size={16}/></Link></div>
        <div className="ojas-home-featured-grid">
          {featuredProjects.map((project)=>{
            const title=project.title||project.name||"Untitled project";
            const slug=project.slug||project.id;
            return <article className="ojas-home-featured-card" key={project.id}>
              <Link href={`/work/${slug}`} className="ojas-home-featured-image" aria-label={`View ${title}`}>
                {project.coverImage?<img src={project.coverImage} alt={`${title} project preview`}/>:<div className={`ojas-home-project-art art-${slug}`} aria-hidden="true"><div className="ojas-home-art-window"><span/><span/><span/><i/></div><div className="ojas-home-art-content"><div><b>{title}</b><i/><i/><i/></div><div className="ojas-home-art-display"><i/><i/><i/></div></div></div>}
              </Link>
              <div className="ojas-home-featured-copy"><div><h3>{title}</h3><p>{project.description}</p></div><Link href={`/work/${slug}`} className="ojas-home-project-link">See project details <ArrowUpRight size={16}/></Link></div>
            </article>;
          })}
        </div>
      </Container>
    </section>

    <section className="services-section ojas-services-section ojas-home-services">
      <Container>
        <div className="ojas-home-section-heading"><div><h2>What we do</h2><p>Connected services for the next step in your business.</p></div><Link href="/services" className="ojas-home-more-link">Explore all services <ArrowUpRight size={16}/></Link></div>
        <div className="ojas-home-services-grid">
          {serviceCards.map((service)=>{const Icon=service.icon;return <Link href={`/services/${service.id}`} className="ojas-home-service" key={service.id}>
            <span className="ojas-home-service-icon"><Icon size={19}/></span><div><h3>{service.title}</h3><p>{service.description}</p></div><ArrowUpRight className="ojas-home-service-arrow" size={17}/>
          </Link>;})}
        </div>
      </Container>
    </section>

    <section className="ojas-home-principles">
      <Container>
        <div className="ojas-home-section-heading"><div><h2>We build more than just projects</h2></div></div>
        <div className="ojas-home-principles-row">{qualities.map((quality)=>{const Icon=quality.icon;return <div key={quality.title}><Icon size={20}/><h3>{quality.title}</h3></div>;})}</div>
      </Container>
    </section>

    <section className="ojas-home-trusted">
      <Container>
        <div className="ojas-home-trusted-heading"><h2>Trusted by businesses we work with</h2></div>
        <div className="ojas-home-logo-window" aria-label="Businesses we work with">
          <div className="ojas-home-logo-track">{[...clientMarks,...clientMarks].map((client,index)=><div className={`ojas-home-client-mark mark-${client.tone}`} key={`${client.name}-${index}`} aria-hidden={index>=clientMarks.length}><span>{client.mark}</span><b>{client.name}</b></div>)}</div>
        </div>
      </Container>
    </section>

    <section className="ojas-home-cta ojas-idea-cta"><Container className="ojas-idea-cta-panel"><h2>Have an idea?<br/><em>Let’s build.</em></h2><Link href="/contact" className="ojas-idea-cta-button">Start your project <ArrowUpRight size={17}/></Link></Container></section>
  </>;
}
