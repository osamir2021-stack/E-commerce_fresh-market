import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
  email,
  type FieldTree,
  FormField,
  FormRoot,
  form,
  maxLength,
  required,
  validate,
  type TreeValidationResult,
  type ValidationError,
} from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import {
  RegistrationApiError,
  RegistrationApiService,
} from '../../core/services/registration-api.service';
import { SocialAuthService, type SocialProvider } from '../../core/services/social-auth.service';
import { ToastService } from '../../core/services/toast.service';
import type { RegistrationField } from '../../core/models/models';
import { FormFieldComponent } from './form-field.component';
import { egyptianMobile, nameRules, passwordRules } from './registration.validators';
import { PasswordInputComponent } from './password-input.component';
import { PasswordStrengthComponent } from './password-strength.component';

interface RegistrationFormModel {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  termsAccepted: boolean;
}

const serverErrorFields: Partial<Record<string, RegistrationField>> = {
  'register-name': 'name',
  'register-email': 'email',
  'register-password': 'password',
  'register-phone': 'phoneNumber',
};

@Component({
  imports: [
    FormField,
    FormRoot,
    FormFieldComponent,
    PasswordInputComponent,
    PasswordStrengthComponent,
    RouterLink,
  ],
  selector: 'app-register',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './register.component.css',
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  readonly socialAuth = inject(SocialAuthService);
  readonly registrationApi = inject(RegistrationApiService);

  readonly registration = signal<RegistrationFormModel>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
    termsAccepted: false,
  });
  readonly registerForm = form(
    this.registration,
    (path) => {
      required(path.name, { message: 'Enter your name.' });
      nameRules(path.name);

      required(path.email, { message: 'Enter your email address.' });
      maxLength(path.email, 254, { message: 'Email must be no more than 254 characters.' });
      email(path.email, { message: 'Enter a valid email address.' });

      required(path.password, { message: 'Create a password.' });
      passwordRules(path.password);

      required(path.confirmPassword, { message: 'Confirm your password.' });
      validate(path.confirmPassword, ({ value, valueOf }) => {
        const confirmation = value();
        if (confirmation && confirmation !== valueOf(path.password)) {
          return { kind: 'passwordMismatch', message: 'Passwords do not match.' };
        }
        return null;
      });

      required(path.phoneNumber, { message: 'Enter your Egyptian mobile number.' });
      egyptianMobile(path.phoneNumber);

      required(path.termsAccepted, { message: 'Accept the Terms and Conditions to continue.' });
    },
    {
      submission: {
        action: async (field) => {
          this.submissionError.set(null);
          const value = field().value();
          try {
            await this.registrationApi.register({
              name: value.name.trim(),
              email: value.email.trim().toLowerCase(),
              password: value.password,
              phoneNumber: value.phoneNumber.trim(),
            });
            this.toast.show('Your account has been created successfully.');
            await this.router.navigate(['/login'], { queryParams: { registered: 'true' } });
          } catch (error) {
            if (!(error instanceof RegistrationApiError)) {
              throw error;
            }
            return this.handleRegistrationError(error, field);
          }
        },
        onInvalid: (field) => {
          field().errorSummary()[0]?.fieldTree().focusBoundControl();
        },
      },
    },
  );
  readonly submissionError = signal<string | null>(null);
  readonly serverFieldErrors = signal<Partial<Record<RegistrationField, string>>>({});
  readonly socialLoading = signal<SocialProvider | null>(null);

  clearSubmissionError(event: Event): void {
    this.submissionError.set(null);
    const target = event.target;
    if (!this.hasStringId(target)) {
      return;
    }

    const field = serverErrorFields[target.id];
    if (field) {
      this.serverFieldErrors.update((errors) => {
        if (!errors[field]) {
          return errors;
        }
        const updated = { ...errors };
        delete updated[field];
        return updated;
      });
    }
  }

  private hasStringId(target: EventTarget | null): target is EventTarget & { id: string } {
    return (
      target !== null &&
      typeof target === 'object' &&
      'id' in target &&
      typeof target.id === 'string'
    );
  }

  async social(provider: SocialProvider): Promise<void> {
    if (this.socialLoading()) {
      return;
    }

    this.socialLoading.set(provider);
    try {
      const profile = await this.socialAuth.signIn(provider);
      if (!this.auth.login(profile.email, profile.name)) {
        return;
      }
      await this.router.navigate(['/']);
    } catch (error) {
      this.toast.show(
        error instanceof Error ? error.message : 'Social sign-up failed. Please try again.',
        'error',
      );
    } finally {
      this.socialLoading.set(null);
    }
  }

  private handleRegistrationError(
    error: RegistrationApiError,
    field: FieldTree<RegistrationFormModel>,
  ): TreeValidationResult {
    const fieldErrors: ValidationError.WithOptionalFieldTree[] = [];
    if (error.fieldErrors.name) {
      field.name().markAsTouched();
      fieldErrors.push({
        kind: 'serverValidation',
        message: error.fieldErrors.name,
        fieldTree: field.name,
      });
    }
    if (error.fieldErrors.email) {
      field.email().markAsTouched();
      fieldErrors.push({
        kind: 'serverValidation',
        message: error.fieldErrors.email,
        fieldTree: field.email,
      });
    }
    if (error.fieldErrors.password) {
      field.password().markAsTouched();
      fieldErrors.push({
        kind: 'serverValidation',
        message: error.fieldErrors.password,
        fieldTree: field.password,
      });
    }
    if (error.fieldErrors.phoneNumber) {
      field.phoneNumber().markAsTouched();
      fieldErrors.push({
        kind: 'serverValidation',
        message: error.fieldErrors.phoneNumber,
        fieldTree: field.phoneNumber,
      });
    }
    if (fieldErrors.length > 0) {
      this.serverFieldErrors.set(error.fieldErrors);
      return fieldErrors;
    }

    this.submissionError.set(error.message);
    return { kind: error.kind, message: error.message };
  }
}
