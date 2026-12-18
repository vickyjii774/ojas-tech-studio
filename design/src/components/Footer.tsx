"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Music2,
  Youtube,
} from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import Container from "./Container";
import { useLenis } from "./SmoothScroll";

const logo = "/images/ojastech-logo.png";

const exploreLinks = [
  ["/", "Home"],
  ["/about", "About"],
  ["/team", "Our Team"],
] as const;

const serviceLinks = [
  ["/services", "All Services"],
  ["/work", "Our Work"],
  ["/careers", "Careers"],
] as const;

export default function Footer() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const pathname = usePathname().replace(/\/+$/, "") || "/";
  const lenis = useLenis();

  useEffect(() => {
    api<Record<string, string>>("/public/settings")
      .then(setSettings)
      .catch(() => undefined);
  }, []);

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/" && lenis) {
      event.preventDefault();
      lenis.scrollTo(0, { duration: 1.2 });
    }
  };

  const contactEmail =
    settings.contactEmail ||
    settings.inquiryEmail ||
    settings.companyEmail ||
    "hello@ojastechstudio.com";
  const instagramUrl =
    settings.instagramUrl || "https://www.instagram.com/ojastechstudio/";
  const facebookUrl = settings.facebookUrl || "";
  const linkedinUrl = settings.linkedinUrl || "";
  const tiktokUrl = settings.tiktokUrl || "";
  const whatsappUrl = settings.whatsappUrl || "";
  const youtubeUrl = settings.youtubeUrl || "";

  return (
    <footer className="site-footer ojas-reference-footer ojas-editorial-footer">
      <Container>
        <div className="ojas-editorial-directory">
          <div className="ojas-editorial-brand">
            <Link
              href="/"
              className="ojas-footer-logo"
              aria-label="Ojas Tech Studio home"
              title="Go to homepage"
              onClick={handleLogoClick}
            >
              <Image src={logo} alt="Ojas Tech Studio" width={230} height={95} />
            </Link>
            <p className="ojas-editorial-brand-copy">
              Thoughtful design and dependable technology.<br />
              Digital work built to move you forward.
            </p>
          </div>

          <nav className="ojas-editorial-link-column" aria-label="Explore">
            <h3>Explore</h3>
            {exploreLinks.map(([href, label]) => (
              <Link href={href} key={label}>{label}</Link>
            ))}
          </nav>

          <nav className="ojas-editorial-link-column" aria-label="Services">
            <h3>Services</h3>
            {serviceLinks.map(([href, label]) => (
              <Link href={href} key={label}>{label}</Link>
            ))}
          </nav>

          <div className="ojas-editorial-connect">
            <h3>Connect</h3>
            <a href={`mailto:${contactEmail}`}>
              <Mail size={18} aria-hidden="true" />
              <span>{contactEmail}</span>
            </a>
            {settings.phoneNumber && (
              <a href={`tel:${settings.phoneNumber}`}>
                <Phone size={17} aria-hidden="true" />
                <span>{settings.phoneNumber}</span>
              </a>
            )}
            <div className="ojas-editorial-socials" aria-label="Social media">
              {linkedinUrl ? <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a> : <span aria-hidden="true"><Linkedin size={19} /></span>}
              {facebookUrl ? <a href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={19} /></a> : <span aria-hidden="true"><Facebook size={19} /></span>}
              {instagramUrl && <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={19} /></a>}
              {tiktokUrl ? <a href={tiktokUrl} target="_blank" rel="noreferrer" aria-label="TikTok"><Music2 size={19} /></a> : <span aria-hidden="true"><Music2 size={19} /></span>}
              {whatsappUrl ? <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Phone size={19} /></a> : <span aria-hidden="true"><Phone size={19} /></span>}
              {youtubeUrl ? <a href={youtubeUrl} target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={19} /></a> : <span aria-hidden="true"><Youtube size={19} /></span>}
            </div>
          </div>
        </div>

        <div className="ojas-editorial-bottom">
          <span>© {new Date().getFullYear()} {settings.companyName || "Ojas Tech Studio"}. All rights reserved.</span>
          <div className="ojas-footer-legal">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Engagement</Link>
            <Link href="/accessibility">Accessibility</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
