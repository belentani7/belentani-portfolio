import Link from "next/link";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Currículum · Pedro Marcos Santos Belentani",
  description: "Trayectoria en Trust & Safety, atención al cliente y proyectos web independientes.",
};

export default function CV() {
  return (
    <article className="resume-page mx-auto max-w-3xl px-6 pb-20 pt-28 text-neutral-200 print:bg-white print:py-0 print:text-black">
      <Link href="/#projects" className="mb-8 inline-block text-amber-200 underline print:hidden">Ver proyectos y evidencias</Link>
      <header className="mb-10 border-b border-neutral-600 pb-6">
        <h1 className="mb-3 text-4xl font-semibold">Pedro Marcos Santos Belentani</h1>
        <p className="text-lg">Trust &amp; Safety · Desarrollo web · Automatización</p>
        <p className="mt-2">Barcelona · <a className="underline" href="https://github.com/belentani7">GitHub: belentani7</a></p>
      </header>
      <section aria-labelledby="experience" className="mb-10 space-y-4">
        <h2 id="experience" className="text-2xl font-semibold">Experiencia profesional</h2>
        <h3 className="text-lg font-semibold">TELUS Digital · Trust &amp; Safety</h3>
        <p>Experiencia de revisión de contenido y aplicación de políticas para el mercado brasileño.</p>
        <h3 className="text-lg font-semibold">Concentrix · Atención al cliente</h3>
        <p>Atención y seguimiento de consultas e incidencias de clientes.</p>
      </section>
      <section aria-labelledby="independent" className="mb-10 space-y-4">
        <h2 id="independent" className="text-2xl font-semibold">Proyectos independientes</h2>
        <p>Desarrollo de herramientas educativas con interfaces accesibles, contenido guiado y persistencia local. Aplicación de React, TypeScript y Python a productos web y automatización.</p>
        <p>Creación de experiencias audiovisuales interactivas con WebGL y Web Audio.</p>
      </section>
      <section aria-labelledby="languages" className="space-y-4">
        <h2 id="languages" className="text-2xl font-semibold">Idiomas</h2>
        <p>Portugués brasileño nativo. Español y catalán fluidos. Inglés de trabajo.</p>
      </section>
    </article>
  );
}
