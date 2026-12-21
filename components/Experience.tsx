"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/SectionTitle";
import { profile } from "@/content/profile";

export default function Experience() {
  return (
    <section id="experience" className="w-full max-w-5xl mx-auto px-6 md:px-8 py-16 md:py-24">
      <SectionTitle kicker="Experience" title="Where I've worked" />
      <ol className="relative border-l border-white/10 ml-2">
        {profile.experience.map((job) => (
          <motion.li
            key={job.company + job.period}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mb-10 ml-8"
          >
            <span className="absolute -left-[7px] mt-2 w-3.5 h-3.5 rounded-full bg-[#050505] border-2 border-emerald-500/60" />
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-2">
              <h3 className="text-xl font-semibold text-white">
                {job.position} <span className="text-neutral-500 font-normal">· {job.company}</span>
              </h3>
              <span className="font-mono text-xs text-neutral-500 shrink-0">{job.period}</span>
            </div>
            <ul className="space-y-1.5">
              {job.highlights.map((h) => (
                <li key={h} className="text-neutral-400 font-light leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.7em] before:w-1.5 before:h-px before:bg-neutral-600">
                  {h}
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
