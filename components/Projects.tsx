"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import GlassShape from "@/components/GlassShape";
import { projects } from "@/content/projects";
import { media } from "@/content/media";

function cover(mediaKey: string, index = 0) {
  return media[mediaKey]?.photos[index] ?? media[mediaKey]?.photos[0];
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };
  const card: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="projects" className="relative pt-10 md:pt-16">
      <GlassShape kind="ring" rotate={-12} duration={12} className="z-0 hidden md:block w-14 h-14 -left-14 top-[30%]" />
      <GlassShape kind="cube" rotate={8} duration={10} delay={1} className="z-30 hidden md:block w-14 h-14 -right-14 top-[62%]" />

      <SectionTitle
        kicker="Selected work"
        title="Robots & devices"
        text="From a student racing robot to cloud-connected hardware in production. Open any project for photos, video and how it works."
      />

      {/* Featured */}
      <div className="flex flex-col gap-6 md:gap-8 mb-16 md:mb-20">
        {featured.map((p, i) => {
          const img = cover(p.media, p.cover);
          return (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className={`glass group grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-6 p-2.5 md:p-3 rounded-3xl transition-[border-color,box-shadow] duration-300 hover:border-cyan-300/30 hover:shadow-glow ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Link
                href={`/projects/${p.slug}`}
                className="relative block aspect-[4/3] md:aspect-auto md:min-h-[420px] overflow-hidden rounded-2xl border border-cyan-100/10 bg-neutral-900"
              >
                {img ? (
                  <Image
                    src={img.src}
                    alt={p.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : null}
                <span aria-hidden className="absolute inset-0 bg-gradient-to-tr from-[#04131a]/50 via-transparent to-cyan-300/[0.06]" />
                <span className="absolute top-4 left-4 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.16em] text-cyan-200 bg-[#04131a]/70 backdrop-blur border border-cyan-300/40 rounded-full shadow-glow-sm">
                  Featured
                </span>
              </Link>
              <div className="p-5 md:p-8 lg:p-10 flex flex-col">
                {p.context ? <p className="font-mono text-[11px] text-neutral-500 uppercase tracking-[0.16em] mb-3">{p.context}</p> : null}
                <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-white mb-3">{p.title}</h3>
                <p className="text-cyan-300/90 mb-5">{p.subtitle}</p>
                <p className="text-neutral-400 font-light leading-relaxed mb-6">{p.summary}</p>
                <p className="text-sm text-neutral-500 mb-6">
                  <span className="text-neutral-300">Role:</span> {p.role}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {p.stack.slice(0, 9).map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
                <Link href={`/projects/${p.slug}`} className="btn-glow mt-auto self-start">
                  See how it works <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* All other builds */}
      <h3 className="flex items-center gap-4 text-xl md:text-2xl font-semibold text-white mb-6 md:mb-8">
        More builds
        <span aria-hidden className="flex-1 h-px bg-gradient-to-r from-cyan-300/30 to-transparent" />
      </h3>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
      >
        {rest.map((p) => {
          const img = cover(p.media, p.cover);
          const count = (media[p.media]?.photos.length ?? 0) + (media[p.media]?.videos.length ?? 0);
          return (
            <motion.div key={p.slug} variants={card}>
              <Link
                href={`/projects/${p.slug}`}
                className="glass group h-full flex flex-col p-2.5 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:shadow-glow"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-cyan-100/10 bg-neutral-900">
                  {img ? (
                    <Image
                      src={img.src}
                      alt={p.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : null}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#04131a]/80 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-end">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-mono text-cyan-100 bg-[#04131a]/60 border border-cyan-300/20">
                      {count} {count === 1 ? "file" : "files"}
                    </span>
                  </div>
                  {p.recognition?.some((r) => r.label === "Award") ? (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-black bg-amber-400 rounded-full shadow-[0_0_16px_rgba(251,191,36,0.5)]">
                      <Award className="w-3 h-3" /> 1st place
                    </span>
                  ) : null}
                </div>
                <div className="px-3 pt-5 pb-3 flex flex-col flex-1">
                  <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-100 transition-colors">{p.title}</h4>
                  <p className="text-sm text-neutral-400 leading-relaxed mb-5">{p.subtitle}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {p.stack.slice(0, 4).map((t) => (
                      <span key={t} className="chip text-[11px] px-2.5">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
