import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { findGaps, resultHeadline, SelfCheck } from './self-check';

describe('Self-check', () => {
  it('counts "No" and "Not sure" as gaps', () => {
    const gaps = findGaps(['Yes', 'No', 'Not sure', 'Yes', 'Yes', 'Yes']);
    expect(gaps.map(({ area }) => area)).toEqual(['Rotation', 'Recovery']);
  });

  it.each([
    [0, 'Your answers look healthy. A regular check will help keep it that way.'],
    [1, 'One area deserves a closer look'],
    [2, 'Two areas deserve a closer look'],
    [6, 'Six areas deserve a closer look'],
  ])('summarises %i gaps', (gaps, expected) => {
    expect(resultHeadline(gaps)).toBe(expected);
  });

  it('asks six questions and then shows the result', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(SelfCheck);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    for (let question = 1; question <= 6; question++) {
      expect(page.textContent).toContain(`Question ${question} of 6`);
      const no = [...page.querySelectorAll('button')].find((b) => b.textContent.trim() === 'No');
      no?.click();
      await fixture.whenStable();
    }
    expect(page.querySelector('h2')?.textContent?.trim()).toBe('Six areas deserve a closer look');
  });
});
