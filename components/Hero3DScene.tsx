"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, Cpu, Sparkles, Star } from "lucide-react";
import Link from "next/link";

const metrics = [
  { label: "Articles", value: "03" },
  { label: "Routes", value: "SSG" },
  { label: "Experience", value: "Premium" }
];

const signals = ["Design systems", "Product engineering", "Infrastructure notes"];

export function Hero3DScene() {
  const rotateX = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const cardTransform = useMotionTemplate`rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateX.set(y * -10);
    rotateY.set(x * 12);
  }

  function handlePointerLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <section className="container-shell relative min-h-[calc(100vh-4rem)] overflow-hidden pb-20 pt-16 sm:pt-24">
      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-12 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full border border-blue-400/15 bg-blue-500/10 blur-3xl"
        animate={{ scale: [1, 1.12, 1], opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative grid min-h-[680px] items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="relative z-10"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-gray-300 shadow-soft backdrop-blur-xl">
            <Sparkles size={15} className="text-blue-300" />
            Premium engineering publication
          </div>
          <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-7xl lg:text-8xl">
            Ideas that look as sharp as they read{" "}
            <span className="bg-gradient-to-r from-blue-300 via-white to-cyan-200 bg-clip-text text-transparent">
              on Ossium.
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-300">
            A dark, cinematic blog experience for engineering essays, product thinking, system notes, and the
            decisions that shape modern software.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {signals.map((signal) => (
              <span
                key={signal}
                className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs text-gray-300"
              >
                {signal}
              </span>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="#blogs"
              className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-blue-400"
            >
              Explore Blogs <ArrowRight size={17} />
            </Link>
            <div className="inline-flex items-center gap-2 text-sm text-gray-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.8)]" />
              Markdown powered. Designer polished.
            </div>
          </div>
        </motion.div>

        <div className="perspective-stage relative mx-auto h-[520px] w-full max-w-[620px]">
          <motion.div
            className="absolute inset-0 preserve-3d"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{ transform: cardTransform }}
          >
            <motion.div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[410px] w-[410px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-300/20"
              animate={{ rotate: 360 }}
              transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />

            <motion.div
              className="hero-console glass absolute left-8 top-16 w-[76%] rounded-[2rem] p-5 sm:p-6"
              initial={{ opacity: 0, rotateX: 18, y: 30 }}
              animate={{ opacity: 1, rotateX: 0, y: [0, -12, 0] }}
              transition={{ opacity: { duration: 0.6 }, rotateX: { duration: 0.6 }, y: { duration: 5, repeat: Infinity } }}
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400/80" />
                  <span className="h-3 w-3 rounded-full bg-yellow-300/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                </div>
                <span className="rounded-full bg-blue-500/15 px-3 py-1 text-xs text-blue-200">ossium.md</span>
              </div>
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.24em] text-blue-200">Now publishing</p>
                <h3 className="text-2xl font-semibold tracking-tight text-white">Building Ossium</h3>
                <p className="max-w-sm text-sm leading-6 text-gray-400">
                  How thoughtful systems, refined interfaces, and fast static pages come together.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {metrics.map((metric) => (
                  <div key={metric.label} className="rounded-2xl border border-white/10 bg-black/25 p-3">
                    <p className="text-lg font-semibold text-white">{metric.value}</p>
                    <p className="mt-1 text-[11px] leading-4 text-gray-500">{metric.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="depth-card glass absolute bottom-20 right-5 w-56 rounded-3xl p-5"
              initial={{ opacity: 0, x: 40, y: 30 }}
              animate={{ opacity: 1, x: 0, y: [0, 14, 0] }}
              transition={{ opacity: { duration: 0.7, delay: 0.25 }, x: { duration: 0.7, delay: 0.25 }, y: { duration: 4.4, repeat: Infinity, delay: 0.4 } }}
            >
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-blue-500/15 text-blue-200">
                <Cpu size={20} />
              </div>
              <p className="text-sm font-medium text-white">Production ready</p>
              <p className="mt-2 text-xs leading-5 text-gray-400">SEO, responsive layouts, and static performance built in.</p>
            </motion.div>

            <motion.div
              className="depth-card-strong glass absolute bottom-8 left-0 w-64 rounded-3xl p-5"
              initial={{ opacity: 0, x: -30, y: 30 }}
              animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
              transition={{ opacity: { duration: 0.7, delay: 0.45 }, x: { duration: 0.7, delay: 0.45 }, y: { duration: 4.8, repeat: Infinity, delay: 0.2 } }}
            >
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/[0.06] text-blue-200">
                  <Star size={20} />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Ossium Journal</p>
                  <p className="text-xs text-gray-500">Premium notes from the team</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
