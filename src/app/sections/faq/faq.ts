import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FAQ } from '../../core/data/faq';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';

/** Acordeão nativo (<details>): as respostas ficam no HTML mesmo fechadas. */
@Component({
  selector: 'app-faq',
  imports: [RevealDirective, SplitTextDirective, WhatsappButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="duvidas" class="faq" aria-labelledby="faq-title" tabindex="-1">
      <div class="container faq__inner">
        <div class="faq__head">
          <h2 id="faq-title" class="section-title" appSplitText="words">Dúvidas <em>frequentes</em></h2>
          <p class="lead" appReveal>Não achou a sua? Me chama que eu te respondo.</p>
          <div appReveal [revealIndex]="1">
            <app-whatsapp-button location="duvidas" label="Tirar uma dúvida" variant="ghost" [magnetic]="0.2" />
          </div>
        </div>

        <div class="faq__list">
          @for (item of faq; track item.question; let i = $index) {
            <details class="faq__item" appReveal [revealIndex]="i % 4" [attr.name]="'faq'">
              <summary>
                <span>{{ item.question }}</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </summary>
              <div class="faq__answer">
                <p>{{ item.answer }}</p>
              </div>
            </details>
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './faq.scss',
})
export class Faq {
  protected readonly faq = FAQ;
}
