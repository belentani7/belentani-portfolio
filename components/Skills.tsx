export default function Skills() {
  const areas = [
    ["Desarrollo web", "React, Next.js y TypeScript. Interfaces accesibles, contenido multilingüe y pruebas de navegador."],
    ["Automatización", "Python, PowerShell y GitHub. Scripts para preparar datos, comprobar builds y verificar publicaciones."],
    ["Trust & Safety", "Revisión de contenido y aplicación de políticas para el mercado brasileño."],
    ["Tecnología creativa", "WebGL y Web Audio para experiencias visuales y prototipos musicales."],
  ];
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 id="skills-title" className="mb-8 text-4xl font-semibold">Capacidades</h2>
        <dl className="divide-y divide-neutral-700 border-y border-neutral-700">
          {areas.map(([title, detail]) => (
            <div key={title} className="grid gap-2 py-5 md:grid-cols-[1fr_2fr]">
              <dt className="font-semibold">{title}</dt><dd className="text-neutral-300">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
