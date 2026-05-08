"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]/75 backdrop-blur-2xl">
      <nav className="container-shell flex h-16 items-center justify-between">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04] shadow-glow transition group-hover:border-blue-300/35">
            <span className="text-xs font-semibold text-blue-100">O</span>
          </span>
          <span>
            <span className="block text-sm font-semibold tracking-[0.28em] text-white">OSSIUM</span>
            <span className="hidden text-[10px] uppercase tracking-[0.22em] text-gray-500 sm:block">Immersive Studio</span>
          </span>
        </Link>

        <div className="hidden items-center gap-3 md:flex">
          <div className="rounded-full border border-white/10 bg-white/[0.035] p-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-sm text-gray-300 transition hover:bg-white/[0.07] hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-100 transition hover:border-blue-300/50 hover:bg-blue-500/20"
          >
            Start project <ArrowUpRight size={14} />
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] md:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="container-shell pb-4 md:hidden"
        >
          <div className="glass flex flex-col rounded-2xl p-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm text-gray-200 hover:bg-white/[0.06]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </motion.div>
      ) : null}
    </header>
  );
}
