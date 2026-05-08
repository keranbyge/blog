import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected cinematic digital project concepts by Ossium."
};

const projects = [
  { name: "Nebula Finance", tag: "WebGL fintech launch", color: "from-violet-500/30" },
  { name: "Atlas Protocol", tag: "Protocol storytelling", color: "from-blue-500/30" },
  { name: "Vector Labs", tag: "AI product website", color: "from-emerald-500/20" },
  { name: "Halo Systems", tag: "SaaS brand system", color: "from-white/15" }
];

export default function ProjectsPage() {
  return (
    <PageTransition>
      <section className="page-hero">
        <div className="container-shell relative z-10">
          <p className="text-sm uppercase tracking-[0.32em] text-emerald-300">Projects</p>
          <h1 className="mt-6 max-w-5xl text-6xl font-semibold leading-none tracking-tight text-white sm:text-8xl">
            Selected worlds built for motion, depth, and memory.
          </h1>
        </div>
      </section>

      <section className="container-shell py-24">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ScrollReveal key={project.name} delay={index * 0.08}>
              <article className={`project-row min-h-[420px] rounded-[2rem] bg-gradient-to-br ${project.color} to-transparent p-7`}>
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <p className="text-xs uppercase tracking-[0.28em] text-gray-400">{project.tag}</p>
                    <ArrowUpRight className="text-white/35" />
                  </div>
                  <h2 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">{project.name}</h2>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
