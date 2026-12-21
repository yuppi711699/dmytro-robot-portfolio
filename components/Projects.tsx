"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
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
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };
  const card: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="projects" className="w-full max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-24">
      <SectionTitle
        kicker="Selected work"
        title="Robots & devices"
        text="From a student racing robot to cloud-connected hardware in production. Open any project for photos, video and how it works."
      />

      {/* Featured */}
      <div className="flex flex-col gap-8 mb-20">
        {featured.map((p, i) => {
          const img = cover(p.media, p.cover);
          return (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className={`group grid grid-cols-1 md:grid-cols-2 gap-0 rounded-3xl overflow-hidden bg-white/[0.03] border border-white/[0.06] hover:border-emerald-500/25 transition-colors ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Link href={`/projects/${p.slug}`} className="relative block aspect-[4/3] md:aspect-auto md:min-h-[420px] overflow-hidden bg-neutral-900">
                {img ? (
                  <Image
                    src={img.src}
                    alt={p.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : null}
                <span className="absolute top-4 left-4 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-300 bg-black/60 backdrop-blur border border-emerald-500/30 rounded-full">
                  Featured
                </span>
              </Link>
              <div className="p-8 md:p-12 flex flex-col">
                {p.context ? <p className="font-mono text-xs text-neutral-500 uppercase tracking-wider mb-3">{p.context}</p> : null}
                <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">{p.title}</h3>
                <p className="text-emerald-400/90 mb-5">{p.subtitle}</p>
                <p className="text-neutral-400 font-light leading-relaxed mb-6">{p.summary}</p>
                <p className="text-sm text-neutral-500 mb-6">
                  <span className="text-neutral-300">Role:</span> {p.role}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {p.stack.slice(0, 9).map((t) => (
                    <span key={t} className="px-3 py-1 text-xs font-medium text-neutral-300 bg-white/5 rounded-full border border-white/10">
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projects/${p.slug}`}
                  className="mt-auto self-start inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 text-black font-semibold rounded-full hover:bg-emerald-400 transition-colors"
                >
                  See how it works <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* All other builds */}
      <h3 className="text-2xl font-semibold text-white mb-8">More builds</h3>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {rest.map((p) => {
          const img = cover(p.media, p.cover);
          const count = (media[p.media]?.photos.length ?? 0) + (media[p.media]?.videos.length ?? 0);
          return (
            <motion.div key={p.slug} variants={card}>
              <Link
                href={`/projects/${p.slug}`}
                className="group h-full flex flex-col rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.05] hover:border-white/[0.12] transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
                  {img ? (
                    <Image
                      src={img.src}
                      alt={p.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : null}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-end text-xs font-mono text-neutral-300">
                    <span>{count} {count === 1 ? "file" : "files"}</span>
                  </div>
                  {p.recognition?.some((r) => r.label === "Award") ? (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-black bg-amber-400 rounded-full">
                      <Award className="w-3 h-3" /> 1st place
                    </span>
                  ) : null}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h4 className="text-xl font-semibold text-white mb-2">{p.title}</h4>
                  <p className="text-sm text-neutral-400 leading-relaxed mb-5">{p.subtitle}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {p.stack.slice(0, 4).map((t) => (
                      <span key={t} className="px-2.5 py-0.5 text-[11px] text-neutral-300 bg-white/5 rounded-full border border-white/10">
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
