import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

// Without this file Next.js shows its default 404, which is white in light mode
// and clashes with the dark header from the root layout.
export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#050505] flex items-center px-6 md:px-8">
      <div className="max-w-3xl mx-auto w-full pt-24 pb-16">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 mb-5">Error 404</p>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white mb-6 leading-[1.05]">
          Page not found
        </h1>
        <p className="text-lg text-neutral-400 font-light leading-relaxed max-w-xl mb-10">
          This address doesn&apos;t match any page here. The project may have moved — the full list is on the home page.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 text-black font-semibold rounded-full hover:bg-emerald-400 transition-colors"
          >
            All projects <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 text-neutral-300 font-semibold rounded-full border border-white/10 hover:bg-white/5 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Home
          </Link>
        </div>
      </div>
    </main>
  );
}
