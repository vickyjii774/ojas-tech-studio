"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useLenis, usePreloaderState } from "./SmoothScroll";

const logo = "/images/ojastech-logo.png";
const serviceLinks = [
  ["web-development", "Web development"],
  ["product-ui-ux", "Product & UI/UX"],
  ["app-development", "App development"],
  ["digital-growth", "Digital growth"],
  ["ecommerce-cms", "E-commerce & CMS"],
  ["branding-identity", "Branding & identity"],
];
const aboutLinks = [
  ["/about", "About Ojas Tech Studio", "Who we are & how we work"],
  ["/team", "Our Team", "Meet the people behind the work"],
  ["/careers", "Careers", "Open roles & internships"],
];

function getActiveSection(pathname: string) {
  if (pathname.startsWith("/work")) return "/work";
  if (pathname.startsWith("/services")) return "/services";
  if (
    ["/about", "/team", "/careers"].some(
      (path) => pathname === path || pathname.startsWith(path + "/")
    )
  )
    return "/about";
  if (pathname.startsWith("/contact")) return "/contact";
  return null;
}

export default function Header() {
  const pathname = usePathname().replace(/\/+$/, "") || "/";
  const activeSection = getActiveSection(pathname);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const hasAnimatedRef = useRef(false);
  const lenis = useLenis();
  const { isDone: preloaderDone } = usePreloaderState();

  // Keep the navbar cleanly visible on every route; run intro slide once after preloader on "/".
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      pathname === "/" &&
      preloaderDone &&
      !hasAnimatedRef.current &&
      !prefersReducedMotion
    ) {
      hasAnimatedRef.current = true;
      gsap.fromTo(
        el,
        { y: -24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
      return;
    }

    gsap.set(el, { opacity: 1, y: 0, clearProps: "transform,opacity" });
  }, [pathname, preloaderDone]);

  useEffect(() => {
    if (!lenis) return;
    if (open) {
      lenis.stop();
    } else if (preloaderDone) {
      lenis.start();
    }
  }, [open, lenis, preloaderDone]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setOpen(false);
    setServicesOpen(false);
    setAboutOpen(false);

    if (!lenis) return;

    const hashIndex = href.indexOf("#");
    if (hashIndex !== -1) {
      const targetPath = href.slice(0, hashIndex) || pathname;
      const hash = href.slice(hashIndex);
      if (targetPath === pathname) {
        const el = document.querySelector<HTMLElement>(hash);
        if (el) {
          event.preventDefault();
          lenis.scrollTo(el, { offset: -80, duration: 1.4 });
        }
      }
      return;
    }

    if (href === pathname) {
      event.preventDefault();
      lenis.scrollTo(0, { duration: 1.2 });
    }
  };

  return (
    <header ref={headerRef} className="site-header ojas-anvaya-header">
      <div className="container-shell header-inner">
        <Link
          href="/"
          className="brand"
          aria-label="Ojas Tech Studio home"
          title="Go to homepage"
          onClick={(e) => handleNavClick(e, "/")}
        >
          <Image src={logo} alt="Ojas Tech Studio" width={220} height={91} priority />
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <div className="ojas-nav-services">
            <Link
              href="/services"
              className={`ojas-nav-services-trigger${
                activeSection === "/services" ? " is-active" : ""
              }`}
              aria-haspopup="true"
              onClick={(e) => handleNavClick(e, "/services")}
            >
              Services <ChevronDown size={14} />
            </Link>
            <div className="ojas-nav-services-menu" data-lenis-prevent>
              <Link
                href="/services"
                className="ojas-nav-all-services"
                onClick={(e) => handleNavClick(e, "/services")}
              >
                Explore all services <ArrowUpRight size={15} />
              </Link>
              {serviceLinks.map(([id, label]) => (
                <Link
                  key={id}
                  href={`/services/${id}`}
                  onClick={(e) => handleNavClick(e, `/services/${id}`)}
                >
                  <span className="ojas-nav-service-label">{label}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/work"
            className={activeSection === "/work" ? "is-active" : undefined}
            aria-current={activeSection === "/work" ? "page" : undefined}
            onClick={(e) => handleNavClick(e, "/work")}
          >
            Our Work
          </Link>

          <div className="ojas-nav-services ojas-nav-about">
            <Link
              href="/about"
              className={`ojas-nav-services-trigger${
                activeSection === "/about" ? " is-active" : ""
              }`}
              aria-haspopup="true"
              aria-current={activeSection === "/about" ? "page" : undefined}
              onClick={(e) => handleNavClick(e, "/about")}
            >
              About Us <ChevronDown size={14} />
            </Link>
            <div
              className="ojas-nav-services-menu ojas-nav-about-menu"
              data-lenis-prevent
            >
              {aboutLinks.map(([href, label, desc]) => (
                <Link
                  key={href}
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                >
                  <span className="ojas-nav-about-item">
                    <strong>{label}</strong>
                    <small>{desc}</small>
                  </span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/contact"
            className={activeSection === "/contact" ? "is-active" : undefined}
            aria-current={activeSection === "/contact" ? "page" : undefined}
            onClick={(e) => handleNavClick(e, "/contact")}
          >
            Contact
          </Link>
        </nav>

        <Link
          href="/contact"
          className="header-cta ojas-lets-talk"
          onClick={(e) => handleNavClick(e, "/contact")}
        >
          Let’s Talk <ArrowRight size={15} strokeWidth={2} />
        </Link>

        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav
          className="mobile-nav ojas-mobile-nav"
          aria-label="Mobile navigation"
          data-lenis-prevent
        >
          <div className="ojas-mobile-nav-grid">
            <div className="ojas-mobile-service-accordion">
              <button
                type="button"
                className="ojas-mobile-nav-link ojas-mobile-services-toggle"
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
                aria-controls="ojas-mobile-service-links"
              >
                <span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                  Services
                </span>
                <ChevronDown
                  className={servicesOpen ? "is-open" : ""}
                  size={16}
                  aria-hidden="true"
                />
              </button>
              {servicesOpen && (
                <div
                  className="ojas-mobile-service-links"
                  id="ojas-mobile-service-links"
                >
                  <Link
                    href="/services"
                    className="ojas-mobile-all-services"
                    onClick={(e) => handleNavClick(e, "/services")}
                  >
                    Explore all services <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                  {serviceLinks.map(([id, label]) => (
                    <Link
                      key={id}
                      href={`/services/${id}`}
                      onClick={(e) => handleNavClick(e, `/services/${id}`)}
                    >
                      <ArrowUpRight size={13} aria-hidden="true" />
                      {label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link
              className="ojas-mobile-nav-link"
              href="/work"
              onClick={(e) => handleNavClick(e, "/work")}
            >
              <ArrowUpRight size={15} aria-hidden="true" />
              Our Work
            </Link>

            <div className="ojas-mobile-service-accordion">
              <button
                type="button"
                className="ojas-mobile-nav-link ojas-mobile-services-toggle"
                onClick={() => setAboutOpen(!aboutOpen)}
                aria-expanded={aboutOpen}
                aria-controls="ojas-mobile-about-links"
              >
                <span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                  About Us
                </span>
                <ChevronDown
                  className={aboutOpen ? "is-open" : ""}
                  size={16}
                  aria-hidden="true"
                />
              </button>
              {aboutOpen && (
                <div
                  className="ojas-mobile-service-links"
                  id="ojas-mobile-about-links"
                >
                  {aboutLinks.map(([href, label]) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={(e) => handleNavClick(e, href)}
                    >
                      <ArrowUpRight size={13} aria-hidden="true" />
                      {label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              className="ojas-mobile-nav-link"
              href="/contact"
              onClick={(e) => handleNavClick(e, "/contact")}
            >
              <ArrowUpRight size={15} aria-hidden="true" />
              Contact
            </Link>
          </div>
          <Link
            href="/contact"
            className="ojas-mobile-lets-talk"
            onClick={(e) => handleNavClick(e, "/contact")}
          >
            Let’s Talk <ArrowRight size={15} />
          </Link>
        </nav>
      )}
    </header>
  );
}
