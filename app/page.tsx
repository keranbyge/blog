import { ArrowRight, CircleDot, Command, Gem, MoveUpRight, Orbit, Shield, Sparkles, Waves } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EnergyOrb } from "@/components/EnergyOrb";
import { PageTransition } from "@/components/PageTransition";
import { ScrollReveal } from "@/components/ScrollReveal";

const chapters = [
  {
    kicker: "01 / Atmosphere",
    title: "A dark interface that feels alive before you click.",
    text: "Layered glows, animated depth, and WebGL surfaces create an opening sequence with the drama of a launch film and the clarity of a product site."
  },
  {
    kicker: "02 / Motion",
    title: "Scroll becomes the narrative, not just navigation.",
    text: "GSAP reveals, Lenis smoothing, parallax layers, and masked typography give every section a deliberate cinematic rhythm."
  },
  {
    kicker: "03 / Systems",
    title: "Experimental visuals with production discipline.",
    text: "Responsive layouts, reusable components, accessible contrast, and optimized 3D keep the experience polished across desktop and mobile."
  }
];

const services = [
  { icon: Orbit, title: "Immersive WebGL", text: "Interactive 3D hero scenes, particles, energy surfaces, and mouse-reactive lighting." },
  { icon: Gem, title: "Premium UI Systems", text: "High-end dark interfaces with glass depth, hierarchy, motion, and conversion-focused flows." },
  { icon: Waves, title: "Cinematic Motion", text: "GSAP timelines, scroll reveals, page transitions, parallax, and tactile microinteractions." },
  { icon: Shield, title: "Production Frontend", text: "Next.js architecture, TypeScript components, responsive behavior, and fast static delivery." }
];

const projects = ["Nebula Finance", "Atlas Protocol", "Vector Labs"];

export default function Home() {
  return (
    <PageTransition>
      <section className="cinematic-hero relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(124,58,237,0.28),transparent_34%),radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.2),transparent_30%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(5,5,5,0.76)_72%,#050505)]" />
        <div className="container-shell relative z-10 grid min-h-screen items-center gap-10 pt-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 text-sm text-gray-300 shadow-soft backdrop-blur-xl">
              <Sparkles size={15} className="text-violet-300" />
              Award-level immersive digital experience
            </div>
            <h1 className="max-w-5xl text-6xl font-semibold leading-[0.9] tracking-tight text-white sm:text-8xl lg:text-[7.6rem]">
              Future interfaces for brands that refuse ordinary.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-300">
              Ossium is a cinematic dark-theme experience inspired by Hatom, Awwwards storytelling, WebGL atmospheres,
              and premium startup product design.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/projects">
                Explore work <ArrowRight className="ml-2" size={16} />
              </Button>
              <Button href="/contact" variant="ghost">
                Start a build <MoveUpRight className="ml-2" size={16} />
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="orb-frame relative mx-auto aspect-square max-w-[620px]">
              <EnergyOrb />
            </div>
            <div className="glass absolute bottom-8 left-2 max-w-xs rounded-3xl p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-violet-200">Live system</p>
              <p className="mt-3 text-lg font-semibold text-white">WebGL, motion, and product clarity in one surface.</p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center text-xs uppercase tracking-[0.28em] text-gray-500">
          <span className="mx-auto mb-3 block h-10 w-px animate-pulse bg-gradient-to-b from-white to-transparent" />
          Scroll
        </div>
      </section>

      <section className="relative z-10 py-28 sm:py-36">
        <div className="container-shell">
          <ScrollReveal>
            <p className="text-sm font-medium uppercase tracking-[0.32em] text-violet-300">Cinematic storytelling</p>
            <h2 className="mt-5 max-w-5xl text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-7xl">
              Every section behaves like a scene in a premium product film.
            </h2>
          </ScrollReveal>
          <div className="mt-16 grid gap-5 lg:grid-cols-3">
            {chapters.map((chapter, index) => (
              <ScrollReveal key={chapter.title} delay={index * 0.08}>
                <article className="scene-card group min-h-[420px] rounded-[2rem] p-7">
                  <p className="text-xs uppercase tracking-[0.28em] text-blue-200">{chapter.kicker}</p>
                  <h3 className="mt-10 text-3xl font-semibold tracking-tight text-white">{chapter.title}</h3>
                  <p className="mt-5 text-sm leading-7 text-gray-400">{chapter.text}</p>
                  <CircleDot className="mt-12 text-white/20 transition group-hover:text-violet-300" size={42} />
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 overflow-hidden py-28 sm:py-36">
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-violet-400/30 to-transparent" />
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <ScrollReveal>
              <p className="text-sm font-medium uppercase tracking-[0.32em] text-blue-300">Capabilities</p>
              <h2 className="mt-5 text-5xl font-semibold tracking-tight text-white sm:text-7xl">Designed for the wow moment.</h2>
              <p className="mt-6 text-base leading-8 text-gray-300">
                The page is intentionally theatrical: large typography, dark depth, luminous objects, and motion that
                makes the brand feel expensive without losing usability.
              </p>
            </ScrollReveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {services.map((service, index) => (
                <ScrollReveal key={service.title} delay={index * 0.06}>
                  <div className="feature-tile group rounded-[2rem] p-6">
                    <service.icon size={26} className="text-violet-200" />
                    <h3 className="mt-8 text-xl font-semibold text-white">{service.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-gray-400">{service.text}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 py-28 sm:py-36">
        <div className="container-shell">
          <ScrollReveal className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.32em] text-emerald-300">Selected projects</p>
              <h2 className="mt-5 text-5xl font-semibold tracking-tight text-white sm:text-7xl">Work with atmosphere.</h2>
            </div>
            <Button href="/projects" variant="ghost">
              View all <ArrowRight className="ml-2" size={16} />
            </Button>
          </ScrollReveal>
          <div className="space-y-4">
            {projects.map((project, index) => (
              <ScrollReveal key={project} delay={index * 0.08}>
                <div className="project-row group grid gap-6 rounded-[2rem] p-6 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-gray-500">0{index + 1} / Case study</p>
                    <h3 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-6xl">{project}</h3>
                  </div>
                  <Command className="text-white/20 transition group-hover:rotate-45 group-hover:text-blue-300" size={42} />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-4 py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.035] p-8 text-center shadow-soft backdrop-blur-2xl sm:p-16">
            <p className="text-sm font-medium uppercase tracking-[0.32em] text-violet-300">Make it unforgettable</p>
            <h2 className="mx-auto mt-6 max-w-4xl text-5xl font-semibold leading-none tracking-tight text-white sm:text-7xl">
              Build the website people remember after closing the tab.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-300">
              Futuristic visuals, smooth transitions, WebGL detail, and production-ready frontend craft in a single
              dark cinematic system.
            </p>
            <div className="mt-10">
              <Button href="/contact">
                Contact Ossium <ArrowRight className="ml-2" size={16} />
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </PageTransition>
  );
}
