import { ArrowUpRight, FileText, Layers3, PenTool, Zap } from "lucide-react";
import { MotionDiv, MotionSection } from "@/components/Motion";

const principles = [
  {
    icon: PenTool,
    title: "Editorial craft",
    description: "Large readable type, careful rhythm, and calm article layouts made for focused reading."
  },
  {
    icon: Layers3,
    title: "Dimensional UI",
    description: "Layered glass, soft depth, and restrained motion give the interface a premium product feel."
  },
  {
    icon: Zap,
    title: "Instant publishing",
    description: "Every markdown file becomes a polished, searchable, static article page automatically."
  }
];

export function DesignShowcase() {
  return (
    <MotionSection
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65 }}
      className="container-shell relative z-10 mt-24"
    >
      <div className="premium-panel overflow-hidden rounded-[2rem]">
        <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="border-b border-white/10 p-8 sm:p-10 lg:border-b-0 lg:border-r">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-gray-300">
              <FileText size={14} className="text-blue-300" />
              Built for thoughtful teams
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              A blog surface that feels like a product.
            </h2>
            <p className="mt-5 text-base leading-8 text-gray-300">
              Ossium Blog combines a dark editorial layout with startup-grade polish: sharp hierarchy, fluid
              interactions, glass depth, and markdown publishing that stays simple for the team.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {["SEO", "Motion", "Markdown"].map((label) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="text-sm font-medium text-white">{label}</p>
                  <p className="mt-2 h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-white/20" />
                </div>
              ))}
            </div>
          </div>

          <div className="grid divide-y divide-white/10">
            {principles.map((principle, index) => (
              <MotionDiv
                key={principle.title}
                initial={{ opacity: 0, x: 22 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group flex gap-5 p-7 transition hover:bg-white/[0.035] sm:p-8"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-blue-200 transition group-hover:border-blue-300/30 group-hover:bg-blue-500/10">
                  <principle.icon size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold text-white">{principle.title}</h3>
                    <ArrowUpRight size={16} className="text-gray-600 transition group-hover:text-blue-300" />
                  </div>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400">{principle.description}</p>
                </div>
              </MotionDiv>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
