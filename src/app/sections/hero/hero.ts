import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AnchorNavService } from '../../core/navigation/anchor-nav.service';
import { FoodOrbitDirective } from '../../core/animations/food-orbit.directive';
import { OrganicMaskDirective } from '../../core/animations/organic-mask.directive';
import { ParallaxDirective } from '../../core/animations/parallax.directive';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';
import { LeafDivider } from '../../shared/leaf-divider/leaf-divider';
import { Icon } from '../../shared/icon/icon';
import { srcset } from '../../shared/utils/srcset';

interface OrbitItem {
  name: string;
  /** posição final (arranjo equilibrado), em % do palco */
  left: number;
  top: number;
  /** tamanho em % da largura do palco */
  size: number;
  /** deslocamento "espalhado" em % do próprio tamanho + rotação */
  x: number;
  y: number;
  r: number;
  depth: number;
  mobile: boolean;
}

@Component({
  selector: 'app-hero',
  imports: [FoodOrbitDirective, OrganicMaskDirective, ParallaxDirective, WhatsappButton, LeafDivider, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly nav = inject(AnchorNavService);
  protected readonly photoAvif = srcset('/img/alice-frente', [480, 720, 896], 'avif');
  protected readonly photoWebp = srcset('/img/alice-frente', [480, 720, 896], 'webp');

  protected readonly orbit: OrbitItem[] = [
    { name: 'morango', left: 2, top: 14, size: 21, x: -30, y: -35, r: -18, depth: 0.9, mobile: true },
    { name: 'mamao', left: 74, top: 6, size: 20, x: 20, y: -40, r: 16, depth: 0.7, mobile: true },
    { name: 'ovo', left: 80, top: 44, size: 17, x: 25, y: 15, r: 22, depth: 0.5, mobile: false },
    { name: 'mirtilo', left: 0, top: 58, size: 19, x: -35, y: 30, r: -12, depth: 0.6, mobile: true },
    { name: 'panquecas', left: 72, top: 74, size: 22, x: 20, y: 25, r: 14, depth: 1, mobile: true },
    { name: 'tangerina', left: 20, top: 82, size: 15, x: -45, y: 20, r: -24, depth: 0.4, mobile: false },
    { name: 'banana', left: 48, top: -1, size: 13, x: 30, y: -40, r: 30, depth: 0.35, mobile: false },
  ];
}
