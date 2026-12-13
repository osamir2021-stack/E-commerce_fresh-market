import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToastService } from '../../core/services/toast.service';
import { AuthStepsComponent } from '../../shared/ui/auth-steps.component';
import { ResetVisualComponent } from '../../shared/ui/reset-visual.component';

@Component({
  imports: [RouterLink, AuthStepsComponent, ResetVisualComponent],
  selector: 'app-reset',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './reset.component.html',
})
export class ResetComponent {
  private readonly toast = inject(ToastService);

  readonly password = signal('');
  readonly confirm = signal('');
  readonly showPassword = signal(false);
  readonly showConfirm = signal(false);

  submit(event: Event): void {
    event.preventDefault();
    if (this.password().length < 8) {
      this.toast.show('Password must be at least 8 characters', 'error');
      return;
    }
    if (this.password() !== this.confirm()) {
      this.toast.show('Passwords do not match', 'error');
      return;
    }
    this.toast.show(
      'Password reset is unavailable until an authentication backend is configured.',
      'error',
    );
  }
}
