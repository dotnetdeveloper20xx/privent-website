import { TestBed } from '@angular/core/testing';
import { ScreenTour } from './screen-tour';

describe('Screen tour', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('changes by itself until the visitor chooses', async () => {
    const fixture = TestBed.createComponent(ScreenTour);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    const wait = async () => {
      vi.advanceTimersByTime(7000);
      await fixture.whenStable();
    };

    expect(page.textContent).toContain('1 of 6');
    await wait();
    expect(page.textContent).toContain('2 of 6');

    page.dispatchEvent(new Event('mouseenter'));
    await wait();
    expect(page.textContent).toContain('2 of 6');
    page.dispatchEvent(new Event('mouseleave'));

    for (let back = 0; back < 2; back++) {
      page.querySelector<HTMLButtonElement>('[aria-label="Previous screen"]')?.click();
      await fixture.whenStable();
    }
    await wait();
    expect(page.textContent).toContain('6 of 6');

    page.querySelector<HTMLElement>('[ngTab]')?.click();
    await wait();
    expect(page.textContent).toContain('1 of 6');
  });
});
