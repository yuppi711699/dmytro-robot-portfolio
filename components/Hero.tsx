"use client";

import { motion, Variants, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Cpu, ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";

// Decorative PCB traces behind the hero.
function Traces() {
  const paths = [
    "M0 120 H220 L260 160 H520 L560 120 H900",
    "M0 320 H140 L190 270 H430 L470 310 H760 L800 270 H1200",
    "M300 0 V80 L340 120 V260",
    "M980 0 V140 L1020 180 V420",
    "M1200 520 H980 L940 480 H700 L660 520 H420",
  ];
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-60" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="rgba(16,185,129,0.08)" strokeWidth="1.5" />
          <motion.path
            d={d}
            fill="none"
            stroke="rgba(16,185,129,0.45)"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0.06, pathOffset: 0 }}
            animate={{ pathOffset: [0, 1] }}
            transition={{ duration: 6 + i, repeat: Infinity, ease: "linear", delay: i * 0.8 }}
          />
        </g>
      ))}
      {[[220, 120], [520, 160], [190, 270], [760, 310], [340, 120], [1020, 180], [700, 480]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#050505" stroke="rgba(16,185,129,0.35)" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = profile.roles;

  useEffect(() => {
    const id = setInterval(() => setRoleIndex((p) => (p + 1) % roles.length), 3000);
    return () => clearInterval(id);
  }, [roles.length]);

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  };
  const up: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="min-h-screen relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(16,185,129,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <Traces />
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute top-[-20%] left-[-15%] w-[700px] h-[700px] bg-emerald-500/8 blur-[150px] rounded-full pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.6, scale: 1 }}
        transition={{ duration: 2.5, ease: "easeOut", delay: 0.3 }}
        className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none"
      />

      <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-12 items-center px-6 md:px-8 pt-32 pb-16 max-w-7xl mx-auto relative z-10 min-h-screen">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative flex justify-center md:justify-start"
        >
          <div className="absolute inset-0 bg-emerald-500/10 blur-3xl rounded-full scale-125 md:scale-150" />
          <div className="relative">
            <motion.div
              animate={{
                boxShadow: ["0 0 20px rgba(16,185,129,0.15)", "0 0 40px rgba(16,185,129,0.3)", "0 0 20px rgba(16,185,129,0.15)"],
              }}
              transition={{ duration: 3, ease: "easeInOut", repeat: Infinity }}
              className="absolute -inset-1 bg-gradient-to-br from-emerald-500/30 via-transparent to-cyan-500/20 rounded-full"
            />
            {/* Full portrait in a tall oval, as on the full-stack portfolio (not a cropped circle). */}
            <Image
              src="/profile.jpg"
              alt={profile.name}
              width={320}
              height={480}
              preload
              className="rounded-full relative z-10 object-cover border-2 border-emerald-500/20 shadow-2xl w-60 md:w-80 h-auto"
            />
          </div>
        </motion.div>

        <motion.div variants={container} initial="hidden" animate="visible" className="text-center md:text-left flex flex-col items-center md:items-start">
          <motion.div variants={up} className="flex items-center gap-2 mb-4 px-4 py-1.5 bg-emerald-500/5 border border-emerald-500/15 rounded-full">
            <Cpu className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-mono text-emerald-400 tracking-wider uppercase">Embedded · Robotics · Cloud</span>
          </motion.div>

          <motion.h1 variants={up} className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter uppercase mb-3 text-white leading-[0.95]">
            {profile.name}
          </motion.h1>

          <motion.p variants={up} className="text-2xl md:text-3xl font-semibold tracking-tight text-neutral-200 mb-4">
            {profile.tagline}.
          </motion.p>

          <motion.div variants={up} className="flex items-center gap-2 mb-8 h-9 overflow-hidden">
            <span className="text-emerald-400 font-mono text-lg shrink-0">$</span>
            <div className="relative h-full flex items-center">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={roles[roleIndex]}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="text-lg md:text-2xl font-mono text-emerald-400/90 whitespace-nowrap"
                >
                  {roles[roleIndex]}
                </motion.h2>
              </AnimatePresence>
            </div>
            <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} className="w-2.5 h-6 bg-emerald-400 shrink-0" />
          </motion.div>

          <motion.div variants={up} className="text-base md:text-lg text-neutral-400 font-light max-w-2xl mb-8 space-y-3">
            {profile.summary.map((line) => (
              <p key={line} className="leading-relaxed">{line}</p>
            ))}
          </motion.div>

          <motion.div variants={up} className="flex flex-wrap justify-center md:justify-start gap-3 mb-10">
            {profile.stats.map((s) => (
              <div key={s.label} className="flex flex-col px-4 py-2 bg-white/[0.03] border border-white/[0.06] rounded-lg hover:border-emerald-500/20 transition-colors">
                <span className="text-xs text-neutral-500 font-mono uppercase">{s.label}</span>
                <span className="text-sm font-semibold text-white">{s.value}</span>
              </div>
            ))}
          </motion.div>

          <motion.div variants={up} className="flex gap-4 flex-wrap justify-center md:justify-start">
            <Link href="#projects" className="px-8 py-4 bg-emerald-500 text-black font-semibold rounded-full hover:bg-emerald-400 transition-colors inline-flex items-center gap-2">
              View projects <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
