import type { Metadata } from "next";
import credits from "@/data/credits.json";

export const metadata: Metadata = {
  title: "Photo Credits",
  description: "Credits and licenses for area photos used on this website.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/credits" },
};

type C = { title: string; author: string; license: string; source: string };

export default function Credits() {
  const list = Object.entries(credits as Record<string, C>);
  return (
    <section className="pb-24 pt-[calc(var(--header-h)+64px)]">
      <div className="wrap-narrow">
        <h1 className="h2">Photo credits</h1>
        <p className="lead mt-4">
          Photos of the house are our own. Area photos come from Wikimedia Commons and are used under the licenses below. Some were
          resized and compressed for the web; no other changes were made.
        </p>
        <ul className="mt-10 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {list.map(([slug, c]) => (
            <li key={slug} className="flex flex-wrap items-center gap-4 py-4">
              <img src={`/images/area/${slug}-800.webp`} alt="" className="h-14 w-20 rounded-lg object-cover" loading="lazy" />
              <div className="min-w-0 flex-1 text-sm">
                <p className="font-semibold">{c.title}</p>
                <p className="text-[var(--muted)]">
                  {c.author} · {c.license} ·{" "}
                  <a href={c.source} target="_blank" rel="noopener" className="underline">
                    Source
                  </a>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
