import { HttpClient, HttpErrorResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ToastService } from '../services/toast.service';
import { errorInterceptor } from './error-interceptor';

describe('errorInterceptor', () => {
  const toast = { show: vi.fn() };

  beforeEach(() => {
    toast.show.mockReset();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([errorInterceptor])),
        provideHttpClientTesting(),
        { provide: ToastService, useValue: toast },
      ],
    });
  });

  afterEach(() => TestBed.inject(HttpTestingController).verify());

  it('shows the server message and rethrows the HTTP error', () => {
    let receivedError: unknown;
    TestBed.inject(HttpClient).get('/api/data').subscribe({
      error: (error: unknown) => (receivedError = error),
    });

    TestBed.inject(HttpTestingController).expectOne('/api/data').flush(
      { message: 'Access denied' },
      { status: 403, statusText: 'Forbidden' },
    );

    expect(toast.show).toHaveBeenCalledWith('Access denied', 'error');
    expect(receivedError).toBeInstanceOf(HttpErrorResponse);
  });

  it('shows a useful fallback for network errors', () => {
    TestBed.inject(HttpClient).get('/api/data').subscribe({ error: () => undefined });
    TestBed.inject(HttpTestingController)
      .expectOne('/api/data')
      .error(new ProgressEvent('error'));

    expect(toast.show).toHaveBeenCalledWith(
      'Unable to connect to the server. Check your connection and try again.',
      'error',
    );
  });
});
