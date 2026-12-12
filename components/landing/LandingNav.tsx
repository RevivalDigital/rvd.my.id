"use client";

import { useState } from "react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Project", href: "#projects" },
  { label: "About", href: "#about" },
];

export default function LandingNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 sm:py-5 lg:px-8"
      >
        <a href="/" className="flex items-center gap-2.5">
          <span className="glow-accent flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
            <span className="text-base font-bold text-black">R</span>
          </span>
          <span className="text-xl font-bold tracking-tight">
            Revival<span className="text-accent">Digital</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 text-sm font-medium text-[var(--text-secondary)] md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-accent">
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-full border border-[var(--border)] bg-white/5 px-5 py-2 text-sm font-semibold transition-all hover:border-[var(--accent-border)] hover:bg-white/10 md:inline-flex"
        >
          Hubungi Kami
        </a>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-white/5 transition-colors hover:bg-white/10 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="relative block h-5 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 top-1 h-0.5 w-5 rounded-full bg-[var(--text-primary)] transition-all duration-200 ${
                menuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-2.5 h-0.5 w-5 rounded-full bg-[var(--text-primary)] transition-all duration-200 ${
                menuOpen ? "scale-x-0 opacity-0" : ""
              }`}
            />
            <span
              className={`absolute bottom-1 left-0 h-0.5 w-5 rounded-full bg-[var(--text-primary)] transition-all duration-200 ${
                menuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="animate-slide-in mx-4 mb-4 flex flex-col gap-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm text-[var(--text-secondary)] transition-colors hover:bg-white/5 hover:text-accent"
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 rounded-xl bg-accent px-4 py-2.5 text-center text-sm font-semibold text-black transition-opacity hover:opacity-90"
            onClick={closeMenu}
          >
            Hubungi Kami
          </a>
        </div>
      )}
    </header>
  );
}
