import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { MM_CONDITIONS, MmFlags, ScrollAnimationService } from './scroll-animation.service';

/** Port de initAllParallax (ctn-up/ctn-down) do clone: deslocamento em scrub. */
@Directive({ selector: '[appParallax]' })
export class ParallaxDirective {
  /** Deslocamento em % da altura do próprio elemento (positivo = desce). */
  readonly appParallax = input<number | ''>(12);
  /** Também no celular (mais suave). */
  readonly parallaxMobile = input(false);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.run(el, destroyRef, ({ gsap }) => {
        const mm = gsap.matchMedia();
        mm.add(MM_CONDITIONS, (ctx) => {
          const { desktop, reduce } = ctx.conditions as unknown as MmFlags;
          if (reduce || (!desktop && !this.parallaxMobile())) return;
          const amount = (Number(this.appParallax()) || 12) * (desktop ? 1 : 0.5);
          gsap.fromTo(
            el,
            { yPercent: -amount },
            {
              yPercent: amount,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
            },
          );
        });
        return () => mm.revert();
      });
    });
  }
}
