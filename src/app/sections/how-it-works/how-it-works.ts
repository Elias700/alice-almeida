import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HOW_IT_WORKS } from '../../core/data/testimonials';
import { CONSULTING_DETAILS } from '../../core/data/site-content';
import { PinSectionDirective } from '../../core/animations/pin-section.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { ImageMaskDirective } from '../../core/animations/image-mask.directive';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';
import { Icon } from '../../shared/icon/icon';
import { srcset } from '../../shared/utils/srcset';

@Component({
  selector: 'app-how-it-works',
  imports: [PinSectionDirective, RevealDirective, SplitTextDirective, ImageMaskDirective, WhatsappButton, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './how-it-works.html',
  styleUrl: './how-it-works.scss',
})
export class HowItWorks {
  protected readonly steps = HOW_IT_WORKS;
  protected readonly details = CONSULTING_DETAILS;
  protected readonly hasDetails =
    Boolean(CONSULTING_DETAILS.followUps || CONSULTING_DETAILS.duration || CONSULTING_DETAILS.onlinePlatform) ||
    CONSULTING_DETAILS.includes.length > 0;
  protected readonly imgAvif = srcset('/img/material-refeicao-livre', [640, 960, 1280], 'avif');
  protected readonly imgWebp = srcset('/img/material-refeicao-livre', [640, 960, 1280], 'webp');
}
