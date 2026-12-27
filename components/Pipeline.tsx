"use client";

import { motion, Variants } from "framer-motion";
import { Box, CircuitBoard, Cpu, ShieldCheck, Cloud, type LucideIcon } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { profile } from "@/content/profile";

const icons: Record<string, LucideIcon> = { Box, CircuitBoard, Cpu, ShieldCheck, Cloud };

export default function Pipeline() {
  const container: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="pipeline" className="glass rounded-3xl p-5 sm:p-8 md:p-10 h-full flex flex-col">
      <SectionTitle
        compact
        kicker="How I build"
        title="Every layer of a connected device"
        text="Most engineers own one of these layers. I take a device through all five — so the parts fit together the first time."
      />

      <div className="relative flex-1 flex flex-col">
        {/* Signal line with a travelling packet */}
        <div aria-hidden className="absolute left-7 top-7 bottom-7 w-px bg-gradient-to-b from-cyan-300/50 via-cyan-400/30 to-teal-300/15">
          <motion.span
            className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_16px_4px_rgba(34,211,238,0.6)]"
            initial={{ top: "0%" }}
            animate={{ top: ["0%", "100%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
          />
        </div>

        <motion.ol
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative flex-1 flex flex-col justify-between gap-5"
        >
          {profile.pipeline.map((stage, i) => {
            const Icon = icons[stage.icon] ?? Cpu;
            return (
              <motion.li key={stage.id} variants={item} className="grid grid-cols-[3.5rem_1fr] gap-4 sm:gap-5 items-start">
                <div className="relative z-10 w-14 h-14 rounded-2xl bg-[#071a21] border border-cyan-300/35 flex items-center justify-center shadow-[0_0_24px_rgba(34,211,238,0.18),inset_0_0_14px_rgba(34,211,238,0.12)]">
                  <Icon className="w-6 h-6 text-cyan-300" />
                  <span className="absolute -top-2 -right-2 font-mono text-[10px] text-cyan-200 bg-[#071a21] border border-cyan-300/40 rounded-md px-1.5 py-0.5 shadow-glow-sm">
                    0{i + 1}
                  </span>
                </div>
                <div className="glass-inner rounded-2xl p-4 sm:p-5 transition-colors hover:border-cyan-300/25">
                  <h3 className="text-lg font-semibold text-white mb-1.5">{stage.title}</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed mb-3">{stage.text}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {stage.tools.map((t) => (
                      <span key={t} className="px-2 py-0.5 text-[11px] font-mono text-neutral-300 bg-cyan-50/[0.03] rounded border border-cyan-100/10">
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
