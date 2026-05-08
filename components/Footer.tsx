import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 mt-24 border-t border-white/10 bg-[#050505]/80 py-10">
      <div className="container-shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-[0.28em] text-white">OSSIUM</p>
          <p className="mt-2 text-sm text-gray-400">Cinematic interfaces, WebGL stories, and premium digital systems.</p>
        </div>
        <div className="flex items-center gap-3">
          {[Github, Twitter, Linkedin].map((Icon, index) => (
            <Link
              key={index}
              href="#"
              aria-label="Social link"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-gray-300 transition hover:border-blue-400/40 hover:text-white"
            >
              <Icon size={17} />
            </Link>
          ))}
        </div>
      </div>
      <div className="container-shell mt-8 text-xs text-gray-500">Copyright 2026 Ossium Studio. All rights reserved.</div>
    </footer>
  );
}
