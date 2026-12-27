import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Portal from "@/components/Portal";
import GlassShape from "@/components/GlassShape";

// Without this file Next.js shows its default 404, which is white in light mode
// and clashes with the dark header from the root layout.
export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main>
      <Portal className="min-h-[calc(100svh-2rem)] sm:min-h-[calc(100svh-2.5rem)] flex items-center overflow-hidden">
        <div className="relative max-w-3xl mx-auto w-full px-4 sm:px-6 md:px-10 pt-28 pb-16">
          <GlassShape kind="cube" rotate={12} duration={11} className="z-30 w-14 h-14 md:w-20 md:h-20 right-2 md:-right-10 top-16" />
          <GlassShape kind="pyramid" rotate={-10} duration={10} delay={1} className="z-30 hidden md:block w-14 h-14 -left-16 bottom-10" />
          <div className="glass glass-blur rounded-3xl bg-[#061820]/40 p-6 md:p-12">
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300 mb-5">Error 404<span aria-hidden className="w-8 h-px bg-gradient-to-r from-cyan-300/70 to-transparent" /></p>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.05]">
              Page not found
            </h1>
            <p className="text-lg text-neutral-400 font-light leading-relaxed max-w-xl mb-10">
              This address doesn&apos;t match any page here. The project may have moved — the full list is on the home page.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/#projects" className="btn-glow">
                All projects <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/" className="btn-ghost">
                <ArrowLeft className="w-4 h-4" /> Home
              </Link>
            </div>
          </div>
        </div>
      </Portal>
    </main>
  );
}
