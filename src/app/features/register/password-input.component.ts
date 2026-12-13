import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { FormField, type FieldTree } from '@angular/forms/signals';
import { ValidationMessageComponent } from './validation-message.component';

@Component({
  selector: 'app-password-input',
  imports: [FormField, ValidationMessageComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './password-input.component.css',
  templateUrl: './password-input.component.html',
})
export class PasswordInputComponent {
  readonly field = input.required<FieldTree<string>>();
  readonly id = input.required<string>();
  readonly label = input.required<string>();
  readonly autocomplete = input<'new-password' | 'current-password'>('new-password');
  readonly hint = input<string | null>(null);
  readonly serverError = input<string | null>(null);

  readonly visible = signal(false);
  readonly errorId = computed(() => `${this.id()}-error`);
  readonly hintId = computed(() => `${this.id()}-hint`);
  readonly invalid = computed(
    () => this.serverError() !== null || (this.field()().touched() && this.field()().invalid()),
  );
  readonly valid = computed(
    () => this.serverError() === null && this.field()().touched() && this.field()().valid(),
  );
  readonly errorMessage = computed(
    () =>
      this.serverError() ??
      (this.invalid() ? (this.field()().errors()[0]?.message ?? 'Enter a valid value.') : null),
  );
  readonly describedBy = computed(() => {
    const ids = [this.hint() ? this.hintId() : null, this.errorMessage() ? this.errorId() : null];
    return ids.filter((id) => id !== null).join(' ') || null;
  });
}
