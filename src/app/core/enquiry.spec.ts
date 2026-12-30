import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { EnquiryService, FORM_KEY, FORM_SERVICE } from './enquiry';

const ENQUIRY = {
  subject: 'Assessment request',
  replyTo: 'sam@example.com',
  fields: { Name: 'Sam & Co' },
};

function setUp(key: string) {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      { provide: FORM_KEY, useValue: key },
    ],
  });
  return { service: TestBed.inject(EnquiryService), http: TestBed.inject(HttpTestingController) };
}

describe('EnquiryService', () => {
  it('prepares an email when there is no key for the form service', async () => {
    const { service, http } = setUp('');
    const result = await service.send(ENQUIRY);
    http.verify();
    expect(result).toEqual({
      status: 'email',
      text: 'Name: Sam & Co',
      mailto:
        'mailto:info@privent.co.uk?subject=Assessment%20request&body=Name%3A%20Sam%20%26%20Co',
    });
  });

  it('sends every answer, and an address to reply to', async () => {
    const { service, http } = setUp('a-key');
    const result = service.send(ENQUIRY);
    const request = http.expectOne({ method: 'POST', url: FORM_SERVICE });
    expect(request.request.body).toEqual({
      access_key: 'a-key',
      subject: 'Assessment request',
      from_name: 'PRiVENT website',
      replyto: 'sam@example.com',
      Name: 'Sam & Co',
    });
    request.flush({ success: true });
    expect(await result).toEqual({ status: 'sent' });
  });

  it('never reports a failed request as sent', async () => {
    const { service, http } = setUp('a-key');
    const failed = service.send(ENQUIRY);
    http.expectOne(FORM_SERVICE).flush('', { status: 500, statusText: 'Server Error' });
    expect((await failed).status).toBe('failed');

    const refused = service.send(ENQUIRY);
    http.expectOne(FORM_SERVICE).flush({ success: false, message: 'Invalid key' });
    expect((await refused).status).toBe('failed');
  });
});
