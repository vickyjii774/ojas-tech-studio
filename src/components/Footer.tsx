import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Instagram, Mail } from "lucide-react";
import Container from "./Container";
export default function Footer() {
 return <footer className="site-footer"><Container><div className="footer-top"><div><Image src="/images/ojas-logo.webp" alt="Ojas Tech Studio" width={205} height={84}/><p className="footer-note">Thoughtful design. Reliable technology.<br/>Digital experiences made to move business forward.</p></div><div className="footer-links"><div><span className="eyebrow">EXPLORE</span><Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/work">Our work</Link><Link href="/insights">Insights</Link></div><div><span className="eyebrow">CONNECT</span><a href="mailto:hello@ojastechstudio.com"><Mail size={15}/> Email us</a><a href="https://www.instagram.com/ojastechstudio/" target="_blank" rel="noreferrer"><Instagram size={15}/> Instagram</a><Link href="/contact">Start a project <ArrowUpRight size={15}/></Link></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Ojas Tech Studio. All rights reserved.</span><span>Design. Develop. Grow.</span></div></Container></footer>
}
