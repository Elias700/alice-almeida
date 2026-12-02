import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';

/**
 * Intro com a logo (≤ 1s, uma vez por sessão). É 100% CSS e só aparece quando o
 * script inline do index.html adiciona .js-intro no <html> (primeira visita da
 * sessão, sem movimento reduzido). Não bloqueia o LCP: o hero já está pintado por baixo.
 */
@Component({
  selector: 'app-intro',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', class: 'no-print' },
  styleUrl: './intro.scss',
  template: `
    <div class="intro">
      <div class="intro__mark">
        <img src="/img/logo-monograma-160.webp" width="160" height="160" alt="" fetchpriority="low" />
        <svg class="intro__leaf" viewBox="0 0 140 40" fill="none">
          <path pathLength="1" d="M4 30 C 40 29, 80 24, 136 8" />
          <path pathLength="1" d="M40 28 c -4 -9 -1 -17 7 -22 c 2 9 0 17 -7 22 Z" />
          <path pathLength="1" d="M40 28 c 8 3 17 1 24 -5 c -9 -3 -17 -1 -24 5 Z" />
          <path pathLength="1" d="M84 22 c -3 -10 0 -18 9 -22 c 2 10 -1 18 -9 22 Z" />
          <path pathLength="1" d="M84 22 c 8 3 17 1 23 -6 c -9 -3 -17 0 -23 6 Z" />
        </svg>
      </div>
    </div>
  `,
})
export class Intro {
  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      // remove do DOM depois da animação para não pesar
      const t = setTimeout(() => host.remove(), 1400);
      destroyRef.onDestroy(() => clearTimeout(t));
    });
  }
}
