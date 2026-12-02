import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { MM_CONDITIONS, MmFlags, ScrollAnimationService } from './scroll-animation.service';

/**
 * Inclinação 3D suave no hover (desktop) + posição do brilho em --gx/--gy.
 * Volta sempre para rotação 0.
 */
@Directive({ selector: '[appTilt]' })
export class TiltDirective {
  /** Inclinação máxima em graus. */
  readonly appTilt = input<number | ''>(6);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.run(el, destroyRef, ({ gsap }) => {
        const mm = gsap.matchMedia();
        mm.add(MM_CONDITIONS, (ctx) => {
          const { desktop } = ctx.conditions as unknown as MmFlags;
          if (!desktop) return;
          const max = Number(this.appTilt()) || 6;
          gsap.set(el, { transformPerspective: 900 });
          const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3' });
          const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3' });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            ry((px - 0.5) * max * 2);
            rx(-(py - 0.5) * max * 2);
            el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
            el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
          };
          const leave = () => {
            rx(0);
            ry(0);
          };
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
