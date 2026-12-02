import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTACT, PROFESSIONAL } from '../../core/data/site-content';
import { OrganicMaskDirective } from '../../core/animations/organic-mask.directive';
import { ParallaxDirective } from '../../core/animations/parallax.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { TextHighlightDirective } from '../../core/animations/text-highlight.directive';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';
import { Icon } from '../../shared/icon/icon';
import { srcset } from '../../shared/utils/srcset';

@Component({
  selector: 'app-about',
  imports: [
    OrganicMaskDirective,
    ParallaxDirective,
    RevealDirective,
    SplitTextDirective,
    TextHighlightDirective,
    WhatsappButton,
    Icon,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly professional = PROFESSIONAL;
  protected readonly contact = CONTACT;
  protected readonly photoAvif = srcset('/img/alice-perfil', [480, 720, 896], 'avif');
  protected readonly photoWebp = srcset('/img/alice-perfil', [480, 720, 896], 'webp');
}
