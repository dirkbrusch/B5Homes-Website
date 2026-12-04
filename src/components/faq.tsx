import { Plus } from "lucide-react";
import { FAQ } from "@/data/property";

export function Faq({ limit, pick, structuredData }: { limit?: number; pick?: number[]; structuredData?: boolean }) {
  const items = pick ? pick.map((i) => FAQ[i]) : limit ? FAQ.slice(0, limit) : FAQ;
  // FAQPage markup only on the one page that shows the full list (Google: mark up one instance per site).
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      {items.map((f) => (
        <details key={f.q} className="group py-2">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus className="h-5 w-5 shrink-0 text-[var(--brick)] transition-transform duration-300 group-open:rotate-45" aria-hidden />
          </summary>
          <p className="pb-5 pr-10 text-[var(--muted)]">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
