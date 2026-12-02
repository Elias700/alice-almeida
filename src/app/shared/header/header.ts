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
import { RouterLink } from '@angular/router';
import { NAV } from '../../core/data/site-content';
import { MenuService } from '../../core/menu/menu.service';
import { AnchorNavService } from '../../core/navigation/anchor-nav.service';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { WhatsappButton } from '../whatsapp-button/whatsapp-button';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-header',
  imports: [RouterLink, WhatsappButton, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: {
    '[class.is-scrolled]': 'scrolled()',
    '[class.is-hidden]': 'hidden()',
    '[class.is-dark]': 'dark()',
    '[class.is-menu-open]': 'menu.isOpen()',
  },
})
export class Header {
  protected readonly menu = inject(MenuService);
  protected readonly nav = inject(AnchorNavService);
  protected readonly links = NAV;
  protected readonly waHref = inject(WhatsappService).link('default');

  protected readonly scrolled = signal(false);
  private readonly scrollingDown = signal(false);
  private readonly overDark = signal(false);

  /** Nunca esconde com o menu aberto. */
  protected readonly hidden = computed(() => this.scrollingDown() && !this.menu.isOpen());
  protected readonly dark = computed(() => this.overDark() || this.menu.isOpen());

  constructor() {
    const doc = inject(DOCUMENT);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // Fundo com blur + esconder ao rolar para baixo / mostrar ao subir
      let lastY = window.scrollY;
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = window.scrollY;
          this.scrolled.set(y > 24);
          if (Math.abs(y - lastY) > 6) {
            this.scrollingDown.set(y > lastY && y > window.innerHeight * 0.9);
            lastY = y;
          }
          ticking = false;
        });
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));

      // Tema claro/escuro conforme a seção sob o header (port de initThemeChange)
      const darkSections = Array.from(doc.querySelectorAll('[data-header-theme="dark"]'));
      if (!darkSections.length || !('IntersectionObserver' in window)) return;
      const inView = new Set<Element>();
      let io: IntersectionObserver | null = null;
      const observe = () => {
        io?.disconnect();
        inView.clear();
        const line = 36;
        io = new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (e.isIntersecting) inView.add(e.target);
              else inView.delete(e.target);
            }
            this.overDark.set(inView.size > 0);
          },
          { rootMargin: `-${line}px 0px -${Math.max(0, window.innerHeight - line - 1)}px 0px` },
        );
        darkSections.forEach((s) => io?.observe(s));
      };
      observe();
      window.addEventListener('resize', observe, { passive: true });
      destroyRef.onDestroy(() => {
        io?.disconnect();
        window.removeEventListener('resize', observe);
      });
    });
  }
}
