import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SeoService } from '../../core/seo/seo.service';
import { homeJsonLd } from '../../core/seo/json-ld';
import { SITE } from '../../core/data/site-content';
import { Hero } from '../../sections/hero/hero';
import { Marquee } from '../../sections/marquee/marquee';
import { NoRestrictions } from '../../sections/no-restrictions/no-restrictions';
import { About } from '../../sections/about/about';
import { Method } from '../../sections/method/method';
import { Services } from '../../sections/services/services';
import { HowItWorks } from '../../sections/how-it-works/how-it-works';
import { Food } from '../../sections/food/food';
import { Benefits } from '../../sections/benefits/benefits';
import { Faq } from '../../sections/faq/faq';
import { Contact } from '../../sections/contact/contact';

@Component({
  selector: 'app-home',
  imports: [Hero, Marquee, NoRestrictions, About, Method, Services, HowItWorks, Food, Benefits, Faq, Contact],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Hidratação incremental: tudo vem pré-renderizado no HTML (SEO), mas as seções
  // abaixo do hero hidratam em blocos separados: as duas primeiras no ocioso e as
  // demais ao entrar na tela (com o JS já pré-carregado no ocioso, sem espera).
  template: `
    <app-hero />
    @defer (hydrate on idle) {
      <app-marquee />
    }
    @defer (hydrate on idle) {
      <app-no-restrictions />
    }
    @defer (prefetch on idle; hydrate on viewport) {
      <app-about />
    }
    @defer (prefetch on idle; hydrate on viewport) {
      <app-method />
    }
    @defer (prefetch on idle; hydrate on viewport) {
      <app-services />
    }
    @defer (prefetch on idle; hydrate on viewport) {
      <app-how-it-works />
    }
    @defer (prefetch on idle; hydrate on viewport) {
      <app-food />
    }
    @defer (prefetch on idle; hydrate on viewport) {
      <app-benefits />
    }
    @defer (prefetch on idle; hydrate on viewport) {
      <app-faq />
    }
    @defer (prefetch on idle; hydrate on viewport) {
      <app-contact />
    }
  `,
})
export class Home {
  constructor() {
    inject(SeoService).apply({
      title: SITE.title,
      description: SITE.description,
      path: '/',
      jsonLd: homeJsonLd(),
    });
  }
}
