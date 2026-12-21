"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Mail, Menu, X } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { profile } from "@/content/profile";

const nav = [
  { href: "/#projects", label: "Projects" },
  { href: "/#pipeline", label: "How I build" },
  { href: "/#technologies", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/contacts", label: "Contacts" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const headerVariants: Variants = {
    hidden: { y: -100, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={headerVariants}
      className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/5"
    >
      <div className="flex items-center justify-between px-6 md:px-8 py-5 max-w-7xl mx-auto">
        <Link href="/" className="text-lg md:text-xl font-bold tracking-tighter text-white">
          {profile.name}
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-neutral-400">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-white transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5 text-neutral-400">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="LinkedIn profile">
            <FaLinkedin className="w-5 h-5" />
          </a>
          {/* <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="GitHub profile">
            <FaGithub className="w-5 h-5" />
          </a> */}
          <a href={`mailto:${profile.email}`} className="hover:text-white transition-colors" aria-label="Email">
            <Mail className="w-5 h-5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden hover:text-white transition-colors"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="lg:hidden flex flex-col gap-1 px-6 pb-6 text-neutral-300 border-t border-white/5">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="py-3 border-b border-white/5 hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </motion.header>
  );
}
