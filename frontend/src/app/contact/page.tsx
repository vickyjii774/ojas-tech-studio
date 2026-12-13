"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone, MessageCircle } from "lucide-react";
import Container from "@/components/Container";
import { api } from "@/lib/api";

const services = [
  "Website Development",
  "UI/UX & Graphic Design",
  "Software Development",
  "Mobile App Development",
  "E-commerce Development",
  "Digital Marketing",
  "SEO",
  "Social Media Management",
  "Other",
];

export default function Contact() {
  const [status, setStatus] = useState("");
  const [settings, setSettings] = useState<Record<string,string>>({});
  useEffect(() => { api<Record<string,string>>("/public/settings").then(setSettings).catch(() => undefined); }, []);
  const contactEmail = settings.contactEmail || settings.inquiryEmail || settings.companyEmail || "hello@ojastechstudio.com";
  const instagramUrl = settings.instagramUrl || "";
  const facebookUrl = settings.facebookUrl || "";
  const linkedinUrl = settings.linkedinUrl || "";
  const tiktokUrl = settings.tiktokUrl || "";
  const phoneNumber=settings.phoneNumber||"";
  const whatsappNumber=settings.whatsappNumber||"";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("Sending...");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      await api("/public/inquiries", {
        method: "POST",
        body: JSON.stringify(data),
      });
      setStatus("Thanks for reaching out. Your enquiry has been sent!");
      form.reset();
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Unable to send. Please email us.");
    }
  }

  return (
    <main className="ojas-contact-page">
      <section className="ojas-contact-main">
        <Container>
          <div className="ojas-contact-layout">
            <aside className="ojas-contact-aside">
              <h1>Let’s turn your<br/><span>idea into impact.</span></h1>
              <p className="ojas-contact-aside-copy">A little context goes a long way. Share what you’re working on and our team will be in touch to explore the next steps.</p>

              <div className="ojas-contact-socials" aria-label="Contact and social links">
                <a href={`mailto:${contactEmail}`} aria-label="Email Ojas Tech Studio"><Mail size={19}/></a>
                {phoneNumber&&<a href={`tel:${phoneNumber}`} aria-label="Call us"><Phone size={19}/></a>}
                {whatsappNumber&&<a href={`https://wa.me/${whatsappNumber.replace(/[^0-9]/g,"")}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={19}/></a>}
                <a href={instagramUrl || undefined} target={instagramUrl ? "_blank" : undefined} rel={instagramUrl ? "noreferrer" : undefined} aria-label="Instagram" aria-disabled={!instagramUrl}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><defs><linearGradient id="instagram-brand" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stopColor="#FFDC80"/><stop offset="50%" stopColor="#F77737"/><stop offset="100%" stopColor="#C13584"/></linearGradient></defs><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="url(#instagram-brand)" strokeWidth="2.2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="url(#instagram-brand)" strokeWidth="2.2"/><circle cx="17.6" cy="6.7" r="1.25" fill="#F77737"/></svg></a>
                <a href={facebookUrl || undefined} target={facebookUrl ? "_blank" : undefined} rel={facebookUrl ? "noreferrer" : undefined} aria-label="Facebook" aria-disabled={!facebookUrl}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#1877F2" d="M24 12a12 12 0 1 0-13.875 11.85v-8.38H7.078V12h3.047V9.356c0-3.007 1.792-4.669 4.533-4.669 1.313 0 2.686.235 2.686.235v2.953h-1.513c-1.49 0-1.956.925-1.956 1.874V12h3.328l-.532 3.47h-2.796v8.38A12.002 12.002 0 0 0 24 12"/></svg></a>
                <a href={linkedinUrl || undefined} target={linkedinUrl ? "_blank" : undefined} rel={linkedinUrl ? "noreferrer" : undefined} aria-label="LinkedIn" aria-disabled={!linkedinUrl}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#0A66C2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.85-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.354V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM3.56 20.452h3.554V9H3.56v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z"/></svg></a>
                <a href={tiktokUrl || undefined} target={tiktokUrl ? "_blank" : undefined} rel={tiktokUrl ? "noreferrer" : undefined} aria-label="TikTok" aria-disabled={!tiktokUrl}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#25F4EE" d="M14 2h3.2c.2 2.1 1.4 3.7 3.8 4.2v3.3a9.3 9.3 0 0 1-3.8-1.2v7.2a6.1 6.1 0 1 1-6.1-6.1c.4 0 .8 0 1.1.1v3.4a2.8 2.8 0 1 0 1.8 2.6V2Z"/><path fill="#FE2C55" d="M12.2 5.1h3.2c.2 2.1 1.4 3.7 3.8 4.2v3.3a9.3 9.3 0 0 1-3.8-1.2v7.2a6.1 6.1 0 0 1-6.1 6.1c-1.2 0-2.3-.4-3.2-1.1a6.1 6.1 0 0 0 8.9-5.4V5.1Z" opacity=".9"/><path fill="#fff" d="M14 2h3.2c.1.9.4 1.7.9 2.4A5.6 5.6 0 0 1 14 2ZM12.2 12.8v3.4a2.8 2.8 0 0 0-3.9 2.6c0 .7.3 1.4.7 1.9a2.8 2.8 0 0 1 3.2-4.5v-3.4Z"/></svg></a>
              </div>
            <div className="ojas-contact-next">
              <span>✳ WHAT HAPPENS NEXT</span>
              <ol><li><b>01</b> Tell us about your idea.</li><li><b>02</b> We review your goals and requirements.</li><li><b>03</b> We get back to you to plan the next step.</li></ol>
              <Link href="/services">Explore what we do <ArrowUpRight size={15}/></Link>
            </div>
            </aside>

            <div className="ojas-contact-form-wrap">
              <div className="ojas-contact-form-heading">
                
                <h2>Let’s talk details.</h2>
                <p>Fill in the form and we’ll get back to you as soon as we can.</p>
              </div>

              <form className="ojas-contact-form" onSubmit={submit}>
                <div className="ojas-contact-fields">
                  <label><span>Your name <b>*</b></span><input required name="name" maxLength={100} placeholder="What should we call you?" /></label>
                  <label><span>Email address <b>*</b></span><input required type="email" name="email" placeholder="you@example.com" /></label>
                </div>
                <label><span>What can we help with? <b>*</b></span>
                  <select name="service" required defaultValue="">
                    <option value="" disabled>Select a service</option>
                    {services.map((service) => <option key={service} value={service}>{service}</option>)}
                  </select>
                </label>
                <label><span>Tell us about your project <b>*</b></span>
                  <textarea name="message" required minLength={10} maxLength={5000} rows={5} placeholder="A little about your idea, goals, timeline, or anything else we should know..." />
                </label>
                <div className="ojas-contact-submit-row">
                  <p>By submitting, you agree that we may contact you about your enquiry.</p>
                  <button type="submit">Send enquiry <ArrowUpRight size={18}/></button>
                </div>
                {status && <p className="ojas-contact-status" role="status">{status}</p>}
              </form>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
