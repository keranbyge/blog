import type { Metadata } from "next";
import "@/styles/globals.css";
import { BackgroundGrid } from "@/components/BackgroundGrid";
import { CursorGlow } from "@/components/CursorGlow";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://ossium.blog"),
  title: {
    default: "Ossium | Futuristic Digital Experience",
    template: "%s | Ossium"
  },
  description: "A cinematic futuristic dark-theme digital experience by Ossium.",
  openGraph: {
    title: "Ossium",
    description: "A premium immersive digital experience with cinematic UI and futuristic storytelling.",
    type: "website",
    siteName: "Ossium Blog"
  },
  twitter: {
    card: "summary_large_image"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SmoothScrollProvider />
        <BackgroundGrid />
        <CursorGlow />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
