import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GALLERY } from '../../core/data/testimonials';
import { CONTACT } from '../../core/data/site-content';
import { HorizontalScrollDirective } from '../../core/animations/horizontal-scroll.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { TiltDirective } from '../../core/animations/tilt.directive';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-food',
  imports: [HorizontalScrollDirective, RevealDirective, SplitTextDirective, TiltDirective, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './food.html',
  styleUrl: './food.scss',
})
export class Food {
  protected readonly items = GALLERY;
  protected readonly contact = CONTACT;
}
