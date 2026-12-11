"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Instagram, Mail, Sparkles } from "lucide-react";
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
      <section className="ojas-contact-hero">
        <div className="ojas-contact-glow ojas-contact-glow-one" />
        <div className="ojas-contact-glow ojas-contact-glow-two" />
        <Container>
          <div className="ojas-contact-heading">
            <span className="ojas-contact-eyebrow"><Sparkles size={14} /> GOOD THINGS START WITH A CONVERSATION</span>
            <h1>Have a project<br />in <span>mind?</span></h1>
            <p>Big idea, fresh challenge, or just exploring what’s possible — tell us a little about it. We’d love to hear from you.</p>
          </div>
          <div className="ojas-contact-scroll"><span>LET’S MAKE IT HAPPEN</span><ArrowDownRight size={17}/></div>
        </Container>
      </section>

      <section className="ojas-contact-main">
        <Container>
          <div className="ojas-contact-layout">
            <aside className="ojas-contact-aside">
              <span className="ojas-contact-section-label">01 / START HERE</span>
              <h2>Let’s turn your<br/><span>idea into impact.</span></h2>
              <p className="ojas-contact-aside-copy">A little context goes a long way. Share what you’re working on and our team will be in touch to explore the next steps.</p>

              <div className="ojas-contact-direct">
                <span>WRITE TO US</span>
                <a href="mailto:hello@ojastechstudio.com">hello@ojastechstudio.com <ArrowUpRight size={16}/></a>
              </div>
              <div className="ojas-contact-direct">
                <span>FOLLOW OUR WORK</span>
                <a href="https://www.instagram.com/ojastechstudio/" target="_blank" rel="noreferrer">@ojastechstudio <ArrowUpRight size={16}/></a>
              </div>
              <div className="ojas-contact-note">
                <span className="ojas-contact-note-dot" />
                <p>Based in Nepal. Collaborating with good people, everywhere.</p>
              </div>
            </aside>

            <div className="ojas-contact-form-wrap">
              <div className="ojas-contact-form-heading">
                <span className="ojas-contact-section-label">02 / TELL US ABOUT IT</span>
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
