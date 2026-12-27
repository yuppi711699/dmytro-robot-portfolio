"use client";

import { motion, Variants, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Cpu, ArrowRight, CircuitBoard, ChevronRight, Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import GlassShape from "@/components/GlassShape";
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
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-50" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="rgba(103,232,249,0.07)" strokeWidth="1.5" />
          <motion.path
            d={d}
            fill="none"
            stroke="rgba(34,211,238,0.5)"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0.06, pathOffset: 0 }}
            animate={{ pathOffset: [0, 1] }}
            transition={{ duration: 6 + i, repeat: Infinity, ease: "linear", delay: i * 0.8 }}
          />
        </g>
      ))}
      {[[220, 120], [520, 160], [190, 270], [760, 310], [340, 120], [1020, 180], [700, 480]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#05121a" stroke="rgba(103,232,249,0.35)" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = profile.roles;
  const [firstName, ...lastName] = profile.name.split(" ");

  useEffect(() => {
    const id = setInterval(() => setRoleIndex((p) => (p + 1) % roles.length), 3000);
    return () => clearInterval(id);
  }, [roles.length]);

  const container: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.1, delayChildren: 0.25 } },
  };
  const up: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };
  const cardIn: Variants = {
    hidden: { opacity: 0, x: 30 },
    visible: (i: number) => ({ opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.6 + i * 0.15 } }),
  };

  const contactRows = [
    { href: `mailto:${profile.email}`, label: "Email", icon: <Mail className="w-4 h-4" />, external: false },
    { href: profile.linkedin, label: "LinkedIn", icon: <FaLinkedin className="w-4 h-4" />, external: true },
  ];

  return (
    <section className="relative">
      {/* Background, clipped to the portal's rounded top */}
      <div aria-hidden className="absolute inset-0 overflow-hidden rounded-t-[1.5rem] sm:rounded-t-[2rem] pointer-events-none">
        <div className="absolute inset-0 grid-faint [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]" />
        <Traces />
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute top-[-25%] left-[-15%] w-[700px] h-[700px] bg-cyan-500/10 blur-[150px] rounded-full"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.8, scale: 1 }}
          transition={{ duration: 2.5, ease: "easeOut", delay: 0.3 }}
          className="absolute top-[10%] right-[5%] w-[520px] h-[520px] bg-teal-400/10 blur-[130px] rounded-full"
        />
      </div>

      {/* Floating glass shapes */}
      <GlassShape kind="cube" rotate={12} duration={11} className="z-30 w-16 h-16 md:w-28 md:h-28 -right-4 md:-right-10 top-24 md:top-28" />
      <GlassShape kind="cube" rotate={-10} duration={9} delay={1} className="z-0 hidden md:block w-10 h-10 left-[46%] top-28" />
      <GlassShape kind="cube" rotate={-16} duration={12} delay={2} className="z-0 w-12 h-12 md:w-16 md:h-16 -left-4 md:-left-8 top-[58%]" />
      <GlassShape kind="pyramid" rotate={-8} duration={10} delay={0.5} className="z-30 hidden lg:block w-14 h-14 left-[40%] bottom-14" />
      <GlassShape kind="ring" rotate={18} duration={13} delay={1.5} className="z-0 hidden md:block w-12 h-12 right-[24%] bottom-8" />

      <div className="relative z-10 px-4 sm:px-6 md:px-10 pt-28 md:pt-32 pb-12 md:pb-16 xl:min-h-[100svh] flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Portrait: full, uncropped; the dark studio backdrop fades into the page */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="relative mx-auto w-[240px] sm:w-[300px] lg:w-full lg:max-w-[420px] lg:row-start-1 lg:col-start-7 lg:col-end-13 xl:col-start-6 xl:col-end-11"
          >
            <div aria-hidden className="absolute inset-x-[6%] top-[4%] bottom-[28%] rounded-full bg-cyan-400/20 blur-[70px]" />
            <div className="portrait-fade relative isolate">
              <Image
                src="/profile.jpg"
                alt={profile.name}
                width={853}
                height={1280}
                preload
                sizes="(min-width: 1024px) 420px, 300px"
                className="relative w-full h-auto"
              />
              {/* Cool the warm studio backdrop towards the page's teal; the face stays untouched. */}
              <div aria-hidden className="portrait-tint absolute inset-0" />
              <div aria-hidden className="portrait-shade absolute inset-0" />
            </div>
          </motion.div>

          {/* Main glass panel */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="glass glass-blur relative z-20 rounded-3xl bg-[#061820]/45 p-6 sm:p-8 md:p-10 -mt-20 sm:-mt-24 lg:mt-0 lg:row-start-1 lg:col-start-1 lg:col-end-8 xl:col-end-7 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <motion.div variants={up} className="flex items-center gap-2 mb-5 px-4 py-1.5 bg-cyan-400/[0.06] border border-cyan-300/20 rounded-full">
              <Cpu className="w-4 h-4 text-cyan-300" />
              <span className="text-[11px] font-mono text-cyan-300 tracking-[0.18em] uppercase">Embedded · Robotics · Cloud</span>
            </motion.div>

            <motion.h1 variants={up} className="text-[2.6rem] sm:text-6xl xl:text-7xl font-extrabold tracking-tight uppercase mb-4 leading-[0.95]">
              <span className="block text-white">{firstName}</span>
              <span className="block text-cyan-300 text-glow">{lastName.join(" ")}</span>
            </motion.h1>

            <motion.p variants={up} className="text-xl md:text-2xl font-semibold tracking-tight text-neutral-100 mb-4">
              {profile.tagline}.
            </motion.p>

            <motion.div variants={up} className="flex items-center gap-2 mb-6 h-8 overflow-hidden">
              <span className="text-cyan-300 font-mono text-base shrink-0">$</span>
              <div className="relative h-full flex items-center">
                <AnimatePresence mode="wait">
                  <motion.h2
                    key={roles[roleIndex]}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="text-base md:text-xl font-mono text-cyan-200/90 whitespace-nowrap"
                  >
                    {roles[roleIndex]}
                  </motion.h2>
                </AnimatePresence>
              </div>
              <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} className="w-2 h-5 bg-cyan-300 shrink-0 shadow-[0_0_10px_rgba(34,211,238,0.7)]" />
            </motion.div>

            <motion.div variants={up} className="text-base md:text-lg text-neutral-300/80 font-light max-w-xl mb-8 space-y-3">
              {profile.summary.map((line) => (
                <p key={line} className="leading-relaxed">{line}</p>
              ))}
            </motion.div>

            <motion.div variants={up} className="flex gap-4 flex-wrap justify-center lg:justify-start">
              <Link href="#projects" className="btn-glow">
                View projects <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Floating cards */}
          <div className="relative z-20 grid grid-cols-2 gap-3 sm:gap-4 mt-4 lg:mt-8 lg:row-start-2 lg:col-start-1 lg:col-end-13 xl:mt-0 xl:row-start-1 xl:col-start-10 xl:col-end-13 xl:grid-cols-1 xl:gap-8">
            {profile.stats.map((s, i) => (
              <motion.div
                key={s.label}
                custom={i}
                variants={cardIn}
                initial="hidden"
                animate="visible"
                className="glass glass-blur rounded-2xl bg-[#061820]/50 p-4 sm:p-5 flex flex-col xl:w-[15.5rem] xl:ml-auto"
              >
                <span className="w-10 h-10 mb-4 rounded-xl glass-inner flex items-center justify-center text-cyan-300 shadow-glow-sm">
                  <CircuitBoard className="w-5 h-5" />
                </span>
                <span className="mt-auto text-4xl font-bold text-cyan-300 text-glow">{s.value}</span>
                <span className="mt-1 text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-400">{s.label}</span>
              </motion.div>
            ))}

            <motion.div
              custom={profile.stats.length}
              variants={cardIn}
              initial="hidden"
              animate="visible"
              className="glass glass-blur rounded-2xl bg-[#061820]/50 p-4 sm:p-5 xl:w-[17rem] xl:-ml-12"
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-cyan-300">Contacts</p>
                <span aria-hidden className="flex gap-1">
                  <span className="w-1 h-1 rounded-full bg-neutral-500" />
                  <span className="w-1 h-1 rounded-full bg-neutral-500" />
                  <span className="w-1 h-1 rounded-full bg-neutral-500" />
                </span>
              </div>
              <ul className="space-y-2.5">
                {contactRows.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="group flex items-center gap-3 rounded-xl glass-inner px-2.5 sm:px-3 py-2.5 transition-colors hover:border-cyan-300/40 focus-visible:outline-2 focus-visible:outline-cyan-200"
                    >
                      <span className="w-8 h-8 shrink-0 rounded-full bg-cyan-400/10 border border-cyan-300/25 flex items-center justify-center text-cyan-300">
                        {c.icon}
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-sm text-white">{c.label}</span>
                        <span aria-hidden className="block mt-1.5 h-[3px] w-4/5 rounded-full bg-gradient-to-r from-cyan-300 via-cyan-400/60 to-transparent shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                      </span>
                      <ChevronRight className="hidden sm:block w-4 h-4 shrink-0 text-neutral-500 group-hover:text-cyan-300 transition-colors" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
