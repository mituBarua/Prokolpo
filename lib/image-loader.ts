// Custom next/image loader for the static export: serves the pre-built WebP
// sizes made by scripts/optimize-images.mjs. Other images are served as-is.
const WIDTHS = [390, 640, 828, 1080, 1600];

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const m = src.match(/^\/projects\/(.+)\.(jpe?g|png)$/i);
  if (!m) return src;
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `/_img/${m[1]}-${w}.webp`;
}
