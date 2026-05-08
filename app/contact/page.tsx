import type { Metadata } from "next";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a cinematic website project with Ossium."
};

export default function ContactPage() {
  return (
    <PageTransition>
      <section className="page-hero">
        <div className="container-shell relative z-10">
          <p className="text-sm uppercase tracking-[0.32em] text-violet-300">Contact</p>
          <h1 className="mt-6 max-w-5xl text-6xl font-semibold leading-none tracking-tight text-white sm:text-8xl">
            Let’s build the website that gets you hired, funded, or remembered.
          </h1>
        </div>
      </section>

      <section className="container-shell py-24">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <ScrollReveal>
            <div className="scene-card rounded-[2rem] p-8">
              <Mail className="text-blue-200" />
              <h2 className="mt-8 text-3xl font-semibold text-white">hello@ossium.studio</h2>
              <p className="mt-4 text-gray-400">Tell us about the product, the audience, and the feeling it needs to create.</p>
              <div className="mt-8 flex items-center gap-3 text-sm text-gray-500">
                <MapPin size={16} />
                Remote studio / Global clients
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-8 backdrop-blur-2xl">
              <div className="grid gap-4 sm:grid-cols-2">
                {["Name", "Email", "Company", "Budget"].map((label) => (
                  <label key={label} className="block">
                    <span className="text-xs uppercase tracking-[0.22em] text-gray-500">{label}</span>
                    <input className="mt-3 h-12 w-full rounded-2xl border border-white/10 bg-black/30 px-4 text-white outline-none transition focus:border-blue-300/50" />
                  </label>
                ))}
              </div>
              <label className="mt-5 block">
                <span className="text-xs uppercase tracking-[0.22em] text-gray-500">Project</span>
                <textarea className="mt-3 min-h-40 w-full rounded-2xl border border-white/10 bg-black/30 p-4 text-white outline-none transition focus:border-blue-300/50" />
              </label>
              <div className="mt-6">
                <Button href="mailto:hello@ossium.studio">
                  Send inquiry <ArrowRight className="ml-2" size={16} />
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
