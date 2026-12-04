"use client";

import Link from "@/components/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Star } from "lucide-react";
import { RATINGS } from "@/data/property";
import { Wordmark } from "@/components/wordmark";
import { NAV } from "@/data/nav";


/** Pages whose first section is a dark full-bleed hero (header starts transparent). */
const DARK_HERO = ["/", "/the-house", "/greenville", "/things-to-do", "/neighborhood"];

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overHero = DARK_HERO.includes(pathname.replace(/\/$/, "") || "/");
  const solid = scrolled || !overHero || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the route changes (state adjusted during render, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="site-header" data-solid={solid ? "true" : "false"}>
      <div className="wrap flex h-full items-center justify-between gap-6">
        <Link href="/" aria-label="B5 Home Greenville — home" className="no-underline">
          <Wordmark light={!solid} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="nav-link"
              aria-current={pathname === n.href ? "page" : undefined}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className={`hidden items-center gap-1.5 text-sm font-semibold xl:inline-flex ${solid ? "text-ink" : "text-white"}`}>
            <Star className="h-4 w-4 fill-[var(--honey)] text-[var(--honey)]" aria-hidden />
            {RATINGS.airbnb.score} Airbnb · {RATINGS.vrbo.score} Vrbo
          </span>
          <Link href="/book" className="btn btn-primary hidden !min-h-[44px] sm:inline-flex">
            Check availability
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto bg-[var(--paper)] lg:hidden" style={{ animation: "fadein .25s ease" }}>
          <nav aria-label="Mobile" className="wrap flex flex-col py-6">
            {[{ href: "/", label: "Home" }, ...NAV, { href: "/book", label: "Book your stay" }, { href: "/contact", label: "Contact" }].map((n) => (
              <Link key={n.href} href={n.href} className="display border-b border-[var(--line)] py-4 text-3xl text-ink no-underline">
                {n.label}
              </Link>
            ))}
            <Link href="/book" className="btn btn-primary mt-8 w-full">
              Check availability
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
