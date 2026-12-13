import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LoadingService } from '../../core/services/loading.service';

@Component({
  selector: 'app-loading-screen',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (loading.isLoading()) {
      <div
        class="fixed inset-0 z-[200] flex items-center justify-center bg-white/80 backdrop-blur-sm"
        role="status"
        aria-live="polite"
        aria-label="Loading"
      >
        <div class="flex flex-col items-center gap-3">
          <span
            class="h-12 w-12 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-600"
            aria-hidden="true"
          ></span>
          <span class="text-sm font-medium text-gray-700">Loading...</span>
        </div>
      </div>
    }
  `,
})
export class LoadingScreenComponent {
  readonly loading = inject(LoadingService);
}
