import { callTimeText, isToCome, londonNow } from './call-time';

describe('Time of a video call', () => {
  it('is London time, in winter and in summer', () => {
    expect(londonNow(new Date('2027-01-05T23:30:00Z'))).toEqual({
      date: new Date(2027, 0, 5),
      time: '23:30',
    });
    expect(londonNow(new Date('2027-07-05T23:30:00Z'))).toEqual({
      date: new Date(2027, 6, 6),
      time: '00:30',
    });
  });

  it('is only still to come when London has not reached it', () => {
    const now = { date: new Date(2027, 0, 5), time: '12:00' };
    const today = new Date(2027, 0, 5);
    expect(isToCome({ date: today, time: '12:30' }, now)).toBe(true);
    expect(isToCome({ date: today, time: '' }, now)).toBe(true);
    expect(isToCome({ date: today, time: '12:00' }, now)).toBe(false);
    expect(isToCome({ date: new Date(2027, 0, 4), time: '23:30' }, now)).toBe(false);
    expect(isToCome({ date: new Date(2027, 0, 6), time: '00:00' }, now)).toBe(true);
  });

  it('says so in the email', () => {
    expect(callTimeText({ date: new Date(2027, 0, 5), time: '12:00' })).toBe(
      'Tuesday 5 January 2027, 12:00 London, UK time',
    );
  });
});
