"use client";
import { useState } from "react";
import { ArrowUpRight, Mail, Instagram, MapPin } from "lucide-react";
import Container from "@/components/Container";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("idle");
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Unable to send enquiry");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return <>
    <section className="page-hero"><Container>
      <span className="eyebrow"><i/> START A CONVERSATION</span>
      <h1>Tell us what<br/><span>you have in mind.</span></h1>
      <p>A new website, a digital product or just an early-stage idea — we’re listening.</p>
    </Container></section>
    <section className="contact-section"><Container><div className="contact-grid">
      <div className="contact-info">
        <h2>Let’s find the<br/>right way forward.</h2>
        <p>Share a little about your project and what you’re hoping to achieve. We’ll get back to you to continue the conversation.</p>
        <a href="mailto:hello@ojastechstudio.com"><Mail/> hello@ojastechstudio.com</a>
        <a href="https://www.instagram.com/ojastechstudio/" target="_blank" rel="noreferrer"><Instagram/> @ojastechstudio</a>
        <div className="contact-location"><MapPin/> Nepal · Working worldwide</div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Your name<input required name="name" maxLength={100} placeholder="Jane Smith"/></label>
          <label>Email address<input required type="email" name="email" maxLength={254} placeholder="jane@company.com"/></label>
        </div>
        <label>What do you need help with?
          <select name="service" defaultValue="" required>
            <option value="" disabled>Select a service</option>
            <option>Website development</option><option>UI/UX & graphic design</option>
            <option>Software development</option><option>Mobile app development</option>
            <option>E-commerce development</option><option>Digital marketing, SEO or social media</option><option>Something else</option>
          </select>
        </label>
        <label>Tell us about your project<textarea required name="message" minLength={10} maxLength={5000} rows={5} placeholder="A little about your business, goals and timeline..."/></label>
        <button className="button button-primary" type="submit">Send enquiry <ArrowUpRight size={17}/></button>
        {status === "sent" && <p className="form-notice" role="status">Thanks for reaching out. Your enquiry has been sent.</p>}
        {status === "error" && <p className="form-notice" role="alert">We couldn't send your enquiry. Please try again or email us directly.</p>}
      </form>
    </div></Container></section>
  </>;
}
