import { DOCUMENT, Injectable, inject } from '@angular/core';
import { ScrollAnimationService } from '../animations/scroll-animation.service';
import { MenuService } from '../menu/menu.service';

/**
 * Links de âncora: rola até a seção compensando o header fixo e leva o foco
 * para ela. Fora da home, deixa o link "/#secao" navegar normalmente.
 */
@Injectable({ providedIn: 'root' })
export class AnchorNavService {
  private readonly doc = inject(DOCUMENT);
  private readonly anim = inject(ScrollAnimationService);
  private readonly menu = inject(MenuService);

  go(id: string, event?: Event): void {
    const target = this.doc.getElementById(id);
    if (!target) {
      this.menu.close();
      return; // navegação padrão para /#id
    }
    event?.preventDefault();
    const wasOpen = this.menu.isOpen();
    this.menu.close();
    if (wasOpen) {
      // destrava a rolagem já (o efeito do painel faz o resto em seguida)
      this.doc.documentElement.classList.remove('menu-open');
      this.anim.startScroll();
    }
    // espera o menu destravar a rolagem antes de rolar
    const run = () => {
      this.anim.scrollToElement(target);
      history.replaceState(null, '', `#${id}`);
    };
    if (wasOpen) requestAnimationFrame(() => requestAnimationFrame(run));
    else run();
  }
}
