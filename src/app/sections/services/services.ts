import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SERVICES } from '../../core/data/services';
import { ImageMaskDirective } from '../../core/animations/image-mask.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { TiltDirective } from '../../core/animations/tilt.directive';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';
import { Icon } from '../../shared/icon/icon';
import { srcset } from '../../shared/utils/srcset';

@Component({
  selector: 'app-services',
  imports: [ImageMaskDirective, RevealDirective, SplitTextDirective, TiltDirective, WhatsappButton, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  protected readonly services = SERVICES.filter((s) => s.enabled);
  protected readonly srcset = srcset;
}
