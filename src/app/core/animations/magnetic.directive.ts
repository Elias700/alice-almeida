import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { MM_CONDITIONS, MmFlags, ScrollAnimationService } from './scroll-animation.service';

/** Port de initMagneticEffect do clone: segue o cursor e volta com elastic. Só desktop. */
@Directive({ selector: '[appMagnetic]' })
export class MagneticDirective {
  readonly appMagnetic = input<number | ''>(0.3);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.run(el, destroyRef, ({ gsap }) => {
        const mm = gsap.matchMedia();
        mm.add(MM_CONDITIONS, (ctx) => {
          const { desktop } = ctx.conditions as unknown as MmFlags;
          const raw = this.appMagnetic();
          const strength = raw === '' ? 0.3 : Number(raw);
          if (!desktop || !strength) return;
          const xTo = gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power4.out' });
          const yTo = gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power4.out' });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * strength);
            yTo((e.clientY - (r.top + r.height / 2)) * strength);
          };
          const leave = () =>
            gsap.to(el, { x: 0, y: 0, duration: 1.4, ease: 'elastic.out(1, 0.35)', overwrite: true });
          el.addEventListener('pointermove', move as EventListener);
          el.addEventListener('pointerleave', leave);
          return () => {
            el.removeEventListener('pointermove', move as EventListener);
            el.removeEventListener('pointerleave', leave);
            gsap.set(el, { clearProps: 'transform' });
          };
        });
        return () => mm.revert();
      });
    });
  }
}
