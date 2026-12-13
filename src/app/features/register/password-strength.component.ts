import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-password-strength',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './password-strength.component.css',
  templateUrl: './password-strength.component.html',
})
export class PasswordStrengthComponent {
  readonly password = input.required<string>();

  readonly score = computed(() => {
    const value = this.password();
    if (!value) {
      return 0;
    }

    const checks = [
      value.length >= 8,
      /\p{L}/u.test(value),
      /\p{N}/u.test(value),
      /[\p{P}\p{S}]/u.test(value),
    ];
    const passed = checks.filter(Boolean).length;
    return passed === 4 ? 3 : passed >= 3 ? 2 : 1;
  });

  readonly label = computed(() => {
    switch (this.score()) {
      case 3:
        return 'Strong';
      case 2:
        return 'Medium';
      default:
        return 'Weak';
    }
  });
}
