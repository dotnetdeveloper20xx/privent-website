import { VERSION_CHOICES, versionAdvice } from './versions';

describe('Version advice', () => {
  const today = new Date(2026, 11, 25);

  it.each([
    ['12.2 or older', 'ended', 'Support for 12.2 or older has ended'],
    ['12.6', 'ended', 'Standard support for 12.6 ended in September 2025'],
    ['14.4', 'soon', 'Support for 14.4 ends this month'],
    ['14.0', 'soon', 'Support for 14.0 ends next month'],
    ['14.2', 'soon', 'Support for 14.2 ends in 6 months'],
    ['14.6', 'supported', '14.6 is supported until June 2028'],
  ])('%s is %s', (choice, state, headline) => {
    expect(versionAdvice(choice, today)).toMatchObject({ state, headline });
  });

  it('stops offering a paid extension once it is over', () => {
    expect(versionAdvice('12.6', today).text).toContain('June 2027');
    expect(versionAdvice('12.6', new Date(2027, 6, 1)).text).not.toContain('June 2027');
  });

  it('answers every choice', () => {
    for (const choice of VERSION_CHOICES) {
      expect(versionAdvice(choice, today).steps.length).toBeGreaterThan(2);
    }
  });
});
