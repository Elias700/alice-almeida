import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { MM_CONDITIONS, MmFlags, ScrollAnimationService } from './scroll-animation.service';

/**
 * Máscara orgânica: a foto nasce de um círculo que cresce (clip-path) até a forma
 * orgânica final (border-radius do CSS). Elementos [data-blob] dentro do host
 * giram devagar com o scroll no desktop.
 */
@Directive({ selector: '[appOrganicMask]' })
export class OrganicMaskDirective {
  /** 'enter' = ao entrar na tela; 'none' = só o giro dos blobs (ex.: hero, que tem entrada em CSS). */
  readonly appOrganicMask = input<'enter' | 'none' | ''>('enter');

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.run(el, destroyRef, ({ gsap }) => {
        const mm = gsap.matchMedia();
        mm.add(MM_CONDITIONS, (ctx) => {
          const { desktop, reduce } = ctx.conditions as unknown as MmFlags;
          if (reduce) return;
          const mask = el.querySelector<HTMLElement>('[data-mask]') ?? el;
          const img = mask.querySelector('img');

          if (this.appOrganicMask() !== 'none') {
            const tl = gsap.timeline({
              scrollTrigger: { trigger: el, start: 'top 85%', once: true },
              onComplete: () => gsap.set(mask, { clearProps: 'clipPath' }),
            });
            tl.fromTo(
              mask,
              { clipPath: 'circle(0% at 50% 62%)' },
              { clipPath: 'circle(75% at 50% 50%)', duration: 1.25, ease: 'aaInOut' },
            );
            if (img) tl.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 1.5, clearProps: 'scale' }, 0);
          }

          if (desktop) {
            el.querySelectorAll<HTMLElement>('[data-blob]').forEach((blob, i) => {
              gsap.fromTo(
                blob,
                { rotate: i % 2 ? 12 : -12 },
                {
                  rotate: i % 2 ? -18 : 18,
                  ease: 'none',
                  scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
                },
              );
            });
          }
        });
        return () => mm.revert();
      });
    });
  }
}
