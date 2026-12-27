"use client";

import { motion } from "framer-motion";

// Centred section heading: glowing mono kicker, title, optional intro line.
// `compact` is for headings that sit inside a glass panel.
export default function SectionTitle({
  kicker,
  title,
  text,
  compact = false,
}: {
  kicker: string;
  title: string;
  text?: string;
  compact?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={`flex flex-col items-center text-center ${compact ? "mb-8 md:mb-10" : "mb-12 md:mb-14"}`}
    >
      <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300 mb-3">
        <span aria-hidden className="w-8 h-px bg-gradient-to-r from-transparent to-cyan-300/70" />
        {kicker}
        <span aria-hidden className="w-8 h-px bg-gradient-to-l from-transparent to-cyan-300/70" />
      </p>
      <h2 className={`font-semibold tracking-tight text-white ${compact ? "text-2xl md:text-3xl" : "text-3xl md:text-5xl"}`}>{title}</h2>
      {text ? (
        <p className={`text-neutral-400 font-light leading-relaxed mt-4 ${compact ? "max-w-lg text-base" : "max-w-2xl text-lg"}`}>{text}</p>
      ) : null}
      <span aria-hidden className="mt-6 w-16 h-[2px] rounded-full bg-cyan-300/70 shadow-[0_0_12px_2px_rgba(34,211,238,0.45)]" />
    </motion.div>
  );
}
