import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import { CONTACT, NAV, PROFESSIONAL } from '../../core/data/site-content';
import { MenuService } from '../../core/menu/menu.service';
import { AnchorNavService } from '../../core/navigation/anchor-nav.service';
import { ScrollAnimationService } from '../../core/animations/scroll-animation.service';
import { WhatsappButton } from '../whatsapp-button/whatsapp-button';
import { Icon } from '../icon/icon';

/**
 * Painel do menu mobile. Fica no nível raiz do app (fora do <header>), com
 * position: fixed; inset: 0. O botão de abrir/fechar fica no header, acima do painel.
 */
@Component({
  selector: 'app-menu-panel',
  imports: [WhatsappButton, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './menu-panel.html',
  styleUrl: './menu-panel.scss',
})
export class MenuPanel {
  protected readonly menu = inject(MenuService);
  protected readonly nav = inject(AnchorNavService);
  protected readonly links = NAV;
  protected readonly contact = CONTACT;
  protected readonly professional = PROFESSIONAL;

  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');

  constructor() {
    const doc = inject(DOCUMENT);
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);
    let ready = false;
    let lastFocus: HTMLElement | null = null;

    const toggleButton = () => doc.getElementById('menu-toggle');
    const focusables = (): HTMLElement[] => {
      const inPanel = Array.from(
        this.panel().nativeElement.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );
      const toggle = toggleButton();
      return toggle ? [toggle, ...inPanel] : inPanel;
    };

    effect(() => {
      const open = this.menu.isOpen();
      if (!ready) return;
      const html = doc.documentElement;
      html.classList.toggle('menu-open', open);
      const outside = [doc.getElementById('conteudo'), doc.querySelector('app-footer')];
      outside.forEach((el) => el?.toggleAttribute('inert', open));
      if (open) {
        anim.stopScroll();
        lastFocus = doc.activeElement as HTMLElement | null;
        requestAnimationFrame(() =>
          this.panel().nativeElement.querySelector<HTMLElement>('.menu__link')?.focus({ preventScroll: true }),
        );
      } else {
        anim.startScroll();
        if (lastFocus && this.panel().nativeElement.contains(doc.activeElement)) {
          toggleButton()?.focus({ preventScroll: true });
        }
        lastFocus = null;
      }
    });

    afterNextRender(() => {
      ready = true;

      const onKey = (e: KeyboardEvent) => {
        if (!this.menu.isOpen()) return;
        if (e.key === 'Escape') {
          e.preventDefault();
          this.menu.close();
          toggleButton()?.focus();
          return;
        }
        if (e.key === 'Tab') {
          // Foco preso entre o botão do header e o painel. O ciclo é manual para
          // funcionar igual em todos os navegadores (o Safari pula links no Tab).
          const list = focusables();
          if (!list.length) return;
          e.preventDefault();
          const index = list.indexOf(doc.activeElement as HTMLElement);
          const next = e.shiftKey
            ? (index <= 0 ? list.length : index) - 1
            : (index + 1) % list.length;
          list[next].focus();
        }
      };
      let lastWidth = window.innerWidth;
      const onResize = () => {
        if (window.innerWidth !== lastWidth) {
          lastWidth = window.innerWidth;
          if (this.menu.isOpen()) this.menu.close();
        }
      };
      doc.addEventListener('keydown', onKey);
      window.addEventListener('resize', onResize, { passive: true });
      destroyRef.onDestroy(() => {
        doc.removeEventListener('keydown', onKey);
        window.removeEventListener('resize', onResize);
        doc.documentElement.classList.remove('menu-open');
      });
    });
  }

  /** Clique fora do conteúdo (no fundo do painel) fecha o menu. */
  protected onBackdrop(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (target.closest('a, button')) return;
    this.menu.close();
  }
}
