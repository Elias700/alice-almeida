import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CONTACT, LOCATION, PROFESSIONAL } from '../../core/data/site-content';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { BgShiftDirective } from '../../core/animations/bg-shift.directive';
import { FoodOrbitDirective } from '../../core/animations/food-orbit.directive';
import { OrganicMaskDirective } from '../../core/animations/organic-mask.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';
import { Icon } from '../../shared/icon/icon';
import { srcset } from '../../shared/utils/srcset';

type Goal = '' | 'Emagrecimento com saúde' | 'Nutrição esportiva' | 'Alimentação mais saudável';
type Mode = '' | 'presencial em São Bernardo do Campo' | 'on-line';

@Component({
  selector: 'app-contact',
  imports: [
    BgShiftDirective,
    FoodOrbitDirective,
    OrganicMaskDirective,
    RevealDirective,
    SplitTextDirective,
    WhatsappButton,
    Icon,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly wa = inject(WhatsappService);
  protected readonly contact = CONTACT;
  protected readonly location = LOCATION;
  protected readonly professional = PROFESSIONAL;
  protected readonly address = [LOCATION.street, LOCATION.district, LOCATION.postalCode && `CEP ${LOCATION.postalCode}`]
    .filter(Boolean)
    .join(' · ');
  protected readonly photoAvif = srcset('/img/alice-close', [480, 720], 'avif');
  protected readonly photoWebp = srcset('/img/alice-close', [480, 720], 'webp');

  /** Órbita compacta em volta do retrato. */
  protected readonly orbit = [
    { name: 'morango', left: -12, top: 8, size: 26, x: -80, y: -60, r: -20, depth: 0.9 },
    { name: 'panquecas', left: 80, top: 30, size: 28, x: 90, y: -30, r: 18, depth: 0.7 },
    { name: 'mirtilo', left: -6, top: 70, size: 24, x: -70, y: 70, r: 14, depth: 0.6 },
    { name: 'mamao', left: 72, top: 82, size: 22, x: 60, y: 90, r: -16, depth: 0.5 },
  ];

  protected readonly goals: Goal[] = ['Emagrecimento com saúde', 'Nutrição esportiva', 'Alimentação mais saudável'];

  // Formulário mínimo (LGPD: só o necessário, sem peso, medidas, exames ou histórico de saúde)
  protected readonly name = signal('');
  protected readonly goal = signal<Goal>('');
  protected readonly mode = signal<Mode>('');
  protected readonly consent = signal(false);
  protected readonly submitted = signal(false);

  protected readonly valid = computed(
    () => this.name().trim().length > 1 && !!this.goal() && !!this.mode() && this.consent(),
  );

  protected readonly message = computed(() => {
    const parts = [`Oi, Alice! Meu nome é ${this.name().trim()}.`];
    if (this.goal()) parts.push(`Meu objetivo: ${this.goal().toLowerCase()}.`);
    if (this.mode()) parts.push(`Quero uma consulta ${this.mode()}.`);
    parts.push('Vim pelo site. 💚');
    return parts.join(' ');
  });

  protected text(e: Event): string {
    return (e.target as HTMLInputElement).value;
  }

  protected submit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);
    if (!this.valid()) {
      const form = event.target as HTMLFormElement;
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    window.open(this.wa.linkWithText(this.message()), '_blank', 'noopener');
  }
}
