"use client";

import { motion, Variants } from "framer-motion";
import { Cloud, Cpu } from "lucide-react";
import {
  SiEspressif, SiStmicroelectronics, SiArduino, SiCplusplus, SiPlatformio, SiMqtt, SiAutodesk, SiKicad, SiSiemens,
  SiTypescript, SiNodedotjs, SiNestjs, SiExpress, SiSpringboot, SiKotlin, SiPython, SiFastapi, SiReact, SiNextdotjs,
  SiDocker, SiKubernetes, SiTerraform, SiGithubactions, SiOpentelemetry, SiNginx, SiLinux, SiPostgresql, SiMongodb,
  SiRedis, SiRabbitmq, SiOwasp, SiJsonwebtokens, SiBurpsuite, SiKalilinux, SiWireshark, SiSnyk, SiTryhackme,
} from "react-icons/si";
import type { ComponentType } from "react";
import SectionTitle from "@/components/SectionTitle";
import { profile } from "@/content/profile";

type IconLike = ComponentType<{ className?: string }>;
const iconMap: Record<string, IconLike> = {
  SiEspressif, SiStmicroelectronics, SiArduino, SiCplusplus, SiPlatformio, SiMqtt, SiAutodesk, SiKicad, SiSiemens,
  SiTypescript, SiNodedotjs, SiNestjs, SiExpress, SiSpringboot, SiKotlin, SiPython, SiFastapi, SiReact, SiNextdotjs,
  SiDocker, SiKubernetes, SiTerraform, SiGithubactions, SiOpentelemetry, SiNginx, SiLinux, SiPostgresql, SiMongodb,
  SiRedis, SiRabbitmq, SiOwasp, SiJsonwebtokens, SiBurpsuite, SiKalilinux, SiWireshark, SiSnyk, SiTryhackme,
  Cloud,
};

export default function Technologies() {
  const container: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="technologies" className="w-full max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-24">
      <SectionTitle kicker="Skills" title="Tools I work with" />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {profile.technologies.map((cat, idx) => (
          <motion.div
            key={cat.label}
            variants={item}
            className={`p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] ${idx === 0 ? "md:col-span-2 lg:col-span-1 lg:row-span-2 border-emerald-500/20" : ""}`}
          >
            <h3 className={`font-semibold mb-5 ${idx === 0 ? "text-emerald-400" : "text-white"}`}>{cat.label}</h3>
            <div className="grid grid-cols-2 gap-3">
              {cat.items.map((t) => {
                const Icon = iconMap[t.icon] ?? Cpu;
                return (
                  <div key={t.name} className="flex items-center gap-2.5 text-sm text-neutral-300">
                    <Icon className="w-4 h-4 text-neutral-400 shrink-0" />
                    <span>{t.name}</span>
                  </div>
                );
              })}
            </div>
            {idx === 0 ? (
              <div className="mt-6 pt-5 border-t border-white/5 flex flex-wrap gap-1.5">
                {profile.hardwareSkills.map((s) => (
                  <span key={s} className="px-2 py-0.5 text-[11px] font-mono text-neutral-300 bg-white/5 rounded border border-white/10">
                    {s}
                  </span>
                ))}
              </div>
            ) : null}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
