import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EnquiryService } from '../../core/enquiry';
import { Checklist } from './checklist';

describe('Health check page', () => {
  it('goes from the first question to the result, and sends nothing by itself', async () => {
    const send = vi.fn().mockResolvedValue({ status: 'sent' });
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: EnquiryService, useValue: { send } }],
    });
    const fixture = TestBed.createComponent(Checklist);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    const press = async (name: string) => {
      [...page.querySelectorAll('button')].find((b) => b.textContent.includes(name))?.click();
      await fixture.whenStable();
    };

    await press('Self-hosted');
    expect(page.querySelector('h2')?.textContent).toContain('Recovery');
    const no = page.querySelectorAll<HTMLInputElement>('fieldset input')[1];
    no.click();
    await press('Next area');
    expect(page.textContent).toContain('Area 2 of');
    await press('See my result');
    expect(page.textContent).toContain('1 to fix, 0 to find out');
    expect(page.textContent).toContain('A backup has been restored, not only taken');

    await press('Send it to our engineers');
    await press('Send to PRiVENT');
    expect(page.textContent).toContain('Enter your name.');
    expect(send).not.toHaveBeenCalled();
  });
});
