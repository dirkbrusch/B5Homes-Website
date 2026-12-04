import type { Metadata } from "next";
import { SITE } from "@/data/property";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How this website handles your data.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <section className="pb-24 pt-[calc(var(--header-h)+64px)]">
      <div className="wrap-narrow prose-b5">
        <h1 className="h2">Privacy</h1>
        <div className="lead mt-6 space-y-4">
          <p>This website is a brochure for our vacation home. It has no forms, no accounts and no payment.</p>
          <p>
            We do not use advertising or analytics cookies. Fonts, photos and the video are served from this site. Your browser
            may store a small counter of clicks on the Airbnb and Vrbo buttons locally on your own device; it is never sent to us.
          </p>
          <p>
            The Greenville page shows three YouTube videos. Nothing is loaded from YouTube until you press play; then the video
            plays from youtube-nocookie.com, YouTube&apos;s privacy-enhanced mode, and Google&apos;s privacy policy applies.
          </p>
          <p>
            When you continue to Airbnb or Vrbo, or open Google Maps or an event website, their privacy policies apply. Your
            chosen dates and guest count are passed to Airbnb or Vrbo in the link so you don&apos;t have to enter them again.
          </p>
          <p>
            Questions: <a href={`mailto:${SITE.email}`} className="font-semibold text-ink">{SITE.email}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
