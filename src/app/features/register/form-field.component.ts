import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { FormField, type FieldTree } from '@angular/forms/signals';
import { ValidationMessageComponent } from './validation-message.component';

@Component({
  selector: 'app-form-field',
  imports: [FormField, ValidationMessageComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './form-field.component.css',
  templateUrl: './form-field.component.html',
})
export class FormFieldComponent {
  readonly field = input.required<FieldTree<string>>();
  readonly id = input.required<string>();
  readonly label = input.required<string>();
  readonly type = input<'text' | 'email' | 'tel'>('text');
  readonly placeholder = input('');
  readonly autocomplete = input('');
  readonly serverError = input<string | null>(null);

  readonly errorId = computed(() => `${this.id()}-error`);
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
}
