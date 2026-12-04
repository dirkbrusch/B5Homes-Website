"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, Minus, Plus, RefreshCw } from "lucide-react";
import { airbnbLink, vrboLink, FACTS } from "@/data/property";

type Range = { start: string; end: string }; // end = check-out day (exclusive)
type Availability = { updatedAt: string | null; sources: string[]; booked: Range[] };

const DAY = 86400000;
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const fmt = (s: string) => parse(s).toLocaleDateString("en-US", { month: "short", day: "numeric" });

function MonthGrid({
  year,
  month,
  today,
  booked,
  checkIn,
  checkOut,
  hover,
  onPick,
  onHover,
}: {
  year: number;
  month: number;
  today: string;
  booked: Set<string>;
  checkIn: string | null;
  checkOut: string | null;
  hover: string | null;
  onPick: (d: string) => void;
  onHover: (d: string | null) => void;
}) {
  const first = new Date(year, month, 1);
  const days = new Date(year, month + 1, 0).getDate();
  const lead = first.getDay();
  let cells: (string | null)[] = [...Array(lead).fill(null), ...Array.from({ length: days }, (_, k) => iso(new Date(year, month, k + 1)))];
  // Skip whole weeks that are already in the past.
  while (cells.length > 7 && cells.slice(0, 7).every((c) => c === null || c < today)) cells = cells.slice(7);
  const end = checkOut ?? (checkIn && hover && hover > checkIn ? hover : null);

  return (
    <div>
      <p className="mb-3 text-center font-semibold">{first.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
      <div className="grid grid-cols-7 text-center text-[0.7rem] font-semibold uppercase tracking-wider text-[var(--muted)]">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, k) => (
          <span key={k} className="py-1">{d}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((d, k) => {
          if (!d) return <span key={k} />;
          const past = d < today;
          const isBooked = booked.has(d);
          // A booked night can still be a check-out day if the previous night is free.
          const disabled = past || (isBooked && !(checkIn && !checkOut && d > checkIn));
          const selected = d === checkIn || d === checkOut;
          const inRange = checkIn && end && d > checkIn && d < end;
          return (
            <button
              key={d}
              type="button"
              disabled={disabled}
              onClick={() => onPick(d)}
              onMouseEnter={() => onHover(d)}
              onMouseLeave={() => onHover(null)}
              aria-label={`${parse(d).toDateString()}${isBooked ? " — booked" : ""}`}
              aria-pressed={selected}
              className="relative mx-auto grid h-10 w-full place-items-center text-sm tabular transition"
              style={{
                background: selected ? "var(--forest)" : inRange ? "var(--sage)" : "transparent",
                color: selected ? "#fff" : disabled ? "rgba(23,35,29,.28)" : "var(--ink)",
                borderRadius: selected ? 999 : inRange ? 0 : 999,
                textDecoration: isBooked && !past ? "line-through" : "none",
                fontWeight: selected ? 700 : 500,
                cursor: disabled ? "not-allowed" : "pointer",
              }}
            >
              {Number(d.slice(8))}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// The calendar depends on today's date. The static HTML is built on another day,
// so it is drawn only in the browser (otherwise React reports a hydration mismatch, #418).
const noopSubscribe = () => () => {};

export function AvailabilityCalendar() {
  // false while prerendering and during hydration, true in the browser afterwards
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  if (!mounted) {
    return (
      <div className="card overflow-hidden" aria-busy="true">
        <div className="border-b border-[var(--line)] px-5 py-4 md:px-7">
          <p className="font-semibold">Pick your dates</p>
          <p className="text-[0.85rem] text-[var(--muted)]">Loading availability…</p>
        </div>
        <div className="min-h-[34rem]" />
      </div>
    );
  }
  return <CalendarBody />;
}

function CalendarBody() {
  const [data, setData] = useState<Availability | null>(null);
  const [failed, setFailed] = useState(false);
  const now = new Date();
  const today = iso(now);
  const [offset, setOffset] = useState(0);
  const [checkIn, setCheckIn] = useState<string | null>(null);
  const [checkOut, setCheckOut] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);

  // Pre-fill from links like /book?in=2027-05-07&out=2027-05-10 (used by the events page).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const a = q.get("in");
    const b = q.get("out");
    const re = /^\d{4}-\d{2}-\d{2}$/;
    if (a && re.test(a) && a >= today) {
      const d = parse(a);
      const months = (d.getFullYear() - now.getFullYear()) * 12 + d.getMonth() - now.getMonth();
      setCheckIn(a);
      if (b && re.test(b) && b > a) setCheckOut(b);
      setOffset(Math.max(0, Math.min(11, months)));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fetch("/data/availability.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setData)
      .catch(() => setFailed(true));
  }, []);

  const booked = useMemo(() => {
    const s = new Set<string>();
    data?.booked.forEach((r) => {
      for (let t = parse(r.start).getTime(); t < parse(r.end).getTime(); t += DAY) s.add(iso(new Date(t)));
    });
    return s;
  }, [data]);

  const synced = !!data && data.sources.length > 0;

  function pick(d: string) {
    if (!checkIn || checkOut || d <= checkIn) {
      if (booked.has(d)) return;
      setCheckIn(d);
      setCheckOut(null);
      return;
    }
    // ensure no booked night inside the range
    for (let t = parse(checkIn).getTime(); t < parse(d).getTime(); t += DAY) {
      if (booked.has(iso(new Date(t)))) {
        setCheckIn(booked.has(d) ? null : d);
        setCheckOut(null);
        return;
      }
    }
    setCheckOut(d);
  }

  const nights = checkIn && checkOut ? Math.round((parse(checkOut).getTime() - parse(checkIn).getTime()) / DAY) : 0;
  const base = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  const next = new Date(now.getFullYear(), now.getMonth() + offset + 1, 1);

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-4 md:px-7">
        <div>
          <p className="font-semibold">Pick your dates</p>
          <p className="flex items-center gap-1.5 text-[0.85rem] text-[var(--muted)]">
            <RefreshCw className="h-3 w-3" aria-hidden />
            {synced
              ? `Synced with ${data!.sources.join(" & ")}${data!.updatedAt ? ` · updated ${new Date(data!.updatedAt).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}` : ""}`
              : failed || data
                ? "Pick any dates; Airbnb or Vrbo confirms they're free in the next step."
                : "Loading availability…"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="cal-month">Jump to month</label>
          <select
            id="cal-month"
            value={offset}
            onChange={(e) => setOffset(Number(e.target.value))}
            className="h-10 rounded-full border border-[var(--line)] bg-white px-3 text-sm font-semibold"
          >
            {Array.from({ length: 12 }).map((_, k) => {
              const d = new Date(now.getFullYear(), now.getMonth() + k, 1);
              return (
                <option key={k} value={k}>
                  {d.toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                </option>
              );
            })}
          </select>
          <button type="button" disabled={offset === 0} onClick={() => setOffset((o) => Math.max(0, o - 1))} aria-label="Previous month" className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] disabled:opacity-30">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" disabled={offset >= 11} onClick={() => setOffset((o) => Math.min(11, o + 1))} aria-label="Next month" className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] disabled:opacity-30">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="grid gap-8 px-5 py-6 md:grid-cols-2 md:px-7">
        <MonthGrid year={base.getFullYear()} month={base.getMonth()} today={today} booked={booked} checkIn={checkIn} checkOut={checkOut} hover={hover} onPick={pick} onHover={setHover} />
        <div className="hidden md:block">
          <MonthGrid year={next.getFullYear()} month={next.getMonth()} today={today} booked={booked} checkIn={checkIn} checkOut={checkOut} hover={hover} onPick={pick} onHover={setHover} />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-5 pb-4 text-xs text-[var(--muted)] md:px-7">
        <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-[var(--forest)]" /> Your dates</span>
        {synced && <span className="inline-flex items-center gap-2"><span className="line-through">14</span> Crossed out = already booked</span>}
        <span>Check-in {FACTS.checkIn} · Check-out {FACTS.checkOut}</span>
      </div>

      <div className="border-t border-[var(--line)] bg-[var(--cream)] px-5 py-5 md:px-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-[var(--muted)]">{checkIn ? (checkOut ? "Your stay" : "Now pick your check-out day") : "Select a check-in day"}</p>
            <p className="display text-2xl">
              {checkIn ? fmt(checkIn) : <span className="text-[var(--muted)]">Check-in</span>} <span className="text-[var(--muted)]">→</span>{" "}
              {checkOut ? fmt(checkOut) : <span className="text-[var(--muted)]">Check-out</span>}
              {nights > 0 && <span className="ml-2 text-base font-sans text-[var(--muted)]">({nights} night{nights > 1 ? "s" : ""})</span>}
            </p>
          </div>
          <div className="flex items-center gap-3" aria-label="Guests">
            <span className="text-sm font-semibold">Guests <span className="font-normal text-[var(--muted)]">(incl. kids)</span></span>
            <button type="button" aria-label="Fewer guests" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="grid h-9 w-9 place-items-center rounded-full border border-[var(--line)] bg-white">
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-5 text-center font-semibold tabular" aria-live="polite">{guests}</span>
            <button type="button" aria-label="More guests" onClick={() => setGuests((g) => Math.min(FACTS.guests, g + 1))} className="grid h-9 w-9 place-items-center rounded-full border border-[var(--line)] bg-white">
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {checkOut ? (
            <>
              <a href={airbnbLink(checkIn ?? undefined, checkOut, guests)} target="_blank" rel="noopener" className="btn btn-primary w-full">
                See total on Airbnb
              </a>
              <a href={vrboLink(checkIn ?? undefined, checkOut, guests)} target="_blank" rel="noopener" className="btn btn-outline w-full">
                See total on Vrbo
              </a>
            </>
          ) : (
            <button
              type="button"
              className="btn btn-primary w-full sm:col-span-2"
              aria-live="polite"
              onClick={(e) => {
                const card = (e.currentTarget as HTMLElement).closest(".card");
                card?.scrollIntoView({ behavior: "smooth", block: "start" });
                const first = card?.querySelector<HTMLButtonElement>("button[aria-pressed]:not([disabled])");
                window.setTimeout(() => first?.focus(), 400);
              }}
            >
              {checkIn ? "Now choose your check-out date" : "Choose dates"}
            </button>
          )}
        </div>
        <p className="mt-3 text-center text-[0.8rem] text-[var(--muted)]">
          Your dates and guest count carry over; you see the exact total before paying.{" "}
          {!checkOut && (
            <>
              Or browse{" "}
              <a href={airbnbLink()} target="_blank" rel="noopener" className="underline">Airbnb</a> /{" "}
              <a href={vrboLink()} target="_blank" rel="noopener" className="underline">Vrbo</a> without dates.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
