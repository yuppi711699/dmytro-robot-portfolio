"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/SectionTitle";
import { profile } from "@/content/profile";

export default function Experience() {
  return (
    <section id="experience" className="glass rounded-3xl p-5 sm:p-8 md:p-10 h-full">
      <SectionTitle compact kicker="Experience" title="Where I've worked" />
      <div className="relative ml-2">
        <span aria-hidden className="absolute left-0 top-1 bottom-1 w-px bg-gradient-to-b from-cyan-300/50 via-cyan-300/20 to-transparent" />
        <ol>
        {profile.experience.map((job) => (
          <motion.li
            key={job.company + job.period}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="relative mb-8 last:mb-0 ml-7"
          >
            <span
              aria-hidden
              className="absolute -left-[34px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#06141a] border-2 border-cyan-300/80 shadow-[0_0_10px_rgba(34,211,238,0.6)]"
            />
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 sm:gap-4 mb-2">
              <h3 className="text-lg font-semibold text-white leading-snug">
                {job.position} <span className="text-neutral-500 font-normal">· {job.company}</span>
              </h3>
              <span className="self-start shrink-0 font-mono text-[11px] text-cyan-200/80 px-2 py-0.5 rounded-md bg-cyan-400/[0.06] border border-cyan-300/15 whitespace-nowrap">
                {job.period}
              </span>
            </div>
            <ul className="space-y-1.5">
              {job.highlights.map((h) => (
                <li
                  key={h}
                  className="text-sm md:text-[15px] text-neutral-400 font-light leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.75em] before:w-1.5 before:h-px before:bg-cyan-300/50"
                >
                  {h}
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
        </ol>
      </div>
    </section>
  );
}
