"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const WORDS = [
  "Engenharia de Produto Independente",
  "Orquestração Multi-Agente & Sistemas IA",
  "Arquitetura Trust & Safety & AES-256",
  "Experiências 3D WebGL & Produção Vocal",
];

function createParticles() {
  let seed = 2027;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return Array.from({ length: 32 }, (_, id) => ({
    id, x: random() * 100, y: random() * 100,
    size: random() * 3 + 1, delay: random() * 5, duration: random() * 10 + 10,
  }));
}
const PARTICLES = createParticles();

function Particles() {
  const reduced = useReducedMotion();
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-gold/20"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={reduced ? { opacity: 0.3 } : { y: [0, -30, 0], opacity: [0.1, 0.6, 0.1] }}
          transition={reduced ? { duration: 0 } : { duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function TypeWriter() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(WORDS[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const current = WORDS[index];
    const full = !isDeleting && text === current;
    const empty = isDeleting && text === "";
    const timeout = setTimeout(() => {
      if (full) setIsDeleting(true);
      else if (empty) {
        setIsDeleting(false);
        setIndex((previous) => (previous + 1) % WORDS.length);
      } else {
        setText(current.slice(0, text.length + (isDeleting ? -1 : 1)));
      }
    }, full ? 2000 : empty ? 200 : isDeleting ? 50 : 100);
    return () => clearTimeout(timeout);
  }, [text, isDeleting, index, reduced]);

  return (
    <>
      <span className="sr-only" lang="pt-BR">{WORDS.join(". ")}</span>
      <span aria-hidden="true" lang="pt-BR" className="text-gradient-gold">
        {reduced ? WORDS[0] : text}
        {!reduced && <span className="animate-pulse">|</span>}
      </span>
    </>
  );
}

export default function Hero() {
  return (
    <section className="min-h-svh flex items-center justify-center px-4 pb-24 pt-28 sm:px-6 relative overflow-hidden noise-overlay">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(202,138,4,0.08)_0%,transparent_70%)]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gold/3 rounded-full blur-3xl" />
      <Particles />

      <div className="w-full min-w-0 max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="inline-flex max-w-full items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-neutral-400 tracking-wider uppercase">
              Engenharia de Produto Independente · 2026 · RGPD &amp; AES-256
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gold text-sm tracking-[0.4em] uppercase mb-6 font-display"
          >
            Independent Product Engineering · AI Systems · Trust &amp; Safety · 3D WebGL
          </motion.p>

          <h1 className="break-words text-[clamp(2.75rem,10vw,8rem)] font-bold mb-6 font-display leading-[0.95] tracking-tight">
            <span className="block text-neutral-200">Pedro</span>
            <span className="block text-gradient-gold gradient-animated">
              Belentani
            </span>
          </h1>

          <div className="min-h-[3.5em] text-lg sm:text-xl md:text-2xl text-neutral-400 mb-4 break-words">
            <TypeWriter />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-base md:text-lg text-neutral-500 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Engenheiro de Produto Independente (2026). Construo sistemas de IA em produção,
            arquiteturas de segurança e privacidade RGPD (AES-256-GCM) e ecossistemas imersivos WebGL.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <a
              href="#projects"
              className="group px-8 py-4 rounded-xl bg-gradient-to-r from-gold to-gold-light text-black font-semibold text-sm hover:shadow-lg hover:shadow-gold/20 transition-all duration-300 flex items-center gap-2"
            >
              Ver proyectos
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href="#contact"
              className="px-8 py-4 rounded-xl glass text-neutral-300 font-semibold text-sm hover:text-gold hover:border-gold/30 transition-all duration-300"
            >
              Hablemos
            </a>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="mt-16 grid grid-cols-3 gap-3 sm:gap-8 max-w-md mx-auto"
          >
            {[
              { value: "7 Anos", label: "Trust & Safety Global" },
              { value: "23+", label: "Sistemas em Produção" },
              { value: "4", label: "Idiomas (PT/ES/EN/CA)" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-gold font-display break-words">
                  {stat.value}
                </div>
                <div className="text-xs text-neutral-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-neutral-600 flex justify-center pt-2"
        >
          <div className="w-1 h-2 rounded-full bg-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
