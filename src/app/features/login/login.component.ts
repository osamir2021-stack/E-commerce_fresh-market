import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { email, FormField, form, required } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { SocialAuthService, type SocialProvider } from '../../core/services/social-auth.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  imports: [FormField, RouterLink],
  selector: 'app-login',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './login.component.css',
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  readonly socialAuth = inject(SocialAuthService);

  readonly credentials = signal({ email: '', password: '', remember: false });
  readonly loginForm = form(this.credentials, (path) => {
    required(path.email);
    email(path.email);
    required(path.password);
  });
  readonly showPassword = signal(false);
  readonly socialLoading = signal<SocialProvider | null>(null);

  submit(event: Event): void {
    event.preventDefault();
    const credentials = this.credentials();
    if (!credentials.email.trim() || !credentials.password) {
      this.toast.show('Please enter your email and password', 'error');
      return;
    }
    if (!this.loginForm().valid()) {
      this.toast.show('Please enter a valid email address', 'error');
      return;
    }
    if (!this.auth.login(credentials.email.trim(), 'Usama', credentials.remember)) {
      return;
    }
    this.router.navigate(['/']);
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
        error instanceof Error ? error.message : 'Social sign-in failed. Please try again.',
        'error',
      );
    } finally {
      this.socialLoading.set(null);
    }
  }
}
