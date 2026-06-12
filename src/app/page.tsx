import Link from "next/link";
import { Mail } from "lucide-react";
import { meta, links, skills, projects, experience } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  const highlightedProjects = projects.filter((p) => p.highlight);

  return (
    <div className="max-w-5xl mx-auto px-6">

      {/* ── Hero ── */}
      <section className="min-h-[80vh] flex flex-col justify-center py-24">
        <p className="font-mono text-xs text-foreground/50 tracking-widest uppercase mb-6">
          {meta.location}
        </p>
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05] mb-8">
          Still <span className="text-rust">figuring things</span> out <br />
          <span className="text-foreground/30">but I ship working software.</span>
        </h1>
        <p className="text-foreground/50 text-lg max-w-xl leading-relaxed mb-10">
          {meta.bio.split("how things actually work").flatMap((part, i, arr) =>
            i < arr.length - 1
              ? [part, <span key={i} className="text-rust">how things actually work</span>]
              : [part]
          )}
        </p>
        <div className="flex items-center gap-6">
          <Link
            href="/projects"
            className="font-mono text-sm text-foreground border border-foreground/20 px-5 py-2.5 hover:bg-foreground hover:text-background transition-colors"
          >
            View work →
          </Link>
          {/* <a
            href={meta.resumeUrl}
            className="font-mono text-sm text-foreground/40 hover:text-foreground transition-colors"
          >
            Resume ↗
          </a> */}
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="border-t border-foreground/10" />

      {/* ── Selected Projects ── */}
      <section className="py-24">
        <div className="flex items-baseline justify-between mb-12">
          <h2 className="text-2xl md:text-3xl font-bungee font-semibold tracking-tight text-foreground/70 mb-8">
            BUILDS
          </h2>
          <Link
            href="/projects"
            className="font-mono text-xs text-foreground/70 hover:text-foreground/70 transition-colors"
          >
            All projects →
          </Link>
        </div>
        <div className="grid gap-px bg-foreground/5">
          {highlightedProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="border-t border-foreground/10" />

      {/* ── About ── */}
      <section id="about" className="py-24 grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-2xl md:text-3xl font-bungee font-semibold tracking-tight text-foreground/70 mb-8">
            ME
          </h2>
          <p className="text-foreground/80 leading-relaxed mb-4">
            {meta.bio.split("backend engineer").flatMap((part, i, arr) =>
              i < arr.length - 1
                ? [part, <span key={i} className="text-rust">backend engineer</span>]
                : [part]
            )}
          </p>
          <p className="text-foreground/40 leading-relaxed text-sm">
            Currently open to full-time roles.
          </p>
        </div>

        <div>
          <h2 className="text-2xl md:text-3xl font-bungee font-semibold tracking-tight text-foreground/70 mb-8">
            WHAT I USE
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="font-mono text-xs text-foreground/80 border border-foreground/5 px-2 py-1"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="border-t border-foreground/10" />

      {/* ── Experience ── */}
      <section className="py-24">
        <h2 className="text-2xl md:text-3xl font-bungee font-semibold tracking-tight text-foreground/70 mb-12">
          WHERE I'VE BEEN
        </h2>
        <div className="space-y-10">
          {experience.map((job) => (
            <div key={job.company} className="grid md:grid-cols-[200px_1fr] gap-4">
              <div>
                <p className="text-lg text-foreground font-medium">{job.company}</p>
                <p className="font-mono text-xs text-foreground/70 mt-1">{job.period}</p>
              </div>
              <div>
                <p className="text-lg text-foreground/80 mb-1">{job.role}</p>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  {job.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

           {/* ── Divider ── */}
      <div className="border-t border-foreground/10" />

      {/* ── Motto ── */}
      <section className="py-24">
        <blockquote className="text-3xl md:text-4xl font-bungee leading-tight text-foreground/80 max-w-3xl">
          <span className="text-rust">"</span>
          Curious first. Everything else{" "}
          <span className="text-rust">follows.</span>
          <span className="text-rust">"</span>
        </blockquote>
      </section>

      {/* ── Divider ── */}
      <div className="border-t border-foreground/10" />

      {/* ── Contact ── */}
      <section className="py-24">
        <h2 className="text-2xl  md:text-3xl font-bungee font-semibold tracking-tight text-foreground/70 mb-12">
          Find Me
        </h2>
        <div className="flex flex-col gap-6">

          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-fit items-center gap-4 text-foreground/50 hover:text-foreground transition-colors"
          >
            <span className="w-10 h-10 flex items-center justify-center border border-foreground/20 text-foreground/40 rounded-full shrink-0 group-hover:text-rust group-hover:border-rust transition-colors">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </span>
            <div>
              <p className="text-sm font-medium text-foreground">GitHub</p>
              <p className="font-mono text-xs text-foreground/40">{links.github.replace("https://", "")}</p>
            </div>
          </a>

          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-fit items-center gap-4 text-foreground/50 hover:text-foreground transition-colors"
          >
            <span className="w-10 h-10 flex items-center justify-center border border-foreground/20 text-foreground/40 rounded-full shrink-0 group-hover:text-rust group-hover:border-rust transition-colors">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </span>
            <div>
              <p className="text-sm font-medium text-foreground">LinkedIn</p>
              <p className="font-mono text-xs text-foreground/30">{links.linkedin.replace("https://", "")}</p>
            </div>
          </a>

          <a
            href={`mailto:${meta.email}`}
            className="group flex w-fit items-center gap-4 text-foreground/50 hover:text-foreground transition-colors"
          >
            <span className="w-10 h-10 flex items-center justify-center border border-foreground/20 text-foreground/40 rounded-full shrink-0 group-hover:text-rust group-hover:border-rust transition-colors">
              <Mail className="w-5 h-5" />
            </span>
            <div>
              <p className="text-sm font-medium text-foreground">Email</p>
              <p className="font-mono text-xs text-foreground/30">{meta.email}</p>
            </div>
          </a>

        </div>
      </section>

    </div>
  );
}
