import { LocalizedPageHeader } from "@/components/ui/LocalizedPageHeader";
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
        <LocalizedPageHeader pageKey="projects" />
        <ProjectsList initialProjects={projects} />
      </div>
    </div>
  );
}
