import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';
import { MM_CONDITIONS, MmFlags, ScrollAnimationService } from './scroll-animation.service';

/**
 * Transição de fundo entre seções (port invertido de data-footer-clip do clone):
 * o fundo [data-bg] da seção escura entra como um cartão arredondado e se abre
 * até ocupar a largura toda. Sem JS, o fundo já está aberto.
 */
@Directive({ selector: '[appBgShift]' })
export class BgShiftDirective {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.run(el, destroyRef, ({ gsap }) => {
        const bg = el.querySelector<HTMLElement>('[data-bg]') ?? el;
        const mm = gsap.matchMedia();
        mm.add(MM_CONDITIONS, (ctx) => {
          const { desktop, reduce } = ctx.conditions as unknown as MmFlags;
          if (reduce) return;
          const inset = desktop ? 'inset(0% 4% 0% 4% round 56px)' : 'inset(0% 3% 0% 3% round 28px)';
          gsap.fromTo(
            bg,
            { clipPath: inset },
            {
              clipPath: 'inset(0% 0% 0% 0% round 0px)',
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 25%', scrub: 0.4 },
            },
          );
        });
        return () => mm.revert();
      });
    });
  }
}
