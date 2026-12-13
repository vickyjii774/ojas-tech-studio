import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BriefcaseBusiness, Compass, HeartHandshake, Lightbulb, Mail, Sparkles } from "lucide-react";
import Container from "@/components/Container";
import { api } from "@/lib/api";

const values = [
  { icon: Lightbulb, title: "Stay curious", text: "Ask questions, explore ideas and keep learning as technology and creative work evolve." },
  { icon: HeartHandshake, title: "Build together", text: "Share perspectives, communicate openly and make better work through collaboration." },
  { icon: Compass, title: "Make it meaningful", text: "Care about the details and focus on work that solves real problems for real people." },
];

export const metadata = { title: "Careers | Ojas Tech Studio", description: "Explore career opportunities and connect with Ojas Tech Studio." };

export default async function CareersPage() {
  let settings: Record<string,string> = {};
  try { settings = await api<Record<string,string>>("/public/settings"); } catch {}
  const careersEmail = settings.careersEmail || settings.contactEmail || settings.inquiryEmail || "hello@ojastechstudio.com";
  return (
    <main className="ojas-careers-page">
      <section className="ojas-careers-hero"><Container>
        <Link href="/about" className="ojas-careers-back"><ArrowLeft size={15}/> BACK TO ABOUT</Link>
        <div className="ojas-careers-hero-grid"><div>
          <h1>Do work that<br/><em>moves ideas forward.</em></h1>
          <p>{settings.careersIntro || "We believe good digital experiences come from curious people who care about what they create. If that sounds like you, we’d love to hear from you."}</p>
          <a className="ojas-careers-primary" href={`mailto:${careersEmail}?subject=Career%20Enquiry%20%E2%80%94%20Ojas%20Tech%20Studio`}>Introduce yourself <ArrowUpRight size={18}/></a>
        </div><div className="ojas-careers-art" aria-hidden="true">
          <div className="ojas-careers-orbit ojas-careers-orbit-one"/><div className="ojas-careers-orbit ojas-careers-orbit-two"/>
          <div className="ojas-careers-art-core"><Sparkles size={42}/><span>MAKE<br/>GOOD<br/>THINGS.</span></div>
          <i className="ojas-careers-star star-one"/><i className="ojas-careers-star star-two"/><i className="ojas-careers-star star-three"/>
        </div></div>
      </Container></section>
      <section className="ojas-careers-values"><Container>
        <div className="ojas-careers-section-heading"><h2>{settings.careersValuesHeading || <>Bring your perspective.<br/><em>Make an impact.</em></>}</h2></div>
        <div className="ojas-careers-values-grid">{values.map(({icon:Icon,title,text})=><article className="ojas-careers-value-card" key={title}>
          <div className="ojas-careers-value-heading flex items-center gap-3"><span className="ojas-careers-value-icon"><Icon size={21}/></span><h3>{title}</h3></div><p>{text}</p>
        </article>)}</div>
      </Container></section>
      <section className="ojas-careers-openings"><Container><div className="ojas-careers-openings-card">
        <div className="ojas-careers-openings-orbit" aria-hidden="true"><span/><span/><i/></div>
        <div className="ojas-careers-openings-content"><div className="ojas-careers-openings-icon"><BriefcaseBusiness size={23}/></div>
          <span className="ojas-careers-openings-status"><i/> {settings.careersStatus || "4 OPEN POSITIONS"}</span>
          <h2>{settings.careersOpeningsTitle || <>Find your<br/><em>place at Ojas.</em></>}</h2>
          <p className="ojas-careers-intro-copy">Choose a role to see what you’ll work on, the skills we’re looking for and how to apply.</p>
          <div className="ojas-career-roles">
            <details name="ojas-career-roles" className="ojas-career-role">
              <summary><div className="ojas-career-role-main"><div className="ojas-career-role-top"><span>DESIGN · FULL-TIME</span><b>MID-LEVEL</b></div><h3>UI/UX Designer</h3><p>Own user flows and turn complex requirements into polished, intuitive experiences.</p></div><span className="ojas-career-role-toggle">View details <ArrowUpRight size={16}/></span></summary>
              <div className="ojas-career-role-details"><div><h4>What you’ll do</h4><ul><li>Plan user journeys, wireframes and interactive prototypes.</li><li>Design responsive web and mobile interfaces in Figma.</li><li>Maintain design systems and collaborate with developers.</li><li>Present design decisions and refine work from feedback.</li></ul></div><div><h4>What we’re looking for</h4><ul><li>Around 2–4 years of relevant design experience.</li><li>Strong Figma, typography, layout and prototyping skills.</li><li>Understanding of responsive design and accessibility.</li><li>A portfolio showing your process and design decisions.</li></ul></div><div><h4>What Ojas provides</h4><ul><li>Ownership of real client and studio projects.</li><li>Regular feedback and collaboration with developers.</li><li>Room to shape design processes and grow your craft.</li></ul></div><div><h4>Compensation & details</h4><ul><li>Full-time role; salary based on experience and portfolio.</li><li>Final salary range, work arrangement and benefits confirmed during the interview.</li></ul></div><a href={`mailto:${careersEmail}?subject=Application%20%E2%80%94%20UI%2FUX%20Designer`}>Apply for this role <ArrowUpRight size={16}/></a></div>
            </details>
            <details name="ojas-careers-roles" className="ojas-career-role">
              <summary><div className="ojas-career-role-main"><div className="ojas-career-role-top"><span>ENGINEERING · FULL-TIME</span><b>JUNIOR</b></div><h3>Frontend Developer</h3><p>Build fast, accessible interfaces with React and Next.js.</p></div><span className="ojas-career-role-toggle">View details <ArrowUpRight size={16}/></span></summary>
              <div className="ojas-career-role-details"><div><h4>What you’ll do</h4><ul><li>Build responsive pages and reusable React components.</li><li>Integrate REST APIs and work with designers on implementation.</li><li>Fix bugs, test across devices and improve page performance.</li><li>Use Git and participate in code reviews.</li></ul></div><div><h4>What we’re looking for</h4><ul><li>0–2 years of experience; strong projects can count.</li><li>Working knowledge of HTML, CSS, JavaScript and React.</li><li>Basic familiarity with Next.js, Git and REST APIs.</li><li>A portfolio, GitHub profile or projects you can explain.</li></ul></div><div><h4>What Ojas provides</h4><ul><li>Guidance from experienced developers and regular code reviews.</li><li>Practical work on live projects and a supportive learning environment.</li><li>Opportunities to develop full-stack skills over time.</li></ul></div><div><h4>Compensation & details</h4><ul><li>Full-time junior role; salary based on skills and interview.</li><li>Exact monthly salary, work arrangement and benefits confirmed before an offer.</li></ul></div><a href={`mailto:${careersEmail}?subject=Application%20%E2%80%94%20Frontend%20Developer`}>Apply for this role <ArrowUpRight size={16}/></a></div>
            </details>
            <details name="ojas-careers-roles" className="ojas-career-role">
              <summary><div className="ojas-career-role-main"><div className="ojas-career-role-top"><span>GROWTH · INTERNSHIP</span><b>INTERN</b></div><h3>Digital Marketing Associate</h3><p>Help plan content and campaigns that connect brands with the right audience.</p></div><span className="ojas-career-role-toggle">View details <ArrowUpRight size={16}/></span></summary>
              <div className="ojas-career-role-details"><div><h4>What you’ll do</h4><ul><li>Assist with social media calendars, captions and content planning.</li><li>Research audiences, trends and competitor activity.</li><li>Support campaign setup and track basic performance.</li><li>Prepare simple reports and suggest content ideas.</li></ul></div><div><h4>What we’re looking for</h4><ul><li>Students or recent graduates interested in digital marketing.</li><li>Clear writing, creativity and familiarity with social platforms.</li><li>Willingness to learn Canva, analytics and advertising tools.</li><li>Sample content is helpful but not required.</li></ul></div><div><h4>What Ojas provides</h4><ul><li>Mentorship, practical tasks and feedback on your work.</li><li>Exposure to real campaigns, content planning and reporting.</li><li>A chance to build a portfolio and receive an internship certificate on successful completion.</li></ul></div><div><h4>Stipend & internship details</h4><ul><li>Paid internship; stipend amount to be confirmed before applications are published.</li><li>Duration, weekly hours and any travel or meal support will be shared with shortlisted candidates.</li></ul></div><a href={`mailto:${careersEmail}?subject=Application%20%E2%80%94%20Digital%20Marketing`}>Apply for this role <ArrowUpRight size={16}/></a></div>
            </details>
            <details name="ojas-careers-roles" className="ojas-career-role">
              <summary><div className="ojas-career-role-main"><div className="ojas-career-role-top"><span>ENGINEERING · FULL-TIME</span><b>SENIOR</b></div><h3>Senior Full-Stack Developer</h3><p>Lead delivery across frontend and backend, from architecture to production.</p></div><span className="ojas-career-role-toggle">View details <ArrowUpRight size={16}/></span></summary>
              <div className="ojas-career-role-details"><div><h4>What you’ll do</h4><ul><li>Lead technical design and delivery of full-stack features.</li><li>Build and maintain APIs, data models and modern frontend applications.</li><li>Review code, mentor teammates and improve engineering practices.</li><li>Own quality, security, performance and production readiness.</li></ul></div><div><h4>What we’re looking for</h4><ul><li>4+ years delivering production web applications.</li><li>Strong React or Next.js, Node.js, database and deployment experience.</li><li>Experience with architecture, API design, testing and security.</li><li>Clear communication and a track record of technical ownership.</li></ul></div><div><h4>What Ojas provides</h4><ul><li>Technical ownership and influence over engineering standards.</li><li>Direct collaboration with design and business stakeholders.</li><li>Opportunity to mentor developers and shape the studio’s technical direction.</li></ul></div><div><h4>Compensation & details</h4><ul><li>Full-time senior role; competitive salary based on demonstrated experience.</li><li>Salary range, leadership expectations and benefits confirmed during the interview process.</li></ul></div><a href={`mailto:${careersEmail}?subject=Application%20%E2%80%94%20Senior%20Full-Stack%20Developer`}>Apply for this role <ArrowUpRight size={16}/></a></div>
            </details>
          </div>
          <p className="ojas-career-demo-note">These roles are sample listings for the site preview. Confirm availability, work arrangements and requirements before publishing.</p>
          <a href={`mailto:${careersEmail}?subject=Open%20Application%20%E2%80%94%20Ojas%20Tech%20Studio`} className="ojas-careers-email"><span className="ojas-careers-email-icon"><Mail size={17}/></span><span className="ojas-careers-email-label">Send an open application<small>{careersEmail}</small></span><span className="ojas-careers-email-arrow"><ArrowUpRight size={19}/></span></a>
        </div>
      </div></Container></section>
    </main>
  );
}
