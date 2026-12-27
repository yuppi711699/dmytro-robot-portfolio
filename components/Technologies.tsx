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
    <section id="technologies" className="glass rounded-3xl p-5 sm:p-8 md:p-10 h-full">
      <SectionTitle compact kicker="Skills" title="Tools I work with" />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="flex flex-col gap-7"
      >
        {profile.technologies.map((cat, idx) => (
          <motion.div key={cat.label} variants={item}>
            <h3 className={`flex items-center gap-3 text-sm font-semibold mb-3 ${idx === 0 ? "text-cyan-300" : "text-white"}`}>
              {cat.label}
              <span aria-hidden className="flex-1 h-px bg-gradient-to-r from-cyan-100/15 to-transparent" />
            </h3>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(4.9rem,1fr))] gap-2">
              {cat.items.map((t) => {
                const Icon = iconMap[t.icon] ?? Cpu;
                return (
                  <li
                    key={t.name}
                    className="group glass-inner rounded-xl h-[5.25rem] px-1.5 flex flex-col items-center justify-center gap-2 text-center transition-[border-color,box-shadow] duration-300 hover:border-cyan-300/40 hover:shadow-glow-sm"
                  >
                    <Icon className={`w-6 h-6 shrink-0 transition-colors ${idx === 0 ? "text-cyan-300" : "text-cyan-100/70 group-hover:text-cyan-200"}`} />
                    <span className="text-[11px] leading-tight text-neutral-300">{t.name}</span>
                  </li>
                );
              })}
            </ul>
            {idx === 0 ? (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {profile.hardwareSkills.map((s) => (
                  <span key={s} className="px-2 py-0.5 text-[11px] font-mono text-neutral-300 bg-cyan-50/[0.03] rounded border border-cyan-100/10">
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
