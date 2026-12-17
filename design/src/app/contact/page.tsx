"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import Container from "@/components/Container";
import { api } from "@/lib/api";

const services = [
  "Web & digital",
  "App development",
  "Growth & SEO",
  "Learning",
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
  const youtubeUrl = settings.youtubeUrl || "";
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
                {whatsappNumber&&<a href={`https://wa.me/${whatsappNumber.replace(/[^0-9]/g,"")}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><svg viewBox="0 0 24 24" width="27" height="27" aria-hidden="true"><path fill="#25D366" d="M12.04 2a9.9 9.9 0 0 0-8.48 15.02L2.2 22l5.12-1.34A9.96 9.96 0 1 0 12.04 2Zm0 18.1a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.04.8.81-2.96-.2-.31A8.1 8.1 0 1 1 12.04 20.1Z"/><path fill="#25D366" d="M17.56 14.55c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.68-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.49s1.08 2.89 1.23 3.09c.15.2 2.12 3.24 5.14 4.55.72.31 1.28.5 1.72.64.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z"/></svg></a>}
                {instagramUrl&&<a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><defs><linearGradient id="instagram-brand" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stopColor="#FFDC80"/><stop offset="50%" stopColor="#F77737"/><stop offset="100%" stopColor="#C13584"/></linearGradient></defs><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="url(#instagram-brand)" strokeWidth="2.2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="url(#instagram-brand)" strokeWidth="2.2"/><circle cx="17.6" cy="6.7" r="1.25" fill="#F77737"/></svg></a>}
                {facebookUrl&&<a href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#1877F2" d="M24 12a12 12 0 1 0-13.875 11.85v-8.38H7.078V12h3.047V9.356c0-3.007 1.792-4.669 4.533-4.669 1.313 0 2.686.235 2.686.235v2.953h-1.513c-1.49 0-1.956.925-1.956 1.874V12h3.328l-.532 3.47h-2.796v8.38A12.002 12.002 0 0 0 24 12"/></svg></a>}
                {linkedinUrl&&<a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="4" fill="#0A66C2"/><circle cx="6.7" cy="7" r="1.55" fill="#fff"/><path fill="#fff" d="M5.3 9.4h2.8v9.3H5.3zm4.5 0h2.7v1.27c.62-.95 1.55-1.55 3.02-1.55 2.7 0 3.2 1.78 3.2 4.1v5.48h-2.82v-4.86c0-1.16-.02-2.65-1.62-2.65-1.62 0-1.87 1.26-1.87 2.56v4.95H9.8z"/></svg></a>}
                {tiktokUrl&&<a href={tiktokUrl} target="_blank" rel="noreferrer" aria-label="TikTok"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="#25F4EE" d="M14.1 2h3.1c.2 2 1.3 3.6 3.5 4.2v3.2a9 9 0 0 1-3.5-1.1v7.1a6.2 6.2 0 1 1-6.2-6.2c.4 0 .8 0 1.2.1v3.3a2.9 2.9 0 1 0 1.9 2.8V2Z" transform="translate(-.8 .4)"/><path fill="#FE2C55" d="M14.1 2h3.1c.2 2 1.3 3.6 3.5 4.2v3.2a9 9 0 0 1-3.5-1.1v7.1a6.2 6.2 0 1 1-6.2-6.2c.4 0 .8 0 1.2.1v3.3a2.9 2.9 0 1 0 1.9 2.8V2Z" transform="translate(.7 -.2)"/><path fill="#111" d="M14.1 2h3.1c.2 2 1.3 3.6 3.5 4.2v3.2a9 9 0 0 1-3.5-1.1v7.1a6.2 6.2 0 1 1-6.2-6.2c.4 0 .8 0 1.2.1v3.3a2.9 2.9 0 1 0 1.9 2.8V2Z"/></svg></a>}
                {youtubeUrl&&<a href={youtubeUrl} target="_blank" rel="noreferrer" aria-label="YouTube"><svg viewBox="0 0 24 24" width="27" height="27" aria-hidden="true"><path fill="#FF0033" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8Z"/><path fill="#fff" d="m9.6 15.6 6.2-3.6-6.2-3.6v7.2Z"/></svg></a>}
              </div>
            <div className="ojas-contact-next">
              <span>✳ WHAT HAPPENS NEXT</span>
              <ol><li><b></b> Tell us about your idea.</li><li><b>02</b> We review your goals and requirements.</li><li><b>03</b> We get back to you to plan the next step.</li></ol>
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
                <fieldset className="ojas-contact-service-picker">
                  <legend>I’m interested in</legend>
                  <div className="ojas-contact-service-choices">
                    {services.map((service) => <label className="ojas-contact-service-choice" key={service}>
                      <input type="radio" name="service" value={service} required />
                      <span>{service}</span>
                    </label>)}
                  </div>
                </fieldset>
                <label><span>Tell us about your thoughts <b>*</b></span>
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
