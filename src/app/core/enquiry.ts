import { HttpClient } from '@angular/common/http';
import { inject, InjectionToken, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { SITE } from './site';

/** The form service that passes each enquiry on to our mailbox. The privacy notice names it. */
export const FORM_SERVICE = 'https://api.web3forms.com/submit';

/** Tells the form service which mailbox to use. It is not a secret: it can only send to that one. */
export const FORM_KEY = new InjectionToken<string>('FORM_KEY', {
  factory: () => environment.formKey,
});

export interface Enquiry {
  readonly subject: string;
  /** Address of the visitor, so that we can press "Reply" on the email we receive. */
  readonly replyTo: string;
  /** Label and answer pairs, in the order a person should read them. */
  readonly fields: Readonly<Record<string, string>>;
}

export type EnquiryResult =
  | { readonly status: 'sent' }
  | { readonly status: 'failed' | 'email'; readonly mailto: string; readonly text: string };

/** Some mail apps cut off or refuse longer links. */
const LONGEST_EMAIL = 1500;

/** A link that opens a ready-made email. Leaves out whole lines at the end when it is too long. */
export function emailLink(subject: string, text: string, to = ''): string {
  let body = text;
  if (text.length > LONGEST_EMAIL) {
    const end = text.lastIndexOf('\n', LONGEST_EMAIL);
    body = `${text.slice(0, end > 0 ? end : LONGEST_EMAIL)}\n[Shortened. Please attach or paste the rest.]`;
  }
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Sends enquiries to our mailbox through the form service. If there is no key, or it fails, the
 * caller gets a ready-made email, so a request is never lost or reported as sent when it was not.
 */
@Service()
export class EnquiryService {
  private readonly http = inject(HttpClient);
  private readonly key = inject(FORM_KEY);

  async send(enquiry: Enquiry): Promise<EnquiryResult> {
    const fallback = this.toEmail(enquiry);
    if (!this.key) {
      return { status: 'email', ...fallback };
    }
    try {
      const { subject, replyTo, fields } = enquiry;
      const answer = await firstValueFrom(
        this.http.post<{ success?: boolean } | null>(FORM_SERVICE, {
          ...fields,
          access_key: this.key,
          subject,
          from_name: `${SITE.name} website`,
          replyto: replyTo,
        }),
      );
      return answer?.success === true ? { status: 'sent' } : { status: 'failed', ...fallback };
    } catch {
      return { status: 'failed', ...fallback };
    }
  }

  private toEmail({ subject, fields }: Enquiry): { mailto: string; text: string } {
    const text = Object.entries(fields)
      .map(([label, value]) => `${label}: ${value}`)
      .join('\n');
    return { mailto: emailLink(subject, text, SITE.email), text };
  }
}
