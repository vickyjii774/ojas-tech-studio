"use client";

import Link from "next/link";
import {useEffect,useState} from "react";
import {ArrowUpRight,Code2,Globe2,Palette,Smartphone,ShoppingBag,TrendingUp} from "lucide-react";

const services=[
  {title:"Web development",description:"Fast, scalable websites engineered to turn attention into meaningful action.",icon:Globe2,visual:"web"},
  {title:"Product & UI/UX",description:"Clear, intuitive digital experiences shaped around real people and real goals.",icon:Palette,visual:"design"},
  {title:"App development",description:"Purpose-built mobile products that keep your business close to your customers.",icon:Smartphone,visual:"app"},
  {title:"Digital growth",description:"Connected campaigns and brand systems designed to compound over time.",icon:TrendingUp,visual:"growth"},
  {title:"E-commerce & CMS",description:"Online stores and content systems you can run yourself, from first product to growing catalogue.",icon:ShoppingBag,visual:"commerce"},
  {title:"Branding & identity",description:"A distinct, consistent identity so people recognise you everywhere they meet you.",icon:Code2,visual:"brand"}
];

export default function ServicesSlider(){
  const [index,setIndex]=useState(0);
  const [animate,setAnimate]=useState(true);
  const [paused,setPaused]=useState(false);

  useEffect(()=>{
    if(paused)return;
    const timer=window.setInterval(()=>setIndex(current=>current+1),5200);
    return()=>window.clearInterval(timer);
  },[paused]);

  useEffect(()=>{
    if(index!==services.length)return;
    const timer=window.setTimeout(()=>{
      setAnimate(false);
      setIndex(0);
      window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>setAnimate(true)));
    },760);
    return()=>window.clearTimeout(timer);
  },[index]);

  return <div className="ojas-services-slider" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}>
    <div className="ojas-services-slider-window">
      <div className="ojas-services-slider-track" style={{transform:`translateX(calc(var(--ojas-service-index, 0) * -16.666667%))`,["--ojas-service-index" as string]:index,transition:animate?"transform 760ms cubic-bezier(.22,.75,.25,1)":"none"}}>
        {[...services,services[0]].map((service,i)=>{
          const Icon=service.icon;
          return <div className="ojas-services-slide" key={i}>
            <Link href="/services" className={`ojas-service-card ojas-service-${service.visual}`}>
              <div className="ojas-service-card-head">
                <span className="ojas-service-static-icon" aria-hidden="true"><Icon/><span>{service.title}</span></span>
                <ArrowUpRight size={19}/>
              </div>
              <div className="ojas-service-card-copy"><p>{service.description}</p></div>
              <div className="ojas-service-card-foot"><span>EXPLORE · LEARN MORE</span><span className="ojas-service-card-arrow"><ArrowUpRight size={17}/></span></div>
            </Link>
          </div>;
        })}
      </div>
    </div>
    <div className="ojas-services-slider-controls" aria-label="Service slide position">
      {services.map((service,i)=><button key={service.title} type="button" aria-label={`Show ${service.title}`} aria-current={index%services.length===i?"true":undefined} onClick={()=>{setAnimate(true);setIndex(i);}} className={index%services.length===i?"is-active":""}/>)}
    </div>
  </div>;
}
