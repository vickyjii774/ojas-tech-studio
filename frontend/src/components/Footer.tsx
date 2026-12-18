"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowUp,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Music2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import Container from "./Container";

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

  useEffect(() => {
    api<Record<string, string>>("/public/settings")
      .then(setSettings)
      .catch(() => undefined);
  }, []);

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
  const backToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="site-footer ojas-reference-footer ojas-editorial-footer">
      <Container>
        <section className="ojas-editorial-cta" aria-labelledby="footer-cta-title">
          <div className="ojas-editorial-cta-heading">
            <span className="ojas-editorial-eyebrow">OJAS TECH STUDIO</span>
            <h2 id="footer-cta-title">
              Let’s build
              <br />
              what’s next<span>.</span>
            </h2>
          </div>
          <p className="ojas-editorial-cta-copy">
            {settings.footerDescription ||
              "We combine creative thinking, thoughtful design, and solid engineering to turn ideas into digital solutions that make a difference."}
          </p>
          <Link href="/contact" className="ojas-editorial-cta-button">
            Start a conversation <ArrowUpRight size={19} />
          </Link>
        </section>

        <div className="ojas-editorial-directory">
          <div className="ojas-editorial-brand">
            <Link href="/" className="ojas-footer-logo" aria-label="Ojas Tech Studio home">
              <Image src={logo} alt="Ojas Tech Studio" width={230} height={95} />
            </Link>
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
            <div className="ojas-editorial-location">
              <MapPin size={18} aria-hidden="true" />
              <span>{settings.companyAddress || "Nepal"}</span>
            </div>
          </div>

          <div className="ojas-editorial-socials" aria-label="Social media">
            {linkedinUrl && <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>}
            {facebookUrl && <a href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={19} /></a>}
            {instagramUrl && <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={19} /></a>}
            {tiktokUrl && <a href={tiktokUrl} target="_blank" rel="noreferrer" aria-label="TikTok"><Music2 size={19} /></a>}
            {whatsappUrl && <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Phone size={19} /></a>}
          </div>
        </div>

        <div className="ojas-editorial-bottom">
          <span>© {new Date().getFullYear()} {settings.companyName || "Ojas Tech Studio"}. All rights reserved.</span>
          <div className="ojas-footer-legal">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Engagement</Link>
            <Link href="/accessibility">Accessibility</Link>
          </div>
          <button className="ojas-editorial-back-top" onClick={backToTop} aria-label="Back to top">
            <ArrowUp size={17} />
          </button>
        </div>
      </Container>
    </footer>
  );
}
