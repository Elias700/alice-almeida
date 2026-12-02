import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BENEFITS, TESTIMONIALS } from '../../core/data/testimonials';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { DrawSvgDirective } from '../../core/animations/draw-svg.directive';
import { Icon } from '../../shared/icon/icon';

/**
 * Resultados SEM antes e depois (Código de Ética do Nutricionista):
 * depoimentos reais em texto, se houver; senão, "O que você ganha com o acompanhamento".
 */
@Component({
  selector: 'app-benefits',
  imports: [RevealDirective, SplitTextDirective, DrawSvgDirective, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './benefits.html',
  styleUrl: './benefits.scss',
})
export class Benefits {
  protected readonly benefits = BENEFITS;
  protected readonly testimonials = TESTIMONIALS;
}
