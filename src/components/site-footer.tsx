import Link from "@/components/link";
import { Mail } from "lucide-react";
import { Wordmark } from "@/components/wordmark";
import { BOOKING, SITE } from "@/data/property";
import { NAV } from "@/data/nav";

export function SiteFooter() {
  const year = 2026;
  return (
    <footer className="bg-forest-grain grain pb-28 pt-20 md:pb-12">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Wordmark light />
            <p className="mt-6 max-w-sm text-[0.98rem] leading-relaxed text-white/75">
              A quiet three-bedroom home with a screened porch among the trees, fifteen minutes from downtown
              Greenville.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={BOOKING.airbnb} target="_blank" rel="noopener" className="btn btn-light !min-h-[46px]">
                Airbnb listing
              </a>
              <a href={BOOKING.vrbo} target="_blank" rel="noopener" className="btn btn-light !min-h-[46px]">
                Vrbo listing
              </a>
            </div>
          </div>
          <div>
            <p className="eyebrow on-dark">Explore</p>
            <ul className="mt-5 space-y-1 text-white/85 md:space-y-3">
              {[{ href: "/", label: "Home" }, ...NAV, { href: "/book", label: "Book your stay" }].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="inline-flex min-h-11 items-center no-underline hover:text-white md:min-h-0">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow on-dark">Questions?</p>
            <p className="mt-5 text-white/80">By email we usually answer within a few hours; on Airbnb within an hour.</p>
            <a href={`mailto:${SITE.email}`} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-white no-underline hover:text-[var(--honey)]">
              <Mail className="h-4 w-4" aria-hidden /> {SITE.email}
            </a>
            <p className="mt-6">
              <Link href="/contact" className="inline-flex min-h-11 items-center text-white/80 underline-offset-4 hover:text-white md:min-h-0">
                Contact page
              </Link>
            </p>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-white/15 pt-8 text-sm text-white/75 md:flex-row md:items-center md:justify-between">
          <p>© {year} B5 Home Greenville · a B5 Homes property</p>
          <p>
            Ratings as shown on Airbnb and Vrbo, {SITE.ratingsCheckedOn}. ·{" "}
            <Link href="/credits" className="underline underline-offset-4 hover:text-white">
              Photo credits
            </Link>{" "}
            ·{" "}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-white">
              Privacy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
