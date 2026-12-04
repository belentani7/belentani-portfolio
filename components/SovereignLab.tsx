"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  cifrarBriefingClienteAes256,
  decifrarBriefingClienteAes256,
  type EnvelopeMensagemSegura,
} from "@/lib/gdpr-aes256-vault";

type CodigoIdioma = "pt" | "es" | "en" | "ca";

interface PerfilExecutivoIdioma {
  rotulo: string;
  cargo: string;
  resumo: string;
  metricas: { valor: string; legenda: string }[];
  pilares: { titulo: string; detalhe: string }[];
}

const PERFIS_EXECUTIVOS: Record<CodigoIdioma, PerfilExecutivoIdioma> = {
  pt: {
    rotulo: "Português (Canônico)",
    cargo: "Principal AI Systems Engineer · Especialista Trust & Safety · Creative Technologist",
    resumo:
      "Pedro Marcos Santos Belentani é Engenheiro Principal de Sistemas de IA, Arquiteto de Trust & Safety e Tecnólogo Criativo (São Paulo ↔ Barcelona). Acumula 7 anos na Telus Digital (2018–2025, >95% de precisão analítica em escala global) e 2 anos na Concentrix/Grupo Inditex (2016–2018), liderando em 2026 engenharia de produto independente na NOIACORE: sistemas multi-agente MCP, privacidade RGPD (AES-256-GCM), motores 3D WebGL UHD 620 e produção sonora 432 Hz (2938680 Records DK).",
    metricas: [
      { valor: "7 Anos", legenda: "Trust & Safety (Telus 2018–2025)" },
      { valor: ">95%", legenda: "Precisão em Detecção Adversarial" },
      { valor: "23 Repos", legenda: "Ecossistema Canônico em Produção" },
      { valor: "AES-256", legenda: "Cofre Web Crypto RGPD Zero-Server" },
    ],
    pilares: [
      {
        titulo: "Orquestração Multi-Agente & MCP",
        detalhe: "Roteamento determinístico entre Gemini, DeepSeek, Groq e OpenRouter com auditoria PVC-U automatizada.",
      },
      {
        titulo: "Trust & Safety & AI Red-Teaming",
        detalhe: "Avaliação adversarial de LLMs, mitigação de prompt injection, integridade de plataformas e governança RGPD.",
      },
      {
        titulo: "WebGL UHD 620 & Áudio 432 Hz",
        detalhe: "Motores Three.js/GLSL offline-first otimizados para GPUs integradas e pipeline vocal 40 kHz / -14 LUFS.",
      },
    ],
  },
  es: {
    rotulo: "Español",
    cargo: "Ingeniero Principal de Sistemas IA · Especialista Trust & Safety · Tecnólogo Creativo",
    resumo:
      "Pedro Marcos Santos Belentani es Ingeniero Principal de Sistemas de IA, Arquitecto de Trust & Safety y Tecnólogo Creativo (São Paulo ↔ Barcelona). Suma 7 años en Telus Digital (2018–2025, >95% de precisión analítica global) y 2 años en Concentrix/Grupo Inditex (2016–2018), liderando en 2026 ingeniería de producto independiente en NOIACORE: orquestación multi-agente MCP, bóvedas RGPD AES-256-GCM, motores 3D WebGL UHD 620 y producción sonora 432 Hz (2938680 Records DK).",
    metricas: [
      { valor: "7 Años", legenda: "Trust & Safety (Telus 2018–2025)" },
      { valor: ">95%", legenda: "Precisión en Detección de Amenazas" },
      { valor: "-40%", legenda: "Reducción de Latencia en Workflows" },
      { valor: "4 Idiomas", legenda: "PT · ES · EN · CA Operativos" },
    ],
    pilares: [
      {
        titulo: "Arquitectura NOIACORE & Servidores MCP",
        detalhe: "Sistemas multi-archivo listos para producción en TypeScript estricto, Python 3.12+ y Java 21 Spring Boot.",
      },
      {
        titulo: "Seguridad Cognitiva & Evaluación IA",
        detalhe: "Modelado de amenazas, detección de abuso coordinado, evaluación RLHF/red-teaming y privacidad desde el diseño.",
      },
      {
        titulo: "Ingeniería Espacial WebGL & Sonido",
        detalhe: " Texturas procedurales RedFormat (-75% VRAM), PMREM offline y síntesis armónica bajo 2938680 Records DK.",
      },
    ],
  },
  en: {
    rotulo: "English",
    cargo: "Principal AI Systems Engineer · Trust & Safety Specialist · Creative Technologist",
    resumo:
      "Pedro Marcos Santos Belentani is a Principal AI Systems Engineer, Trust & Safety Architect and Creative Technologist (São Paulo ↔ Barcelona). Backed by 7 years at Telus Digital (2018–2025, >95% global analytical precision) and 2 years at Concentrix/Inditex Group (2016–2018), he leads independent product engineering at NOIACORE in 2026: multi-agent MCP architectures, GDPR-native AES-256-GCM vaults, hardware-governed 3D WebGL, and 432 Hz spatial audio (2938680 Records DK).",
    metricas: [
      { valor: "7 Yrs", legenda: "Trust & Safety (Telus 2018–2025)" },
      { valor: ">95%", legenda: "Adversarial Policy Precision" },
      { valor: "-75%", legenda: "WebGL Procedural VRAM Footprint" },
      { valor: "Zero-CDN", legenda: "Offline-First Deterministic Builds" },
    ],
    pilares: [
      {
        titulo: "Multi-Agent Systems & MCP Infrastructure",
        detalhe: "Production gateways unifying Vertex AI / Gemini, DeepSeek, and OpenRouter with strict runtime verification.",
      },
      {
        titulo: "LLM Safety, Red-Teaming & GDPR Vaults",
        detalhe: "Adversarial evaluation, prompt-injection defense, and client-side Web Crypto AES-256-GCM (PBKDF2 210k iterations).",
      },
      {
        titulo: "Real-Time 3D WebGL & Vocal DSP",
        detalhe: "Three.js/GLSL engines tuned for integrated GPUs (Intel UHD 620) paired with 40 kHz / -14 LUFS vocal pipelines.",
      },
    ],
  },
  ca: {
    rotulo: "Català",
    cargo: "Enginyer Principal de Sistemes d'IA · Especialista Trust & Safety · Tecnòleg Creatiu",
    resumo:
      "Des de Barcelona (nascut a São Paulo): més de 8 anys d'anàlisi de patrons complexos i 6 anys en Trust & Safety global (>95% de precisió), consolidats el 2026 en enginyeria de producte independent amb orquestració multi-agent NOIACORE, privacitat RGPD (AES-256-GCM) i experiències immersives 3D WebGL.",
    metricas: [
      { valor: "BCN ↔ SP", legenda: "Base Operativa a Barcelona" },
      { valor: ">95%", legenda: "Precisió Analítica Verificada" },
      { valor: "RGPD", legenda: "Art. 5, 17, 20 i 32 Natius" },
      { valor: "432 Hz", legenda: "Enginyeria Sonora -14 LUFS" },
    ],
    pilares: [
      {
        titulo: "Enginyeria de Producte Autònoma",
        detalhe: "Desenvolupament complet full-stack (Next.js, TypeScript, Python, Java 21) amb verificació contínua PVC-U.",
      },
      {
        titulo: "Seguretat, Confiança i Dades Obertes",
        detalhe: "Protecció criptogràfica al navegador sense servidors intermediaris ni telemetria invasiva.",
      },
      {
        titulo: "Direcció Tecnològica i Artística",
        detalhe: "Universos interactius JUDAS i OMEGA amb rendiment sostingut en maquinari integrat.",
      },
    ],
  },
};

export default function SovereignLab() {
  const [idioma, setIdioma] = useState<CodigoIdioma>("pt");
  const [briefingTexto, setBriefingTexto] = useState(
    '{"cliente":"Conselho Executivo","escopo":"Auditoria AI Systems + Trust & Safety","ano":2026}'
  );
  const [fraseChave, setFraseChave] = useState("Belentani-Sovereign-2026!");
  const [envelope, setEnvelope] = useState<EnvelopeMensagemSegura | null>(null);
  const [textoDecifrado, setTextoDecifrado] = useState<string>("");
  const [estadoVault, setEstadoVault] = useState<string>("");
  const [processando, setProcessando] = useState<boolean>(false);

  const perfil = PERFIS_EXECUTIVOS[idioma];

  async function executarCifragemReal() {
    setProcessando(true);
    setEstadoVault("");
    setTextoDecifrado("");
    try {
      const resultado = await cifrarBriefingClienteAes256(briefingTexto, fraseChave, 210_000);
      setEnvelope(resultado);
      setEstadoVault("Briefing cifrado localmente via Web Crypto AES-256-GCM (210.000 iterações PBKDF2-SHA-256).");
    } catch (erro) {
      setEstadoVault(erro instanceof Error ? erro.message : "Erro criptográfico inesperado.");
    } finally {
      setProcessando(false);
    }
  }

  async function executarDecifragemReal() {
    if (!envelope) return;
    setProcessando(true);
    try {
      const claro = await decifrarBriefingClienteAes256(envelope, fraseChave);
      setTextoDecifrado(claro);
      setEstadoVault("Integridade GCM de 128 bits verificada com sucesso: zero adulteração.");
    } catch {
      setTextoDecifrado("");
      setEstadoVault("Falha de autenticação GCM: frase-chave incorreta ou envelope adulterado.");
    } finally {
      setProcessando(false);
    }
  }

  return (
    <section id="sovereign-lab" className="py-28 px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-gold/30 to-transparent" />

      <div className="max-w-6xl mx-auto space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3 font-display">
              Posicionamento Global &amp; Laboratório Criptográfico
            </p>
            <h2 className="text-3xl md:text-5xl font-bold">
              Síntese Executiva <span className="text-gradient-gold">2026</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Seletor de idioma executivo"
            className="inline-flex flex-wrap gap-2 p-1.5 rounded-xl glass self-start"
          >
            {(Object.keys(PERFIS_EXECUTIVOS) as CodigoIdioma[]).map((cod) => (
              <button
                key={cod}
                type="button"
                role="tab"
                aria-selected={idioma === cod}
                onClick={() => setIdioma(cod)}
                className={`px-3.5 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all ${
                  idioma === cod
                    ? "bg-gold text-black font-bold shadow"
                    : "text-neutral-300 hover:text-gold"
                }`}
              >
                {cod.toUpperCase()} · {PERFIS_EXECUTIVOS[cod].rotulo.split(" ")[0]}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="glass rounded-2xl p-8 md:p-10 space-y-8 border border-gold/15">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-gold mb-2">
              {perfil.rotulo}
            </p>
            <h3 className="text-xl md:text-2xl font-display font-bold text-neutral-100 mb-4">
              {perfil.cargo}
            </h3>
            <p className="text-neutral-300 leading-relaxed text-sm md:text-base">
              {perfil.resumo}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {perfil.metricas.map((m) => (
              <div
                key={m.legenda}
                className="rounded-xl bg-surface-light/70 border border-white/5 p-4 text-center"
              >
                <div className="text-2xl font-display font-bold text-gold">{m.valor}</div>
                <div className="text-xs text-neutral-400 mt-1">{m.legenda}</div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {perfil.pilares.map((p) => (
              <div
                key={p.titulo}
                className="rounded-xl bg-surface-light/40 border border-white/5 p-5"
              >
                <h4 className="font-display font-semibold text-neutral-200 text-sm mb-2">
                  {p.titulo}
                </h4>
                <p className="text-xs text-neutral-400 leading-relaxed">{p.detalhe}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Live Web Crypto AES-256-GCM Interactive Demo */}
        <div className="glass rounded-2xl p-8 md:p-10 border border-emerald-500/20 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                RGPD Art. 25 &amp; 32 · Web Crypto API Real-Time
              </span>
              <h3 className="text-xl md:text-2xl font-display font-bold text-neutral-100 mt-1">
                Cofre Soberano de Briefing (AES-256-GCM)
              </h3>
            </div>
            <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
              PBKDF2-SHA-256 · 210.000 iterações · Zero Rede
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="vault-briefing-input"
                  className="block text-xs font-mono uppercase text-neutral-400 mb-2"
                >
                  Payload do Briefing (JSON / Texto Confidencial)
                </label>
                <textarea
                  id="vault-briefing-input"
                  rows={4}
                  value={briefingTexto}
                  onChange={(e) => setBriefingTexto(e.target.value)}
                  className="w-full rounded-xl bg-black/50 border border-white/10 p-3 text-xs font-mono text-neutral-200 focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label
                  htmlFor="vault-passphrase-input"
                  className="block text-xs font-mono uppercase text-neutral-400 mb-2"
                >
                  Frase-Chave Efêmera (mín. 8 caracteres)
                </label>
                <input
                  id="vault-passphrase-input"
                  type="text"
                  value={fraseChave}
                  onChange={(e) => setFraseChave(e.target.value)}
                  className="w-full rounded-xl bg-black/50 border border-white/10 p-3 text-xs font-mono text-neutral-200 focus:outline-none focus:border-gold"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled={processando}
                  onClick={() => void executarCifragemReal()}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-gold to-gold-light text-black font-semibold text-xs uppercase tracking-wider hover:opacity-90 disabled:opacity-50"
                >
                  {processando ? "Processando..." : "Cifrar AES-256-GCM"}
                </button>
                <button
                  type="button"
                  disabled={!envelope || processando}
                  onClick={() => void executarDecifragemReal()}
                  className="px-5 py-2.5 rounded-xl glass border border-white/15 text-neutral-200 font-semibold text-xs uppercase tracking-wider hover:border-gold/40 disabled:opacity-40"
                >
                  Verificar &amp; Decifrar
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-mono uppercase text-neutral-400">
                Envelope Criptográfico Autenticado
              </p>
              <pre className="rounded-xl bg-black/60 border border-white/10 p-4 text-[11px] font-mono text-emerald-300 overflow-x-auto min-h-[150px] whitespace-pre-wrap break-all">
                {envelope
                  ? JSON.stringify(envelope, null, 2)
                  : "// Clique em «Cifrar AES-256-GCM» para derivar uma chave PBKDF2-SHA-256 real no navegador e gerar o envelope autenticado."}
              </pre>
              {estadoVault && (
                <p className="text-xs font-mono text-gold" role="status">
                  {estadoVault}
                </p>
              )}
              {textoDecifrado && (
                <div className="rounded-xl bg-emerald-950/30 border border-emerald-500/30 p-3 text-xs font-mono text-emerald-200 break-all">
                  <strong>Decifrado verificado:</strong> {textoDecifrado}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
