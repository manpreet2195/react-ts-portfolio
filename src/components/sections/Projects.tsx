import SectionTitle from "../ui/SectionTitle";
import ProjectCard from "../ui/ProjectCard";
import { projects } from "../../data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="mt-16">
      <SectionTitle subtitle="Projects" title="Featured Work" />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}