import type { Metadata } from "next";
import { Mail, Clock, MessageCircle } from "lucide-react";
import { SITE, BOOKING, HOST } from "@/data/property";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about B5 Home Greenville? Email us — we usually answer within an hour.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <section className="bg-[var(--cream)] pb-24 pt-[calc(var(--header-h)+64px)]">
      <div className="wrap-narrow">
        <p className="eyebrow rise">Contact</p>
        <h1 className="display rise d1 mt-5 text-[clamp(2.6rem,6vw,4.8rem)]">
          Questions? <em>Ask Dirk and Laura.</em>
        </h1>
        <p className="lead rise d2 mt-6 max-w-xl">
          Questions about dates, longer stays, baby gear or the area? Write to {HOST.name} and {HOST.coHost}. We usually reply within a few hours, often much faster.
        </p>
        <div className="rise d3 mt-12 grid gap-5 md:grid-cols-2">
          <a href={`mailto:${SITE.email}`} className="card group p-7 no-underline transition hover:-translate-y-0.5">
            <Mail className="h-7 w-7 text-[var(--brick)]" strokeWidth={1.6} aria-hidden />
            <p className="mt-4 text-lg font-semibold">Email</p>
            <p className="mt-1 text-[var(--muted)]">{SITE.email}</p>
          </a>
          <div className="card p-7">
            <MessageCircle className="h-7 w-7 text-[var(--brick)]" strokeWidth={1.6} aria-hidden />
            <p className="mt-4 text-lg font-semibold">Already booked?</p>
            <p className="mt-1 text-[var(--muted)]">Message us in the Airbnb or Vrbo app — that keeps everything about your stay in one place.</p>
            <div className="mt-4 flex gap-3 text-sm font-semibold">
              <a href={BOOKING.airbnb} target="_blank" rel="noopener" className="text-[var(--color-airbnb)]">Airbnb</a>
              <a href={BOOKING.vrbo} target="_blank" rel="noopener" className="text-[var(--color-vrbo)]">Vrbo</a>
            </div>
          </div>
        </div>
        <div className="rise d4 card mt-5 p-7">
          <p className="text-lg font-semibold">Who answers</p>
          <p className="mt-2 text-[var(--muted)]">
            {HOST.name} owns the home and has hosted it for {HOST.years} years as an Airbnb Superhost. {HOST.coHost} manages it locally in Greenville
            and is your contact for anything during your stay.
          </p>
        </div>
        <p className="rise d4 mt-8 inline-flex items-center gap-2 text-sm text-[var(--muted)]">
          <Clock className="h-4 w-4" aria-hidden /> Superhost · 100% response rate on Airbnb
        </p>
      </div>
    </section>
  );
}
