import { projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectsPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-24">
      <div className="mb-16">
        <h1 className="text-xs font-mono tracking-widest uppercase text-foreground/30 mb-4">
          Work
        </h1>
        <p className="text-3xl font-semibold text-foreground/80">
          Things I've built.
        </p>
      </div>

      <div className="grid gap-px bg-foreground/5">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
