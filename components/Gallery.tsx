"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, Play } from "lucide-react";
import type { Photo, Video } from "@/content/media";

type Item = { kind: "photo"; photo: Photo } | { kind: "video"; video: Video };

export default function Gallery({ photos, videos, title }: { photos: Photo[]; videos: Video[]; title: string }) {
  const items: Item[] = [
    ...videos.map((video) => ({ kind: "video" as const, video })),
    ...photos.map((photo) => ({ kind: "photo" as const, photo })),
  ];
  const [open, setOpen] = useState<number | null>(null);
  const isOpen = open !== null;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  // Modal focus: move focus into the dialog on open, give it back to the thumbnail on close.
  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    return () => openerRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      // Arrow keys seek inside a focused video, so don't also switch slides.
      const inVideo = e.target instanceof HTMLVideoElement;
      if (e.key === "ArrowRight" && !inVideo) step(1);
      if (e.key === "ArrowLeft" && !inVideo) step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  if (!items.length) return null;
  const current = open === null ? null : items[open];

  // Focus guards at both ends of the dialog keep Tab inside it (it is aria-modal).
  // Native tabbing still runs through the video's own controls; it only wraps at the edges.
  const focusEdge = (edge: "first" | "last") => {
    const els = dialogRef.current?.querySelectorAll<HTMLElement>("video[controls], button");
    if (els?.length) (edge === "first" ? els[0] : els[els.length - 1]).focus();
  };
  const guardClass = "fixed top-0 left-0 w-px h-px overflow-hidden";

  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {items.map((item, i) => {
          const src = item.kind === "photo" ? item.photo.src : item.video.poster;
          return (
            <button
              key={src}
              type="button"
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                setOpen(i);
              }}
              className="group relative block w-full aspect-[4/3] overflow-hidden rounded-xl border border-cyan-100/10 bg-neutral-900 transition-[border-color,box-shadow] duration-300 hover:border-cyan-300/40 hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              aria-label={item.kind === "video" ? `Play video ${i + 1} of ${title}` : `Open photo ${i + 1} of ${title}`}
            >
              <Image
                src={src}
                alt={`${title} — ${item.kind} ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              {item.kind === "video" ? (
                <span className="absolute inset-0 flex items-center justify-center bg-[#04131a]/35 group-hover:bg-[#04131a]/20 transition-colors">
                  <span className="w-14 h-14 rounded-full bg-cyan-400/15 backdrop-blur-md border border-cyan-300/70 text-cyan-50 flex items-center justify-center shadow-[0_0_28px_-2px_rgba(34,211,238,0.7),inset_0_0_14px_rgba(34,211,238,0.25)]">
                    <Play className="w-6 h-6 ml-0.5" fill="currentColor" />
                  </span>
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {current ? (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} gallery`}
          className="fixed inset-0 z-[100] bg-[#030a0e]/95 backdrop-blur-md flex items-center justify-center p-4 md:p-12"
          onClick={close}
        >
          <span tabIndex={0} onFocus={() => focusEdge("last")} className={guardClass} />
          <div className="relative max-w-6xl w-full h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            {current.kind === "photo" ? (
              <Image
                src={current.photo.src}
                alt={`${title} — photo`}
                width={current.photo.w}
                height={current.photo.h}
                sizes="100vw"
                className="max-h-full w-auto h-auto object-contain rounded-xl border border-cyan-100/10 shadow-[0_0_60px_-20px_rgba(34,211,238,0.4)]"
              />
            ) : (
              <video
                key={current.video.src}
                src={current.video.src}
                poster={current.video.poster}
                controls
                autoPlay
                playsInline
                className="max-h-full max-w-full rounded-xl border border-cyan-100/10 shadow-[0_0_60px_-20px_rgba(34,211,238,0.4)]"
              />
            )}
          </div>
          <button ref={closeRef} type="button" onClick={close} className="icon-btn absolute top-5 right-5 w-11 h-11" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
          {items.length > 1 ? (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(-1); }}
                className="icon-btn absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-12 h-12 text-white"
                aria-label="Previous"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(1); }}
                className="icon-btn absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-12 h-12 text-white"
                aria-label="Next"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
              <p className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-xs text-cyan-100/80 px-3 py-1 rounded-full bg-white/[0.04] border border-cyan-100/15">
                {(open ?? 0) + 1} / {items.length}
              </p>
            </>
          ) : null}
          <span tabIndex={0} onFocus={() => focusEdge("first")} className={guardClass} />
        </div>
      ) : null}
    </>
  );
}
