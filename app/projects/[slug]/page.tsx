import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, BookOpen, Check, Lock } from "lucide-react";
import Gallery from "@/components/Gallery";
import FlowDiagram from "@/components/FlowDiagram";
import Footer from "@/components/Footer";
import Portal from "@/components/Portal";
import GlassShape from "@/components/GlassShape";
import { projects, getProject } from "@/content/projects";
import { media } from "@/content/media";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const img = media[p.media]?.photos[p.cover ?? 0];
  return {
    title: p.title,
    description: p.summary,
    openGraph: { title: p.title, description: p.summary, images: img ? [img.src] : [] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const files = media[p.media] ?? { photos: [], videos: [] };
  const hero = files.photos[p.cover ?? 0];
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const facts = [
    { k: "Role", v: p.role },
    // Year intentionally not shown (user decision); `year` stays in content/projects.ts.
    p.context ? { k: "Context", v: p.context } : null,
  ].filter(Boolean) as { k: string; v: string }[];

  const kicker = "flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300";
  const kickerLine = <span aria-hidden className="w-8 h-px bg-gradient-to-r from-cyan-300/70 to-transparent" />;

  return (
    <main>
      <Portal>
        <article className="relative px-4 sm:px-6 md:px-10 pt-24 md:pt-32">
          <GlassShape kind="cube" rotate={12} duration={11} className="z-30 w-14 h-14 md:w-24 md:h-24 -right-3 md:-right-10 top-24 md:top-28" />
          <GlassShape kind="pyramid" rotate={-10} duration={10} delay={1} className="z-30 hidden md:block w-14 h-14 -left-7 top-[34rem]" />
          <GlassShape kind="ring" rotate={16} duration={13} delay={2} className="z-0 hidden md:block w-12 h-12 right-[30%] top-[9rem]" />

          <Link href="/#projects" className="btn-ghost px-4 py-2 mb-6 md:mb-8">
            <ArrowLeft className="w-4 h-4" /> All projects
          </Link>

          <header className="glass glass-blur relative rounded-3xl bg-[#061820]/40 p-6 md:p-10 grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8 lg:gap-10 items-end mb-6">
            <div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-4 leading-[1.05]">{p.title}</h1>
              <p className="text-lg md:text-xl text-cyan-300 text-glow">{p.subtitle}</p>
            </div>
            <dl className="grid gap-3 text-sm">
              {facts.map((f) => (
                <div key={f.k} className="glass-inner rounded-xl px-4 py-3 flex gap-4">
                  <dt className="w-20 shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-300/80 pt-0.5">{f.k}</dt>
                  <dd className="text-neutral-200">{f.v}</dd>
                </div>
              ))}
            </dl>
          </header>

          {hero ? (
            <div className="glass rounded-3xl p-2 md:p-3 mb-6">
              <div className="relative w-full aspect-[4/3] md:aspect-[16/9] rounded-2xl overflow-hidden border border-cyan-100/10 bg-neutral-900">
                {/* Blurred backdrop so portrait and landscape photos both show uncropped.
                    Eager: with a portrait cover the backdrop is the largest paint (LCP) on the page. */}
                <Image src={hero.src} alt="" aria-hidden fill loading="eager" sizes="10vw" className="object-cover scale-110 blur-2xl opacity-50" />
                <Image src={hero.src} alt={p.title} fill preload sizes="(min-width: 1280px) 1200px, 100vw" className="object-contain" />
              </div>
            </div>
          ) : null}

          <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6 mb-6">
            <section className="glass rounded-3xl p-6 md:p-10">
              <h2 className={`${kicker} mb-6`}>Overview {kickerLine}</h2>
              <div className="space-y-5 text-base md:text-lg text-neutral-300 font-light leading-relaxed">
                {p.overview.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
              {p.note ? (
                <p className="mt-8 flex items-start gap-2 text-sm text-neutral-500">
                  <Lock className="w-4 h-4 mt-0.5 shrink-0 text-cyan-300/70" /> {p.note}
                </p>
              ) : null}
            </section>

            <aside className="flex flex-col gap-6">
              <div className="glass rounded-3xl p-6 md:p-8">
                <h2 className={`${kicker} mb-5`}>Stack {kickerLine}</h2>
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
              </div>
              {p.recognition?.map((r) => (
                <div
                  key={r.text}
                  className="relative rounded-3xl p-6 bg-gradient-to-br from-amber-400/[0.09] to-amber-400/[0.02] border border-amber-300/25 shadow-[0_0_40px_-18px_rgba(251,191,36,0.5)]"
                >
                  <p className="flex items-center gap-2.5 text-amber-300 font-semibold mb-2 text-sm">
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center bg-amber-400/10 border border-amber-300/30">
                      {r.label === "Award" ? <Award className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />}
                    </span>
                    {r.label}
                  </p>
                  <p className="text-sm text-neutral-300 leading-relaxed">{r.text}</p>
                </div>
              ))}
              {p.links?.length ? (
                <div className="glass rounded-3xl p-6 flex flex-col gap-3">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-cyan-300 hover:text-cyan-200 font-medium">
                      {l.label} <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              ) : null}
            </aside>
          </div>

          {files.photos.length + files.videos.length > 0 ? (
            <section className="glass rounded-3xl p-5 md:p-10 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6 md:mb-8">
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">Gallery</h2>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                  {files.photos.length} {files.photos.length === 1 ? "photo" : "photos"}
                  {files.videos.length ? ` · ${files.videos.length} ${files.videos.length === 1 ? "video" : "videos"}` : ""} — click to enlarge
                </p>
              </div>
              <Gallery photos={files.photos} videos={files.videos} title={p.title} />
            </section>
          ) : null}

          <section className="glass rounded-3xl p-5 md:p-10 mb-6">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-6 md:mb-8">What I built</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              {p.built.map((b) => (
                <li key={b} className="glass-inner flex gap-3.5 p-4 md:p-5 rounded-2xl text-neutral-300 leading-relaxed transition-colors hover:border-cyan-300/25">
                  <span className="mt-0.5 w-6 h-6 shrink-0 rounded-full flex items-center justify-center bg-cyan-400/10 border border-cyan-300/40 shadow-glow-sm">
                    <Check className="w-3.5 h-3.5 text-cyan-300" />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </section>

          {p.architecture ? (
            <section className="glass rounded-3xl p-5 md:p-10 mb-6 overflow-hidden">
              <div aria-hidden className="absolute inset-0 grid-faint [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)] pointer-events-none" />
              <h2 className="relative text-2xl md:text-3xl font-semibold tracking-tight text-white mb-8">{p.architecture.title}</h2>
              <div className="relative">
                <FlowDiagram nodes={p.architecture.nodes} />
              </div>
              {p.architecture.note ? <p className="relative mt-8 text-sm text-neutral-400 max-w-3xl">{p.architecture.note}</p> : null}
            </section>
          ) : null}

          <nav className="grid grid-cols-2 gap-3 md:gap-6 pt-6">
            <Link href={`/projects/${prev.slug}`} className="glass group flex flex-col gap-1.5 rounded-2xl p-4 md:p-6 transition-[border-color,box-shadow] hover:border-cyan-300/30 hover:shadow-glow">
              <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500"><ArrowLeft className="w-3 h-3" /> Previous</span>
              <span className="text-sm md:text-base text-white group-hover:text-cyan-200 transition-colors">{prev.title}</span>
            </Link>
            <Link href={`/projects/${next.slug}`} className="glass group flex flex-col gap-1.5 items-end text-right rounded-2xl p-4 md:p-6 transition-[border-color,box-shadow] hover:border-cyan-300/30 hover:shadow-glow">
              <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">Next <ArrowRight className="w-3 h-3" /></span>
              <span className="text-sm md:text-base text-white group-hover:text-cyan-200 transition-colors">{next.title}</span>
            </Link>
          </nav>
        </article>
        <Footer />
      </Portal>
    </main>
  );
}
