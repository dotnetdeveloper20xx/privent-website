import { Component, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { EnquiryResult } from '../core/enquiry';
import { SITE } from '../core/site';

/** Offers a ready-made email when a form could not send the request itself. */
@Component({
  selector: 'app-email-fallback',
  imports: [MatButton],
  template: `
    <p>
      @if (outcome().status === 'failed') {
        Sorry, we could not send this for you. Nothing has reached us yet.
      } @else {
        One last step: please send us this by email. Nothing has reached us yet.
      }
    </p>
    <pre class="rounded-control bg-canvas p-4 font-sans whitespace-pre-wrap text-body">{{
      outcome().text
    }}</pre>
    <a matButton="filled" [href]="outcome().mailto">Open the email</a>
    <p class="text-muted">
      Or write to <strong class="font-semibold text-navy">{{ email }}</strong> yourself.
    </p>
  `,
  host: { class: 'flex flex-col items-start gap-4' },
})
export class EmailFallback {
  readonly outcome = input.required<Exclude<EnquiryResult, { status: 'sent' }>>();
  protected readonly email = SITE.email;
}
