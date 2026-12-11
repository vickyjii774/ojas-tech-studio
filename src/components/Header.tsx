"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
const links = [{ href: "/", label: "Home" }, { href: "/about", label: "About" }, { href: "/services", label: "Services" }, { href: "/work", label: "Our Work" }, { href: "/insights", label: "Insights" }];
export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="container-shell header-inner">
    <Link href="/" className="brand" aria-label="Ojas Tech Studio home"><Image src="/images/ojas-logo.webp" alt="Ojas Tech Studio" width={220} height={91} priority /></Link>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(l => <Link key={l.href} href={l.href}>{l.label}</Link>)}</nav>
    <Link href="/contact" className="header-cta">Let’s talk <ArrowUpRight size={16}/></Link>
    <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
  </div>{open && <nav className="mobile-nav">{links.map(l => <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>)}<Link href="/contact" onClick={() => setOpen(false)}>Start a project <ArrowUpRight size={16}/></Link></nav>}</header>;
}
