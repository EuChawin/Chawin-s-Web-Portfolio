import { Reveal } from "@/components/ui/Reveal";
import { getPublishedProjects } from "@/lib/supabase/queries";
import { ProjectsList } from "./_components/ProjectsList";

export const metadata = {
  title: "Projects",
  description: "A collection of things I've built — from robotics systems to web applications.",
};

export const revalidate = 3600; // ISR revalidate every hour

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <div className="section-padding">
      <div className="container-main">
        <Reveal><p className="section-label mb-3">Work</p></Reveal>
        <Reveal delay={0.1}>
          <h1 className="font-serif text-display leading-none mb-6" style={{ color: "var(--text-primary)" }}>Projects.</h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-body-lg mb-3 max-w-2xl" style={{ color: "var(--text-secondary)" }}>
            A collection of software, AI, and engineering projects—ranging from prototypes and academic lab work to competition entries and program capstones.
          </p>
          <p className="text-caption mb-12" style={{ color: "var(--text-tertiary)" }}>
            Every project is labeled honestly by its real origin. Personal and competition builds are never presented as paid client engagements.
          </p>
        </Reveal>

        <ProjectsList initialProjects={projects} />
      </div>
    </div>
  );
}
