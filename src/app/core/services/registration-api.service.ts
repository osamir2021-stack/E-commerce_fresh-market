import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, InjectionToken } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import type { RegistrationField, RegistrationRequest } from '../models/models';
import { environment } from '../../../environments/environment';

export type RegistrationApiErrorKind =
  'notConfigured' | 'duplicateEmail' | 'validation' | 'network' | 'server';

export class RegistrationApiError extends Error {
  constructor(
    readonly kind: RegistrationApiErrorKind,
    message: string,
    readonly fieldErrors: Partial<Record<RegistrationField, string>> = {},
  ) {
    super(message);
    this.name = 'RegistrationApiError';
  }
}

export const REGISTRATION_API_URL = new InjectionToken<string>('REGISTRATION_API_URL', {
  providedIn: 'root',
  factory: () => environment.registrationApiUrl,
});

@Injectable({ providedIn: 'root' })
export class RegistrationApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(REGISTRATION_API_URL).trim();

  readonly configured = this.apiUrl.length > 0;

  async register(request: RegistrationRequest): Promise<void> {
    if (!this.configured) {
      throw new RegistrationApiError(
        'notConfigured',
        'Registration is unavailable because the API endpoint is not configured.',
      );
    }

    try {
      await firstValueFrom(this.http.post<void>(this.apiUrl, request));
    } catch (error) {
      if (error instanceof HttpErrorResponse) {
        throw this.toRegistrationError(error);
      }
      throw error;
    }
  }

  private toRegistrationError(error: HttpErrorResponse): RegistrationApiError {
    const body = asRecord(error.error);
    const fieldErrors = this.readFieldErrors(body?.['errors']);

    if (error.status === 0) {
      return new RegistrationApiError(
        'network',
        'Could not reach the registration service. Check your connection and try again.',
      );
    }

    if (error.status === 409) {
      return new RegistrationApiError(
        'duplicateEmail',
        'An account with this email address already exists.',
        { email: 'An account with this email address already exists.' },
      );
    }

    if (error.status === 400 || error.status === 422) {
      return new RegistrationApiError(
        'validation',
        readMessage(body) ?? 'Please review the information and try again.',
        fieldErrors,
      );
    }

    return new RegistrationApiError(
      'server',
      readMessage(body) ?? 'The registration service could not create your account. Try again.',
      fieldErrors,
    );
  }

  private readFieldErrors(value: unknown): Partial<Record<RegistrationField, string>> {
    const errors = asRecord(value);
    const result: Partial<Record<RegistrationField, string>> = {};
    if (!errors) {
      return result;
    }

    for (const [key, messages] of Object.entries(errors)) {
      const field = this.registrationField(key);
      const message = Array.isArray(messages)
        ? messages.find((item): item is string => typeof item === 'string')
        : typeof messages === 'string'
          ? messages
          : undefined;
      if (field && message) {
        result[field] = message;
      }
    }
    return result;
  }

  private registrationField(key: string): RegistrationField | null {
    switch (key.toLowerCase().replace(/[^a-z]/g, '')) {
      case 'name':
        return 'name';
      case 'email':
        return 'email';
      case 'password':
        return 'password';
      case 'phone':
      case 'phonenumber':
        return 'phoneNumber';
      default:
        return null;
    }
  }
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === 'object' ? (value as Record<string, unknown>) : null;
}

function readMessage(body: Record<string, unknown> | null): string | undefined {
  for (const key of ['detail', 'message', 'title']) {
    const value = body?.[key];
    if (typeof value === 'string' && value.trim()) {
      return value;
    }
  }
  return undefined;
}
