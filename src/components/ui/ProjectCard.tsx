import type { Project } from "../../types";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-lg transition hover:-translate-y-1">
      <h3 className="text-2xl font-semibold">{project.title}</h3>
      <p className="mt-4 leading-7 text-slate-300">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-3">
        {project.tech.map((item) => (
          <span
            key={item}
            className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-cyan-200"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}