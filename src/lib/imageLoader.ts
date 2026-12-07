/**
 * Static-export image loader. next/image builds a srcset from this, so each
 * viewport downloads the smallest pre-generated variant that fits
 * (`name-640.jpg`, `name-1080.jpg`, `name-1920.jpg`, see assets/photo-src).
 */
const WIDTHS = [640, 1080, 1920];

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("/images/photos/") || !src.endsWith(".jpg")) return src;
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
  return src.replace(/\.jpg$/, `-${w}.jpg`);
}
