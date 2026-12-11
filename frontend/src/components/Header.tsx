"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const logo = "https://raw.githubusercontent.com/vickyjii774/ojas-tech-studio/main/public/images/ojas-logo.webp";
const links = [
  ["/services", "Services"],
  ["/work", "Our Work"],
  ["/about", "About Us"],
  ["/contact", "Contact"],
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
