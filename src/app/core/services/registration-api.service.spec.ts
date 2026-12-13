import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import {
  REGISTRATION_API_URL,
  RegistrationApiError,
  RegistrationApiService,
} from './registration-api.service';

describe('RegistrationApiService', () => {
  let service: RegistrationApiService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: REGISTRATION_API_URL, useValue: '/api/auth/register' },
      ],
    });
    service = TestBed.inject(RegistrationApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('posts the registration request to the configured endpoint', async () => {
    const request = {
      name: 'Ali Hassan',
      email: 'ali@example.com',
      password: 'FreshCart1!',
      phoneNumber: '01012345678',
    };
    const result = service.register(request);
    const pending = http.expectOne('/api/auth/register');

    expect(pending.request.method).toBe('POST');
    expect(pending.request.body).toEqual(request);
    pending.flush(null);

    await expect(result).resolves.toBeUndefined();
  });

  it('maps duplicate-email responses to the email field', async () => {
    const result = service.register({
      name: 'Ali Hassan',
      email: 'ali@example.com',
      password: 'FreshCart1!',
      phoneNumber: '01012345678',
    });
    http
      .expectOne('/api/auth/register')
      .flush({ title: 'Duplicate email' }, { status: 409, statusText: 'Conflict' });

    await expect(result).rejects.toMatchObject({
      kind: 'duplicateEmail',
      fieldErrors: { email: 'An account with this email address already exists.' },
    });
  });

  it('maps ASP.NET validation problem fields to registration fields', async () => {
    const result = service.register({
      name: 'Ali Hassan',
      email: 'ali@example.com',
      password: 'FreshCart1!',
      phoneNumber: '01012345678',
    });
    http
      .expectOne('/api/auth/register')
      .flush(
        { errors: { Email: ['Email is already registered.'], PhoneNumber: ['Invalid number.'] } },
        { status: 400, statusText: 'Bad Request' },
      );

    await expect(result).rejects.toMatchObject({
      kind: 'validation',
      fieldErrors: {
        email: 'Email is already registered.',
        phoneNumber: 'Invalid number.',
      },
    });
  });

  it('reports network errors without treating them as successful registration', async () => {
    const result = service.register({
      name: 'Ali Hassan',
      email: 'ali@example.com',
      password: 'FreshCart1!',
      phoneNumber: '01012345678',
    });
    http.expectOne('/api/auth/register').error(new ProgressEvent('error'));

    await expect(result).rejects.toMatchObject({ kind: 'network' });
  });

  it('fails explicitly when the API endpoint is not configured', async () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: REGISTRATION_API_URL, useValue: '' },
      ],
    });
    service = TestBed.inject(RegistrationApiService);
    http = TestBed.inject(HttpTestingController);

    await expect(
      service.register({
        name: 'Ali Hassan',
        email: 'ali@example.com',
        password: 'FreshCart1!',
        phoneNumber: '01012345678',
      }),
    ).rejects.toBeInstanceOf(RegistrationApiError);
  });
});
