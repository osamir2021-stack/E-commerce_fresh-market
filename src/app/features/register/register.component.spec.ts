import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RegistrationApiError } from '../../core/services/registration-api.service';
import { RegistrationApiService } from '../../core/services/registration-api.service';
import { ToastService } from '../../core/services/toast.service';
import { RegisterComponent } from './register.component';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  const register = vi.fn(() => Promise.resolve());
  const showToast = vi.fn();

  beforeEach(async () => {
    register.mockReset().mockResolvedValue(undefined);
    showToast.mockReset();
    await TestBed.configureTestingModule({
      imports: [RegisterComponent],
      providers: [
        provideRouter([{ path: 'login', component: RegisterComponent }]),
        { provide: RegistrationApiService, useValue: { register, configured: true } },
        { provide: ToastService, useValue: { show: showToast } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  function setRegistration(
    overrides: Partial<{
      name: string;
      email: string;
      password: string;
      confirmPassword: string;
      phoneNumber: string;
      termsAccepted: boolean;
    }> = {},
  ): void {
    component.registration.set({
      name: 'Ali Hassan',
      email: 'ali@example.com',
      password: 'FreshCart1!',
      confirmPassword: 'FreshCart1!',
      phoneNumber: '01012345678',
      termsAccepted: true,
      ...overrides,
    });
    fixture.detectChanges();
  }

  async function submitForm(): Promise<void> {
    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  it('creates the registration page without showing errors before interaction', () => {
    expect(component).toBeTruthy();
    expect(fixture.nativeElement.textContent).not.toContain('Enter your name.');
  });

  it('shows all relevant field errors after an empty submission', async () => {
    await submitForm();

    expect(register).not.toHaveBeenCalled();
    expect(fixture.nativeElement.textContent).toContain('Enter your name.');
    expect(fixture.nativeElement.textContent).toContain('Enter your email address.');
    expect(fixture.nativeElement.textContent).toContain('Create a password.');
    expect(fixture.nativeElement.textContent).toContain('Enter your Egyptian mobile number.');
    expect(fixture.nativeElement.textContent).toContain('Accept the Terms and Conditions');
  });

  it('rejects invalid names and emails', () => {
    setRegistration({ name: 'Ali 5', email: 'not-an-email' });

    expect(component.registerForm.name().invalid()).toBe(true);
    expect(component.registerForm.email().invalid()).toBe(true);

    setRegistration({ name: 'أحمد علي', email: 'valid@example.com' });
    expect(component.registerForm.name().valid()).toBe(true);
    expect(component.registerForm.email().valid()).toBe(true);

    setRegistration({ name: 'A' });
    expect(component.registerForm.name().errors()[0]?.message).toContain('at least 2');

    setRegistration({ name: 'A'.repeat(51) });
    expect(component.registerForm.name().errors()[0]?.message).toContain('no more than 50');

    const longDomain = `${['b', 'c', 'd', 'e'].map((letter) => letter.repeat(63)).join('.')}.com`;
    setRegistration({ email: `a@${longDomain}` });
    expect(component.registerForm.email().errors()[0]?.message).toContain('254 characters');
  });

  it('validates password length, numbers, special characters, and confirmation', () => {
    setRegistration({ password: 'Ab1!', confirmPassword: 'Ab1!' });
    expect(component.registerForm.password().errors()[0]?.message).toContain('8 characters');

    setRegistration({ password: 'Password!', confirmPassword: 'Password!' });
    expect(component.registerForm.password().errors()[0]?.message).toContain('one number');

    setRegistration({ password: 'Password1', confirmPassword: 'Password1' });
    expect(component.registerForm.password().errors()[0]?.message).toContain(
      'one special character',
    );

    setRegistration({ password: '1234567!', confirmPassword: '1234567!' });
    expect(component.registerForm.password().errors()[0]?.message).toContain('one letter');

    setRegistration({ confirmPassword: 'Different1!' });
    expect(component.registerForm.confirmPassword().errors()[0]?.message).toBe(
      'Passwords do not match.',
    );

    component.registration.update((value) => ({
      ...value,
      password: 'Different1!',
    }));
    expect(component.registerForm.confirmPassword().valid()).toBe(true);
  });

  it('updates the password-strength indicator while typing', () => {
    setRegistration({ password: 'abc' });
    expect(component.registerForm.password().valid()).toBe(false);
    expect(fixture.nativeElement.textContent).toContain('Weak');

    setRegistration({ password: 'Password1' });
    expect(fixture.nativeElement.textContent).toContain('Medium');

    setRegistration({ password: 'FreshCart1!' });
    expect(fixture.nativeElement.textContent).toContain('Strong');
  });

  it('accepts supported Egyptian phone formats and rejects invalid numbers', () => {
    for (const phoneNumber of [
      '01012345678',
      '01112345678',
      '01212345678',
      '01512345678',
      '+201012345678',
      '00201012345678',
    ]) {
      setRegistration({ phoneNumber });
      expect(component.registerForm.phoneNumber().valid()).toBe(true);
    }

    setRegistration({ phoneNumber: '02012345678' });
    expect(component.registerForm.phoneNumber().invalid()).toBe(true);
  });

  it('requires terms acceptance', () => {
    setRegistration({ termsAccepted: false });

    expect(component.registerForm.termsAccepted().invalid()).toBe(true);
  });

  it('submits only API fields and shows success after registration', async () => {
    setRegistration({ name: '  Ali Hassan ' });
    expect(component.registerForm().valid()).toBe(true);
    await submitForm();

    expect(register).toHaveBeenCalledWith({
      name: 'Ali Hassan',
      email: 'ali@example.com',
      password: 'FreshCart1!',
      phoneNumber: '01012345678',
    });
    expect(showToast).toHaveBeenCalledWith('Your account has been created successfully.');
  });

  it('shows API validation errors on the matching field', async () => {
    register.mockRejectedValueOnce(
      new RegistrationApiError('duplicateEmail', 'An account with this email already exists.', {
        email: 'An account with this email already exists.',
      }),
    );
    setRegistration();
    expect(component.registerForm().valid()).toBe(true);
    await submitForm();
    expect(register).toHaveBeenCalledOnce();
    expect(component.registerForm().submitting()).toBe(false);
    expect(component.registerForm.email().touched()).toBe(true);
    expect(component.registerForm.email().errors()).toMatchObject([
      { message: 'An account with this email already exists.' },
    ]);

    expect(fixture.nativeElement.textContent).toContain(
      'An account with this email already exists.',
    );

    const nameInput = fixture.nativeElement.querySelector('#register-name') as HTMLInputElement;
    nameInput.value = 'Updated Name';
    nameInput.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
    expect(component.serverFieldErrors().email).toBe('An account with this email already exists.');

    const emailInput = fixture.nativeElement.querySelector('#register-email') as HTMLInputElement;
    emailInput.value = 'new@example.com';
    emailInput.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
    expect(component.serverFieldErrors().email).toBeUndefined();
    expect(fixture.nativeElement.textContent).not.toContain(
      'An account with this email already exists.',
    );
  });

  it('disables submission while the API request is pending', async () => {
    let resolveRequest!: () => void;
    register.mockImplementationOnce(
      () =>
        new Promise<void>((resolve) => {
          resolveRequest = resolve;
        }),
    );
    setRegistration();
    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector(
      'button[type="submit"]',
    ) as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    expect(button.textContent).toContain('Creating account');

    resolveRequest();
    await fixture.whenStable();
  });
});
