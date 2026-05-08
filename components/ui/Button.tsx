import Link from "next/link";
import { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
};

export function Button({ href, children, variant = "primary" }: ButtonProps) {
  const className =
    variant === "primary"
      ? "group inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-blue-100"
      : "group inline-flex items-center justify-center rounded-full border border-white/12 bg-white/[0.035] px-6 py-3 text-sm font-semibold text-white backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-blue-300/40 hover:bg-white/[0.07]";

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
