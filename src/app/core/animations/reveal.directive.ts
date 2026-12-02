import { DestroyRef, Directive, ElementRef, afterNextRender, computed, inject, input } from '@angular/core';
import { ScrollAnimationService } from './scroll-animation.service';

export type RevealKind = '' | 'up' | 'fade' | 'scale' | 'left' | 'right' | 'clip';

/**
 * Reveal de entrada (port de animateCtn/animateLine do clone), feito com
 * IntersectionObserver + transição CSS: barato e independente do GSAP.
 * O estado escondido só existe sob `.js-anim` (ver styles/_motion.scss).
 */
@Directive({
  selector: '[appReveal]',
  host: {
    '[attr.data-reveal]': 'kind()',
    '[style.--i]': 'revealIndex()',
    '[style.--reveal-delay]': 'delay()',
  },
})
export class RevealDirective {
  readonly appReveal = input<RevealKind>('');
  readonly revealIndex = input(0);
  /** Atraso extra em segundos. */
  readonly revealDelay = input(0);

  protected readonly kind = computed(() => this.appReveal() || 'up');
  protected readonly delay = computed(() => `${this.revealDelay()}s`);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => anim.observeReveal(el, destroyRef));
  }
}
