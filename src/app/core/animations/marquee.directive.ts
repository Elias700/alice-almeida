import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { ScrollAnimationService } from './scroll-animation.service';

/**
 * Marquee em tipografia gigante (inspirado em initLogo do clone: velocidade base
 * que acelera e inverte com a velocidade do scroll). O trilho [data-marquee-track]
 * tem o conteúdo duplicado. Pausa fora da tela; parado com movimento reduzido.
 */
@Directive({ selector: '[appMarquee]' })
export class MarqueeDirective {
  /** Velocidade base em px/s. */
  readonly appMarquee = input<number | ''>(60);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.run(el, destroyRef, ({ gsap, ScrollTrigger }) => {
        if (anim.reducedMotion) return;
        const track = el.querySelector<HTMLElement>('[data-marquee-track]');
        if (!track) return;

        const base = (Number(this.appMarquee()) || 60) * (anim.isDesktop ? 1 : 0.7);
        const setX = gsap.quickSetter(track, 'x', 'px') as (v: number) => void;
        let half = track.scrollWidth / 2;
        let x = 0;
        let dir = -1;
        let boost = 0;
        let active = false;

        const ro = new ResizeObserver(() => (half = track.scrollWidth / 2));
        ro.observe(track);

        const st = ScrollTrigger.create({
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => (active = self.isActive),
          onUpdate: (self) => {
            const v = self.getVelocity();
            if (v !== 0) dir = self.direction === 1 ? -1 : 1;
            boost = Math.min(Math.abs(v) * 0.35, 1400);
          },
        });

        const tick = (_t: number, delta: number) => {
          if (!active || half === 0) return;
          boost *= 0.93;
          x += dir * (base + boost) * (delta / 1000);
          if (x <= -half) x += half;
          if (x > 0) x -= half;
          setX(x);
        };
        gsap.ticker.add(tick);

        return () => {
          gsap.ticker.remove(tick);
          ro.disconnect();
          st.kill();
        };
      });
    });
  }
}
