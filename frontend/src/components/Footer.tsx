"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUp, Facebook, Instagram, Linkedin } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import Container from "./Container";

const defaultLogo = "https://raw.githubusercontent.com/vickyjii774/ojas-tech-studio/main/public/images/ojas-logo.webp";
const quickLinks = [["/", "Home"], ["/about", "About"], ["/team", "Our Team"], ["/careers", "Careers"], ["/services", "Services"], ["/work", "Our Work"], ["/insights", "Insights"], ["/contact", "Contact"]];
const cleanSetting = (value?: string) => (value || "").replace(/\\\\n/g, " ").replace(/\\\\r/g, " ").replace(/\\\\&#x6e;/gi, "n").replace(/&#x6e;/gi, "n").replace(/&#110;/g, "n").replace(/\\s+/g, " ").trim();
const socialUrl = (value: string, domain: string) => {
  try { const url = new URL(value); return url.protocol === "https:" && (url.hostname === domain || url.hostname.endsWith("." + domain)) ? url.toString() : ""; }
  catch { return ""; }
};

export default function Footer() {
  const [settings,setSettings]=useState<Record<string,string>>({});
  useEffect(()=>{api<Record<string,string>>("/public/settings").then(setSettings).catch(()=>undefined)},[]);
  const contactEmail=settings.contactEmail||settings.inquiryEmail||settings.companyEmail||"hello@ojastechstudio.com";
  const instagramUrl=settings.instagramUrl||"https://www.instagram.com/ojastechstudio/";
  const facebookUrl=settings.facebookUrl||"";
  const linkedinUrl=settings.linkedinUrl||"";
  const backToTop=()=>window.scrollTo({top:0,behavior:"smooth"});
  return <footer className="site-footer ojas-reference-footer"><Container>
    <div className="ojas-footer-intro">
      <div className="ojas-footer-brand"><Link href="/" className="ojas-footer-logo" aria-label="Ojas Tech Studio home"><Image src={settings.logoUrl||defaultLogo} alt="Ojas Tech Studio" width={230} height={90} unoptimized /></Link><p className="ojas-footer-tagline">{settings.footerTagline||"Design. Develop. Experience."}</p></div>
      <p className="ojas-footer-description">{settings.footerDescription||"Building better digital experiences for businesses across Nepal. We combine creative thinking, thoughtful design, and solid engineering to turn ideas into solutions that make a difference."}</p>
      <button className="ojas-footer-top-button" onClick={backToTop} aria-label="Back to top"><ArrowUp size={18} strokeWidth={1.7}/></button>
    </div>
    <div className="ojas-footer-nav-card"><div className="ojas-footer-directory">
      <div className="ojas-footer-column ojas-footer-quick-links"><h3>QUICK LINKS</h3>{quickLinks.map(([href,label])=><Link href={href} key={label}><ArrowRight size={14} strokeWidth={2} aria-hidden="true"/><span>{label}</span></Link>)}</div>
      <div className="ojas-footer-column ojas-footer-connect"><h3>CONNECT WITH US</h3>
        <a href={`mailto:${contactEmail}`}><ArrowRight size={14}/><span>{contactEmail}</span></a>
        {phoneNumber&&<a href={`tel:${phoneNumber.replace(/[^+\\d]/g,"")}`}><ArrowRight size={14}/><span>{phoneNumber}</span></a>}
        {companyAddress&&<span className="ojas-footer-address">{companyAddress}</span>}
        <div className="ojas-footer-socials" aria-label="Ojas Tech Studio social media">
          {instagramUrl&&<a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><Instagram size={19}/></a>}
          {facebookUrl&&<a href={facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook"><Facebook size={18}/></a>}
          {linkedinUrl&&<a href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn"><Linkedin size={18}/></a>}
        </div>
        <Link href="/contact"><ArrowRight size={14}/><span>Start a conversation</span></Link>
      </div>
    </div></div>
    <div className="ojas-footer-bottom"><span>© {new Date().getFullYear()} {settings.companyName||"Ojas Tech Studio"}. All rights reserved.</span><div className="ojas-footer-legal"><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Engagement</Link><Link href="/accessibility">Accessibility</Link></div></div>
  </Container></footer>;
}
