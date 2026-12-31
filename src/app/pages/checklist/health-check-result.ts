import { Component, computed, ElementRef, inject, input, signal, viewChild } from '@angular/core';
import { email, form, FormField, required, submit } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { emailLink, EnquiryResult, EnquiryService } from '../../core/enquiry';
import { HealthCheck, resultOf, resultText } from '../../core/health-check';
import { CopyNote } from '../../ui/copy-note';
import { EmailFallback } from '../../ui/email-fallback';
import { Icon } from '../../ui/icon';

/** What to fix first, how each area looks, and three ways to keep or send the result. */
@Component({
  selector: 'app-health-check-result',
  imports: [
    CopyNote,
    EmailFallback,
    FormField,
    Icon,
    MatButton,
    MatFormFieldModule,
    MatInput,
    RouterLink,
  ],
  templateUrl: './health-check-result.html',
  host: { class: 'grid items-start gap-5 nav:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]' },
})
export class HealthCheckResultView {
  private readonly enquiries = inject(EnquiryService);

  private readonly actions = viewChild<ElementRef<HTMLElement>>('actions');

  readonly check = input.required<HealthCheck>();

  protected readonly result = computed(() => resultOf(this.check()));
  protected readonly text = computed(() => resultText(this.result()));
  protected readonly mailto = computed(() =>
    emailLink('Our IDIRA (CyberArk) health check', this.text()),
  );

  protected readonly choice =
    'flex min-h-20 w-full cursor-pointer items-center gap-4 rounded-control border border-line bg-white px-5 py-3 text-left transition-colors hover:border-brand hover:bg-tint';

  protected readonly sending = signal(false);
  protected readonly outcome = signal<EnquiryResult | undefined>(undefined);
  protected readonly contact = signal({ name: '', company: '', email: '' });
  protected readonly fields = form(this.contact, (path) => {
    required(path.name, { message: 'Enter your name.' });
    required(path.company, { message: 'Enter your company.' });
    required(path.email, { message: 'Enter your work email.' });
    email(path.email, { message: 'Enter an email address like name@company.com.' });
  });

  /** On a phone the ways to keep the result are below it. */
  showActions(): void {
    this.actions()?.nativeElement.focus();
  }

  protected async download(): Promise<void> {
    const { savePdf } = await import('./result-pdf');
    savePdf(this.check());
  }

  protected async send(event: Event): Promise<void> {
    event.preventDefault();
    await submit(this.fields, {
      action: async () => {
        const { name, company, email: address } = this.contact();
        this.outcome.set(
          await this.enquiries.send({
            subject: 'Health check result',
            replyTo: address,
            fields: { Name: name, Company: company, Email: address, Result: `\n${this.text()}` },
          }),
        );
        return undefined;
      },
      onInvalid: () => this.fields().errorSummary().at(0)?.fieldTree().focusBoundControl(),
    });
  }
}
