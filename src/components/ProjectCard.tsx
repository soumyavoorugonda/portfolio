import { Project } from "@/lib/data";
import Link from "next/link";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group border border-foreground/5 p-6 hover:border-foreground/10 transition-colors">
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="text-foreground font-medium leading-snug">{project.title}</h3>
        <span className="font-mono text-xs text-foreground/20 shrink-0 mt-0.5">
          {/* {project.year} */}
        </span>
      </div>

      <p className="text-sm text-foreground/70 leading-relaxed mb-4">
        {project.description}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs text-foreground/50 border border-foreground/5 px-2 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 ml-4">
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-foreground/30 hover:text-foreground/70 transition-colors"
            >
              repo ↗
            </a>
          )}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-foreground/30 hover:text-foreground/70 transition-colors"
            >
              live ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
