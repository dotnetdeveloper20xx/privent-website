import { DOCUMENT, inject, Service } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SITE } from './site';
import { structuredData } from './structured-data';

/** Keeps the title, description, canonical link, sharing tags and structured data in step with the page. */
@Service()
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(state: RouterStateSnapshot): void {
    const pageTitle = this.buildTitle(state);
    const title = pageTitle
      ? `${pageTitle} | ${SITE.name}`
      : `${SITE.name}: Idira and CyberArk specialists`;
    const data = deepest(state.root).data;
    const description = String(data['description'] ?? '');
    const path = state.url.split(/[?#]/)[0];
    const url = SITE.origin + path;
    // Made by scripts/share-images.mjs, one for each page.
    const image = `${SITE.origin}/share/${path.slice(1).replaceAll('/', '-') || 'home'}.png`;

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:type', content: data['article'] ? 'article' : 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: SITE.name });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:locale', content: 'en_GB' });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '627' });
    this.meta.updateTag({ property: 'og:image:alt', content: title });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });

    if (data['noindex']) {
      this.meta.updateTag({ name: 'robots', content: 'noindex' });
    } else {
      this.meta.removeTag('name="robots"');
    }
    this.setCanonical(url);
    this.setStructuredData(
      structuredData({
        url,
        title: pageTitle ?? SITE.name,
        description,
        image,
        service: data['service'],
        article: data['article'],
        people: data['people'],
      }),
    );
  }

  private setCanonical(url: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setStructuredData(value: object): void {
    const type = 'application/ld+json';
    let script = this.document.head.querySelector(`script[type="${type}"]`);
    if (!script) {
      script = this.document.createElement('script');
      script.setAttribute('type', type);
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(value).replaceAll('<', '\\u003c');
  }
}

function deepest(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
  return route.firstChild ? deepest(route.firstChild) : route;
}
