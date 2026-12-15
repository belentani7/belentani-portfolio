"use client";

import { useState } from "react";

const projects = [
  { title: "Aprende Brasil", area: "Educación", description: "Plataforma de alfabetización con práctica guiada en portugués brasileño. El progreso se guarda en el navegador.", href: "https://github.com/belentani7/aprende-brasil", action: "Ver código" },
  { title: "Catamaran Costa Brava", area: "Web", description: "Web turística multilingüe. El flujo conecta experiencias, embarque y consultas, con una página por idioma.", href: "https://catamaran-costa-brava.vercel.app/es/", action: "Abrir web" },
  { title: "BlueSails Costa Brava", area: "Web", description: "Interfaz de consulta náutica con configurador de salida y resumen para solicitar disponibilidad al operador.", href: "https://github.com/belentani7/bluesail-costa-brava", action: "Ver código" },
  { title: "Universo BELENTANI", area: "Creación", description: "Proyecto artístico que conecta composición musical, narrativa y experiencias visuales interactivas.", href: "https://www.belentani.es/", action: "Explorar el universo" },
] as const;

const filters = ["Todos", "Educación", "Web", "Creación"] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Todos");
  const visible = projects.filter((project) => filter === "Todos" || project.area === filter);
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 id="projects-title" className="mb-4 text-4xl font-bold md:text-5xl">Proyectos con evidencia</h2>
        <p className="mb-8 max-w-2xl text-neutral-300">Explora el producto publicado o consulta el código de cada proyecto.</p>
        <div role="group" aria-label="Filtrar proyectos" className="mb-4 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}
              className={`rounded-full border px-4 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 ${filter === item ? "border-amber-300 bg-amber-300 text-neutral-950" : "border-neutral-600 text-neutral-200"}`}>
              {item}
            </button>
          ))}
        </div>
        <p role="status" className="mb-5 text-sm text-neutral-400">{visible.length} {visible.length === 1 ? "proyecto" : "proyectos"}</p>
        <div className="grid gap-4 md:grid-cols-2">
          {visible.map((project) => (
            <article key={project.title} className="flex flex-col rounded-xl border border-neutral-700 bg-neutral-900/70 p-6">
              <p className="mb-2 text-sm text-amber-200">{project.area}</p>
              <h3 className="mb-3 text-2xl font-semibold">{project.title}</h3>
              <p className="mb-6 flex-1 text-neutral-300">{project.description}</p>
              <a className="self-start text-amber-200 underline underline-offset-4" href={project.href} aria-label={`${project.action}: ${project.title}`}>{project.action}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
