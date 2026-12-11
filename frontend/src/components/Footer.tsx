"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUp } from "lucide-react";
import Container from "./Container";

const logo = "https://raw.githubusercontent.com/vickyjii774/ojas-tech-studio/main/public/images/ojas-logo.webp";

const quickLinks = [
  ["/", "Home"],
  ["/about", "About"],
  ["/services", "Services"],
  ["/work", "Our Work"],
  ["/insights", "Insights"],
  ["/contact", "Contact"],
];        <div className="ojas-footer-nav-card">
          <div className="ojas-footer-directory">
            <div className="ojas-footer-column ojas-footer-quick-links">
              <h3>QUICK LINKS</h3>
              {quickLinks.map(([href, label]) => (
                <Link href={href} key={label}>
                  <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                  <span>{label}</span>
                </Link>
              ))}
            </div>

            <div className="ojas-footer-column ojas-footer-connect">
              <h3>CONNECT WITH US</h3>
              <a href="mailto:hello@ojastechstudio.com">
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                <span>hello@ojastechstudio.com</span>
              </a>
              <a href="https://www.instagram.com/ojastechstudio/" target="_blank" rel="noreferrer">
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <Link href="/contact">
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                <span>Start a conversation</span>
              </Link>
            </div>
          </div>
        </div>
