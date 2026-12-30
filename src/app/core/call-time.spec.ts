import { callTimeText, momentOf } from './call-time';

describe('Time of a video call', () => {
  it('says the day and the time in the UK', () => {
    // Noon in London, whatever the time zone of the computer that runs the test.
    const noon = new Date('2027-01-05T12:00:00Z');
    const two = (value: number) => String(value).padStart(2, '0');
    const own = {
      date: `${noon.getFullYear()}-${two(noon.getMonth() + 1)}-${two(noon.getDate())}`,
      time: `${two(noon.getHours())}:${two(noon.getMinutes())}`,
    };
    expect(momentOf(own)).toEqual(noon);
    expect(callTimeText(own)).toMatch(/^Tuesday 5 January 2027, 12:00 UK time/);
  });
});
