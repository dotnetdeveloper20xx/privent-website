import { CHECKLIST, checklistFor, FIX_ORDER } from '../content/checklist';
import { healthCheckPdf } from '../pages/checklist/result-pdf';
import { emailLink } from './enquiry';
import { HealthCheck, resultOf, resultText } from './health-check';

const CHECK: HealthCheck = {
  platform: 'cloud',
  answers: {
    'Few people can retrieve a password': 'No',
    'Break-glass works without the platform': 'Not sure',
    'Recordings play back': 'Yes',
    'Policies name their targets': 'No',
  },
  unused: ['Secure Infrastructure Access (SIA)'],
};

describe('Health check', () => {
  it('has checks with their own title and a place in the fix order', () => {
    const checks = CHECKLIST.flatMap((area) => area.checks);
    expect(new Set(checks.map(({ title }) => title)).size).toBe(checks.length);
    for (const { rank } of checks) {
      expect(FIX_ORDER[rank - 1]).toBeDefined();
    }
  });

  it('asks only what applies to the platform', () => {
    const areas = (platform: Parameters<typeof checklistFor>[0]) =>
      checklistFor(platform).map(({ title }) => title);
    expect(areas('self-hosted')).not.toContain('Connector servers');
    expect(areas('cloud')).toContain('Connector servers');
    expect(areas('both')).toHaveLength(CHECKLIST.length);
  });

  it('puts the most urgent first and leaves out what is not used', () => {
    const result = resultOf(CHECK);
    expect(result.groups.map(({ title }) => title)).toEqual([
      'Being able to recover',
      'Access that should not exist',
    ]);
    expect([result.answered, result.yes, result.no, result.unsure]).toEqual([3, 1, 1, 1]);
    const text = resultText(result);
    expect(text).toContain('- Not sure: Break-glass works without the platform');
    expect(text).not.toContain('Policies name their targets');
  });

  it('shortens a long email at the end of a line', () => {
    const body = decodeURIComponent(emailLink('S', 'one line of text\n'.repeat(200)));
    expect(body.length).toBeLessThan(1650);
    expect(body).toContain('one line of text\n[Shortened.');
  });

  it('makes a PDF', () => {
    expect(healthCheckPdf(CHECK).output().startsWith('%PDF')).toBe(true);
  });
});
