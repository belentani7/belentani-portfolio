"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Sistemas IA & Engenharia Full-Stack",
    icon: "💻",
    skills: [
      { name: "Next.js 15/16 · React 19 · TypeScript Strict", level: 94 },
      { name: "Orquestração Multi-Agente (NOIACORE / MCP)", level: 95 },
      { name: "Python 3.12+ (FastAPI / DSP / Automação)", level: 88 },
      { name: "Java 21 · Spring Boot 3 · APIs Resilientes", level: 84 },
      { name: "Web Crypto AES-256-GCM & Arquitetura RGPD", level: 92 },
    ],
  },
  {
    title: "Trust & Safety & Segurança IA",
    icon: "🛡️",
    skills: [
      { name: "Trust & Safety Operations (6+ anos escala global)", level: 97 },
      { name: "Threat Intelligence & Padrões Adversariais", level: 94 },
      { name: "LLM Evaluation, RLHF & AI Red-Teaming", level: 92 },
      { name: "Governança RGPD / Privacidade por Design", level: 90 },
      { name: "Auditoria Automatizada (PVC-U / Gitleaks)", level: 91 },
    ],
  },
  {
    title: "Cognición & Comunicación",
    icon: "🧠",
    skills: [
      { name: "Metacognición", level: 98 },
      { name: "Teoría de la Mente", level: 95 },
      { name: "Análisis de Patrones", level: 95 },
      { name: "Comunicación Estratégica", level: 90 },
      { name: "Escritura Analítica", level: 90 },
    ],
  },
  {
    title: "WebGL 3D & Engenharia Sonora",
    icon: "🎨",
    skills: [
      { name: "Three.js · React Three Fiber · GLSL Shaders", level: 92 },
      { name: "Otimização GPU Integrada (Intel UHD 620)", level: 93 },
      { name: "Produção Vocal 432 Hz / -14 LUFS (2938680 DK)", level: 90 },
      { name: "Design Systems Acessíveis (WCAG 2.2 AA)", level: 89 },
      { name: "Git / CI Hygiene / Vercel & GCP Vertex AI", level: 90 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-gold/30 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4 font-display">
            Capacidades
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            <span className="text-gradient-gold">Skills</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              className="glass rounded-2xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{cat.icon}</span>
                <h3 className="font-display font-bold text-lg text-neutral-200">
                  {cat.title}
                </h3>
              </div>

              <div className="space-y-4">
                {cat.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-neutral-300">
                        {skill.name}
                      </span>
                      <span className="text-xs text-gold font-mono">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-surface-light rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          delay: ci * 0.1 + si * 0.05,
                          ease: "easeOut",
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-gold to-gold-light"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
