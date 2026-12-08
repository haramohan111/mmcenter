"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  function apply(value: boolean) {
    setDark(value);
    document.documentElement.dataset.theme = value ? "dark" : "light";
  }

  // restore the visitor's last choice
  useEffect(() => {
    try { if (localStorage.getItem("mm-theme") === "dark") apply(true); } catch {}
  }, []);

  function toggle() {
    apply(!dark);
    try { localStorage.setItem("mm-theme", dark ? "light" : "dark"); } catch {}
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-pressed={dark} aria-label="Dark theme" title={dark ? "Switch to light theme" : "Switch to dark theme"}>
      {dark ? "☀️" : "🌙"}
    </button>
  );
}
