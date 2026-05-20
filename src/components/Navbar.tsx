"use client";
import { useState, useEffect } from "react";
import { personal } from "@/data/resume";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0a192f]/95 backdrop-blur shadow-lg shadow-black/20" : "bg-transparent"
      }`}
    >
      <nav className="max-w-5xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#hero" className="text-[#64ffda] font-mono text-sm font-semibold tracking-widest hover:opacity-80 transition">
          {personal.name.split(" ")[0][0]}{personal.name.split(" ")[1][0]}
          <span className="text-[#ccd6f6]">S</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-[#8892b0] hover:text-[#64ffda] transition font-mono"
              >
                <span className="text-[#64ffda] mr-1">0{i + 1}.</span>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/resume.pdf"
              target="_blank"
              className="border border-[#64ffda] text-[#64ffda] text-sm font-mono px-4 py-2 rounded hover:bg-[#64ffda]/10 transition"
            >
              Resume
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#64ffda] p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className={`w-5 h-0.5 bg-current transition-all ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
          <div className={`w-5 h-0.5 bg-current my-1 transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <div className={`w-5 h-0.5 bg-current transition-all ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#112240] border-t border-[#1d3461] px-8 py-6 flex flex-col gap-4">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-[#8892b0] hover:text-[#64ffda] font-mono text-sm transition"
            >
              <span className="text-[#64ffda] mr-2">0{i + 1}.</span>
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
