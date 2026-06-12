import { meta, links } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-32">
      <div className="max-w-5xl mx-auto px-6 py-10 flex items-center justify-between">
        <span className="font-mono text-xs text-white/20">
          © {new Date().getFullYear()} {meta.name}
        </span>
        <div className="flex items-center gap-6">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-white/30 hover:text-white/70 transition-colors"
          >
            GitHub
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-white/30 hover:text-white/70 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${meta.email}`}
            className="font-mono text-xs text-white/30 hover:text-white/70 transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
