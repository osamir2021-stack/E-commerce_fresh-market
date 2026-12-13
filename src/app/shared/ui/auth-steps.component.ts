import { ChangeDetectionStrategy, Component, input } from '@angular/core';

type StepState = 'done' | 'active' | 'todo';

@Component({
  selector: 'app-auth-steps',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex items-center justify-center gap-0">
      @for (step of steps(); track $index; let last = $last) {
        <div
          class="flex h-10 w-10 items-center justify-center rounded-full text-sm transition-colors"
          [class.bg-emerald-600]="state($index) !== 'todo'"
          [class.text-white]="state($index) !== 'todo'"
          [class.bg-gray-100]="state($index) === 'todo'"
          [class.text-gray-400]="state($index) === 'todo'"
          [class.ring-4]="state($index) === 'active'"
          [class.ring-emerald-100]="state($index) === 'active'"
        >
          @if (state($index) === 'done') {
            <i class="fa-solid fa-check text-xs"></i>
          } @else {
            <i [class]="'fa-solid text-xs ' + step.icon"></i>
          }
        </div>
        @if (!last) {
          <div
            class="h-0.5 w-14"
            [class.bg-emerald-500]="state($index) === 'done'"
            [class.bg-gray-200]="state($index) !== 'done'"
          ></div>
        }
      }
    </div>
  `,
})
export class AuthStepsComponent {
  readonly current = input(1);
  readonly steps = input([
    { icon: 'fa-envelope', label: 'Email' },
    { icon: 'fa-key', label: 'Verify' },
    { icon: 'fa-lock', label: 'Reset' },
  ]);

  state(index: number): StepState {
    const current = this.current();
    if (index + 1 < current) {
      return 'done';
    }
    if (index + 1 === current) {
      return 'active';
    }
    return 'todo';
  }
}
