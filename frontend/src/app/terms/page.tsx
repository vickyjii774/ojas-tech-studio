import Link from "next/link";
import Container from "@/components/Container";

export const metadata = {
  title: "Terms of Engagement",
  description: "The terms that guide projects and professional engagements with Ojas Tech Studio.",
};

export default function TermsOfEngagement() {
  return (
    <main className="legal-page">
      <section className="legal-hero">
        <Container>
          <Link href="/" className="legal-back">← Back to home</Link>
          <p className="legal-eyebrow">LEGAL // TERMS</p>
          <h1>Terms of Engagement</h1>
          <p className="legal-updated">Last updated: September 1, 2026</p>
          <p className="legal-intro">These terms explain how Ojas Tech Studio works with clients, what each party is responsible for, and the expectations that guide our professional engagements.</p>
        </Container>
      </section>
      <section className="legal-content"><Container><article>
        <h2>About These Terms</h2>
        <p>These Terms of Engagement govern the professional relationship between Ojas Tech Studio (“we”, “us” or “our”) and each client who engages our services. By approving a proposal or asking us to begin work, you agree to these terms together with the project-specific scope and payment arrangements agreed in writing.</p>
        <p>Our intention is to protect both parties and set clear, fair expectations for the work.</p>
        <h2>Scope of Work</h2>
        <p>Each engagement begins with a written project brief, proposal or other written confirmation that describes the scope of work, deliverables, timeline and fees. Work outside the agreed scope will be discussed and quoted separately, and will begin only after written approval.</p>
        <p>We may decline a project that conflicts with our values, expertise or available capacity.</p>
        <h2>Fees and Payment</h2>
        <p>All fees are agreed in writing before work begins. Unless otherwise agreed in the proposal, invoices are issued in Nepali Rupees (NPR) and are payable within 7 calendar days of the invoice date.</p>
        <p>Late or overdue payments may result in work being paused until the outstanding amount is paid. Payment instructions and accepted payment methods will be stated on the relevant invoice. Bank transfer is available; any additional payment method will be confirmed directly in writing.</p>
        <h2>Deposit and Milestones</h2>
        <p>Most projects require an advance deposit before work begins. The deposit amount and milestone schedule will be set out in the project proposal or invoice. Once work has commenced, the deposit is non-refundable, except where required by applicable law or agreed otherwise in writing.</p>
        <h2>Client Responsibilities</h2>
        <p>Effective collaboration helps projects run smoothly. You agree to:</p>
        <ul><li>Provide content, assets, feedback and access credentials by the agreed dates.</li><li>Review deliverables and provide consolidated feedback within 14 calendar days, unless another period is agreed.</li><li>Appoint one primary point of contact for project communication and approvals.</li><li>Ensure that materials you provide do not infringe the rights of any third party and that you have permission to use them.</li></ul>
        <p>Delays in receiving required materials, access or feedback may affect the project schedule.</p>
        <h2>Revisions</h2>
        <p>Unless the proposal states otherwise, each project phase includes up to two rounds of revisions. A revision is a refinement of an agreed direction, not a new concept or a substantial change to the approved scope. Additional rounds or new directions may require a separate quote and timeline.</p>
        <h2>Intellectual Property</h2>
        <p>Once full payment has been received, ownership of the final deliverables specifically identified in the agreed project scope transfers to you, subject to any third-party rights and license terms.</p>
        <p>We retain ownership of preliminary concepts, unused designs, internal methods, tools, templates and working files unless otherwise agreed in writing. We may display completed work in our portfolio and marketing materials unless you request confidentiality in writing before publication.</p>
        <p>Third-party assets, including stock photography, icon sets, software, plugins and licensed fonts, remain subject to their respective license terms and may require separate purchases or subscriptions.</p>
        <h2>Confidentiality</h2>
        <p>We will take reasonable care to treat non-public client information as confidential and will not knowingly disclose it to third parties except where necessary to deliver the agreed services, where you consent, or where disclosure is required by law. We ask clients to treat our non-public methods, pricing and internal processes with the same care.</p>
        <h2>Post-Launch Support</h2>
        <p>Unless the proposal states otherwise, we provide 30 days of complimentary bug fixes after launch for reproducible issues directly attributable to our delivered work. This does not include content updates, new features, changes requested after approval, or issues caused by third-party services, plugins, hosting, user modifications or circumstances outside our reasonable control.</p>
        <h2>Limitation of Liability</h2>
        <p>To the extent permitted by applicable law, our total liability for a claim relating to a specific deliverable will not exceed the fees paid for that deliverable. We are not liable for indirect, incidental, special or consequential losses, loss of profits, or loss of business opportunity.</p>
        <p>We do not guarantee specific commercial outcomes, including search rankings, conversion rates, sales or revenue growth. Nothing in these terms excludes liability that cannot lawfully be excluded or limited.</p>
        <h2>Termination</h2>
        <p>Either party may end an engagement by giving written notice. You remain responsible for fees for work completed and approved expenses incurred up to the termination date.</p>
        <p>If you end a project after work has started, the deposit will be applied in accordance with the agreed project milestones, and any completed work or approved costs not covered by payments already made will be invoiced.</p>
        <h2>Governing Law</h2>
        <p>These terms are governed by the laws of Nepal. The parties will first attempt to resolve any dispute in good faith through discussion. If a dispute cannot be resolved, it will be subject to the jurisdiction of the competent courts in Kathmandu, Nepal.</p>
        <h2>Updates to These Terms</h2>
        <p>We may update these terms from time to time. The date at the top of this page indicates the latest revision. The terms applicable to a particular project are the terms agreed when that engagement is confirmed, unless both parties agree to an update in writing or the law requires otherwise.</p>
        <div className="legal-contact"><p className="legal-eyebrow">GET IN TOUCH</p><h2>Questions about your project?</h2><p>Talk to our studio directly.</p><a href="mailto:hello@ojastechstudio.com">hello@ojastechstudio.com ↗</a></div>
        <div className="legal-related"><strong>RELATED</strong><Link href="/privacy">Privacy Policy</Link><Link href="/accessibility">Accessibility</Link></div>
      </article></Container></section>
    </main>
  );
}
