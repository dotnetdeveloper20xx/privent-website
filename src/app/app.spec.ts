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
    ['/work', 'Trusted with privileged access at regulated organisations'],
    ['/services', 'Specialist help at every stage of your platform'],
    ['/how-we-work', 'A clear path from first look to daily running'],
    ['/team', 'Meet the people behind the work'],
    ['/client-check', 'The app behind our assessments'],
    ['/blog', 'Practical notes on running Idira and CyberArk well'],
    ['/blog/cyberark-is-now-idira', 'CyberArk is now Idira: what changes, and what to do about it'],
    ['/privacy', 'How we look after your information'],
    ['/self-check', 'How healthy is your platform?'],
    ['/assessment', 'Find out how healthy your platform is, for free'],
    // Addresses from the previous website.
    ['/customers', 'Trusted with privileged access at regulated organisations'],
    ['/contact-us', 'Find out how healthy your platform is, for free'],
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
    expect(document.title).toBe('Connect the difficult systems | PRiVENT');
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
