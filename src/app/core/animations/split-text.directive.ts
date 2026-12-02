import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { ScrollAnimationService } from './scroll-animation.service';

export type SplitMode = 'lines' | 'words' | 'chars';

/**
 * Port de animateTextH (chars), animateTextP (linhas mascaradas) do clone.
 * Usa SplitText com autoSplit (refaz o split no resize/fontes) e aria automático.
 */
@Directive({
  selector: '[appSplitText]',
  host: { 'data-split': '' },
})
export class SplitTextDirective {
  readonly appSplitText = input<SplitMode | ''>('lines');
  readonly splitDelay = input(0);
  readonly splitStart = input('top 85%');

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.run(el, destroyRef, ({ gsap, SplitText }) => {
        if (anim.reducedMotion) {
          el.classList.add('is-split');
          return;
        }
        // no celular, letra por letra vira palavra por palavra (menos nós e menos trabalho)
        const requested = this.appSplitText() || 'lines';
        const mode = requested === 'chars' && !anim.isDesktop ? 'words' : requested;
        const delay = this.splitDelay();
        const trigger = { trigger: el, start: this.splitStart(), once: true };

        const split = SplitText.create(el, {
          type: mode === 'chars' ? 'words,chars' : mode === 'words' ? 'lines,words' : 'lines',
          mask: mode === 'chars' ? undefined : 'lines',
          linesClass: 'split-line',
          wordsClass: 'split-word',
          charsClass: 'split-char',
          autoSplit: true,
          onSplit: (self) => {
            el.classList.add('is-split');
            if (mode === 'chars') {
              return gsap.from(self.chars, {
                opacity: 0,
                yPercent: 50,
                rotateY: 80,
                duration: 0.75,
                stagger: 0.022,
                delay,
                scrollTrigger: trigger,
              });
            }
            const targets = mode === 'words' ? self.words : self.lines;
            return gsap.from(targets, {
              yPercent: 110,
              duration: 0.85,
              stagger: mode === 'words' ? 0.03 : 0.08,
              delay,
              scrollTrigger: trigger,
            });
          },
        });

        return () => split.revert();
      });
    });
  }
}
