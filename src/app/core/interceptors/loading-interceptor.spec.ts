import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { LoadingService } from '../services/loading.service';
import { loadingInterceptor } from './loading-interceptor';

describe('loadingInterceptor', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([loadingInterceptor])),
        provideHttpClientTesting(),
      ],
    });
  });

  afterEach(() => TestBed.inject(HttpTestingController).verify());

  it('keeps loading until every concurrent request completes', () => {
    const http = TestBed.inject(HttpClient);
    const requests = TestBed.inject(HttpTestingController);
    const loading = TestBed.inject(LoadingService);

    http.get('/api/first').subscribe();
    http.get('/api/second').subscribe();
    expect(loading.isLoading()).toBe(true);

    requests.expectOne('/api/first').flush({});
    expect(loading.isLoading()).toBe(true);

    requests.expectOne('/api/second').flush({});
    expect(loading.isLoading()).toBe(false);
  });

  it('clears loading when a request fails', () => {
    const loading = TestBed.inject(LoadingService);
    TestBed.inject(HttpClient).get('/api/failure').subscribe({ error: () => undefined });

    TestBed.inject(HttpTestingController)
      .expectOne('/api/failure')
      .flush({}, { status: 500, statusText: 'Server Error' });

    expect(loading.isLoading()).toBe(false);
  });
});
