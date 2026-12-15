import Link from "next/link";

export default function About() {
  return (
    <section id="about" aria-labelledby="profile-title" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-6xl border-t border-neutral-700 pt-10 md:grid md:grid-cols-[1fr_1.2fr] md:gap-16">
        <h2 id="profile-title" className="mb-6 text-4xl font-semibold tracking-tight md:text-5xl">De Trust &amp; Safety a productos digitales</h2>
        <div className="max-w-2xl space-y-5 leading-relaxed text-neutral-300">
          <p>Soy Pedro Marcos Santos Belentani. Mi trayectoria en Trust &amp; Safety para el mercado brasileño y en atención al cliente informa cómo diseño interfaces y herramientas para personas con distintos niveles de acceso y experiencia digital.</p>
          <p>En mis proyectos independientes trabajo en desarrollo web, automatización con Python y experiencias creativas. Mi foco profesional incluye la evaluación de sistemas de IA y la interacción humano–IA.</p>
          <p className="text-sm text-neutral-400">Barcelona · Portugués, español, catalán e inglés</p>
          <Link className="inline-block text-amber-200 underline underline-offset-4" href="/cv">Ver currículum</Link>
        </div>
      </div>
    </section>
  );
}
