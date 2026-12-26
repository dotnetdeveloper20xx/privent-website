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

    const tick = (option: string) =>
      [...page.querySelectorAll('label')]
        .find((label) => label.textContent.trim() === option)
        ?.click();

    tick('Databases');
    tick('Privilege Cloud');
    tick('Self-hosted PAM');
    tick('Databases');
    await next();
    tick('An audit or a deadline');
    await next();
    const version = page.querySelector('select');
    if (version) {
      version.value = '14.4';
      version.dispatchEvent(new Event('input'));
      version.dispatchEvent(new Event('change'));
    }
    await next();
    expect(page.textContent).toContain('Step 4 of 4');

    await next();
    expect(send).not.toHaveBeenCalled();
    expect(page.textContent).toContain('Enter your name.');

    const values = ['Sam Lee', 'Example Bank', 'sam@example.com', 'We start in May.', 'LinkedIn'];
    page.querySelectorAll<HTMLInputElement>('input, textarea').forEach((input, index) => {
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
        'Products in use': 'Self-hosted PAM, Privilege Cloud',
        'What is prompting this': 'An audit or a deadline',
        'Self-hosted version': '14.4',
        Message: 'We start in May.',
        'How they heard about us': 'LinkedIn',
      },
    });
    expect(page.textContent).toContain('Thank you. We have your request.');
  });
});
