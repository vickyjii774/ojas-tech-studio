"use client";

import Link from "next/link";
import Image from "next/image";
import {ArrowDownRight,ArrowUpRight,Instagram,Mail} from "lucide-react";
import Container from "./Container";
import {motion} from "framer-motion";

const logo="https://raw.githubusercontent.com/vickyjii774/ojas-tech-studio/main/public/images/ojas-logo.webp";
const nav=[{title:"EXPLORE",links:[["/","Home"],["/about","About"],["/services","Services"],["/work","Selected work"],["/insights","Insights"]]},{title:"GET IN TOUCH",links:[["/contact","Start a project"],["mailto:hello@ojastechstudio.com","Email us"]]}];

export default function Footer(){
  return <footer className="site-footer dx-footer">
    <Container>
      <div className="dx-footer-top">
        <div className="dx-footer-lead">
          <span className="dx-footer-kicker"><i/> YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>Have a good<br/><span>one in mind?</span></h2>
          <Link href="/contact" className="dx-footer-cta">LET’S TALK <ArrowUpRight size={17}/></Link>
        </div>
        <div className="dx-footer-aside">
          <Link href="/" className="dx-footer-logo"><Image src={logo} alt="Ojas Tech Studio" width={205} height={84} unoptimized/></Link>
          <p>Thoughtful design. Reliable technology. Digital experiences made to move business forward.</p>
          <a className="dx-footer-email" href="mailto:hello@ojastechstudio.com"><Mail size={16}/> hello@ojastechstudio.com</a>
        </div>
      </div>
      <div className="dx-footer-directory">
        {nav.map((group)=><div className="dx-footer-column" key={group.title}><h3>{group.title}</h3>{group.links.map(([href,label])=>href.startsWith("mailto:")?<a key={href} href={href}>{label}<ArrowUpRight size={13}/></a>:<Link key={href} href={href}>{label}<ArrowUpRight size={13}/></Link>)}</div>)}
        <div className="dx-footer-column"><h3>FOLLOW ALONG</h3><a href="https://www.instagram.com/ojastechstudio/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13}/></a><span className="dx-footer-location">NEPAL · WORKING WORLDWIDE</span></div>
      </div>
      <div className="dx-footer-wordmark" aria-label="Ojas Tech Studio">OJAS<span>®</span></div>
      <div className="dx-footer-bottom"><span>© {new Date().getFullYear()} Ojas Tech Studio. All rights reserved.</span><span>DESIGN. DEVELOP. GROW.</span><Link href="/contact">LET’S CREATE SOMETHING <ArrowDownRight size={13}/></Link></div>
    </Container>
  </footer>;
}
