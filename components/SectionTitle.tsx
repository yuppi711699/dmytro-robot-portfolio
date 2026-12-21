"use client";

import { motion } from "framer-motion";

export default function SectionTitle({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="mb-12 md:mb-16"
    >
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 mb-3">{kicker}</p>
      <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">{title}</h2>
      {text ? <p className="text-neutral-400 max-w-2xl text-lg font-light leading-relaxed">{text}</p> : null}
      <div className="w-20 h-1 bg-white/20 rounded-full mt-6" />
    </motion.div>
  );
}
