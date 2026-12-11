"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

const logo = "https://raw.githubusercontent.com/vickyjii774/ojas-tech-studio/main/public/images/ojas-logo.webp";
const links = [
  ["/work", "Our Work"],
  ["/about", "About Us"],
  ["/contact", "Contact"],
];
const serviceLinks = [
  ["web-development", "Web development"],
  ["product-ui-ux", "Product & UI/UX"],
  ["app-development", "App development"],
  ["digital-growth", "Digital growth"],
  ["ecommerce-cms", "E-commerce & CMS"],
  ["branding-identity", "Branding & identity"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header ojas-anvaya-header">
      <div className="container-shell header-inner">
        <Link href="/" className="brand" aria-label="Ojas Tech Studio home" title="Go to homepage" onClick={() => setOpen(false)}>
          <Image src={logo} alt="Ojas Tech Studio" width={220} height={91} priority unoptimized />
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <div className="ojas-nav-services"><Link href="/services" className="ojas-nav-services-trigger" aria-haspopup="true">Services <ChevronDown size={14} /></Link><div className="ojas-nav-services-menu"><div className="ojas-nav-services-menu-head"><span>WHAT WE DO</span><small>Digital services, thoughtfully connected.</small></div>{serviceLinks.map(([id, label]) => (<Link key={id} href={"/services#" + id}><span className="ojas-nav-service-label">{label}</span><ArrowUpRight size={14} /></Link>))}<Link href="/work" className="ojas-nav-work-link"><span><strong>Our Work</strong><small>Explore selected projects</small></span><ArrowUpRight size={15}/></Link><Link href="/services" className="ojas-nav-all-services">Explore all services <ArrowUpRight size={15}/></Link></div></div>
          {links.map(([href, label]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>

        <Link href="/contact" className="header-cta ojas-lets-talk">
          Let’s Talk <ArrowUpRight size={16} strokeWidth={1.8} />
        </Link>

        <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="mobile-nav ojas-mobile-nav" aria-label="Mobile navigation">
          <Link href="/services" onClick={() => setOpen(false)}>Services <ArrowUpRight size={15}/></Link><div className="ojas-mobile-service-links">{serviceLinks.map(([id, label], index) => (<Link key={id} href={"/services#" + id} onClick={() => setOpen(false)}><span>0{index + 1}</span>{label}</Link>))}</div>
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link href="/contact" className="ojas-mobile-lets-talk" onClick={() => setOpen(false)}>
            Let’s Talk <ArrowUpRight size={16} />
          </Link>
        </nav>
      )}
    </header>
  );
}
