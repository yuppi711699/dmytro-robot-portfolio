"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Award, BadgeCheck, GraduationCap } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { profile } from "@/content/profile";

export default function Recognition() {
  return (
    <section id="recognition" className="glass rounded-3xl p-5 sm:p-8 md:p-10 h-full flex flex-col">
      <SectionTitle compact kicker="Recognition" title="Awards & certifications" />
      <div className="flex flex-col gap-5 flex-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-inner rounded-2xl p-5 sm:p-6"
        >
          <h3 className="flex items-center gap-3 font-semibold text-white mb-5">
            <span className="w-9 h-9 rounded-xl flex items-center justify-center bg-amber-400/10 border border-amber-300/30 shadow-[0_0_16px_-4px_rgba(251,191,36,0.6)]">
              <Award className="w-4.5 h-4.5 text-amber-300" />
            </span>
            Awards & research
          </h3>
          <ul className="space-y-4">
            {profile.recognition.map((r) => {
              const external = r.href.startsWith("http");
              const inner = (
                <>
                  <p className="text-white group-hover:text-cyan-200 transition-colors">{r.title}</p>
                  <p className="text-sm text-neutral-500">{r.detail}</p>
                </>
              );
              return (
                <li key={r.title} className="pl-4 border-l border-cyan-300/20 hover:border-cyan-300/60 transition-colors">
                  {external ? (
                    <a href={r.href} target="_blank" rel="noreferrer" className="group block">{inner}</a>
                  ) : (
                    <Link href={r.href} className="group block">{inner}</Link>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-6 pt-5 border-t border-cyan-100/[0.07] flex items-start gap-2 text-sm text-neutral-400">
            <GraduationCap className="w-4 h-4 mt-0.5 text-cyan-300/70 shrink-0" />
            {profile.education}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-inner rounded-2xl p-5 sm:p-6 flex-1"
        >
          <h3 className="flex items-center gap-3 font-semibold text-white mb-5">
            <span className="w-9 h-9 rounded-xl flex items-center justify-center bg-cyan-400/10 border border-cyan-300/30 shadow-glow-sm">
              <BadgeCheck className="w-4.5 h-4.5 text-cyan-300" />
            </span>
            Certifications
          </h3>
          <ul className="divide-y divide-cyan-100/[0.06]">
            {profile.certifications.map((c) => (
              <li key={c.name} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 py-2.5 first:pt-0 last:pb-0">
                <span className="text-sm text-neutral-300">{c.name}</span>
                {c.code ? <span className="font-mono text-[11px] text-neutral-600">{c.code}</span> : null}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
