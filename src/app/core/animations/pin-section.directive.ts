import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { MM_CONDITIONS, MmFlags, ScrollAnimationService } from './scroll-animation.service';

/**
 * Pin curto (desktop) que expõe o progresso em --progress (0→1) e marca
 * [data-step] como .is-active conforme avança. No celular não há pin: o
 * progresso acompanha a passagem da seção. Sem JS, todas as etapas ficam ativas.
 */
@Directive({ selector: '[appPinSection]' })
export class PinSectionDirective {
  /** Duração do pin em % da altura da tela (máx. ~150). */
  readonly appPinSection = input<number | ''>(120);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.run(el, destroyRef, ({ gsap, ScrollTrigger }) => {
        const steps = Array.from(el.querySelectorAll<HTMLElement>('[data-step]'));
        const update = (p: number) => {
          el.style.setProperty('--progress', p.toFixed(4));
          const active = Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999 + 0.35));
          steps.forEach((s, i) => s.classList.toggle('is-active', i <= active));
        };
        const mm = gsap.matchMedia();

        mm.add(MM_CONDITIONS, (ctx) => {
          const { desktop, reduce } = ctx.conditions as unknown as MmFlags;
          el.classList.add('is-pin-ready');
          if (reduce) {
            update(1);
            return;
          }
          update(0);
          const st = ScrollTrigger.create({
            trigger: el,
            start: desktop ? 'top top' : 'top 70%',
            end: desktop ? `+=${Number(this.appPinSection()) || 120}%` : 'bottom 65%',
            pin: desktop,
            scrub: true,
            onUpdate: (self) => update(self.progress),
          });
          return () => {
            st.kill();
            el.classList.remove('is-pin-ready');
            el.style.removeProperty('--progress');
            steps.forEach((s) => s.classList.remove('is-active'));
          };
        });
        return () => mm.revert();
      });
    });
  }
}
