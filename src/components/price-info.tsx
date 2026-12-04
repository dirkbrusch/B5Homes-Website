import { CalendarX2, ShieldCheck, Tag } from "lucide-react";
import { PRICE_SAMPLES, PRICES_CHECKED, CANCELLATION, DEPOSIT } from "@/data/property";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export function PriceInfo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="card p-6 md:p-7">
      <div className="flex items-center gap-3">
        <Tag className="h-5 w-5 text-[var(--brick)]" aria-hidden />
        <p className="font-semibold">What a stay costs</p>
      </div>
      <p className="mt-1 text-sm text-[var(--muted)]">Totals as quoted on Vrbo, all platform fees included.</p>
      <ul className="mt-4 divide-y divide-[var(--line)]">
        {PRICE_SAMPLES.map((p) => (
          <li key={p.label} className="flex items-baseline justify-between gap-4 py-3">
            <span>
              <span className="block font-medium">{p.label}</span>
              <span className="block text-[0.8rem] text-[var(--muted)]">
                {p.dates} · {p.nights} nights{p.note ? ` · ${p.note}` : ""}
              </span>
            </span>
            <span className="text-right">
              <span className="display block text-2xl tabular">{usd(p.total)}</span>
              <span className="block whitespace-nowrap text-[0.8rem] text-[var(--muted)] tabular">about {usd(Math.round(p.total / p.nights))} a night</span>
            </span>
          </li>
        ))}
      </ul>
      {!compact && (
        <div className="mt-4 space-y-3 border-t border-[var(--line)] pt-4 text-sm">
          <p className="flex gap-3">
            <CalendarX2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--moss)]" aria-hidden />
            <span>{CANCELLATION}</span>
          </p>
          <p className="flex gap-3">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--moss)]" aria-hidden />
            <span>{DEPOSIT}</span>
          </p>
        </div>
      )}
      <p className="mt-4 text-[0.8rem] text-[var(--muted)]">
        Prices checked {PRICES_CHECKED}. They change with season and events; the platform shows your exact total before you pay.
      </p>
    </div>
  );
}
