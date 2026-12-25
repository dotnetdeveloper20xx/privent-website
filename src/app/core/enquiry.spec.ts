import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ENQUIRY_ENDPOINT, EnquiryService } from './enquiry';

const ENQUIRY = { subject: 'Free assessment request', fields: { Name: 'Sam & Co' } };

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
        'mailto:info@privent.co.uk?subject=Free%20assessment%20request&body=Name%3A%20Sam%20%26%20Co',
    });
  });

  it('posts to the endpoint', async () => {
    const { service, http } = setUp('/enquiries');
    const result = service.send(ENQUIRY);
    const request = http.expectOne({ method: 'POST', url: '/enquiries' });
    expect(request.request.body).toEqual(ENQUIRY);
    request.flush('');
    expect(await result).toEqual({ status: 'sent' });
  });

  it('never reports a failed request as sent', async () => {
    const { service, http } = setUp('/enquiries');
    const result = service.send(ENQUIRY);
    http.expectOne('/enquiries').flush('', { status: 500, statusText: 'Server Error' });
    expect((await result).status).toBe('failed');
  });
});
