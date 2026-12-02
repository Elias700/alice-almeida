import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { MenuService } from '../../core/menu/menu.service';
import { Icon } from '../icon/icon';

/** Botão flutuante: aparece depois do hero e some com o menu aberto. */
@Component({
  selector: 'app-whatsapp-fab',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    a {
      position: fixed;
      z-index: 80;
      right: calc(16px + env(safe-area-inset-right));
      bottom: calc(20px + env(safe-area-inset-bottom));
      display: grid;
      place-items: center;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: var(--c-whatsapp);
      color: var(--c-white);
      box-shadow:
        0 1px 2px rgb(0 0 0 / 10%),
        0 10px 24px -8px rgb(22 63 52 / 55%);
      opacity: 0;
      transform: translate3d(0, 24px, 0);
      pointer-events: none;
      transition:
        opacity 0.4s var(--ease-out),
        transform 0.5s var(--ease-out),
        background-color 0.3s;

      @media (min-width: 992px) {
        width: 60px;
        height: 60px;
        right: calc(28px + env(safe-area-inset-right));
        bottom: calc(28px + env(safe-area-inset-bottom));
      }

      &:hover {
        background: var(--c-green-deep);
      }
    }

    a.is-visible {
      opacity: 1;
      transform: none;
      pointer-events: auto;
    }

    @media print {
      a {
        display: none;
      }
    }
  `,
  template: `
    <a
      [class.is-visible]="visible()"
      [href]="href"
      target="_blank"
      rel="noopener"
      data-cta="whatsapp-flutuante"
      aria-label="Agendar consulta pelo WhatsApp (abre em nova aba)"
      [attr.tabindex]="visible() ? null : -1"
      [attr.aria-hidden]="visible() ? null : 'true'"
    >
      <app-icon name="whatsapp" [size]="28" />
    </a>
  `,
})
export class WhatsappFab {
  private readonly menu = inject(MenuService);
  protected readonly href = inject(WhatsappService).link('default');
  private readonly pastHero = signal(false);
  protected readonly visible = computed(() => this.pastHero() && !this.menu.isOpen());

  constructor() {
    const doc = inject(DOCUMENT);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const hero = doc.getElementById('inicio');
      if (!hero || !('IntersectionObserver' in window)) {
        this.pastHero.set(true);
        return;
      }
      const io = new IntersectionObserver(([entry]) => {
        this.pastHero.set(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      });
      io.observe(hero);
      destroyRef.onDestroy(() => io.disconnect());
    });
  }
}
