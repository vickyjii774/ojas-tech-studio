import Link from "next/link";
import Container from "@/components/Container";

export const metadata = {
  title: "Accessibility",
  description: "Ojas Tech Studio's commitment to making its website accessible.",
};

export default function Accessibility() {
  return (
    <main className="legal-page">
      <section className="legal-hero">
        <Container>
          <Link href="/" className="legal-back">← Back to home</Link>
          <p className="legal-eyebrow">LEGAL // ACCESSIBILITY</p>
          <h1>Accessibility</h1>
          <p className="legal-updated">Last updated: December 11, 2026</p>
          <p className="legal-intro">We want everyone to be able to access information about Ojas Tech Studio and use our website with confidence. Accessibility is an ongoing part of how we think about digital experiences.</p>
        </Container>
      </section>
      <section className="legal-content"><Container><article>
        <h2>Our Commitment</h2>
        <p>Ojas Tech Studio aims to make its website usable by as many people as possible, including people who use assistive technologies or alternative ways of navigating the web. We aim to follow relevant accessibility principles and work towards the Web Content Accessibility Guidelines (WCAG) 2.2 Level AA.</p>
        <h2>What We Consider</h2>
        <ul><li>Clear page structure, headings and meaningful link text.</li><li>Keyboard access and visible focus indicators for interactive elements.</li><li>Readable text, sufficient colour contrast and responsive layouts.</li><li>Alternative text for meaningful images where appropriate.</li><li>Compatibility with commonly used browsers and assistive technologies.</li></ul>
        <h2>Ongoing Improvements</h2>
        <p>Accessibility is an ongoing effort. Some content or third-party features may not yet meet every accessibility recommendation. We review the experience as the website evolves and work to address barriers that are brought to our attention.</p>
        <h2>Need Assistance?</h2>
        <p>If you experience difficulty accessing any part of our website, need information in another format, or would like to report an accessibility issue, please contact us. When possible, include the page address and a brief description of the problem so we can investigate.</p>
        <div className="legal-contact"><p className="legal-eyebrow">GET IN TOUCH</p><h2>Tell us how we can help.</h2><a href="mailto:hello@ojastechstudio.com">hello@ojastechstudio.com ↗</a></div>
        <div className="legal-related"><strong>RELATED</strong><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Engagement</Link></div>
      </article></Container></section>
    </main>
  );
}
