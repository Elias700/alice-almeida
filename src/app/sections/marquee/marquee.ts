import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MARQUEE_WORDS } from '../../core/data/site-content';
import { MarqueeDirective } from '../../core/animations/marquee.directive';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-marquee',
  imports: [MarqueeDirective, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="marquee" [appMarquee]="70">
      <p class="visually-hidden">{{ words.join(' · ') }}</p>
      <div class="marquee__track" data-marquee-track aria-hidden="true">
        @for (group of [0, 1]; track group) {
          <div class="marquee__group">
            @for (word of words; track word; let i = $index) {
              <span class="marquee__word" [class.is-italic]="i % 2 === 1">{{ word }}</span>
              <span class="marquee__sep">
                @if (i % 2 === 0) {
                  <app-icon name="leaf" [size]="56" />
                } @else {
                  <app-icon name="heart-fill" [size]="44" />
                }
              </span>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
      overflow: hidden;
      overflow: clip;
      padding-block: clamp(20px, 4vw, 48px);
      background: var(--c-cream);
    }
    .marquee {
      transform: rotate(-2deg);
      background: var(--c-green-light);
      padding-block: clamp(10px, 1.6vw, 22px);
      margin-inline: -4vw;
    }
    .marquee__track {
      display: flex;
      width: max-content;
      will-change: transform;
    }
    .marquee__group {
      display: flex;
      align-items: center;
      flex: none;
    }
    .marquee__word {
      font-family: var(--font-display);
      font-size: clamp(2.6rem, 1.2rem + 6vw, 7.5rem);
      font-weight: 600;
      line-height: 1.05;
      letter-spacing: -0.03em;
      white-space: nowrap;
      color: var(--c-green-deep);
    }
    .marquee__word.is-italic {
      font-style: italic;
      font-weight: 400;
      color: var(--c-green);
    }
    .marquee__sep {
      display: inline-flex;
      margin-inline: clamp(16px, 2.5vw, 40px);
      color: var(--c-coral);
    }
    .marquee__sep app-icon {
      width: clamp(28px, 3.6vw, 56px);
      height: clamp(28px, 3.6vw, 56px);
    }
    @media (prefers-reduced-motion: reduce) {
      .marquee__track {
        flex-wrap: wrap;
        width: auto;
        justify-content: center;
        padding-inline: 4vw;
      }
      .marquee__group + .marquee__group {
        display: none;
      }
      .marquee__group {
        flex-wrap: wrap;
        justify-content: center;
      }
    }
  `,
})
export class Marquee {
  protected readonly words = MARQUEE_WORDS;
}
