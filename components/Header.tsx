"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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

const sectionIds = ["projects", "pipeline", "technologies", "experience"];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Home-page sections currently crossing the middle of the screen.
  const [inView, setInView] = useState<string[]>([]);

  useEffect(() => {
    if (pathname !== "/") return;
    const visible = new Set<string>();
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        setInView(Array.from(visible));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/contacts") return pathname === "/contacts";
    if (href === "/#projects" && pathname.startsWith("/projects/")) return true;
    return pathname === "/" && inView.includes(href.slice(2));
  };

  const headerVariants: Variants = {
    hidden: { y: -100, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={headerVariants}
      className="fixed top-0 left-0 right-0 z-50 px-2 sm:px-4 md:px-6 pt-4 sm:pt-6 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto px-2 sm:px-3 md:px-5">
        <div className="glass glass-blur pointer-events-auto rounded-2xl bg-[#071820]/70">
          <div className="flex items-center justify-between gap-4 px-4 md:px-6 h-14 md:h-16">
            <Link href="/" className="text-sm md:text-base font-bold uppercase tracking-[0.12em] text-cyan-300 text-glow whitespace-nowrap">
              {profile.name}
            </Link>

            <nav className="hidden lg:flex items-center gap-8 text-[12px] font-medium uppercase tracking-[0.16em]">
              {nav.map((item) => {
                const on = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={on ? (item.href === "/contacts" ? "page" : "true") : undefined}
                    className={`relative py-2 transition-colors ${on ? "text-cyan-200" : "text-neutral-400 hover:text-white"}`}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-cyan-300 shadow-[0_0_10px_2px_rgba(34,211,238,0.6)] transition-opacity duration-300 ${
                        on ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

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
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="icon-btn lg:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
              >
                {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {open ? (
            <nav className="lg:hidden flex flex-col px-4 pb-4 text-sm uppercase tracking-[0.14em] border-t border-cyan-100/10">
              {nav.map((item) => {
                const on = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={on ? (item.href === "/contacts" ? "page" : "true") : undefined}
                    className={`flex items-center gap-3 py-3.5 border-b border-cyan-100/[0.06] last:border-0 ${
                      on ? "text-cyan-200" : "text-neutral-300 hover:text-white"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`w-1.5 h-1.5 rounded-full ${on ? "bg-cyan-300 shadow-[0_0_8px_2px_rgba(34,211,238,0.6)]" : "bg-white/15"}`}
                    />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          ) : null}
        </div>
      </div>
    </motion.header>
  );
}
