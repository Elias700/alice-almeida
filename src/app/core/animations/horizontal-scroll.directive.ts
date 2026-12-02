import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';
import { MM_CONDITIONS, MmFlags, ScrollAnimationService } from './scroll-animation.service';

/**
 * Port de loc-scroll-area do clone: galeria em scroll horizontal com pin (desktop).
 * O host é a janela; o filho [data-track] é o trilho. No celular é um carrossel
 * nativo com scroll-snap (CSS), sem pin.
 */
@Directive({ selector: '[appHorizontalScroll]' })
export class HorizontalScrollDirective {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.run(el, destroyRef, ({ gsap }) => {
        const track = el.querySelector<HTMLElement>('[data-track]');
        if (!track) return;
        const mm = gsap.matchMedia();
        mm.add(MM_CONDITIONS, (ctx) => {
          const { desktop } = ctx.conditions as unknown as MmFlags;
          if (!desktop) return;
          el.classList.add('is-horizontal');
          const distance = () => Math.max(0, track.scrollWidth - el.clientWidth);
          // Pin de no máximo ~250% da altura da tela
          const pinLength = () => Math.min(distance(), window.innerHeight * 2.5);
          gsap.to(track, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top top',
              end: () => `+=${pinLength()}`,
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
          return () => el.classList.remove('is-horizontal');
        });
        return () => mm.revert();
      });
    });
  }
}
