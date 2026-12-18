import Hero from "@/components/Hero";
import About from "@/components/About";
import SovereignLab from "@/components/SovereignLab";
import BlogPreview from "@/components/BlogPreview";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import { getAllPosts } from "@/lib/blog";

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      <Hero />
      <About />
      <SovereignLab />
      <BlogPreview posts={posts} />
      <Projects />
      <section aria-labelledby="evaluation-title" className="mx-auto max-w-5xl px-5 py-12"><h2 id="evaluation-title" lang="en" className="text-2xl font-semibold">Applied AI evaluation</h2><p className="mt-3 text-neutral-300">Explore a reproducible Trust &amp; Safety classifier evaluation with synthetic examples.</p><a className="mt-4 inline-block text-gold-light underline" href="/evaluation">Open the interactive evaluation lab</a></section>
      <Skills />
      <Contact />
    </>
  );
}
