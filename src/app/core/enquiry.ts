import { HttpClient } from '@angular/common/http';
import { inject, InjectionToken, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { SITE } from './site';

export const ENQUIRY_ENDPOINT = new InjectionToken<string>('ENQUIRY_ENDPOINT', {
  factory: () => environment.enquiryEndpoint,
});

export interface Enquiry {
  readonly subject: string;
  /** Address of the visitor, so that "Reply" on the email we receive goes to them. */
  readonly replyTo: string;
  /** Label and answer pairs, in the order a person should read them. */
  readonly fields: Readonly<Record<string, string>>;
}

export type EnquiryResult =
  /** `copy` says whether the visitor gets a copy by email. */
  | { readonly status: 'sent'; readonly copy: boolean }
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
 * Sends enquiries to public/send.php, which emails them to us. If there is no endpoint, or it fails,
 * the caller gets a ready-made email, so a request is never lost or reported as sent when it was not.
 */
@Service()
export class EnquiryService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = inject(ENQUIRY_ENDPOINT);

  async send(enquiry: Enquiry): Promise<EnquiryResult> {
    const fallback = this.toEmail(enquiry);
    if (!this.endpoint) {
      return { status: 'email', ...fallback };
    }
    try {
      const answer = await firstValueFrom(
        this.http.post<{ success?: boolean; copy?: boolean } | null>(this.endpoint, enquiry),
      );
      return answer?.success === true
        ? { status: 'sent', copy: answer.copy === true }
        : { status: 'failed', ...fallback };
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
