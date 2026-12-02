import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { ScrollAnimationService } from './scroll-animation.service';

/**
 * Folhas e linhas finas que se desenham (stroke-dashoffset) ao entrar na tela.
 * Os traços usam pathLength="1" para o tracejado não depender do tamanho real.
 */
@Directive({
  selector: '[appDrawSvg]',
  host: { 'data-draw': '', '[style.--reveal-delay]': 'drawDelay() + "s"' },
})
export class DrawSvgDirective {
  readonly drawDelay = input(0);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      el.querySelectorAll('path, line, circle, polyline').forEach((shape) => {
        if (!shape.hasAttribute('pathLength')) shape.setAttribute('pathLength', '1');
      });
      anim.observeReveal(el, destroyRef);
    });
  }
}
