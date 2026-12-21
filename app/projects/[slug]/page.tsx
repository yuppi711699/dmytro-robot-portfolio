import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, BookOpen, Check, Lock } from "lucide-react";
import Gallery from "@/components/Gallery";
import FlowDiagram from "@/components/FlowDiagram";
import Footer from "@/components/Footer";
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

  return (
    <main className="bg-[#050505] min-h-screen">
      <article className="max-w-6xl mx-auto px-6 md:px-8 pt-32">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-neutral-500 hover:text-white mb-10 transition-colors text-sm">
          <ArrowLeft className="w-4 h-4" /> All projects
        </Link>

        <header className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 items-end mb-12">
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white mb-4 leading-[1.05]">{p.title}</h1>
            <p className="text-xl text-emerald-400/90">{p.subtitle}</p>
          </div>
          <dl className="grid gap-3 text-sm">
            {facts.map((f) => (
              <div key={f.k} className="flex gap-4 border-b border-white/5 pb-3">
                <dt className="w-20 shrink-0 font-mono text-xs uppercase tracking-wider text-neutral-500 pt-0.5">{f.k}</dt>
                <dd className="text-neutral-300">{f.v}</dd>
              </div>
            ))}
          </dl>
        </header>

        {hero ? (
          <div className="relative w-full aspect-[4/3] md:aspect-[16/9] rounded-3xl overflow-hidden border border-white/[0.06] bg-neutral-900 mb-16">
            {/* Blurred backdrop so portrait and landscape photos both show uncropped.
                Eager: with a portrait cover the backdrop is the largest paint (LCP) on the page. */}
            <Image src={hero.src} alt="" aria-hidden fill loading="eager" sizes="10vw" className="object-cover scale-110 blur-2xl opacity-50" />
            <Image src={hero.src} alt={p.title} fill preload sizes="(min-width: 1152px) 1152px, 100vw" className="object-contain" />
          </div>
        ) : null}

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 mb-20">
          <section>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 mb-5">Overview</h2>
            <div className="space-y-5 text-lg text-neutral-300 font-light leading-relaxed">
              {p.overview.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            {p.note ? (
              <p className="mt-8 flex items-start gap-2 text-sm text-neutral-500">
                <Lock className="w-4 h-4 mt-0.5 shrink-0" /> {p.note}
              </p>
            ) : null}
          </section>

          <aside className="space-y-8">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 mb-4">Stack</h2>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <span key={t} className="px-3 py-1 text-xs font-medium text-neutral-300 bg-white/5 rounded-full border border-white/10">{t}</span>
                ))}
              </div>
            </div>
            {p.recognition?.map((r) => (
              <div key={r.text} className="p-5 rounded-2xl bg-amber-400/[0.06] border border-amber-400/20">
                <p className="flex items-center gap-2 text-amber-300 font-semibold mb-2 text-sm">
                  {r.label === "Award" ? <Award className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />} {r.label}
                </p>
                <p className="text-sm text-neutral-300 leading-relaxed">{r.text}</p>
              </div>
            ))}
            {p.links?.length ? (
              <div className="flex flex-col gap-2">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium">
                    {l.label} <ArrowUpRight className="w-4 h-4" />
                  </a>
                ))}
              </div>
            ) : null}
          </aside>
        </div>

        {files.photos.length + files.videos.length > 0 ? (
          <section className="mb-20">
            <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Gallery</h2>
            <p className="text-neutral-500 mb-8 text-sm">
              {files.photos.length} {files.photos.length === 1 ? "photo" : "photos"}
              {files.videos.length ? ` · ${files.videos.length} ${files.videos.length === 1 ? "video" : "videos"}` : ""} — click to enlarge
            </p>
            <Gallery photos={files.photos} videos={files.videos} title={p.title} />
          </section>
        ) : null}

        <section className="mb-20">
          <h2 className="text-3xl font-bold tracking-tight text-white mb-8">What I built</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {p.built.map((b) => (
              <li key={b} className="flex gap-3 p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-neutral-300 leading-relaxed">
                <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>

        {p.architecture ? (
          <section className="mb-20 p-6 md:p-10 rounded-3xl bg-white/[0.02] border border-white/[0.06]">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-8">{p.architecture.title}</h2>
            <FlowDiagram nodes={p.architecture.nodes} />
            {p.architecture.note ? <p className="mt-8 text-sm text-neutral-400 max-w-3xl">{p.architecture.note}</p> : null}
          </section>
        ) : null}

        <nav className="grid grid-cols-2 gap-4 border-t border-white/10 pt-10">
          <Link href={`/projects/${prev.slug}`} className="group flex flex-col gap-1">
            <span className="inline-flex items-center gap-1 font-mono text-xs text-neutral-500"><ArrowLeft className="w-3 h-3" /> Previous</span>
            <span className="text-white group-hover:text-emerald-300 transition-colors">{prev.title}</span>
          </Link>
          <Link href={`/projects/${next.slug}`} className="group flex flex-col gap-1 items-end text-right">
            <span className="inline-flex items-center gap-1 font-mono text-xs text-neutral-500">Next <ArrowRight className="w-3 h-3" /></span>
            <span className="text-white group-hover:text-emerald-300 transition-colors">{next.title}</span>
          </Link>
        </nav>
      </article>
      <Footer />
    </main>
  );
}
