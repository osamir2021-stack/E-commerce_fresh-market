import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-quantity-stepper',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="inline-flex items-center rounded-lg border border-gray-200 bg-white"
      [class.px-1]="compact()"
      [class.py-0.5]="compact()"
      [class.px-2]="!compact()"
      [class.py-1]="!compact()"
    >
      <button
        type="button"
        class="flex items-center justify-center rounded-md text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
        [class.h-6]="compact()"
        [class.w-6]="compact()"
        [class.h-8]="!compact()"
        [class.w-8]="!compact()"
        [disabled]="value() <= min()"
        (click)="decrement()"
        aria-label="Decrease quantity"
      >
        <i class="fa-solid fa-minus text-[10px]"></i>
      </button>
      <span
        class="text-center font-semibold text-gray-900"
        [class.w-7]="compact()"
        [class.w-10]="!compact()"
        [class.text-xs]="compact()"
        [class.text-sm]="!compact()"
        >{{ value() }}</span
      >
      <button
        type="button"
        class="flex items-center justify-center rounded-md text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
        [class.h-6]="compact()"
        [class.w-6]="compact()"
        [class.h-8]="!compact()"
        [class.w-8]="!compact()"
        [disabled]="value() >= max()"
        (click)="increment()"
        aria-label="Increase quantity"
      >
        <i class="fa-solid fa-plus text-[10px]"></i>
      </button>
    </div>
  `,
})
export class QuantityStepperComponent {
  readonly value = input.required<number>();
  readonly min = input(1);
  readonly max = input(99);
  readonly compact = input(false);
  readonly valueChange = output<number>();

  decrement(): void {
    if (this.value() > this.min()) {
      this.valueChange.emit(this.value() - 1);
    }
  }

  increment(): void {
    if (this.value() < this.max()) {
      this.valueChange.emit(this.value() + 1);
    }
  }
}
