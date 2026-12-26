import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EnquiryService } from '../../core/enquiry';
import { AssessmentForm } from './assessment-form';

describe('Assessment form', () => {
  it('sends the request only when the contact details are complete', async () => {
    const send = vi.fn().mockResolvedValue({ status: 'sent' });
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: EnquiryService, useValue: { send } }],
    });
    const fixture = TestBed.createComponent(AssessmentForm);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    const next = async () => {
      page.querySelector<HTMLButtonElement>('button[type=submit]')?.click();
      await fixture.whenStable();
    };

    page.querySelectorAll<HTMLInputElement>('input[type=radio]')[1].click();
    await next();
    await next();
    expect(page.textContent).toContain('Step 3 of 3');

    await next();
    expect(send).not.toHaveBeenCalled();
    expect(page.textContent).toContain('Enter your name.');

    const values = ['Sam Lee', 'Example Bank', 'sam@example.com', 'LinkedIn'];
    page.querySelectorAll('input').forEach((input, index) => {
      input.value = values[index];
      input.dispatchEvent(new Event('input'));
    });
    await next();
    expect(send).toHaveBeenCalledExactlyOnceWith({
      subject: 'Assessment request',
      fields: {
        Name: 'Sam Lee',
        Company: 'Example Bank',
        Email: 'sam@example.com',
        'What we run today': 'Privilege Cloud',
        'What is prompting this': 'An audit or compliance deadline',
        'How they heard about us': 'LinkedIn',
      },
    });
    expect(page.textContent).toContain('Thank you. We have your request.');
  });
});
