import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { ARTICLES, loadArticle } from './content/articles';
import { SERVICE_DETAILS } from './content/service-details';
import { BANKS_PAGE, SERVICE_PAGES } from './content/service-pages';
import { TEAM } from './content/team';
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
    ['/services', 'A team of experts behind your platform'],
    ['/services/cyberark-health-check', 'CyberArk health check'],
    ['/cyberark-for-banks', 'CyberArk for banks and financial services'],
    ['/cyberark-health-check-checklist', 'CyberArk health check checklist'],
    ['/sample-report', 'Sample CyberArk assessment report'],
    ['/how-we-work', 'A clear path from first look to daily running'],
    ['/team', 'Meet the people behind the work'],
    ['/client-check', 'We build our own tools for this work'],
    ['/blog', 'Practical notes on running Idira and CyberArk well'],
    ['/blog/cyberark-is-now-idira', 'Why CyberArk Is Now Idira, and What Your Team Should Do'],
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
    expect(document.title).toBe('CyberArk CPM Plugin and PSM Connector Development | PRiVENT');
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
    expect(types()).toEqual(['PRiVENT', 'CyberArk upgrades', 'BreadcrumbList']);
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

  it('has the text and a known service for every article', async () => {
    const known = [...SERVICE_PAGES, BANKS_PAGE].map(({ slug }) => slug);
    for (const { slug, services } of ARTICLES) {
      const { blocks, sources, checked } = await loadArticle(slug);
      expect(blocks.length, slug).toBeGreaterThan(5);
      expect(!checked || sources.length > 0, slug).toBe(true);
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
});
