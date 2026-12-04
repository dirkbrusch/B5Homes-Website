import type { ReactNode } from "react";
import { responsive } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  alt,
  credit,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  image: string;
  alt: string;
  credit?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-[var(--forest)] text-white">
      <img {...responsive(image)} alt={alt} className="hero-zoom absolute inset-0 -z-10 h-full w-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(15,26,20,.55)_0%,rgba(15,26,20,.1)_40%,rgba(15,26,20,.85)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(12,22,16,.6)_0%,rgba(12,22,16,.25)_45%,rgba(12,22,16,0)_75%)]" />
      <div className="wrap w-full pb-14 pt-36 md:pb-20">
        <p className="eyebrow rise !text-white/90 [text-shadow:0_1px_2px_rgba(0,0,0,.5)]">{eyebrow}</p>
        <h1 className="display rise d1 mt-5 max-w-4xl text-[clamp(2.6rem,6.4vw,5.6rem)] text-balance">{title}</h1>
        {lead && <p className="rise d2 mt-6 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">{lead}</p>}
        {children && <div className="rise d3 mt-9">{children}</div>}
      </div>
      {credit && <p className="absolute bottom-3 right-4 text-[0.65rem] text-white/55">{credit}</p>}
    </section>
  );
}
