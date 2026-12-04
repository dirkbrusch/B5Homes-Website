"use client";

import { useMemo, useState } from "react";
import { Expand } from "lucide-react";
import { GALLERY as PHOTOS, ROOMS, img, type Room } from "@/data/photos";
import { Lightbox } from "@/components/lightbox";

export function Gallery() {
  const [room, setRoom] = useState<Room | "all">("all");
  const [box, setBox] = useState<number | null>(null);
  const [all, setAll] = useState(false);
  const list = useMemo(() => (room === "all" ? PHOTOS : PHOTOS.filter((p) => p.room === room)), [room]);

  return (
    <div>
      <div className="sticky top-[var(--header-h)] z-20 -mx-4 bg-[rgba(251,248,241,.94)] px-4 py-3 backdrop-blur">
        <div className="no-scrollbar flex gap-2 overflow-x-auto" role="group" aria-label="Filter photos by room">
          {ROOMS.map((r) => {
            const n = r.id === "all" ? PHOTOS.length : PHOTOS.filter((p) => p.room === r.id).length;
            return (
              <button key={r.id} type="button" className="chip min-h-[40px] shrink-0 px-4" aria-pressed={room === r.id} onClick={() => { setRoom(r.id); setAll(false); }}>
                {r.label} <span className="opacity-60">{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-2 sm:auto-rows-[220px] sm:gap-3 md:auto-rows-[260px] md:grid-cols-4 md:gap-4">
        {list.map((p, k) => {
          // "All": three 2x2 tiles (k = 0, 6, 12) -> 23 photos fill a 4-column grid with no gaps.
          const big = room === "all" ? [0, 2, 18].includes(k) : k === 0 && list.length > 2;
          const hideOnPhone = !all && k >= 8;
          return (
            <button
              key={p.file}
              type="button"
              onClick={() => setBox(k)}
              className={`group relative overflow-hidden rounded-[16px] bg-[var(--sand)] text-left ${big ? "col-span-2 row-span-2" : ""} ${hideOnPhone ? "max-sm:hidden" : ""}`}
              aria-label={`Open photo: ${p.caption}`}
            >
              <img src={img(p, big ? 1600 : 800)} alt={p.caption} loading={k < 4 ? "eager" : "lazy"} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-sm text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span>{p.caption}</span>
                <Expand className="h-4 w-4 shrink-0" aria-hidden />
              </span>
            </button>
          );
        })}
      </div>

      {!all && list.length > 8 && (
        <div className="mt-5 text-center sm:hidden">
          <button type="button" className="btn btn-outline w-full" onClick={() => setAll(true)}>
            Show all {list.length} photos
          </button>
        </div>
      )}

      <Lightbox photos={list} index={box} onClose={() => setBox(null)} onIndex={setBox} />
    </div>
  );
}
