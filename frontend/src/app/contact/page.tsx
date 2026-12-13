"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";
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
              <div className="ojas-contact-mobile-art" aria-hidden="true">
                <div className="ojas-contact-art-orbit" />
                <div className="ojas-contact-art-window">
                  <div className="ojas-contact-art-window-bar"><i /><i /><i /></div>
                  <div className="ojas-contact-art-window-content">
                    <span /><span /><span />
                    <div className="ojas-contact-art-picture"><i /><b /></div>
                  </div>
                </div>
                <div className="ojas-contact-art-code">&lt;/&gt;</div>
                <div className="ojas-contact-art-rocket"><ArrowUpRight size={22}/></div>
                <div className="ojas-contact-art-plant"><i /><i /><b /></div>
              </div>

              <div className="ojas-contact-socials" aria-label="Contact and social links">
                <a href={`mailto:${contactEmail}`} aria-label="Email Ojas Tech Studio"><Mail size={19}/></a>
                {phoneNumber&&<a href={`tel:${phoneNumber}`} aria-label="Call us"><Phone size={19}/></a>}{whatsappNumber&&<a href={`https://wa.me/${whatsappNumber.replace(/[^0-9]/g,"")}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Phone size={19}/></a>}
                {instagramUrl&&<a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={19}/></a>}
                {facebookUrl&&<a href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={19}/></a>}
                {linkedinUrl&&<a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19}/></a>}
              </div>
              <div className="ojas-contact-direct">
                <span><Mail size={14}/> WRITE TO US</span>
                <a href={`mailto:${contactEmail}`}>{contactEmail} <ArrowUpRight size={16}/></a>
              </div>
              <div className="ojas-contact-direct">
                <span><Instagram size={14}/> FOLLOW OUR WORK</span>
                <a href={instagramUrl} target="_blank" rel="noreferrer">{settings.instagramHandle || "Instagram"} <ArrowUpRight size={16}/></a>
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
