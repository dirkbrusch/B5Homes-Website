"use client";

import Link from "@/components/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { RATINGS } from "@/data/property";

/** Sticky booking bar on phones — appears after the hero. */
export function MobileBookBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (pathname?.startsWith("/book")) return null;
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[rgba(251,248,241,.96)] backdrop-blur md:hidden"
      style={{ transform: show ? "none" : "translateY(110%)", transition: "transform .35s ease", paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="leading-tight">
          <div className="flex items-center gap-1 text-sm font-bold">
            <Star className="h-4 w-4 fill-[var(--honey)] text-[var(--honey)]" aria-hidden />
            {RATINGS.airbnb.score} <span className="font-normal text-[var(--muted)]">Airbnb · {RATINGS.vrbo.score} Vrbo</span>
          </div>
          <div className="text-xs text-[var(--muted)]">3 bedrooms · sleeps 6</div>
        </div>
        <Link href="/book" className="btn btn-primary !min-h-[46px] !px-5">
          Check availability
        </Link>
      </div>
    </div>
  );
}
