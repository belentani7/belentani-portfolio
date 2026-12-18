"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";

const navLinks = [
  { href: "/#about", label: "Sobre mí" },
  { href: "/#projects", label: "Proyectos" },
  { href: "/#skills", label: "Skills" },
  { href: "/#blog", label: "Blog" },
  { href: "/#contact", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => { if (media.matches) setOpen(false); };
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <>
      <nav
        aria-label="Navegación principal"
        onKeyDown={(event) => {
          if (open && event.key === "Escape") {
            setOpen(false);
            menuButton.current?.focus();
            event.preventDefault();
          }
        }}
        onBlur={(event) => {
          if (open && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "glass-strong shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-display font-bold text-xl group">
            <span className="text-gold group-hover:text-gold-light transition-colors">
              P
            </span>
            <span className="text-neutral-300 group-hover:text-white transition-colors">
              edro
            </span>
            <span className="text-gold">.</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-sm text-neutral-400 hover:text-gold transition-colors rounded-lg hover:bg-white/5"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="https://www.belentani.es"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm text-gold hover:text-gold-light transition-colors rounded-lg hover:bg-white/5"
            >
              Plataforma ↗
            </a>
            <a
              href="/#contact"
              className="ml-2 px-5 py-2 rounded-lg bg-gold/10 border border-gold/20 text-gold text-sm font-medium hover:bg-gold/20 transition-colors"
            >
              Hablemos
            </a>
          </div>

          <button
            ref={menuButton}
            type="button"
            className="md:hidden min-h-11 min-w-11 text-neutral-300 p-2 flex items-center justify-center"
            onClick={() => setOpen((value) => !value)}
            aria-label="Menú principal"
            aria-expanded={open}
            aria-controls="portfolio-mobile-nav"
          >
            <span aria-hidden="true" className="w-5 h-4 relative flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-current transition-all duration-300 ${
                  open ? "rotate-45 translate-y-[7px]" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 bg-current transition-all duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 bg-current transition-all duration-300 ${
                  open ? "-rotate-45 -translate-y-[7px]" : ""
                }`}
              />
            </span>
          </button>
        </div>
        <div id="portfolio-mobile-nav" className={`${open ? "block" : "hidden"} md:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-bg/95 px-6 py-5 backdrop-blur-xl`}>
          <div className="mx-auto max-w-6xl space-y-1">
            {navLinks.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-lg text-neutral-200 hover:bg-white/5 hover:text-gold">
                {item.label}
              </Link>
            ))}
            <a href="https://www.belentani.es" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-lg text-gold hover:bg-white/5">
              Plataforma ↗
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
