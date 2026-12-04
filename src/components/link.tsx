import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * Link ohne Vorabladen (Prüfbericht 21.11.2026).
 * Next lädt sonst für jeden sichtbaren Link die Zielseite samt Titelbild vorab (≈1,4 MB je Seite)
 * und fragt im statischen Export Dateien an, die es nicht gibt (8 × 404 je Seite).
 */
export default function Link(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}
