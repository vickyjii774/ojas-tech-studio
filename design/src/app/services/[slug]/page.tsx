import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Container from "@/components/Container";
import { services } from "../servicesData";

const relatedByService:Record<string,{heading:string;ids:string[]}>= {
  "web-development":{heading:"MORE FROM DEVELOPMENT",ids:["app-development","product-ui-ux","ecommerce-cms"]},
  "app-development":{heading:"MORE FROM DEVELOPMENT",ids:["web-development","product-ui-ux","digital-growth"]},
  "product-ui-ux":{heading:"MORE FROM DESIGN",ids:["branding-identity","web-development","app-development"]},
  "digital-growth":{heading:"MORE FROM GROWTH",ids:["branding-identity","ecommerce-cms","web-development"]},
  "ecommerce-cms":{heading:"MORE FROM COMMERCE",ids:["web-development","app-development","digital-growth"]},
  "branding-identity":{heading:"MORE FROM BRAND",ids:["product-ui-ux","digital-growth","web-development"]}
};

export async function generateMetadata({ params }: {params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const service=services.find(item=>item.id===slug);
  return {title:service?`${service.title} | Ojas Tech Studio`:"Service details | Ojas Tech Studio",description:service?.description||"Explore digital services from Ojas Tech Studio."};
}

export default async function ServiceDetailPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const service=services.find(item=>item.id===slug);
  if(!service)notFound();
  const contactHref=`/contact?service=${encodeURIComponent(service.title)}`;
  const relatedConfig=relatedByService[service.id]||{heading:"MORE FROM OJAS",ids:[]};
  const relatedServices=relatedConfig.ids.flatMap(id=>{const item=services.find(serviceItem=>serviceItem.id===id);return item?[item]:[]});

  return <main className="ojas-service-detail-page">
    <section className="ojas-service-detail-hero"><Container>
      <div className="ojas-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/services">Services</Link><span>/</span><span>{service.title}</span></div>
      <div className="ojas-service-detail-hero-grid"><div className="ojas-service-detail-hero-copy">
        <Link href="/services" className="ojas-service-back"><ArrowLeft size={14}/> All services</Link>
        <h1>{service.heroPrefix}<br/><em>{service.heroAccent}</em></h1>
        <p>{service.description}</p>
        <div className="ojas-service-detail-tags">{service.tags.slice(0,5).map(tag=><span key={tag}>{tag}</span>)}</div>
        <div className="ojas-service-detail-actions"><Link href={contactHref} className="ojas-service-primary-action">Start your project <ArrowRight size={15}/></Link><Link href="/contact" className="ojas-service-secondary-action">Book a consultation</Link></div>
      </div>
      <div className={`ojas-service-code-art service-detail-art-${service.id}`} aria-label={`${service.title} interface illustration`}>
        <div className="ojas-service-code-top"><span><i/><i/><i/></span><small>ojas / studio</small><b>{service.tags.slice(0,3).join(" · ")}</b></div>
        <div className="ojas-service-code-body"><div className="ojas-service-code-gutter">01<br/>02<br/>03<br/>04<br/>05<br/>06<br/>07</div><div className="ojas-service-code-lines"><i className="code-line-long"/><i className="code-line-med"/><i className="code-line-short"/><i className="code-line-xlong"/><i className="code-line-med"/><i className="code-line-long"/><i className="code-line-short"/></div>
          <div className="ojas-service-preview"><div className="ojas-service-preview-head"><i/><i/><i/></div><div className="ojas-service-preview-nav"><b/><span/><span/><span/></div><div className="ojas-service-preview-content"><div className="ojas-service-preview-copy"><i/><i/><i/></div><div className="ojas-service-preview-chart"><span/><span/><span/><span/><span/><svg viewBox="0 0 150 58" preserveAspectRatio="none" aria-hidden="true"><path d="M2 48 30 34 53 41 80 23 106 30 130 12 148 7"/></svg></div><div className="ojas-service-preview-widget"><i/><i/><i/></div><div className="ojas-service-preview-widget"><i/><i/><i/></div></div></div>
        </div>
        <div className="ojas-service-code-badge">✳&nbsp; {service.title} / OJAS TECH STUDIO</div>
      </div></div>
    </Container></section>

    <section className="ojas-service-modules"><Container>
      <div className="ojas-service-modules-heading"><span>WHAT’S INCLUDED</span><h2>Everything you need<br/>for <em>{service.title.toLowerCase()}.</em></h2></div>
      <div className="ojas-service-module-list">{service.features.map((feature,index)=><article className={`ojas-service-module ${index%2===1?"is-reversed":""}`} key={feature.title}>
        <div className={`ojas-service-module-art module-art-${index+1}`} aria-hidden="true"><div className="ojas-module-browser"><div className="ojas-module-browser-top"><i/><i/><i/><b>{feature.title}</b></div><div className="ojas-module-browser-body"><div className="ojas-module-sidebar"><i/><i/><i/><i/></div><div className="ojas-module-screen"><div className="ojas-module-heading-lines"><i/><i/></div><div className="ojas-module-content-block"><i/><i/><i/></div><div className="ojas-module-graph"><svg viewBox="0 0 240 90" preserveAspectRatio="none"><path d="M5 72 45 59 78 65 111 35 145 44 178 24 215 29 237 10"/></svg></div><div className="ojas-module-pills"><i/><i/><i/></div></div></div></div><span className="ojas-module-art-chip">OJAS / {String(index+1).padStart(2,"0")}</span></div>
        <div className="ojas-service-module-copy"><span className="ojas-service-module-kicker">/ MODULE_0{index+1}</span><h3>{feature.title}</h3><p>{feature.text}</p><ul>{feature.checks.map(check=><li key={check}><Check size={14}/>{check}</li>)}</ul></div>
      </article>)}</div>
    </Container></section>

    <section className="ojas-service-related"><Container><h2>{relatedConfig.heading}</h2><div className="ojas-service-related-grid">{relatedServices.map(item=>item&&<Link href={`/services/${item.id}`} key={item.id}><strong>{item.title}</strong><ArrowUpRight size={17}/></Link>)}</div></Container></section>
    <section className="ojas-service-detail-cta ojas-idea-cta"><Container className="ojas-idea-cta-panel"><h2>Have an idea?<br/><em>Let’s build.</em></h2><Link className="ojas-idea-cta-button" href={contactHref}>Start Your Project <ArrowRight size={16}/></Link></Container></section>
  </main>;
}
