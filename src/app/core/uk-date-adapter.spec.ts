import { TestBed } from '@angular/core/testing';
import { UkDateAdapter } from './uk-date-adapter';

describe('Dates typed in the calendar field', () => {
  it('reads the day first, and refuses a day that does not exist', () => {
    TestBed.configureTestingModule({ providers: [UkDateAdapter] });
    const adapter = TestBed.inject(UkDateAdapter);
    expect(adapter.parse('05/01/2027')).toEqual(new Date(2027, 0, 5));
    expect(adapter.parse('5.1.2027')).toEqual(new Date(2027, 0, 5));
    expect(adapter.parse(' ')).toBeNull();
    for (const wrong of ['31/02/2027', '01/13/2027', 'Tuesday']) {
      expect(adapter.isValid(adapter.parse(wrong) as Date)).toBe(false);
    }
    expect(adapter.getFirstDayOfWeek()).toBe(1);
  });
});
