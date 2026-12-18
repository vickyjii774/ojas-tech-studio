import Link from "next/link";
import {notFound} from "next/navigation";
import Container from "@/components/Container";
import WhyOjas from "@/components/WhyOjas";
import {ArrowLeft,ArrowUpRight} from "lucide-react";
import {api} from "@/lib/api";
import {designProjects} from "../projects";

type Project={
  id:string;slug:string;title:string;category?:string;description:string;
  client?:string;industry?:string;scope?:string;challenge?:string;
  solution?:string;results?:string;gallery?:string;coverImage?:string;
  projectUrl?:string;tags?:string[];published?:boolean
};

const previewContent:Record<string,{brand:string;headline:string;description:string;mode:string;action:string}>={
  "morrow-market":{brand:"morrow / market",headline:"Made to be lived with.",description:"Thoughtful objects for the everyday.",mode:"store",action:"Explore the collection"},
  "naya-care":{brand:"naya care",headline:"Care, at your pace.",description:"A calmer way to manage the next step.",mode:"mobile",action:"Find the right care"},
  "atlas-flow":{brand:"atlas / flow",headline:"Good work, clearly.",description:"Bring every moving part into view.",mode:"dashboard",action:"View workspace"},
  "vela-studio":{brand:"VELA STUDIO",headline:"Ideas with intention.",description:"A creative practice for what comes next.",mode:"portfolio",action:"Explore selected work"},
  "solace-finance":{brand:"solace",headline:"Feel clear about money.",description:"A more thoughtful view of your finances.",mode:"finance",action:"See your overview"}
};

type TourItem={visual:"collection"|"story"|"checkout";title:string;description:string};
const productTours:Record<string,{description:string;items:TourItem[]}>= {
  "morrow-market":{
    description:"Browse a curated collection, explore each maker’s story, and check out with ease.",
    items:[
      {visual:"collection",title:"Browse the collection",description:"Clear categories and a calm product grid make discovery feel easy as the range grows."},
      {visual:"story",title:"Meet the makers",description:"Editorial product details give the people and craft behind each object room to shine."},
      {visual:"checkout",title:"A simpler checkout",description:"A focused mobile flow keeps delivery, payment and the final purchase clear."},
    ],
  },
  "naya-care":{
    description:"Explore a calmer care experience, from finding a service to preparing for an appointment.",
    items:[
      {visual:"collection",title:"Find the next step",description:"A clear home view brings useful services and actions into one place."},
      {visual:"story",title:"Understand your care",description:"Readable service details help people make informed decisions at their own pace."},
      {visual:"checkout",title:"Prepare with confidence",description:"Appointment details and everyday care information stay easy to reach."},
    ],
  },
  "atlas-flow":{
    description:"See how a busy team can move from scattered updates to clear ownership and useful next steps.",
    items:[
      {visual:"collection",title:"See the whole project",description:"A focused overview brings status, ownership and priorities together."},
      {visual:"story",title:"Surface useful context",description:"AI-assisted summaries make important updates easier to understand."},
      {visual:"checkout",title:"Move work forward",description:"Clear next steps help teams act without adding more noise."},
    ],
  },
  "vela-studio":{
    description:"Take a closer look at a portfolio experience that connects a studio’s point of view with its work.",
    items:[
      {visual:"collection",title:"Meet the studio",description:"A confident introduction gives the brand a clear, memorable first impression."},
      {visual:"story",title:"Explore selected work",description:"Project-led layouts give each story space while keeping the visual system consistent."},
      {visual:"checkout",title:"Start a conversation",description:"A straightforward contact path makes the next step feel natural."},
    ],
  },
  "solace-finance":{
    description:"Walk through a personal finance concept designed to make everyday money decisions easier to scan.",
    items:[
      {visual:"collection",title:"Get a monthly overview",description:"A clear summary helps people understand where things stand at a glance."},
      {visual:"story",title:"Spot spending patterns",description:"Thoughtful category views turn detailed activity into useful context."},
      {visual:"checkout",title:"Plan what comes next",description:"Simple prompts help people make a practical next move with confidence."},
    ],
  },
};

async function getProject(slug:string){
  const concept=designProjects.find(p=>p.slug===slug&&p.published!==false);
  if(concept)return concept;
  try{
    const projects=await api<Project[]>("/public/projects");
    const project=projects.find(p=>(p.slug||p.id)===slug&&p.published!==false);
    if(project)return project;
  }catch{}
  return undefined;
}

function ProjectCoverArt({project}:{project:Project}){
  const content=previewContent[project.slug]||{
    brand:project.title,headline:"Thoughtfully made for people.",
    description:project.description,mode:"dashboard",action:"Explore the experience"
  };
  return <div className={`ojas-case-art ojas-case-art-${content.mode}`} aria-label={`${project.title} project interface concept`}>
    <div className="ojas-case-browser">
      <div className="ojas-case-browser-bar"><span className="ojas-case-browser-dots"><i/><i/><i/></span><b>{content.brand}</b><span className="ojas-case-browser-menu">About&nbsp;&nbsp;&nbsp; Explore&nbsp;&nbsp;&nbsp; Contact</span></div>
      <div className="ojas-case-browser-content">
        <div className="ojas-case-art-copy"><h2>{content.headline}</h2><p>{content.description}</p><span>{content.action}<ArrowUpRight size={13}/></span></div>
        <div className="ojas-case-art-display" aria-hidden="true">
          {content.mode==="store"&&<div className="ojas-case-products"><div className="ojas-case-product product-one"><i/><b>Hand-thrown vessel</b><small>$48</small></div><div className="ojas-case-product product-two"><i/><b>Linen table set</b><small>$36</small></div><div className="ojas-case-product product-three"><i/><b>Soft light candle</b><small>$24</small></div></div>}
          {content.mode==="mobile"&&<div className="ojas-case-phone"><div className="ojas-case-phone-top"/><b>Your care, in one place</b><span className="phone-card"/><span className="phone-card short"/><span className="phone-button"/></div>}
          {content.mode==="dashboard"&&<div className="ojas-case-dash"><div className="dash-heading"><i/><span/><span/></div><div className="dash-main"><div className="dash-side"><i/><i/><i/><i/></div><div className="dash-chart"><span/><i/><i/><i/><i/><i/></div></div><div className="dash-bottom"><i/><i/><i/></div></div>}
          {content.mode==="portfolio"&&<div className="ojas-case-portfolio"><div className="portfolio-large"><i/></div><div className="portfolio-small"><i/><i/></div></div>}
          {content.mode==="finance"&&<div className="ojas-case-finance"><small>MONTHLY OVERVIEW</small><b>$4,280<span>.50</span></b><div className="finance-chart"><i/><i/><i/><i/><i/><i/><i/></div><div className="finance-legend"><i/><span/><i/><span/></div></div>}
        </div>
      </div>
    </div>
  </div>;
}

export default async function WorkDetail({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const p=await getProject(slug);
  if(!p)notFound();
  const challenge=p.challenge||p.description;
  const approach=p.solution||"A clear, considered experience shaped around the people who use it.";
  const outcome=p.results||"A coherent digital experience that makes the next step easier.";
  const deliverables=(p.scope||"").split(/,|\band\b/i).map(item=>item.trim()).filter(Boolean);
  const outcomeTags=p.slug==="morrow-market"
    ?["Product discovery","Brand storytelling","Purchase actions"]
    :p.tags?.slice(0,3)||deliverables.slice(0,3);
  const clientName=(p.client||"").replace(/\s*\(fictional demo brand\)/i,"").trim();
  const productTour=productTours[p.slug]||{
    description:`Explore the key moments and decisions that shape ${p.title}.`,
    items:[
      {visual:"collection" as const,title:deliverables[0]||"A clear starting point",description:p.description},
      {visual:"story" as const,title:deliverables[1]||"A considered experience",description:approach},
      {visual:"checkout" as const,title:deliverables[2]||"A confident next step",description:outcome},
    ],
  };
  const relatedProjects=designProjects.filter((project)=>project.slug!==p.slug&&project.published!==false).slice(0,3);

  return <>
    <section className="ojas-case-detail-hero">
      <Container>
        <Link href="/work" className="ojas-case-back"><ArrowLeft size={16}/> All work</Link>
        <div className="ojas-case-title-block">
          <h1>{p.title}</h1>
        </div>
      </Container>
    </section>

    <section className="ojas-case-detail">
      <Container>
        <div className={`ojas-case-cover ojas-case-cover-${p.slug}`}>
          {p.coverImage?<img src={p.coverImage} alt={`${p.title} project`}/>:<ProjectCoverArt project={p}/>}
        </div>
        <section className="ojas-case-project-intro">
          <p>{p.description}</p>
          <dl className="ojas-case-project-summary">
            {clientName&&<div><dt>Client</dt><dd>{clientName}</dd></div>}
            {p.industry&&<div><dt>Industry</dt><dd>{p.industry}</dd></div>}
            {p.scope&&<div className="ojas-case-project-scope"><dt>Project scope</dt><dd>{p.scope}</dd></div>}
          </dl>
        </section>

        <section className="ojas-case-tour">
          <div className="ojas-case-tour-heading">
            <h2>Product tour</h2>
            <p>{productTour.description}</p>
          </div>
          <div className="ojas-case-tour-grid">
            {productTour.items.map((item)=><article className="ojas-case-tour-card" key={item.title}>
              <div className={`ojas-case-tour-visual tour-${item.visual} tour-project-${p.slug}`} aria-hidden="true">
                <div className="ojas-case-tour-window"><span/><span/><span/><i/></div>
                <div className="ojas-case-tour-ui">
                  <div className="ojas-case-tour-sidebar"><i/><i/><i/><i/></div>
                  <div className="ojas-case-tour-main">
                    <div className="ojas-case-tour-title"><i/><i/></div>
                    <div className="ojas-case-tour-tiles"><i/><i/><i/></div>
                    <div className="ojas-case-tour-footer"><i/><i/><b/></div>
                  </div>
                </div>
              </div>
              <div className="ojas-case-tour-copy"><h3>{item.title}</h3><p>{item.description}</p></div>
            </article>)}
          </div>
        </section>

        <section className="ojas-case-project-details" id="project-overview">
          <div className="ojas-case-project-details-heading"><h2>Project details</h2></div>
          <div className="ojas-case-detail-cards">
            <article className="ojas-case-detail-card">
              <span className="ojas-case-detail-mark" aria-hidden="true"/>
              <h3>What we built</h3>
              <p>{challenge}</p>
            </article>
            <article className="ojas-case-detail-card ojas-case-detail-card-process">
              <span className="ojas-case-detail-mark" aria-hidden="true"/>
              <h3>How we built it</h3>
              <p>{approach}</p>
              <div className="ojas-case-process-steps">
                <div><strong>Discover</strong><span>Goals and people</span></div>
                <div><strong>Structure</strong><span>Pages and flows</span></div>
                <div><strong>Design & build</strong><span>Make and refine</span></div>
                <div><strong>Test & launch</strong><span>Check and prepare</span></div>
              </div>
              {deliverables.length>0&&<div className="ojas-case-detail-tags">{deliverables.map(item=><span key={item}>{item}</span>)}</div>}
            </article>
            <article className="ojas-case-detail-card ojas-case-detail-card-outcome">
              <span className="ojas-case-detail-mark" aria-hidden="true"/>
              <h3>What came out of it</h3>
              <p>{outcome}</p>
              {outcomeTags.length>0&&<div className="ojas-case-detail-tags">{outcomeTags.map(item=><span key={item}>{item}</span>)}</div>}
            </article>
          </div>
        </section>

        <section className="ojas-case-related">
          <div className="ojas-case-related-heading"><h2>More work</h2><p>Explore a few other projects from the studio.</p></div>
          <div className="ojas-case-related-grid">
            {relatedProjects.map((project)=><article className="ojas-case-related-card" key={project.slug}>
              <Link href={`/work/${project.slug}`} className="ojas-case-related-main">
                <div className={`ojas-case-related-visual ojas-case-cover-${project.slug}`}>
                  {project.coverImage?<img src={project.coverImage} alt=""/>:<ProjectCoverArt project={project}/>}
                </div>
                <h3>{project.title}</h3>
                <span className="ojas-case-related-button">See project details <ArrowUpRight size={15}/></span>
              </Link>
            </article>)}
          </div>
        </section>

      </Container>
    </section>
    <WhyOjas/>
    <section className="ojas-work-cta ojas-idea-cta"><Container className="ojas-idea-cta-panel"><h2>Have an idea?<br/><em>Let’s build.</em></h2><Link className="ojas-idea-cta-button" href="/contact">Start your project <ArrowUpRight size={17}/></Link></Container></section>
  </>;
}
