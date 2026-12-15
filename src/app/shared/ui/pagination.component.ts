import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (totalPages() > 1) {
      <nav class="mt-6 flex items-center justify-center gap-4" aria-label="Product pages">
        <button
          type="button"
          class="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 transition hover:border-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
          [disabled]="page() <= 1"
          (click)="pageChange.emit(page() - 1)"
          aria-label="Previous page"
        >
          Previous
        </button>
        <span class="text-xs text-gray-600" aria-live="polite">
          Page {{ page() }} of {{ totalPages() }}
        </span>
        <button
          type="button"
          class="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 transition hover:border-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
          [disabled]="page() >= totalPages()"
          (click)="pageChange.emit(page() + 1)"
          aria-label="Next page"
        >
          Next
        </button>
      </nav>
    }
  `,
})
export class PaginationComponent {
  readonly page = input.required<number>();
  readonly totalPages = input.required<number>();
  readonly pageChange = output<number>();
}
