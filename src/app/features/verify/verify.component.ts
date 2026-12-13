import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToastService } from '../../core/services/toast.service';
import { AuthStepsComponent } from '../../shared/ui/auth-steps.component';
import { ResetVisualComponent } from '../../shared/ui/reset-visual.component';

@Component({
  imports: [RouterLink, AuthStepsComponent, ResetVisualComponent],
  selector: 'app-verify',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './verify.component.html',
})
export class VerifyComponent {
  private readonly toast = inject(ToastService);
  readonly digits = signal<string[]>(['', '', '', '', '', '']);
  readonly code = computed(() => this.digits().join(''));

  onDigit(index: number, event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value.replace(/\D/g, '').slice(-1);
    input.value = value;
    this.digits.update((digits) =>
      digits.map((digit, position) => (position === index ? value : digit)),
    );
    if (value && index < 5) {
      this.focus(index + 1);
    }
  }

  onKeydown(index: number, event: KeyboardEvent): void {
    if (event.key === 'Backspace' && !this.digits()[index] && index > 0) {
      this.focus(index - 1);
    }
  }

  onPaste(index: number, event: ClipboardEvent): void {
    const numbers = (event.clipboardData?.getData('text') ?? '')
      .replace(/\D/g, '')
      .slice(0, 6 - index)
      .split('');
    if (numbers.length === 0) {
      return;
    }
    event.preventDefault();
    this.digits.update((digits) => {
      const next = [...digits];
      numbers.forEach((number, offset) => {
        if (index + offset < 6) {
          next[index + offset] = number;
        }
      });
      return next;
    });
    this.focus(Math.min(index + numbers.length, 5));
  }

  resend(): void {
    this.toast.show(
      'Email verification is unavailable until an authentication backend is configured.',
      'error',
    );
  }

  submit(event: Event): void {
    event.preventDefault();
    if (this.code().length !== 6) {
      this.toast.show('Please enter the full 6-digit code', 'error');
      return;
    }
    this.toast.show(
      'Email verification is unavailable until an authentication backend is configured.',
      'error',
    );
  }

  private focus(index: number): void {
    if (typeof document !== 'undefined') {
      document.getElementById(`code-${index}`)?.focus();
    }
  }
}
