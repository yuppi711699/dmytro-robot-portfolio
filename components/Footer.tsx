"use client";

import { motion } from "framer-motion";
import { FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";
import Link from "next/link";
import GlassShape from "@/components/GlassShape";
import { profile } from "@/content/profile";

export default function Footer() {
  return (
    <footer className="relative w-full px-4 sm:px-6 md:px-10 pt-12 md:pt-16 pb-6">
      <GlassShape kind="pyramid" rotate={-10} duration={11} className="z-30 hidden md:block w-16 h-16 -left-6 top-6" />
      <GlassShape kind="cube" rotate={14} duration={9} delay={1.2} className="z-30 w-12 h-12 md:w-14 md:h-14 -right-3 md:-right-6 top-[38%]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="glass glass-blur relative overflow-hidden rounded-3xl px-6 py-14 md:py-20 text-center"
      >
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute left-1/2 top-full -translate-x-1/2 -translate-y-1/2 w-[70%] h-[120%] rounded-full bg-cyan-400/15 blur-[90px]" />
          <div className="absolute inset-0 grid-faint [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]" />
        </div>
        <div className="relative max-w-2xl mx-auto flex flex-col items-center">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6">
            Let&apos;s build <span className="text-cyan-300 text-glow">something.</span>
          </h2>
          <p className="text-neutral-400 max-w-lg mx-auto mb-10 text-lg font-light leading-relaxed">
            Hiring for embedded, IoT or full-stack work — or need a prototype built from the circuit up? I&apos;m based in {profile.location}.
          </p>
          <a href={`mailto:${profile.email}`} className="btn-glow">
            <Mail className="w-4 h-4" /> Say Hello
          </a>
        </div>
      </motion.div>

      <div className="mt-6 px-2 flex flex-col md:flex-row items-center justify-between text-neutral-500 text-sm gap-5 md:gap-0">
        <div className="flex flex-col md:flex-row items-center gap-3 md:gap-8 text-center md:text-left">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/contacts" className="hover:text-cyan-200 transition-colors">Contacts</Link>
            <Link href="/privacy" className="hover:text-cyan-200 transition-colors">Privacy Policy</Link>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn profile">
            <FaLinkedin className="w-4 h-4" />
          </a>
          {/* <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub profile">
            <FaGithub className="w-4 h-4" />
          </a> */}
          <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
