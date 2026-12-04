import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/** 800-px-Fassung eines großen Bildes: /images/house/1600/x.webp -> /800/x.webp, sonst x.webp -> x-800.webp */
export function small(src: string) {
  return src.includes("/1600/") ? src.replace("/1600/", "/800/") : src.replace(/\.webp$/, "-800.webp")
}

/** srcSet für bildschirmbreite Bilder: Handys laden die 800-px-Fassung (Prüfbericht 21.11.2026) */
export function responsive(src: string) {
  return { src, srcSet: `${small(src)} 800w, ${src} 1600w`, sizes: "100vw" }
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
