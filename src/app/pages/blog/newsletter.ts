import { Component, inject, signal } from '@angular/core';
import { email, form, FormField, FormRoot, required } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { EnquiryResult, EnquiryService } from '../../core/enquiry';
import { EmailFallback } from '../../ui/email-fallback';

@Component({
  selector: 'app-newsletter',
  imports: [
    EmailFallback,
    FormField,
    FormRoot,
    MatButton,
    MatFormFieldModule,
    MatInput,
    RouterLink,
  ],
  template: `
    <div class="flex flex-col gap-2">
      <h2>Get new articles by email</h2>
      <p class="text-lead text-muted">One useful email when we publish something new.</p>
    </div>
    @if (result(); as outcome) {
      <div role="status">
        @if (outcome.status === 'sent') {
          <p class="font-semibold text-ok">Thank you. You are on the list.</p>
        } @else {
          <app-email-fallback [outcome]="outcome" />
        }
      </div>
    } @else {
      <form class="flex flex-wrap items-start gap-3.5" [formRoot]="signUp">
        <mat-form-field appearance="outline" class="flex-[1_1_15rem]">
          <mat-label>Work email</mat-label>
          <input matInput type="email" autocomplete="email" [formField]="signUp.email" />
          <mat-error>{{ signUp.email().errors()[0]?.message }}</mat-error>
        </mat-form-field>
        <button matButton="filled" type="submit" [disabled]="signUp().submitting()">
          Subscribe
        </button>
        <p class="w-full text-muted">
          You can stop at any time: reply “stop” to any of our emails. Read our
          <a class="font-semibold text-brand underline" routerLink="/privacy">privacy notice</a>.
        </p>
      </form>
    }
  `,
  host: { class: 'card fit-grid items-center gap-x-12 gap-y-5 [--fit:22.5rem]' },
})
export class Newsletter {
  private readonly enquiries = inject(EnquiryService);

  protected readonly result = signal<EnquiryResult | undefined>(undefined);
  protected readonly signUp = form(
    signal({ email: '' }),
    (path) => {
      required(path.email, { message: 'Enter your work email.' });
      email(path.email, { message: 'Enter an email address like name@company.com.' });
    },
    {
      submission: {
        action: async (field) => {
          this.result.set(
            await this.enquiries.send({
              subject: 'New articles by email',
              replyTo: field.email().value(),
              fields: { 'Please send new articles to': field.email().value() },
            }),
          );
          return undefined;
        },
      },
    },
  );
}
