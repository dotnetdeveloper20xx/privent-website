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
 * Sends enquiries to the configured endpoint. If there is no endpoint, or it fails, the caller
 * gets a ready-made email, so a request is never lost or reported as sent when it was not.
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
      await firstValueFrom(this.http.post(this.endpoint, enquiry, { responseType: 'text' }));
      return { status: 'sent' };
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
