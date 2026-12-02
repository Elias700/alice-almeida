import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { MM_CONDITIONS, MmFlags, ScrollAnimationService } from './scroll-animation.service';

/**
 * Assinatura "montando o prato".
 * Cada item [data-orbit] tem a posição FINAL (arranjo equilibrado) no CSS e, em
 * data-x / data-y / data-r, o deslocamento "espalhado" (em % do próprio tamanho)
 * e a rotação inicial. No scroll (scrub) os alimentos se aproximam e se organizam,
 * com profundidades diferentes (data-depth). No desktop reagem ao cursor
 * (camada .orbit__float). No celular: arranjo fixo + flutuação lenta em CSS.
 */
@Directive({ selector: '[appFoodOrbit]' })
export class FoodOrbitDirective {
  readonly orbitStart = input('top top');
  readonly orbitEnd = input('bottom 30%');
  /** Intensidade da reação ao cursor, em px. */
  readonly orbitMouse = input(36);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.run(el, destroyRef, ({ gsap }) => {
        const items = Array.from(el.querySelectorAll<HTMLElement>('[data-orbit]'));
        const mm = gsap.matchMedia();

        mm.add(MM_CONDITIONS, (ctx) => {
          const { desktop, reduce } = ctx.conditions as unknown as MmFlags;
          if (reduce || !desktop) return;

          items.forEach((item) => {
            const depth = Number(item.dataset['depth'] ?? 0.6);
            gsap.fromTo(
              item,
              {
                xPercent: Number(item.dataset['x'] ?? 0),
                yPercent: Number(item.dataset['y'] ?? 0),
                rotate: Number(item.dataset['r'] ?? 0),
                scale: 1 + depth * 0.12,
              },
              {
                xPercent: 0,
                yPercent: 0,
                rotate: 0,
                scale: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: el,
                  start: this.orbitStart(),
                  end: this.orbitEnd(),
                  scrub: 0.4 + depth * 0.6,
                },
              },
            );
          });

          // Reação ao cursor (camada separada para não brigar com o scrub)
          const area = el.closest('section') ?? el;
          const floats = items.map((item) => item.querySelector<HTMLElement>('.orbit__float') ?? item);
          const movers = floats.map((f, i) => {
            const depth = Number(items[i].dataset['depth'] ?? 0.6);
            return {
              depth,
              x: gsap.quickTo(f, 'x', { duration: 1.1, ease: 'power3' }),
              y: gsap.quickTo(f, 'y', { duration: 1.1, ease: 'power3' }),
            };
          });
          const strength = this.orbitMouse();
          const onMove = (e: PointerEvent) => {
            const r = area.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            movers.forEach((m) => {
              m.x(nx * strength * m.depth * 2);
              m.y(ny * strength * m.depth * 2);
            });
          };
          const onLeave = () => movers.forEach((m) => (m.x(0), m.y(0)));
          area.addEventListener('pointermove', onMove as EventListener, { passive: true });
          area.addEventListener('pointerleave', onLeave);
          return () => {
            area.removeEventListener('pointermove', onMove as EventListener);
            area.removeEventListener('pointerleave', onLeave);
          };
        });

        return () => mm.revert();
      });
    });
  }
}
