import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ALICE_TEXT, CONTACT, LOCATION, NAV, PROFESSIONAL } from '../../core/data/site-content';
import { AnchorNavService } from '../../core/navigation/anchor-nav.service';
import { ParallaxDirective } from '../../core/animations/parallax.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { WhatsappButton } from '../whatsapp-button/whatsapp-button';
import { LeafDivider } from '../leaf-divider/leaf-divider';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, ParallaxDirective, RevealDirective, WhatsappButton, LeafDivider, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly nav = inject(AnchorNavService);
  protected readonly links = NAV;
  protected readonly contact = CONTACT;
  protected readonly location = LOCATION;
  protected readonly professional = PROFESSIONAL;
  protected readonly central = ALICE_TEXT.central;
  protected readonly year = new Date().getFullYear();
  protected readonly address = [LOCATION.street, LOCATION.district, LOCATION.postalCode && `CEP ${LOCATION.postalCode}`]
    .filter(Boolean)
    .join(' · ');
}
