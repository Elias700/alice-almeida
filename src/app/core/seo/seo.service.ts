import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE } from '../data/site-content';

export interface PageSeo {
  title: string;
  description: string;
  /** Caminho da página, começando com '/'. */
  path: string;
  jsonLd?: object[];
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly meta = inject(Meta);
  private readonly titleService = inject(Title);
  private readonly doc = inject(DOCUMENT);

  apply(page: PageSeo): void {
    const absolute = (p: string) => (SITE.url ? `${SITE.url}${p}` : p);
    const url = absolute(page.path);
    const image = absolute(SITE.ogImage);

    this.titleService.setTitle(page.title);
    this.set('name', 'description', page.description);
    this.set(
      'name',
      'robots',
      SITE.launched ? 'index, follow, max-image-preview:large' : 'noindex, nofollow',
    );
    this.set('name', 'theme-color', SITE.themeColor);

    // Open Graph
    this.set('property', 'og:type', 'website');
    this.set('property', 'og:locale', SITE.locale);
    this.set('property', 'og:site_name', SITE.name);
    this.set('property', 'og:title', page.title);
    this.set('property', 'og:description', page.description);
    this.set('property', 'og:image', image);
    this.set('property', 'og:image:width', '1200');
    this.set('property', 'og:image:height', '630');
    this.set('property', 'og:image:alt', 'Alice Almeida, nutricionista, cercada de pratos coloridos');
    if (SITE.url) this.set('property', 'og:url', url);

    // Twitter
    this.set('name', 'twitter:card', 'summary_large_image');
    this.set('name', 'twitter:title', page.title);
    this.set('name', 'twitter:description', page.description);
    this.set('name', 'twitter:image', image);

    this.setCanonical(SITE.url ? url : null);
    this.setJsonLd(page.jsonLd ?? []);
  }

  private set(attr: 'name' | 'property', key: string, content: string): void {
    this.meta.updateTag({ [attr]: key, content }, `${attr}="${key}"`);
  }

  private setCanonical(href: string | null): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!href) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private setJsonLd(blocks: object[]): void {
    this.doc.head.querySelectorAll('script[data-seo="jsonld"]').forEach((s) => s.remove());
    for (const block of blocks) {
      const script = this.doc.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('data-seo', 'jsonld');
      // escapa "<" para não fechar a tag dentro do JSON
      script.textContent = JSON.stringify(block).replace(/</g, '\\u003c');
      this.doc.head.appendChild(script);
    }
  }
}
