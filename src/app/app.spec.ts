import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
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
    await harness.navigateByUrl('/services/connect');
    expect(document.title).toBe('CyberArk CPM Plugin and PSM Connector Development | PRiVENT');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toContain(
      'CPM plugins',
    );
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://privent.co.uk/services/connect',
    );

    await harness.navigateByUrl('/nowhere');
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex');
    await harness.navigateByUrl('/team');
    expect(document.querySelector('meta[name="robots"]')).toBeNull();
  });
});
