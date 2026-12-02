import { ChangeDetectionStrategy, Component } from '@angular/core';
import { METHOD } from '../../core/data/site-content';
import { BgShiftDirective } from '../../core/animations/bg-shift.directive';
import { FoodOrbitDirective } from '../../core/animations/food-orbit.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';
import { LeafDivider } from '../../shared/leaf-divider/leaf-divider';

interface PlateItem {
  name: string;
  left: number;
  top: number;
  size: number;
  x: number;
  y: number;
  r: number;
  depth: number;
}

@Component({
  selector: 'app-method',
  imports: [BgShiftDirective, FoodOrbitDirective, RevealDirective, SplitTextDirective, WhatsappButton, LeafDivider],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './method.html',
  styleUrl: './method.scss',
})
export class Method {
  protected readonly method = METHOD;

  /** Alimentos que se reorganizam em volta do prato (arranjo final em círculo). */
  protected readonly plate: PlateItem[] = [
    { name: 'morango', left: 39, top: -4, size: 22, x: -50, y: -37, r: -30, depth: 0.9 },
    { name: 'mirtilo', left: 76, top: 18, size: 21, x: 53, y: -28, r: 24, depth: 0.6 },
    { name: 'tangerina', left: 76, top: 58, size: 20, x: 59, y: 25, r: -20, depth: 0.8 },
    { name: 'panquecas', left: 39, top: 78, size: 23, x: 13, y: 53, r: 18, depth: 1 },
    { name: 'mamao', left: 2, top: 58, size: 21, x: -59, y: 28, r: 26, depth: 0.7 },
    { name: 'banana', left: 3, top: 18, size: 19, x: -53, y: -19, r: -16, depth: 0.5 },
  ];
}
