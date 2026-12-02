/** Monta um srcset por extenso: "/img/foto-480.webp 480w, /img/foto-720.webp 720w". */
export function srcset(base: string, widths: readonly number[], ext: 'avif' | 'webp'): string {
  return widths.map((w) => `${base}-${w}.${ext} ${w}w`).join(', ');
}
