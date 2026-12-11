import Link from "next/link";
import Container from "@/components/Container";
import { api } from "@/lib/api";

type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  coverImage?: string;
};

export const metadata = { title: "Our Work" };

async function getProjects() {
  try {
    return await api<Project[]>("/public/projects");
  } catch {
    return [];
  }
}

export default async function Work() {
  const projects = await getProjects();

  return (
    <>
      <section className="page-hero ojas-work-hero">
        <Container>
          <span className="eyebrow">SELECTED WORK</span>
          <h1>Good thinking.<br /><span>Made tangible.</span></h1>
          <p>A collection of digital experiences shaped by clear thinking, thoughtful design and purposeful technology.</p>
        </Container>
      </section>

      <section className="work-page ojas-work-page">
        <Container>
          <div className="ojas-work-intro">
            <div>
              <span className="eyebrow">THE WORK</span>
              <h2>Ideas, brought <span>to life.</span></h2>
            </div>
            <p>Explore a sample concept from our studio, alongside projects added to our portfolio.</p>
          </div>

          <div className="ojas-work-grid">
            <article className="ojas-demo-project">
              <div className="ojas-demo-art">
                <div className="ojas-demo-topbar">
                  <span className="ojas-demo-brand"><i /> NOVA</span>
                  <span>COLLECTION&nbsp;&nbsp; ABOUT&nbsp;&nbsp; <b>SHOP ↗</b></span>
                </div>
                <div className="ojas-demo-copy">
                  <small>THE EVERYDAY, REIMAGINED</small>
                  <strong>Designed for<br /><em>your next.</em></strong>
                  <span>Thoughtful essentials. A simpler way to shop.</span>
                  <b className="ojas-demo-cta">EXPLORE THE EDIT&nbsp; ↗</b>
                </div>
                <div className="ojas-demo-product">
                  <div className="ojas-demo-product-shape"><i /><b /></div>
                  <span>FORM / 01</span>
                </div>
                <div className="ojas-demo-orbit" />
                <span className="ojas-demo-index">01 — CONCEPT STUDY</span>
              </div>
              <div className="ojas-work-card-meta">
                <div>
                  <span className="ojas-work-kicker">DEMO PROJECT · E-COMMERCE</span>
                  <h3>NOVA — Digital storefront</h3>
                  <p>A concept e-commerce experience exploring a clean visual identity, editorial product storytelling and a frictionless shopping journey.</p>
                </div>
                <span className="ojas-work-arrow">↗</span>
              </div>
            </article>

            {projects.map((project, index) => (
              <article className="ojas-live-project" key={project.id}>
                <div className="project-visual">
                  {project.coverImage ? (
                    <img src={project.coverImage} alt={project.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    <div className="project-window">
                      <span>{project.category}</span>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                    </div>
                  )}
                  <small>{String(index + 2).padStart(2, "0")}</small>
                </div>
                <div className="project-meta">
                  <span className="ojas-work-kicker">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="ojas-work-bottom">
            <p>Have an idea that deserves to be out in the world?</p>
            <Link href="/contact" className="button">LET'S BUILD IT <span>↗</span></Link>
          </div>
        </Container>
      </section>
    </>
  );
}
