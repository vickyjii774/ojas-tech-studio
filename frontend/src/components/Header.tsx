"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect,useState } from "react";
import { usePathname } from "next/navigation";
import { api } from "@/lib/api";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

const defaultLogo = "https://raw.githubusercontent.com/vickyjii774/ojas-tech-studio/main/public/images/ojas-logo.webp";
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
  const pathname = usePathname();
  const isActive = (href: string) => href === "/services" ? pathname.startsWith("/services") : pathname === href || pathname.startsWith(href + "/");
  const isAboutActive = ["/about", "/team", "/careers"].some((path) => pathname === path || pathname.startsWith(path + "/"));
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [logo,setLogo]=useState(defaultLogo);
  useEffect(()=>{api<Record<string,string>>("/public/settings").then(s=>{if(s.logoUrl)setLogo(s.logoUrl)}).catch(()=>undefined)},[]);

  return (
    <header className="site-header ojas-anvaya-header">
      <div className="container-shell header-inner">
        <Link href="/" className="brand" aria-label="Ojas Tech Studio home" title="Go to homepage" onClick={() => setOpen(false)}>
          <Image src={logo} alt="Ojas Tech Studio" width={220} height={91} priority unoptimized />
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <div className="ojas-nav-services"><Link href="/services" className={`ojas-nav-services-trigger${isActive("/services") ? " is-active" : ""}`} aria-haspopup="true" aria-current={isActive("/services") ? "page" : undefined}>Services <ChevronDown size={14} /></Link><div className="ojas-nav-services-menu"><div className="ojas-nav-services-menu-head"><span>WHAT WE DO</span><small>Digital services, thoughtfully connected.</small></div>{serviceLinks.map(([id, label]) => (<Link key={id} href={"/services/" + id} className={pathname === "/services/" + id ? "is-active" : undefined} aria-current={pathname === "/services/" + id ? "page" : undefined}><span className="ojas-nav-service-label">{label}</span><ArrowUpRight size={14} aria-hidden="true" /></Link>))}<Link href="/services" className="ojas-nav-all-services" style={{ color: "#253895" }}>Explore all services <ArrowUpRight size={15}/></Link></div></div>
          {links.map(([href, label]) => (
            <Link key={href} href={href} className={(href === "/about" ? isAboutActive : isActive(href)) ? "is-active" : undefined} aria-current={(href === "/about" ? isAboutActive : isActive(href)) ? "page" : undefined}>{label}</Link>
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
          <div className="ojas-mobile-nav-grid">
            <div className="ojas-mobile-service-accordion">
              <button
                type="button"
                className={`ojas-mobile-nav-link ojas-mobile-services-toggle${isActive("/services") ? " is-active" : ""}`}
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
                aria-controls="ojas-mobile-service-links"
              >
                <span><ArrowUpRight size={15} aria-hidden="true" />Services</span>
                <ChevronDown className={servicesOpen ? "is-open" : ""} size={16} aria-hidden="true" />
              </button>
              {servicesOpen && (
                <div className="ojas-mobile-service-links" id="ojas-mobile-service-links">
                  {serviceLinks.map(([id, label]) => (
                    <Link key={id} href={"/services#" + id} className={pathname === "/services/" + id ? "is-active" : undefined} onClick={() => { setOpen(false); setServicesOpen(false); }}>
                      <ArrowUpRight size={13} aria-hidden="true" />{label}
                    </Link>
                  ))}
                  <Link href="/services" className="ojas-mobile-all-services" onClick={() => { setOpen(false); setServicesOpen(false); }}>
                    View all services <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
            {links.map(([href, label]) => (
              <Link className={`ojas-mobile-nav-link${(href === "/about" ? isAboutActive : isActive(href)) ? " is-active" : ""}`} key={href} href={href} aria-current={(href === "/about" ? isAboutActive : isActive(href)) ? "page" : undefined} onClick={() => setOpen(false)}>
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
