import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (toast.toast(); as item) {
      <div class="pointer-events-none fixed bottom-6 left-1/2 z-[100] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0">
        <div
          class="pointer-events-auto flex items-center gap-3 rounded-xl border bg-white px-4 py-3 shadow-2xl"
          [class.border-emerald-200]="item.type === 'success'"
          [class.border-red-200]="item.type === 'error'"
          [class.border-blue-200]="item.type === 'info'"
        >
          <span
            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm text-white"
            [class.bg-emerald-500]="item.type === 'success'"
            [class.bg-red-500]="item.type === 'error'"
            [class.bg-blue-500]="item.type === 'info'"
          >
            <i
              class="fa-solid"
              [class.fa-check]="item.type === 'success'"
              [class.fa-xmark]="item.type === 'error'"
              [class.fa-circle-info]="item.type === 'info'"
            ></i>
          </span>
          <p class="flex-1 text-sm font-medium text-gray-800">{{ item.text }}</p>
          <button
            type="button"
            class="text-gray-400 transition hover:text-gray-700"
            (click)="toast.dismiss()"
            aria-label="Dismiss"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>
    }
  `,
})
export class ToastComponent {
  readonly toast = inject(ToastService);
}
