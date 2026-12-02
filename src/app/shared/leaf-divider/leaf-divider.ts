import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DrawSvgDirective } from '../../core/animations/draw-svg.directive';

/** Ramo de folhas em linha fina que se desenha ao entrar na tela (divisor). */
@Component({
  selector: 'app-leaf-divider',
  imports: [DrawSvgDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[class.is-flip]': 'flip()' },
  styles: `
    :host {
      display: block;
      width: var(--leaf-w, clamp(160px, 22vw, 280px));
      color: var(--leaf-color, var(--c-gold));
      pointer-events: none;
    }
    :host(.is-flip) svg {
      transform: scaleX(-1);
    }
    svg {
      width: 100%;
      height: auto;
      overflow: visible;
    }
    path {
      fill: none;
      stroke: currentColor;
      stroke-width: 1.2;
      stroke-linecap: round;
      stroke-linejoin: round;
      vector-effect: non-scaling-stroke;
    }
  `,
  template: `
    <svg viewBox="0 0 280 70" appDrawSvg [drawDelay]="delay()">
      <path pathLength="1" d="M6 52 C 70 50, 150 44, 274 18" />
      <path pathLength="1" d="M60 49 c -6 -14 -2 -26 10 -34 c 4 14 0 26 -10 34 Z" />
      <path pathLength="1" d="M60 49 c 12 4 26 2 36 -8 c -14 -4 -26 -2 -36 8 Z" />
      <path pathLength="1" d="M118 43 c -5 -15 0 -27 13 -34 c 3 15 -2 27 -13 34 Z" />
      <path pathLength="1" d="M118 43 c 12 5 27 3 37 -8 c -14 -5 -27 -2 -37 8 Z" />
      <path pathLength="1" d="M178 34 c -4 -14 2 -25 14 -31 c 2 14 -3 25 -14 31 Z" />
      <path pathLength="1" d="M178 34 c 12 4 25 1 34 -9 c -13 -4 -25 -1 -34 9 Z" />
      <path pathLength="1" d="M236 24 c -2 -11 3 -20 13 -24 c 1 11 -4 20 -13 24 Z" />
    </svg>
  `,
})
export class LeafDivider {
  readonly flip = input(false);
  readonly delay = input(0);
}
