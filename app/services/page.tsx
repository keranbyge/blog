import type { Metadata } from "next";
import { Box, Code2, Film, MousePointer2, Palette, Rocket } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Services",
  description: "Cinematic frontend, WebGL, motion design, and premium UI services."
};

const services = [
  ["Immersive WebGL", "3D hero scenes, interactive objects, particles, and atmospheric backgrounds.", Box],
  ["Motion Systems", "GSAP timelines, scroll reveals, parallax, transitions, and microinteractions.", Film],
  ["Premium UI Design", "Dark interfaces with hierarchy, glass depth, strong spacing, and brand presence.", Palette],
  ["Frontend Build", "Next.js App Router, TypeScript, Tailwind, component systems, and static performance.", Code2],
  ["Interaction Design", "Mouse-follow lighting, hover distortion, magnetic CTAs, and tactile states.", MousePointer2],
  ["Launch Polish", "Responsive QA, SEO foundations, fast loading, and production-ready finishing.", Rocket]
] as const;

export default function ServicesPage() {
  return (
    <PageTransition>
      <section className="page-hero">
        <div className="container-shell relative z-10">
          <p className="text-sm uppercase tracking-[0.32em] text-blue-300">Services</p>
          <h1 className="mt-6 max-w-5xl text-6xl font-semibold leading-none tracking-tight text-white sm:text-8xl">
            From blank screen to cinematic product launch.
          </h1>
        </div>
      </section>

      <section className="container-shell py-24">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map(([title, text, Icon], index) => (
            <ScrollReveal key={title} delay={index * 0.05}>
              <article className="scene-card min-h-80 rounded-[2rem] p-7">
                <Icon className="text-violet-200" size={30} />
                <h2 className="mt-14 text-2xl font-semibold text-white">{title}</h2>
                <p className="mt-4 text-sm leading-7 text-gray-400">{text}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
