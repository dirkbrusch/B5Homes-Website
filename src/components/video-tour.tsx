"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

export function VideoTour() {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[22px] bg-black shadow-[var(--shadow-lift)]">
      <video
        ref={ref}
        className="h-full w-full object-cover"
        controls={started}
        preload="none"
        playsInline
        poster="/videos/b5-home-tour-poster.webp"
        aria-label="Video walk-through of B5 Home Greenville"
      >
        <source src="/videos/b5-home-tour-1080p.mp4" type="video/mp4" />
      </video>
      {!started && (
        <button
          type="button"
          onClick={() => {
            setStarted(true);
            ref.current?.play();
          }}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-3 md:gap-5 bg-gradient-to-t from-black/75 via-black/35 to-black/30 text-white [text-shadow:0_1px_3px_rgba(0,0,0,.6)]"
          aria-label="Play the 72-second video tour"
        >
          <span className="mb-2 grid h-16 w-16 place-items-center md:h-24 md:w-24 rounded-full bg-white/95 text-[var(--brick)] shadow-2xl transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-1 h-7 w-7 fill-current md:h-9 md:w-9" />
          </span>
          <span className="display text-2xl md:text-3xl">Walk through the house</span>
          <span className="hidden text-sm text-white/90 sm:block">72 seconds · front door to porch</span>
        </button>
      )}
    </div>
  );
}
