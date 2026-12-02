import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ScrollAnimationService } from './core/animations/scroll-animation.service';
import { Header } from './shared/header/header';
import { MenuPanel } from './shared/menu-panel/menu-panel';
import { Footer } from './shared/footer/footer';
import { WhatsappFab } from './shared/whatsapp-fab/whatsapp-fab';
import { Intro } from './shared/intro/intro';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, MenuPanel, Footer, WhatsappFab, Intro],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <app-intro />
    <app-header />
    <app-menu-panel />
    <main id="conteudo" tabindex="-1">
      <router-outlet />
    </main>
    <app-footer />
    <app-whatsapp-fab />
  `,
  styles: `
    main:focus {
      outline: none;
    }
  `,
})
export class App {
  constructor() {
    const anim = inject(ScrollAnimationService);
    afterNextRender(() => {
      // sinaliza ao script inline do index.html que o app hidratou (reveals ativos)
      (window as unknown as { __aaReady?: boolean }).__aaReady = true;
      anim.init();
    });
  }
}
