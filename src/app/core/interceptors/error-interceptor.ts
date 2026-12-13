import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ToastService } from '../services/toast.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toast = inject(ToastService);

  return next(req).pipe(
    catchError((requestError: unknown) => {
      toast.show(getErrorMessage(requestError), 'error');
      return throwError(() => requestError);
    })
  );
};

function getErrorMessage(error: unknown): string {
  if (error instanceof HttpErrorResponse) {
    if (error.status === 0) {
      return 'Unable to connect to the server. Check your connection and try again.';
    }

    const body = error.error;
    if (typeof body === 'string' && body.trim()) {
      return body;
    }

    if (body !== null && typeof body === 'object') {
      for (const key of ['message', 'detail', 'title']) {
        const value = (body as Record<string, unknown>)[key];
        if (typeof value === 'string' && value.trim()) {
          return value;
        }
      }
    }

    return error.status >= 500
      ? 'A server error occurred. Please try again later.'
      : 'The request could not be completed. Please try again.';
  }

  return error instanceof Error && error.message.trim()
    ? error.message
    : 'An unexpected error occurred. Please try again.';
}
