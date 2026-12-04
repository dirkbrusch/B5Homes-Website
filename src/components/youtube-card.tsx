"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { Video } from "@/data/area";

/* Shows our own photo first. The YouTube player (privacy-enhanced, youtube-nocookie.com)
   loads only after the visitor clicks play. */
export function YouTubeCard({ v, credit }: { v: Video; credit: string }) {
  const [on, setOn] = useState(false);
  return (
    <article className="reveal flex flex-col">
      <div className="relative aspect-video overflow-hidden rounded-[18px] bg-ink">
        {on ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
            title={`${v.title} (YouTube, ${v.channel})`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 h-full w-full text-left" aria-label={`Play on YouTube: ${v.title}, ${v.length}`}>
            <img src={`/images/area/${v.poster}-800.webp`} alt="" loading="lazy" className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-90" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-lg transition group-hover:scale-110">
              <Play className="ml-1 h-7 w-7 text-[var(--brick)]" fill="currentColor" aria-hidden />
            </span>
            <span className="absolute bottom-3 left-4 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white tabular">{v.length}</span>
            <span className="absolute bottom-2 right-3 text-[0.62rem] text-white/80 [text-shadow:0_1px_2px_rgba(0,0,0,.6)]">{credit}</span>
          </button>
        )}
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">{v.channel}</p>
      <h3 className="h3 mt-1">{v.title}</h3>
      <p className="mt-1 text-sm text-[var(--muted)]">{v.facts}</p>
      <p className="mt-2 text-[0.96rem]">{v.why}</p>
    </article>
  );
}
