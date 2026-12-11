"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUp, ArrowUpRight, Clock3 } from "lucide-react";
import { useEffect, useState } from "react";
import Container from "./Container";

const logo = "https://raw.githubusercontent.com/vickyjii774/ojas-tech-studio/main/public/images/ojas-logo.webp";

const quickLinks = [
  ["/", "Home"],
  ["/work", "Selected Work"],
  ["/services", "Capabilities"],
  ["/contact", "Contact"],
];

const companyLinks = [
  ["/about", "About"],
  ["/insights", "Insights"],
  ["/work", "Our Work"],
];

export default function Footer() {
  const [kathmanduTime, setKathmanduTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setKathmanduTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kathmandu",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date())
      );
    };

    updateTime();
    const interval = window.setInterval(updateTime, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer ojas-reference-footer">
      <Container>
        <div className="ojas-footer-intro">
          <div className="ojas-footer-brand">
            <Link href="/" className="ojas-footer-logo" aria-label="Ojas Tech Studio home">
              <Image src={logo} alt="Ojas Tech Studio" width={230} height={90} unoptimized />
            </Link>
            <p className="ojas-footer-tagline">Design. Develop. Experience.</p>
          </div>

          <p className="ojas-footer-description">
            Building better digital experiences for businesses across Nepal.
            We combine creative thinking, thoughtful design, and solid
            engineering to turn ideas into solutions that make a difference.
          </p>

          <button className="ojas-footer-top-button" onClick={backToTop} aria-label="Back to top">
            <ArrowUp size={18} strokeWidth={1.7} />
          </button>
        </div>

        <div className="ojas-footer-directory">
          <div className="ojas-footer-column">
            <h3>QUICK LINKS</h3>
            {quickLinks.map(([href, label]) => (
              <Link href={href} key={label}>{label}</Link>
            ))}
          </div>

          <div className="ojas-footer-column">
            <h3>COMPANY</h3>
            {companyLinks.map(([href, label]) => (
              <Link href={href} key={label}>{label}</Link>
            ))}
          </div>

          <div className="ojas-footer-column">
            <h3>CONNECT</h3>
            <a href="mailto:hello@ojastechstudio.com">
              hello@ojastechstudio.com <ArrowUpRight size={13} />
            </a>
            <a href="https://www.instagram.com/ojastechstudio/" target="_blank" rel="noreferrer">
              Instagram <ArrowUpRight size={13} />
            </a>
            <Link href="/contact">
              Contact us <ArrowUpRight size={13} />
            </Link>
          </div>

          <div className="ojas-footer-column ojas-footer-location">
            <h3>STUDIO LOCATION</h3>
            <p>Kathmandu, Nepal</p>
            <span className="ojas-footer-time">
              <Clock3 size={14} />
              <span>KTM: {kathmanduTime || "—"}</span>
            </span>
          </div>
        </div>

        <div className="ojas-footer-bottom">
          <span>© {new Date().getFullYear()} Ojas Tech Studio. All rights reserved.</span>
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
