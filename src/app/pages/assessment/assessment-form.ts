import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { email, form, FormField, required, submit } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { PRIVACY_NOTE, REASONS, RESPONSE_TIME, SETUPS } from '../../content/assessment';
import { EnquiryResult, EnquiryService } from '../../core/enquiry';
import { Copy } from '../../ui/copy';
import { EmailFallback } from '../../ui/email-fallback';

const LAST_STEP = 3;

interface AssessmentRequest {
  setup: string;
  reason: string;
  name: string;
  company: string;
  email: string;
}

@Component({
  selector: 'app-assessment-form',
  imports: [Copy, EmailFallback, FormField, MatButton, MatFormFieldModule, MatInput],
  templateUrl: './assessment-form.html',
  host: { class: 'card flex min-h-[560px] flex-col gap-[26px] p-[clamp(22px,3vw,36px)]!' },
})
export class AssessmentForm {
  private readonly enquiries = inject(EnquiryService);
  private readonly title = viewChild<ElementRef<HTMLElement>>('title');

  protected readonly setups = SETUPS;
  protected readonly reasons = REASONS;
  protected readonly responseTime = `A specialist will reply within ${RESPONSE_TIME} to arrange a call.`;
  protected readonly privacy = `We use these details to reply to your request. ${PRIVACY_NOTE}`;

  protected readonly optionClass =
    'flex min-h-14 cursor-pointer items-center gap-3 rounded-control border-2 border-line bg-white px-[18px] py-3 text-[17px] font-medium transition-colors hover:border-brand has-checked:border-brand has-checked:bg-tint';

  protected readonly step = signal(1);
  protected readonly result = signal<EnquiryResult | undefined>(undefined);
  protected readonly request = signal<AssessmentRequest>({
    setup: SETUPS[0],
    reason: REASONS[0],
    name: '',
    company: '',
    email: '',
  });
  protected readonly fields = form(this.request, (path) => {
    required(path.name, { message: 'Enter your name.' });
    required(path.company, { message: 'Enter your company.' });
    required(path.email, { message: 'Enter your work email.' });
    email(path.email, { message: 'Enter an email address like name@company.com.' });
  });

  /** The submit button, or Enter, continues until the last step and then sends the request. */
  protected async next(event: Event): Promise<void> {
    event.preventDefault();
    if (this.step() < LAST_STEP) {
      this.goTo(this.step() + 1);
      return;
    }
    await submit(this.fields, {
      action: async () => {
        const { setup, reason, name, company, email } = this.request();
        this.result.set(
          await this.enquiries.send({
            subject: 'Free assessment request',
            fields: {
              Name: name,
              Company: company,
              Email: email,
              'What we run today': setup,
              'What is prompting this': reason,
            },
          }),
        );
        this.focusTitle();
        return undefined;
      },
      onInvalid: () => this.fields().errorSummary().at(0)?.fieldTree().focusBoundControl(),
    });
  }

  protected back(): void {
    this.goTo(this.step() - 1);
  }

  /** Returns to the last step with everything the visitor typed still in place. */
  protected edit(): void {
    this.result.set(undefined);
    this.focusTitle();
  }

  private goTo(step: number): void {
    this.step.set(step);
    this.focusTitle();
  }

  private focusTitle(): void {
    setTimeout(() => this.title()?.nativeElement.focus({ preventScroll: true }));
  }
}
