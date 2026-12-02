import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { MM_CONDITIONS, MmFlags, ScrollAnimationService } from './scroll-animation.service';

/**
 * Assinatura "sem restrições": cada [data-swap] tem .swap__old (palavra proibitiva),
 * um traço SVG .swap__line (pathLength=1) e .swap__new (palavra nova).
 * O CSS já mostra o estado FINAL (riscado + nova palavra) — sem JS nada fica vazio.
 * Desktop: pin curto com scrub. Celular: cada troca acontece em sequência, sem pin.
 */
@Directive({ selector: '[appStrikeSwap]' })
export class StrikeSwapDirective {
  /** Duração do pin no desktop, em % da altura da tela (máx. ~150). */
  readonly swapPin = input(130);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.run(el, destroyRef, ({ gsap, ScrollTrigger }) => {
        const items = Array.from(el.querySelectorAll<HTMLElement>('[data-swap]'));
        const mm = gsap.matchMedia();

        const build = (item: HTMLElement, tl: gsap.core.Timeline) => {
          const old = item.querySelector('.swap__old');
          const line = item.querySelectorAll('.swap__line path');
          const fresh = item.querySelector('.swap__new');
          tl.fromTo(old, { opacity: 1 }, { opacity: 1, duration: 0.15 })
            .fromTo(line, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.55, ease: 'aaInOut' })
            .to(old, { opacity: 0.58, duration: 0.35 }, '-=0.15')
            .fromTo(
              fresh,
              { opacity: 0, yPercent: 70, rotate: -3 },
              { opacity: 1, yPercent: 0, rotate: 0, duration: 0.6 },
              '-=0.25',
            );
          return tl;
        };

        mm.add(MM_CONDITIONS, (ctx) => {
          const { desktop, reduce } = ctx.conditions as unknown as MmFlags;
          if (reduce) return;

          if (desktop) {
            const tl = gsap.timeline({
              defaults: { ease: 'aaOut' },
              scrollTrigger: {
                trigger: el,
                start: 'top top',
                end: `+=${this.swapPin()}%`,
                pin: true,
                scrub: 0.6,
              },
            });
            items.forEach((item, i) => {
              const sub = build(item, gsap.timeline());
              tl.add(sub, i === 0 ? 0 : '-=0.35');
            });
            tl.to({}, { duration: 0.4 }); // respiro no fim do pin
            return;
          }

          // Celular: em sequência, cada uma ao entrar na tela
          items.forEach((item) => {
            const tl = build(item, gsap.timeline({ paused: true, defaults: { ease: 'aaOut' } }));
            ScrollTrigger.create({ trigger: item, start: 'top 82%', once: true, onEnter: () => void tl.play() });
          });
        });

        return () => mm.revert();
      });
    });
  }
}
