import type { Metadata } from "next";
import { ArrowRight, Eye, Layers3, Sparkles } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description: "About Ossium Studio and its cinematic digital design philosophy."
};

const values = [
  { icon: Eye, title: "Atmosphere first", text: "We design the feeling before polishing the component." },
  { icon: Layers3, title: "Systems underneath", text: "Experimental surfaces still need reusable architecture." },
  { icon: Sparkles, title: "Memorable motion", text: "Animation should guide attention and create a premium rhythm." }
];

export default function AboutPage() {
  return (
    <PageTransition>
      <section className="page-hero">
        <div className="container-shell relative z-10">
          <p className="text-sm uppercase tracking-[0.32em] text-violet-300">About Ossium</p>
          <h1 className="mt-6 max-w-5xl text-6xl font-semibold leading-none tracking-tight text-white sm:text-8xl">
            We craft digital experiences with cinematic gravity.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-300">
            Ossium blends frontend engineering, motion design, WebGL atmosphere, and product clarity into websites that
            feel expensive, alive, and impossible to ignore.
          </p>
        </div>
      </section>

      <section className="container-shell py-24">
        <div className="grid gap-5 md:grid-cols-3">
          {values.map((value, index) => (
            <ScrollReveal key={value.title} delay={index * 0.08}>
              <div className="feature-tile min-h-72 rounded-[2rem] p-7">
                <value.icon className="text-blue-200" size={28} />
                <h2 className="mt-12 text-2xl font-semibold text-white">{value.title}</h2>
                <p className="mt-4 text-sm leading-7 text-gray-400">{value.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal className="mt-16">
          <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.035] p-8 sm:p-12">
            <h2 className="max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              Not a template. A guided visual system with emotion, speed, and intention.
            </h2>
            <div className="mt-8">
              <Button href="/contact">
                Work with us <ArrowRight className="ml-2" size={16} />
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </PageTransition>
  );
}
