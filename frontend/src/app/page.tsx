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
        <div className="hero-quote-card group relative mx-auto flex items-center justify-center px-4 py-5 sm:px-8">
          <p><span className="hero-quote-main">Strategy is only valuable</span><em>when it moves something.</em></p>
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
        <Reveal><SectionHeading eyebrow="" title="From first idea to long-term growth." text="From first idea to long-term growth, we build the systems your brand needs to move forward."/></Reveal>
        <div className="ojas-services-grid">
          {[
            {title:"Web development",description:"Fast, scalable websites engineered to turn attention into meaningful action.",icon:icons[0],visual:"web"},
            {title:"Product & UI/UX",description:"Clear, intuitive digital experiences shaped around real people and real goals.",icon:icons[1],visual:"design"},
            {title:"App development",description:"Purpose-built mobile products that keep your business close to your customers.",icon:icons[3],visual:"app"},
            {title:"Digital growth",description:"Connected campaigns and brand systems designed to compound over time.",icon:icons[5],visual:"growth"},
            {title:"E-commerce & CMS",description:"Online stores and content systems you can run yourself, from first product to growing catalogue.",icon:icons[4],visual:"commerce"},
            {title:"Branding & identity",description:"A distinct, consistent identity so people recognise you everywhere they meet you.",icon:icons[2],visual:"brand"}
          ].map((s,i)=><Reveal key={s.title} delay={i*.07}>
            <Link href="/services" className={`ojas-service-card ojas-service-${s.visual}`}>
              <div className="ojas-service-card-head"><ArrowUpRight size={19}/></div>
              <div className="ojas-service-visual" aria-hidden="true">
                <div className="ojas-service-visual-orbit orbit-a"/><div className="ojas-service-visual-orbit orbit-b"/>
                <div className="ojas-service-visual-core">{s.icon}</div>
                <span className="ojas-service-visual-label">{s.visual==="web"?"WEB / DIGITAL EXPERIENCE":s.visual==="design"?"THINK / DESIGN / EXPERIENCE":s.visual==="app"?"MOBILE / PRODUCT DESIGN":s.visual==="growth"?"STRATEGY / DIGITAL GROWTH":s.visual==="commerce"?"E-COMMERCE / CMS": "BRAND / VISUAL IDENTITY"}</span>
              </div>
              <div className="ojas-service-card-copy"><h3>{s.title}</h3><p>{s.description}</p></div>
              <div className="ojas-service-card-foot"><span>EXPLORE · LEARN MORE</span><span className="ojas-service-card-arrow"><ArrowUpRight size={17}/></span></div>
            </Link>
          </Reveal>)}
        </div>
        <div className="services-section-footer"><span>HAVE A PROJECT IN MIND?</span><Link href="/contact">Let’s talk about it <ArrowUpRight size={17}/></Link></div>
      </Container>
    </section>
    <section className="work-section relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full border border-blue-200/60 opacity-60"/><div aria-hidden="true" className="pointer-events-none absolute -right-12 top-22 h-48 w-48 rounded-full border border-indigo-200/60 opacity-50"/><div aria-hidden="true" className="pointer-events-none absolute left-0 top-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-100/40 blur-3xl"/>
      <Container><Reveal><SectionHeading eyebrow="" title="Thoughtful work, made tangible." text="Explore selected projects and digital experiences from our studio."/></Reveal>
        <div className="project-grid">{projects.map((p,i)=><Reveal key={p.id} delay={i*.1}><article className="project-card ojas-home-project-card"><div className="project-visual">{p.coverImage?<img src={p.coverImage} alt={p.title||p.name||"Project"} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<div className="project-window"><span>{p.category||"DIGITAL PROJECT"}</span><h3>{p.title||p.name}</h3><p>{p.description}</p></div>}</div><div className="project-meta ojas-home-project-meta">{p.category&&<span className="ojas-home-project-category">{p.category}</span>}<h3>{p.title||p.name}</h3><p>{p.description}</p><Link href="/work" className="ojas-project-explore">Explore details <ArrowUpRight size={16}/></Link></div></article></Reveal>)}</div>
        {!projects.length&&<div className="ojas-empty-work relative mx-auto mt-2 flex max-w-3xl flex-col items-center overflow-hidden rounded-2xl border border-blue-100/80 bg-white/75 px-6 py-9 text-center shadow-[0_18px_55px_rgba(37,56,149,0.06)] backdrop-blur-sm sm:px-10"><div aria-hidden="true" className="ojas-empty-work-art relative mb-5 grid h-20 w-20 place-items-center rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-100 text-blue-700 shadow-inner"><span className="absolute -right-2 -top-2 h-4 w-4 rounded-full bg-indigo-400 ring-4 ring-white"/><svg viewBox="0 0 48 48" fill="none" className="h-11 w-11" stroke="currentColor" strokeWidth="1.6"><rect x="7" y="9" width="34" height="27" rx="4"/><path d="M7 17h34M14 13h.01M18 13h.01M22 13h.01M16 29l5-5 4 4 5-7 4 5"/></svg></div><p className="max-w-md text-sm leading-7 text-slate-500">We’re shaping a collection of work worth exploring. Check back soon.</p><div aria-hidden="true" className="mt-5 flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-blue-300"/><span className="h-1.5 w-8 rounded-full bg-blue-500/70"/><span className="h-1.5 w-1.5 rounded-full bg-indigo-300"/></div></div>}<div className="ojas-view-all-work-wrap"><Link href="/work" className="ojas-view-all-work">View all work <ArrowRight size={19}/></Link></div>
      </Container>
    </section>
    <section className="approach-section relative isolate overflow-hidden py-14 sm:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-200/45 blur-3xl"/>
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -left-32 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl"/>
      <Container>
        <div className="relative">
          <Reveal>
            <div className="mb-8 max-w-3xl">
              <SectionHeading eyebrow="" title="From first thought to finished product." text="A clear, collaborative process that turns ambitious ideas into meaningful digital experiences."/>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              {title:"Discover",copy:"We listen, ask the right questions and get to the heart of your goals, audience and challenges.",detail:"Research · Insights · Direction",icon:<><path d="M10.5 18a7.5 7.5 0 1 1 5.3-2.2"/><path d="m16 16 5 5"/><path d="M8 10h5M8 13h3"/></>},
              {title:"Define",copy:"We shape the strategy, priorities and roadmap so everyone knows what success looks like.",detail:"Strategy · Scope · Roadmap",icon:<><path d="M4 5.5h16M4 12h10M4 18.5h7"/><circle cx="18" cy="12" r="2"/><circle cx="14" cy="18.5" r="2"/></>},
              {title:"Design & develop",copy:"We bring the experience to life with thoughtful design, clean engineering and continuous feedback.",detail:"Design · Build · Refine",icon:<><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/><path d="M4 3h16v18H4z" opacity=".18"/></>},
              {title:"Launch & grow",copy:"We launch with care, measure what matters and keep improving as your business evolves.",detail:"Launch · Learn · Improve",icon:<><path d="M4 17 10 11l4 3 6-8"/><path d="M14 6h6v6"/><path d="M4 21h16"/></>}
            ].map((item,i)=><Reveal key={item.title} delay={i*.09}>
              <article className="ojas-process-card group relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-2xl border border-blue-100 bg-white/85 p-6 shadow-[0_12px_35px_rgba(37,56,149,0.07)] backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-2 hover:border-blue-300 hover:bg-white hover:shadow-[0_20px_45px_rgba(37,99,235,0.12)] active:scale-[.985] sm:p-8">
                <div className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-blue-300 via-indigo-300 to-transparent transition-transform duration-500 group-hover:scale-x-100"/>
                <div className="mb-10 flex items-center justify-between gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:border-blue-200 group-hover:bg-blue-100 group-hover:text-blue-700">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">{item.icon}</svg>
                  </span>
                  <h3 className="text-right font-[var(--head)] text-xl font-bold tracking-tight text-slate-800 transition-colors duration-300 group-hover:text-blue-700 sm:text-2xl">{item.title}</h3>
                </div>
                <p className="mb-8 text-sm leading-7 text-slate-600">{item.copy}</p>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-blue-100 pt-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[.14em] text-blue-600/80">{item.detail}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-blue-100 text-blue-500 transition-all duration-300 group-hover:translate-x-1 group-hover:border-blue-200 group-hover:bg-blue-50 group-hover:text-blue-700"><ArrowUpRight size={15}/></span>
                </div>
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-12 -right-8 h-32 w-32 rounded-full bg-blue-400/0 blur-2xl transition-colors duration-500 group-hover:bg-blue-400/10"/>
              </article>
            </Reveal>)}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-blue-100 pt-5">
            <p className="text-sm text-slate-500">One focused team. Four connected stages. Better outcomes.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-900">Start a conversation <ArrowUpRight size={16}/></Link>
          </div>
        </div>
      </Container>
    </section>
    <section className="ojas-home-careers"><Container>
      <div className="ojas-home-careers-heading"><div><span className="eyebrow">GROW WITH THE STUDIO</span><h2>Good people. <em>Meaningful work.</em></h2><p>We’re building a thoughtful team. Explore current opportunities and find where you can make an impact.</p></div><Link href="/careers" className="ojas-home-careers-all">View all opportunities <ArrowUpRight size={17}/></Link></div>
      <div className="ojas-home-careers-grid">
        <article><span>01 / DESIGN</span><h3>UI/UX Designer</h3><p>Shape clear, useful digital experiences from early ideas to polished interfaces.</p><Link href="/careers">Explore role <ArrowUpRight size={15}/></Link></article>
        <article><span>02 / ENGINEERING</span><h3>Frontend Developer</h3><p>Build responsive, accessible interfaces with care for detail and performance.</p><Link href="/careers">Explore role <ArrowUpRight size={15}/></Link></article>
        <article><span>03 / GROWTH</span><h3>Digital Marketing Associate</h3><p>Help brands grow through thoughtful content, campaigns and digital strategy.</p><Link href="/careers">Explore role <ArrowUpRight size={15}/></Link></article>
      </div>
    </Container></section>
  </>;
}
