import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToastService } from '../../core/services/toast.service';
import { AuthStepsComponent } from '../../shared/ui/auth-steps.component';
import { ResetVisualComponent } from '../../shared/ui/reset-visual.component';

@Component({
  imports: [RouterLink, AuthStepsComponent, ResetVisualComponent],
  selector: 'app-forgot',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './forgot.component.css',
  templateUrl: './forgot.component.html',
})
export class ForgotComponent {
  private readonly toast = inject(ToastService);

  readonly email = signal('');

  submit(event: Event): void {
    event.preventDefault();
    const email = this.email().trim();
    if (!email || !email.includes('@')) {
      this.toast.show('Please enter a valid email address', 'error');
      return;
    }
    this.toast.show(
      'Password recovery is unavailable until an authentication backend is configured.',
      'error',
    );
  }
}
