import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { WhatsappMessageKey } from '../../core/data/site-content';
import { MagneticDirective } from '../../core/animations/magnetic.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { Icon } from '../icon/icon';

/** Botão de WhatsApp — o link SEMPRE vem do WhatsappService. */
@Component({
  selector: 'app-whatsapp-button',
  imports: [Icon, MagneticDirective, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: 14px;
      max-width: 100%;
    }
    :host(.is-block) {
      display: flex;
    }
    .magnet {
      display: inline-flex;
      max-width: 100%;
    }
    :host(.is-block) .magnet {
      width: 100%;
    }
    .heart-wrap {
      display: inline-flex;
      color: var(--c-green);
    }
    :host-context(.on-dark) .heart-wrap {
      color: var(--c-green-light);
    }
  `,
  host: { '[class.is-block]': 'block()' },
  template: `
    <span class="magnet" [appMagnetic]="magnetic()">
      <a
        class="btn"
        [class.btn--lg]="size() === 'lg'"
        [class.btn--xl]="size() === 'xl'"
        [class.btn--light]="variant() === 'light'"
        [class.btn--coral]="variant() === 'coral'"
        [class.btn--ghost]="variant() === 'ghost'"
        [class.btn--block]="block()"
        [href]="href()"
        target="_blank"
        rel="noopener"
        [attr.data-cta]="'whatsapp-' + location()"
        [attr.aria-label]="label() + ' pelo WhatsApp (abre em nova aba)'"
      >
        <app-icon class="btn__icon" name="whatsapp" [size]="iconSize()" />
        <span class="btn__label">{{ label() }}</span>
      </a>
    </span>
    @if (heart()) {
      <span class="heart-wrap" appReveal="fade" aria-hidden="true">
        <app-icon class="heart" name="heart-fill" [size]="20" />
      </span>
    }
  `,
})
export class WhatsappButton {
  private readonly wa = inject(WhatsappService);

  readonly message = input<WhatsappMessageKey>('default');
  /** Texto livre (ex.: formulário). Tem prioridade sobre `message`. */
  readonly text = input<string | null>(null);
  readonly label = input('Agendar consulta');
  readonly size = input<'md' | 'lg' | 'xl'>('md');
  readonly variant = input<'green' | 'light' | 'coral' | 'ghost'>('green');
  /** Identifica o local para data-cta="whatsapp-<local>". */
  readonly location = input.required<string>();
  /** Força do efeito magnético (0 = desligado). */
  readonly magnetic = input(0.25);
  readonly heart = input(false);
  readonly block = input(false);

  protected readonly href = computed(() => {
    const text = this.text();
    return text ? this.wa.linkWithText(text) : this.wa.link(this.message());
  });
  protected readonly iconSize = computed(() => (this.size() === 'xl' ? 26 : this.size() === 'lg' ? 24 : 22));
}
