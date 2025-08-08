'use client';
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const current = theme === "system" ? systemTheme : theme;
  return (
    <button
      aria-label="toggle theme"
      onClick={() => setTheme(current === "dark" ? "light" : "dark")}
      className="rounded-xl border px-3 py-2 text-sm hover:shadow-card transition"
    >
      {mounted && current === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
