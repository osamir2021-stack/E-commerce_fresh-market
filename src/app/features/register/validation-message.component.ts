import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-validation-message',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (message(); as text) {
      <p [id]="id()" class="mt-1 text-xs text-red-600" role="alert">{{ text }}</p>
    }
  `,
})
export class ValidationMessageComponent {
  readonly id = input.required<string>();
  readonly message = input<string | null>(null);
}
