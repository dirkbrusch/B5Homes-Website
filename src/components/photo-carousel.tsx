"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Pause, Play } from "lucide-react";
import type { Photo } from "@/data/photos";
import { img } from "@/data/photos";
import { Lightbox } from "@/components/lightbox";
import { responsive } from "@/lib/utils";

const INTERVAL = 6000;

export function PhotoCarousel({ photos }: { photos: Photo[] }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const [box, setBox] = useState<number | null>(null);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const thumbs = useRef<HTMLDivElement>(null);

  const go = useCallback((d: number) => setI((v) => (v + d + photos.length) % photos.length), [photos.length]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = playing && !hover && inView && box === null;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => go(1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [running, i, go]);

  useEffect(() => {
    // Scroll only the thumbnail strip horizontally — never the page.
    const box = thumbs.current;
    const el = box?.children[i] as HTMLElement | undefined;
    if (box && el) box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [i]);

  const p = photos[i];

  return (
    <div
      ref={root}
      className="relative"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photo highlights"
    >
      <div
        className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-[var(--forest)] shadow-[var(--shadow-lift)] sm:aspect-[16/10] lg:aspect-[16/9]"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          startX.current = null;
        }}
      >
        {photos.map((ph, k) => (
           
          <img
            key={ph.file}
            {...responsive(img(ph, 1600))}
            alt={ph.caption}
            loading={k < 2 ? "eager" : "lazy"}
            draggable={false}
            className="absolute inset-0 h-full w-full select-none object-cover"
            style={{
              opacity: k === i ? 1 : 0,
              transform: k === i ? "scale(1)" : "scale(1.04)",
              transition: "opacity 1s ease, transform 6.5s ease-out",
            }}
            aria-hidden={k !== i}
          />
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white md:p-8">
          <div aria-live="polite">
            <p className="tabular text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
              {String(i + 1).padStart(2, "0")} — {String(photos.length).padStart(2, "0")}
            </p>
            <p className="display mt-2 max-w-xl text-xl leading-snug md:text-3xl">{p.caption}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={() => setPlaying((v) => !v)} aria-label={playing ? "Pause slideshow" : "Play slideshow"} className="hidden h-11 w-11 place-items-center rounded-full bg-white/15 backdrop-blur hover:bg-white/30 sm:grid">
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button type="button" onClick={() => setBox(i)} aria-label="Open full screen" className="grid h-11 w-11 place-items-center rounded-full bg-white/15 backdrop-blur hover:bg-white/30">
              <Expand className="h-4 w-4" />
            </button>
          </div>
        </div>

        <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 hidden h-12 w-12 sm:grid -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition hover:bg-white md:left-6">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute right-3 top-1/2 hidden h-12 w-12 sm:grid -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition hover:bg-white md:right-6">
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* progress */}
        <div className="absolute inset-x-0 top-0 flex gap-1.5 p-4 md:p-6">
          {photos.map((ph, k) => (
            <span key={ph.file} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
              <span
                className="block h-full bg-white"
                style={{
                  width: k < i ? "100%" : k === i ? (running ? "100%" : "35%") : "0%",
                  transition: k === i && running ? `width ${INTERVAL}ms linear` : "width .3s ease",
                }}
              />
            </span>
          ))}
        </div>
      </div>

      <div ref={thumbs} className="no-scrollbar relative mt-4 flex gap-3 overflow-x-auto p-1 lg:justify-center">
        {photos.map((ph, k) => (
          <button
            key={ph.file}
            type="button"
            onClick={() => setI(k)}
            aria-label={`Show photo ${k + 1}: ${ph.caption}`}
            aria-current={k === i}
            className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl transition md:h-20 md:w-32"
            style={{ outline: k === i ? "2.5px solid var(--brick)" : "none", outlineOffset: 2, opacity: k === i ? 1 : 0.6 }}
          >
            <img src={img(ph, 800)} alt="" loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      <Lightbox photos={photos} index={box} onClose={() => setBox(null)} onIndex={setBox} />
    </div>
  );
}
