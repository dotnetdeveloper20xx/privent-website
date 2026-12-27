import { VERSION_CHOICES, versionAdvice } from './versions';

describe('Version advice', () => {
  const today = new Date(2026, 11, 25);

  it.each([
    ['12.2 or older', 'ended', 'Support for 12.2 or older has ended'],
    ['12.6', 'ended', 'Standard support for 12.6 ended in September 2025'],
    ['14.4', 'unfixed', 'Security fixes for 14.4 stopped in December 2025'],
    ['15.0', 'soon', 'Security fixes for 15.0 stop this month'],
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

  it('warns once the fixes for a supported version have stopped', () => {
    const advice = versionAdvice('15.0', new Date(2027, 0, 1));
    expect(advice.state).toBe('unfixed');
    expect(advice.text).toContain('December 2027');
    expect(versionAdvice('15.0', new Date(2028, 0, 1)).state).toBe('ended');
  });

  it('answers every choice', () => {
    for (const choice of VERSION_CHOICES) {
      expect(versionAdvice(choice, today).steps.length).toBeGreaterThan(2);
    }
  });
});
