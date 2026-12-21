"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Award, BadgeCheck, GraduationCap } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { profile } from "@/content/profile";

export default function Recognition() {
  return (
    <section id="recognition" className="w-full max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-24">
      <SectionTitle kicker="Recognition" title="Awards & certifications" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06]"
        >
          <h3 className="flex items-center gap-2 font-semibold text-white mb-6">
            <Award className="w-5 h-5 text-amber-400" /> Awards & research
          </h3>
          <ul className="space-y-5">
            {profile.recognition.map((r) => {
              const external = r.href.startsWith("http");
              const inner = (
                <>
                  <p className="text-white group-hover:text-emerald-300 transition-colors">{r.title}</p>
                  <p className="text-sm text-neutral-500">{r.detail}</p>
                </>
              );
              return (
                <li key={r.title}>
                  {external ? (
                    <a href={r.href} target="_blank" rel="noreferrer" className="group block">{inner}</a>
                  ) : (
                    <Link href={r.href} className="group block">{inner}</Link>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-8 pt-6 border-t border-white/5 flex items-start gap-2 text-sm text-neutral-400">
            <GraduationCap className="w-4 h-4 mt-0.5 text-neutral-500 shrink-0" />
            {profile.education}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06]"
        >
          <h3 className="flex items-center gap-2 font-semibold text-white mb-6">
            <BadgeCheck className="w-5 h-5 text-emerald-400" /> Certifications
          </h3>
          <ul className="space-y-3">
            {profile.certifications.map((c) => (
              <li key={c.name} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <span className="text-neutral-300">{c.name}</span>
                {c.code ? <span className="font-mono text-xs text-neutral-600">{c.code}</span> : null}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
