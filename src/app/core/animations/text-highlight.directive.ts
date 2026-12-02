import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';
import { ScrollAnimationService } from './scroll-animation.service';

/**
 * Palavras-chave [data-hl] que "acendem" conforme o texto passa pela tela (scrub).
 * Sem JS ou com movimento reduzido, já aparecem destacadas.
 */
@Directive({ selector: '[appTextHighlight]', host: { 'data-hl-group': '' } })
export class TextHighlightDirective {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.run(el, destroyRef, ({ ScrollTrigger }) => {
        const words = Array.from(el.querySelectorAll<HTMLElement>('[data-hl]'));
        if (anim.reducedMotion) {
          words.forEach((w) => w.classList.add('is-lit'));
          return;
        }
        const st = ScrollTrigger.create({
          trigger: el,
          start: 'top 80%',
          end: 'bottom 45%',
          scrub: true,
          onUpdate: (self) => {
            const lit = Math.round(self.progress * words.length);
            words.forEach((w, i) => w.classList.toggle('is-lit', i < lit));
          },
        });
        return () => st.kill();
      });
    });
  }
}
