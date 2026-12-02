import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { ScrollAnimationService } from './scroll-animation.service';

/**
 * Port de animateSlide do clone: a moldura abre com clip-path e a imagem
 * interna desce de scale(1.2) para scale(1) — nunca fica com zoom permanente.
 */
@Directive({ selector: '[appImageMask]' })
export class ImageMaskDirective {
  readonly appImageMask = input<'up' | 'left' | 'right' | ''>('up');
  readonly maskDelay = input(0);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.run(el, destroyRef, ({ gsap }) => {
        if (anim.reducedMotion) return;
        const from = {
          up: 'inset(100% 0% 0% 0%)',
          left: 'inset(0% 100% 0% 0%)',
          right: 'inset(0% 0% 0% 100%)',
          '': 'inset(100% 0% 0% 0%)',
        }[this.appImageMask()];
        const img = el.querySelector('img');
        const tl = gsap.timeline({
          delay: this.maskDelay(),
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onComplete: () => {
            gsap.set(el, { clearProps: 'clipPath' });
          },
        });
        tl.fromTo(el, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'aaInOut' });
        if (img) tl.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.3, ease: 'aaOut', clearProps: 'scale' }, 0);
      });
    });
  }
}
