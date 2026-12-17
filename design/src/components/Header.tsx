"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

const logo = "/images/ojastech-logo.png";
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

function getActiveSection(pathname: string) {
  if (pathname.startsWith("/work")) return "/work";
  if (pathname.startsWith("/services")) return "/services";
  if (["/about", "/team", "/careers"].some((path) => pathname === path || pathname.startsWith(path + "/"))) return "/about";
  if (pathname.startsWith("/contact")) return "/contact";
  return null;
}

export default function Header() {
  const pathname = usePathname().replace(/\/+$/, "") || "/";
  const activeSection = getActiveSection(pathname);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="site-header ojas-anvaya-header">
      <div className="container-shell header-inner">
        <Link href="/" className="brand" aria-label="Ojas Tech Studio home" title="Go to homepage" onClick={() => setOpen(false)}>
          <Image src={logo} alt="Ojas Tech Studio" width={220} height={91} priority />
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <div className="ojas-nav-services">
            <Link href="/services" className={`ojas-nav-services-trigger${activeSection === "/services" ? " is-active" : ""}`} aria-haspopup="true">Services <ChevronDown size={14} /></Link>
            <div className="ojas-nav-services-menu">
              <Link href="/services" className="ojas-nav-all-services">Explore all services <ArrowUpRight size={15}/></Link>
              {serviceLinks.map(([id, label]) => (
                <Link key={id} href={`/services/${id}`}>
                  <span className="ojas-nav-service-label">{label}</span><ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
          {links.map(([href, label]) => <Link key={href} href={href} className={activeSection === href ? "is-active" : undefined} aria-current={activeSection === href ? "page" : undefined}>{label}</Link>)}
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
          <div className="ojas-mobile-nav-grid">
            <div className="ojas-mobile-service-accordion">
              <button type="button" className="ojas-mobile-nav-link ojas-mobile-services-toggle" onClick={() => setServicesOpen(!servicesOpen)} aria-expanded={servicesOpen} aria-controls="ojas-mobile-service-links">
                <span><ArrowUpRight size={15} aria-hidden="true" />Services</span>
                <ChevronDown className={servicesOpen ? "is-open" : ""} size={16} aria-hidden="true" />
              </button>
              {servicesOpen && (
                <div className="ojas-mobile-service-links" id="ojas-mobile-service-links">
                  <Link href="/services" className="ojas-mobile-all-services" onClick={() => { setOpen(false); setServicesOpen(false); }}>
                    Explore all services <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                  {serviceLinks.map(([id, label]) => (
                    <Link key={id} href={`/services/${id}`} onClick={() => { setOpen(false); setServicesOpen(false); }}>
                      <ArrowUpRight size={13} aria-hidden="true" />{label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            {links.map(([href, label]) => (
              <Link className="ojas-mobile-nav-link" key={href} href={href} onClick={() => setOpen(false)}>
                <ArrowUpRight size={15} aria-hidden="true" />{label}
              </Link>
            ))}
          </div>
          <Link href="/contact" className="ojas-mobile-lets-talk" onClick={() => setOpen(false)}>
            Let’s Talk <ArrowUpRight size={16} />
          </Link>
        </nav>
      )}
    </header>
  );
}
