import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ENQUIRY_ENDPOINT, EnquiryService } from './enquiry';

const ENQUIRY = {
  subject: 'Assessment request',
  replyTo: 'sam@example.com',
  fields: { Name: 'Sam & Co' },
};

function setUp(endpoint: string) {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      { provide: ENQUIRY_ENDPOINT, useValue: endpoint },
    ],
  });
  return { service: TestBed.inject(EnquiryService), http: TestBed.inject(HttpTestingController) };
}

describe('EnquiryService', () => {
  it('prepares an email when no endpoint is configured', async () => {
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
    const { service, http } = setUp('/send.php');
    const result = service.send(ENQUIRY);
    const request = http.expectOne({ method: 'POST', url: '/send.php' });
    expect(request.request.body).toEqual(ENQUIRY);
    request.flush({ success: true, copy: true });
    expect(await result).toEqual({ status: 'sent', copy: true });
  });

  it('never reports a failed request as sent', async () => {
    const { service, http } = setUp('/send.php');
    const failed = service.send(ENQUIRY);
    http.expectOne('/send.php').flush('', { status: 500, statusText: 'Server Error' });
    expect((await failed).status).toBe('failed');

    const refused = service.send(ENQUIRY);
    http.expectOne('/send.php').flush({ success: false });
    expect((await refused).status).toBe('failed');

    // A web host without PHP answers with a page.
    const page = service.send(ENQUIRY);
    http.expectOne('/send.php').flush(null);
    expect((await page).status).toBe('failed');
  });
});
