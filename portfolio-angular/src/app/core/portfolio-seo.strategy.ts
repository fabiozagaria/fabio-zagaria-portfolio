import { DOCUMENT } from '@angular/common';
import { effect, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';

import { plainText } from '../shared/rich-text/rich-text.pipe';
import { LanguageService } from './language.service';

const SITE_ORIGIN = 'https://fabiozagaria.com';
const DEFAULT_TITLE = 'Fabio Zagaria | Junior Backend Developer';
const SOCIAL_IMAGE = `${SITE_ORIGIN}/assets/img/io-640.webp`;

export interface PortfolioSeoData {
  readonly description: string;
  readonly path: string;
  readonly englishDescription?: string;
}

@Injectable()
export class PortfolioSeoStrategy extends TitleStrategy {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);

  private readonly language = inject(LanguageService);
  private snapshot?: RouterStateSnapshot;

  constructor() {
    super();
    effect(() => {
      const locale = this.language.current();
      this.meta.updateTag({ property: 'og:locale', content: locale === 'en' ? 'en_US' : 'it_IT' });
      if (this.snapshot) this.updateMetadata(this.snapshot);
    });
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.snapshot = snapshot;
    this.updateMetadata(snapshot);
  }

  private updateMetadata(snapshot: RouterStateSnapshot): void {
    const pageTitle = this.language.translate(this.buildTitle(snapshot) ?? DEFAULT_TITLE);
    const seo = this.findRouteData<PortfolioSeoData>(snapshot.root, 'seo');
    const noindex = this.findRouteData<boolean>(snapshot.root, 'noindex') === true;

    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'robots', content: noindex ? 'noindex' : 'index, follow' });

    if (noindex) {
      // Una pagina inesistente non ha un indirizzo canonico da dichiarare.
      this.document.head.querySelector('link[rel="canonical"]')?.remove();
      this.meta.removeTag('property="og:url"');
      return;
    }

    if (!seo) {
      return;
    }

    const canonicalUrl = new URL(seo.path, SITE_ORIGIN).href;
    const description =
      this.language.current() === 'en' && seo.englishDescription
        ? seo.englishDescription
        : plainText(this.language.translate(seo.description));
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:site_name', content: 'Fabio Zagaria' });
    this.meta.updateTag({ property: 'og:image', content: SOCIAL_IMAGE });
    this.meta.updateTag({ property: 'og:image:alt', content: 'Fabio Zagaria' });
    this.meta.updateTag({ name: 'twitter:title', content: pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:image', content: SOCIAL_IMAGE });
    this.meta.updateTag({ name: 'twitter:image:alt', content: 'Fabio Zagaria' });
    this.updateCanonical(canonicalUrl);
  }

  /** Valore più profondo di `data[key]` lungo la rotta attiva. */
  private findRouteData<T>(route: ActivatedRouteSnapshot, key: string): T | undefined {
    let current: ActivatedRouteSnapshot | null = route;
    let value: T | undefined;

    while (current) {
      value = (current.data[key] as T | undefined) ?? value;
      current = current.firstChild;
    }

    return value;
  }

  private updateCanonical(url: string): void {
    let canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.append(canonical);
    }

    canonical.href = url;
  }
}
