"use client";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

const LINKS = [["home","Home"],["services","Services"],["tests","All Tests"],["packages","Packages"],["about","About"],["reviews","Reviews"],["faq","FAQ"],["contact","Contact"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="wrap nav">
        <a href="#home" className="logo"><b>MM</b> Diagnostic Center</a>
        <ThemeToggle />
        <input type="checkbox" id="menu" checked={open} onChange={(e) => setOpen(e.target.checked)} />
        <label htmlFor="menu" className="burger" aria-label="Menu">☰</label>
        <nav>
          {LINKS.map(([id, name]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{name}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
