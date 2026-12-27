import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import Portal from "@/components/Portal";
import GlassShape from "@/components/GlassShape";
import { profile } from "@/content/profile";

export default function Contacts() {
  return (
    <main className="text-neutral-300">
      <Portal className="min-h-[calc(100svh-2rem)] sm:min-h-[calc(100svh-2.5rem)] overflow-hidden">
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 md:px-10 pt-28 md:pt-36 pb-16">
          <GlassShape kind="cube" rotate={12} duration={11} className="z-30 w-14 h-14 md:w-20 md:h-20 right-0 md:-right-16 top-20 md:top-28" />
          <GlassShape kind="ring" rotate={-14} duration={12} delay={1} className="z-0 hidden md:block w-14 h-14 -left-20 bottom-24" />
          <Link href="/" className="btn-ghost px-4 py-2 mb-8 md:mb-10">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <div className="space-y-8 text-sm leading-relaxed text-neutral-400">
            <section className="glass glass-blur rounded-3xl bg-[#061820]/40 p-6 md:p-10">
              <h2 className="flex items-center gap-3 text-2xl md:text-3xl font-semibold text-white mb-6 md:mb-8">
                Contacts
                <span aria-hidden className="flex-1 h-px bg-gradient-to-r from-cyan-300/40 to-transparent" />
              </h2>
              {/* <p>Phone: {profile.phone}</p> */}
              <div className="flex flex-col gap-3">
                <p className="glass-inner rounded-2xl px-4 py-3.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="w-9 h-9 shrink-0 rounded-full bg-cyan-400/10 border border-cyan-300/25 flex items-center justify-center text-cyan-300">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">Email:</span>{" "}
                  <a href={`mailto:${profile.email}`} className="text-cyan-300 hover:text-cyan-200 break-all text-base">
                    {profile.email}
                  </a>
                </p>
                <p className="glass-inner rounded-2xl px-4 py-3.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="w-9 h-9 shrink-0 rounded-full bg-cyan-400/10 border border-cyan-300/25 flex items-center justify-center text-cyan-300">
                    <FaLinkedin className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">LinkedIn:</span>{" "}
                  <a
                    href={profile.linkedin}
                    className="text-cyan-300 hover:text-cyan-200 break-all text-base"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {profile.linkedin}
                  </a>
                </p>
              </div>
              {/* {"website" in profile ? (
                <p>
                  Full-stack portfolio:{" "}
                  <a
                    href={profile.website}
                    className="text-blue-500"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {profile.website}
                  </a>
                </p>
              ) : null} */}
              {/* <p>
                GitHub:{" "}
                <a href={profile.github} className="text-blue-500" target="_blank" rel="noreferrer">
                  {profile.github}
                </a>
              </p> */}
              {/* <p>Location: {profile.location}</p>
              <p>Languages: {profile.languages.join(", ")}</p> */}
            </section>
          </div>
        </div>
      </Portal>
    </main>
  );
}
