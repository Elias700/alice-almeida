import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StrikeSwapDirective } from '../../core/animations/strike-swap.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { LeafDivider } from '../../shared/leaf-divider/leaf-divider';

@Component({
  selector: 'app-no-restrictions',
  imports: [StrikeSwapDirective, SplitTextDirective, RevealDirective, LeafDivider],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './no-restrictions.html',
  styleUrl: './no-restrictions.scss',
})
export class NoRestrictions {
  protected readonly swaps = [
    { old: 'proibido', fresh: 'equilíbrio' },
    { old: 'corte', fresh: 'prazer' },
    { old: 'culpa', fresh: 'constância' },
    { old: 'sofrimento', fresh: 'saúde' },
  ];
}
