import Link from "next/link";
import Container from "@/components/Container";

export const metadata = {
  title: "Privacy Policy",
  description: "How Ojas Tech Studio collects, uses and protects personal information.",
};

export default function PrivacyPolicy() {
  return (
    <main className="legal-page">
      <section className="legal-hero">
        <Container>
          <Link href="/" className="legal-back">← Back to home</Link>
          <p className="legal-eyebrow">LEGAL // PRIVACY</p>
          <h1>Privacy Policy</h1>
          <p className="legal-updated">Last updated: September 25, 2026</p>
          <p className="legal-intro">Your privacy matters to us. This policy explains what information Ojas Tech Studio collects, how we use it, and the choices available to you when you visit our website or contact our studio.</p>
        </Container>
      </section>
      <section className="legal-content"><Container><article>
        <h2>Who We Are</h2>
        <p>Ojas Tech Studio is a creative technology studio based in Kathmandu, Nepal. We design and build digital products, brand identities, and web experiences for businesses.</p>
        <p>For privacy questions, contact us at <a href="mailto:hello@ojastechstudio.com">hello@ojastechstudio.com</a>.</p>
        <h2>Information We Collect</h2>
        <p>We may collect information you choose to provide directly to us, including:</p>
        <ul><li>Your name and email address when you submit an inquiry or project brief.</li><li>Project details, budget information and service preferences that you choose to share.</li><li>Messages and information you send to us by email.</li></ul>
        <p>When you visit the website, our hosting provider may process technical information such as browser details, device information, IP address and server request logs to operate and secure the site. We do not claim to use Google Analytics or other optional analytics tools unless they are enabled on the live website.</p>
        <h2>How We Use Your Information</h2>
        <ul><li>To respond to your project inquiry and communicate with you.</li><li>To understand your requirements and prepare relevant proposals.</li><li>To operate, maintain and improve our website and services.</li><li>To protect the website, prevent misuse and meet applicable legal obligations.</li></ul>
        <h2>Email and Communications</h2>
        <p>We use the information you send us to respond to your inquiry and manage our professional communication. We do not send promotional marketing emails unless you separately ask to receive them or otherwise consent.</p>
        <h2>Data Retention</h2>
        <p>We keep inquiry details and related correspondence only for as long as reasonably necessary to respond, manage a potential or active project, maintain business records, and meet legal obligations. You may contact us to request deletion; some records may need to be retained where required by law or for legitimate business purposes.</p>
        <h2>Cookies and Local Storage</h2>
        <p>Our website may use essential browser storage or cookies to support site functionality and remember preferences. Any optional analytics or advertising technologies, if introduced, should be described here and disclosed before use where required. You can manage cookies through your browser settings.</p>
        <h2>Third-Party Services</h2>
        <p>This website is hosted on Vercel. Vercel may process technical information and server logs as part of providing hosting, security and delivery services. Please review <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noreferrer">Vercel’s Privacy Policy</a> for more information.</p>
        <p>We do not sell or rent your personal information, and we do not share it with third parties for their own direct marketing.</p>
        <h2>Your Rights</h2>
        <p>Subject to applicable law, you may ask us to:</p>
        <ul><li>Provide access to personal information we hold about you.</li><li>Correct information that is inaccurate or incomplete.</li><li>Delete personal information that we no longer need to retain.</li><li>Stop or restrict certain processing where applicable.</li></ul>
        <p>To make a request, email <a href="mailto:hello@ojastechstudio.com">hello@ojastechstudio.com</a>. We will respond within a reasonable period and in accordance with applicable law.</p>
        <h2>Security</h2>
        <p>We take reasonable steps to protect information shared with us. However, no method of transmitting or storing information online is completely secure, and we cannot guarantee absolute security.</p>
        <h2>Children</h2>
        <p>Our website and services are intended for businesses and a general audience, not specifically for children. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us so we can review and address the request.</p>
        <h2>Changes to This Policy</h2>
        <p>We may update this policy from time to time. The revision date at the top of this page indicates when it was last updated. We encourage you to review this page periodically.</p>
        <div className="legal-contact"><p className="legal-eyebrow">GET IN TOUCH</p><h2>Questions about privacy?</h2><p>Reach our studio directly.</p><a href="mailto:hello@ojastechstudio.com">hello@ojastechstudio.com ↗</a></div>
        <div className="legal-related"><strong>RELATED</strong><Link href="/terms">Terms of Engagement</Link><Link href="/accessibility">Accessibility</Link></div>
      </article></Container></section>
    </main>
  );
}
