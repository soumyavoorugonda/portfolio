"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";
import { meta } from "@/lib/data";

const navLinks = [
  { label: "work", href: "/projects" },
  { label: "about", href: "/#about" },
  { label: "contact", href: `mailto:${meta.email}` },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-foreground/5 bg-background/90 backdrop-blur-sm">
      <nav className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="font-mono text-sm opacity-50 font-bold hover:opacity-100 transition-opacity"
        >
          {meta.name.toUpperCase()}
        </Link>

        <ul className="flex items-center gap-8">
          {navLinks.map(({ label, href }) => {
            const isActive = pathname === href;
            return (
              <li key={label}>
                <Link
                  href={href}
                  className={`font-mono text-xs tracking-widest uppercase transition-colors ${
                    isActive ? "opacity-100" : "opacity-40 hover:opacity-80"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}

          <li className="flex items-center">
            <ThemeToggle />
          </li>
        </ul>
      </nav>
    </header>
  );
}
