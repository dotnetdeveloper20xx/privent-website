import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { ARTICLES, loadArticle, TOPICS } from './content/articles';
import { SERVICE_DETAILS } from './content/service-details';
import { BANKS_PAGE, SERVICE_PAGES } from './content/service-pages';
import { SITUATIONS } from './content/situations';
import { TEAM } from './content/team';
import { ArticleSearch } from './core/article-search';
import { SeoTitleStrategy } from './core/seo-title-strategy';

describe('Pages', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideRouter(routes, withComponentInputBinding()),
        { provide: TitleStrategy, useExisting: SeoTitleStrategy },
      ],
    });
    harness = await RouterTestingHarness.create();
  });

  const heading = () => harness.routeNativeElement?.querySelector('h1')?.textContent?.trim();

  it.each([
    ['/work', 'Trusted where access matters most'],
    ['/services', 'Idira (CyberArk) services'],
    ['/services/cyberark-health-check', 'Idira (CyberArk) health check'],
    ['/cyberark-for-banks', 'Idira (CyberArk) for banks and financial services'],
    ['/cyberark-health-check-checklist', 'Idira (CyberArk) health check checklist'],
    ['/sample-report', 'Sample Idira (CyberArk) assessment report'],
    ['/how-we-work', 'A clear path from first look to daily running'],
    ['/team', 'Meet the people behind the work'],
    ['/client-check', 'We build our own tools for this work'],
    ['/blog', 'Idira (CyberArk), explained expert to expert'],
    ['/blog/cyberark-is-now-idira', 'Why CyberArk Is Now Idira, and What It Really Changes'],
    ['/privacy', 'How we look after your information'],
    ['/self-check', 'How healthy is your platform?'],
    ['/assessment', 'Get an expert view of your platform'],
    // Addresses from the previous website.
    ['/customers', 'Trusted where access matters most'],
    ['/contact-us', 'Get an expert view of your platform'],
    // Addresses that do not exist.
    ['/services/unknown', 'We could not find that page'],
    ['/blog/unknown', 'We could not find that page'],
    ['/nowhere', 'We could not find that page'],
  ])('%s shows "%s"', async (url, expected) => {
    await harness.navigateByUrl(url);
    expect(heading()).toBe(expected);
  });

  it('describes each page to search engines', async () => {
    await harness.navigateByUrl('/services/cpm-plugins-psm-connectors');
    expect(document.title).toBe(
      'Idira (CyberArk) CPM Plugin and PSM Connector Development | PRiVENT',
    );
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toContain(
      'CPM plugins',
    );
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://privent.co.uk/services/cpm-plugins-psm-connectors',
    );

    await harness.navigateByUrl('/nowhere');
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex');
    await harness.navigateByUrl('/team');
    expect(document.querySelector('meta[name="robots"]')).toBeNull();
  });

  it('describes services, articles and people as structured data', async () => {
    const types = () =>
      JSON.parse(document.querySelector('script[type="application/ld+json"]')?.textContent ?? '')[
        '@graph'
      ].map((item: { '@type': string; name?: string }) => item.name ?? item['@type']);

    await harness.navigateByUrl('/services/cyberark-upgrades');
    expect(types()).toEqual(['PRiVENT', 'Idira (CyberArk) upgrades', 'BreadcrumbList']);
    await harness.navigateByUrl('/blog/cyberark-is-now-idira');
    expect(types()).toEqual(['PRiVENT', 'BlogPosting', 'BreadcrumbList']);
    // Sample profiles are never presented to search engines as real people.
    await harness.navigateByUrl('/team');
    expect(types()).toEqual([
      'PRiVENT',
      ...TEAM.filter(({ sample }) => !sample).map(({ name }) => name),
      'BreadcrumbList',
    ]);
  });

  it('shows one topic, or the articles with the words of a search', async () => {
    const titles = () =>
      [...(harness.routeNativeElement?.querySelectorAll('app-article-list h3') ?? [])].map(
        (title) => title.textContent?.trim(),
      );
    const current = () =>
      harness.routeNativeElement?.querySelector('app-blog-menu [aria-current]')?.textContent;

    await harness.navigateByUrl('/blog');
    expect(titles().length).toBe(ARTICLES.length);
    expect(current()).toContain('All articles');

    for (const { slug, name } of TOPICS) {
      await harness.navigateByUrl(`/blog?topic=${slug}`);
      expect(titles().sort(), name).toEqual(
        ARTICLES.filter(({ topic }) => topic === name)
          .map(({ title }) => title)
          .sort(),
      );
      expect(current()).toContain(name);
    }

    await harness.navigateByUrl('/blog?find=renew');
    expect(titles()[0]).toBe('Ten Questions to Ask Before You Renew Idira (CyberArk)');
    await harness.navigateByUrl('/blog?find=zzzz');
    expect(harness.routeNativeElement?.querySelector('h2')?.textContent).toBe(
      'No articles for “zzzz”',
    );
  });

  it('searches the whole text of the articles, from the start of a word', async () => {
    const search = TestBed.inject(ArticleSearch);
    await search.load();
    const slugs = (words: string) => search.find(words).map(({ slug }) => slug);

    expect(search.find(' ')).toBe(ARTICLES);
    expect(slugs('NIST token')).toContain('who-owns-your-machine-and-ai-identities');
    expect(slugs('15.2')).toContain('your-next-step-is-15-2');
    expect(slugs('irewall')).toEqual([]);
  });

  it('opens the topic of the article in the menu', async () => {
    await harness.navigateByUrl('/blog/your-next-step-is-15-2');
    const links = harness.routeNativeElement?.querySelectorAll('app-blog-menu li li a') ?? [];
    expect(links.length).toBe(
      ARTICLES.filter(({ topic }) => topic === 'Upgrades and moves').length,
    );
    expect([...links].filter((link) => link.getAttribute('aria-current') === 'page').length).toBe(
      1,
    );
  });

  it('has the text and a known service for every article', async () => {
    const known = [...SERVICE_PAGES, BANKS_PAGE].map(({ slug }) => slug);
    for (const { slug, services } of ARTICLES) {
      const { blocks, sources } = await loadArticle(slug);
      expect(blocks.length, slug).toBeGreaterThan(5);
      expect(sources.length, slug).toBeGreaterThan(0);
      expect(known, slug).toEqual(expect.arrayContaining([...services]));
      for (const block of blocks) {
        if (block.kind === 'table') {
          expect(new Set([block.head, ...block.rows].map((row) => row.length)).size, slug).toBe(1);
        }
      }
    }
  });

  it('has the text of every service', () => {
    expect(Object.keys(SERVICE_DETAILS).sort()).toEqual(
      [...SERVICE_PAGES, BANKS_PAGE].map(({ slug }) => slug).sort(),
    );
  });

  it('answers every situation on the home page, and links to a known service', async () => {
    await harness.navigateByUrl('/');
    const page = harness.routeNativeElement;
    expect(page?.querySelectorAll('[role="tab"]').length).toBe(SITUATIONS.length);
    for (const { title, service, marks } of SITUATIONS) {
      expect(page?.textContent, title).toContain(title);
      expect(
        SERVICE_PAGES.map(({ slug }) => slug),
        title,
      ).toContain(service);
      // The words on the map are also there for screen readers.
      for (const words of Object.values(marks)) {
        expect(page?.textContent, title).toContain(words);
      }
    }
  });

  it('opens the service in the address', async () => {
    const chosen = () =>
      harness.routeNativeElement
        ?.querySelector('[role="tab"][aria-selected="true"]')
        ?.textContent?.trim();

    await harness.navigateByUrl('/services');
    expect(chosen()).toBe('Health check');
    await harness.navigateByUrl('/services?show=cyberark-for-banks');
    expect(chosen()).toBe('For banks');
    await harness.navigateByUrl('/services?show=unknown');
    expect(chosen()).toBe('Health check');
  });
});
