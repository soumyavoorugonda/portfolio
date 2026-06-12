"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted ? theme === "dark" : true;

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
      className="relative flex items-center w-11 h-6 rounded-full border border-foreground/20 hover:border-foreground/40 transition-colors"
    >
      <span
        className={`absolute top-1 w-4 h-4 rounded-full bg-foreground transition-all duration-200 ease-in-out ${
          isDark ? "left-1" : "right-1"
        }`}
      />
    </button>
  );
}
