"use client";

import { motion, Variants } from "framer-motion";
import { Box, CircuitBoard, Cpu, ShieldCheck, Cloud, type LucideIcon } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { profile } from "@/content/profile";

const icons: Record<string, LucideIcon> = { Box, CircuitBoard, Cpu, ShieldCheck, Cloud };

export default function Pipeline() {
  const container: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="pipeline" className="w-full max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-24">
      <SectionTitle
        kicker="How I build"
        title="Every layer of a connected device"
        text="Most engineers own one of these layers. I take a device through all five — so the parts fit together the first time."
      />

      <div className="relative">
        {/* Signal line with a travelling packet (desktop) */}
        <div className="hidden lg:block absolute left-[10%] right-[10%] top-[38px] h-px bg-gradient-to-r from-emerald-500/10 via-emerald-500/40 to-cyan-500/30" />
        <motion.div
          className="hidden lg:block absolute top-[34px] w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_16px_4px_rgba(16,185,129,0.6)]"
          initial={{ left: "10%" }}
          animate={{ left: ["10%", "90%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
        />

        <motion.ol
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5"
        >
          {profile.pipeline.map((stage, i) => {
            const Icon = icons[stage.icon] ?? Cpu;
            return (
              <motion.li key={stage.id} variants={item} className="relative flex flex-col">
                <div className="relative z-10 mx-auto lg:mx-0 lg:ml-[calc(50%-38px)] w-[76px] h-[76px] rounded-2xl bg-[#0b0b0b] border border-emerald-500/25 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.08)]">
                  <Icon className="w-8 h-8 text-emerald-400" />
                  <span className="absolute -top-2 -right-2 font-mono text-[10px] text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-1.5 py-0.5">
                    0{i + 1}
                  </span>
                </div>
                <div className="mt-5 flex-1 p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-emerald-500/20 transition-colors">
                  <h3 className="text-lg font-semibold text-white mb-2">{stage.title}</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed mb-4">{stage.text}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {stage.tools.map((t) => (
                      <span key={t} className="px-2 py-0.5 text-[11px] font-mono text-neutral-300 bg-white/5 rounded border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </section>
  );
}
