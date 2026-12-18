import HeroSection from "@/components/HeroSection";
import HomeShowcase, { type ShowcaseProject } from "@/components/HomeShowcase";
import { api } from "@/lib/api";
import { designProjects } from "./work/projects";

async function getContent() {
  try {
    const [home, settings] = await Promise.all([
      api<{ projects: ShowcaseProject[] }>("/public/home"),
      api<Record<string, string>>("/public/settings"),
    ]);
    const labels = (settings.heroArtLabels || "")
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 2);
    return {
      projects: home.projects?.length ? home.projects : designProjects,
      heroArtLabels: labels.length
        ? labels
        : ["DIGITAL EXPERIENCES", "DESIGN + TECHNOLOGY"],
    };
  } catch {
    return {
      projects: designProjects,
      heroArtLabels: ["DIGITAL EXPERIENCES", "DESIGN + TECHNOLOGY"],
    };
  }
}

export default async function Home() {
  const { projects, heroArtLabels } = await getContent();
  const preferred = projects
    .filter((project) =>
      ["morrow-market", "atlas-flow"].includes(project.slug || project.id)
    )
    .slice(0, 2);
  const featuredProjects = [
    ...preferred,
    ...projects.filter((project) => !preferred.includes(project)),
  ].slice(0, 2);
  const moreProjects = projects
    .filter((project) => !featuredProjects.includes(project))
    .slice(0, 3);

  return (
    <>
      <HeroSection labels={heroArtLabels} />
      <HomeShowcase
        featuredProjects={featuredProjects}
        moreProjects={moreProjects}
      />
    </>
  );
}
