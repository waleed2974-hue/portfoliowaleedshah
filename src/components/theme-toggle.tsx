"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { currentTheme, setTheme, themeScript } from "@/lib/theme";

/** The dashboard is always light, and its script policy would refuse this. */
export function ThemeScript() {
  if (usePathname().startsWith("/admin")) return null;
  return <script dangerouslySetInnerHTML={{ __html: themeScript }} />;
}

export function ThemeToggle({ className }: { className?: string }) {
  useEffect(() => {
    // Arriving from the dashboard, the script above has not run.
    if (document.documentElement.dataset.theme) return;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("theme");
    } catch {}
    const dark = matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme =
      saved === "light" || saved === "dark" ? saved : dark ? "dark" : "light";
  }, []);

  return (
    <button
      type="button"
      onClick={() => setTheme(currentTheme() === "dark" ? "light" : "dark")}
      className={className}
    >
      <Moon aria-hidden="true" size={20} className="dark:hidden" />
      <Sun aria-hidden="true" size={20} className="hidden dark:block" />
      <span className="dark:hidden">Dark</span>
      <span className="hidden dark:inline">Light</span>
      <span className="sr-only"> mode</span>
    </button>
  );
}
