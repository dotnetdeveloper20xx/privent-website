import {
  booleanAttribute,
  Component,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { email, form, FormField, FormRoot, maxLength, required } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { EnquiryResult, EnquiryService } from '../../core/enquiry';
import { CopyNote } from '../../ui/copy-note';
import { EmailFallback } from '../../ui/email-fallback';

/** Invites a reader to send in a question for the team to explain. */
@Component({
  selector: 'app-ask-experts',
  imports: [
    CopyNote,
    EmailFallback,
    FormField,
    FormRoot,
    MatButton,
    MatFormFieldModule,
    MatInput,
    RouterLink,
  ],
  template: `
    <p class="max-w-[54ch] text-lead" [class]="onDark() ? 'text-on-navy' : 'text-body'">
      <strong class="font-semibold" [class]="onDark() ? 'text-white' : 'text-navy'"
        >Something on your mind?</strong
      >
      Tell us, and our experts will explain it.
    </p>
    @if (!open()) {
      <button matButton="filled" type="button" [class.on-dark]="onDark()" (click)="show()">
        Ask our experts
      </button>
    } @else {
      <div class="card w-full max-w-[44rem] text-copy text-navy">
        @if (result(); as outcome) {
          <div role="status">
            @if (outcome.status === 'sent') {
              <p class="text-lg font-semibold text-ok">Thank you. We have your question.</p>
              @if (outcome.copy) {
                <app-copy-note />
              }
            } @else {
              <app-email-fallback [outcome]="outcome" />
            }
          </div>
        } @else {
          <form class="flex flex-col gap-2" [formRoot]="question">
            <mat-form-field appearance="outline">
              <mat-label>What would you like explained?</mat-label>
              <textarea #box matInput rows="3" [formField]="question.text"></textarea>
              <mat-hint>Please leave out passwords, server names and client names.</mat-hint>
              <mat-error>{{ question.text().errors()[0]?.message }}</mat-error>
            </mat-form-field>
            <mat-form-field appearance="outline" class="mt-2">
              <mat-label>Your email</mat-label>
              <input matInput type="email" autocomplete="email" [formField]="question.email" />
              <mat-error>{{ question.email().errors()[0]?.message }}</mat-error>
            </mat-form-field>
            <p class="text-muted">
              We use your email only to answer you. Read our
              <a class="font-semibold text-brand underline" routerLink="/privacy">privacy notice</a
              >.
            </p>
            <div class="flex flex-wrap gap-3">
              <button matButton="filled" type="submit" [disabled]="question().submitting()">
                Send my question
              </button>
              <button matButton type="button" (click)="open.set(false)">Close</button>
            </div>
          </form>
        }
      </div>
    }
  `,
  host: { class: 'flex flex-col items-start gap-4' },
})
export class AskExperts {
  private readonly enquiries = inject(EnquiryService);
  private readonly box = viewChild<ElementRef<HTMLElement>>('box');

  /** Title of the article that the reader was in. */
  readonly about = input('');
  /** On the navy opening of the blog. */
  readonly onDark = input(false, { transform: booleanAttribute });

  protected readonly open = signal(false);
  protected readonly result = signal<EnquiryResult | undefined>(undefined);
  protected readonly question = form(
    signal({ text: '', email: '' }),
    (path) => {
      required(path.text, { message: 'Write your question.' });
      maxLength(path.text, 1000, { message: 'Please keep it under 1,000 characters.' });
      required(path.email, { message: 'Enter your email, so that we can answer.' });
      email(path.email, { message: 'Enter an email address like name@company.com.' });
    },
    {
      submission: {
        action: async (field) => {
          const { text, email: address } = field().value();
          this.result.set(
            await this.enquiries.send({
              subject: 'A question for your experts',
              replyTo: address,
              fields: {
                Question: text.trim(),
                Email: address,
                ...(this.about() && { Article: this.about() }),
              },
            }),
          );
          return undefined;
        },
      },
    },
  );

  protected show(): void {
    this.open.set(true);
    setTimeout(() => this.box()?.nativeElement.focus());
  }
}
