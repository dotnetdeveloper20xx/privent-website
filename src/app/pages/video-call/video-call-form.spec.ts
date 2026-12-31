import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EnquiryService } from '../../core/enquiry';
import { VideoCallForm } from './video-call-form';

describe('Video call form', () => {
  it('sends the times that were suggested, and only times still to come', async () => {
    const send = vi.fn().mockResolvedValue({ status: 'sent' });
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: EnquiryService, useValue: { send } }],
    });
    const fixture = TestBed.createComponent(VideoCallForm);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    const submit = async () => {
      page.querySelector<HTMLButtonElement>('button[type=submit]')?.click();
      await fixture.whenStable();
    };
    const type = async (selector: string, values: readonly string[]) => {
      page
        .querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(selector)
        .forEach((field, index) => {
          field.value = values[index] ?? '';
          field.dispatchEvent(new Event('input'));
        });
      await fixture.whenStable();
    };
    const year = new Date().getFullYear() + 1;

    const times = [...page.querySelectorAll('select')].map((list) =>
      [...list.options].map(({ value }) => value).filter(Boolean),
    );
    expect(times.map((list) => [list.length, list[0], list.at(-1)])).toEqual([
      [29, '07:00', '21:00'],
      [29, '07:00', '21:00'],
    ]);

    await submit();
    expect(page.textContent).toContain('Choose a day.');
    expect(page.textContent).toContain('Enter your name.');

    await type('textarea', [' Our upgrade ']);
    await type('input:not([inputmode=none], [type=radio])', [
      'Sam Lee',
      'Example Bank',
      'sam@example.com',
    ]);
    await type('select', ['10:00']);
    await type('input[inputmode=none]', ['06/01/2020']);
    await submit();
    expect(page.textContent).toContain('still to come');

    // The second choice is only half filled in.
    await type('input[inputmode=none]', [`12/01/${year}`, `13/01/${year}`]);
    await submit();
    expect(page.textContent).toContain('Choose a time.');
    expect(send).not.toHaveBeenCalled();

    await type('input[inputmode=none]', [`12/01/${year}`]);
    page.querySelector<HTMLInputElement>('input[value="Microsoft Teams"]')?.click();
    await submit();
    expect(send).toHaveBeenCalledExactlyOnceWith({
      subject: 'Video call request',
      replyTo: 'sam@example.com',
      fields: {
        Name: 'Sam Lee',
        Company: 'Example Bank',
        Email: 'sam@example.com',
        'First choice': expect.stringContaining(`12 January ${year}, 10:00 London, UK time`),
        'Video app': 'Microsoft Teams',
        'To discuss': 'Our upgrade',
      },
    });
    expect(page.textContent).toContain('Nothing is booked yet.');
  });
});
