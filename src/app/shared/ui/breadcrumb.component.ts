import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface Crumb {
  label: string;
  link?: string;
}

@Component({
  selector: 'app-breadcrumb',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="flex flex-wrap items-center gap-2 text-xs text-gray-500" aria-label="Breadcrumb">
      @for (crumb of items(); track $index; let last = $last) {
        @if (crumb.link && !last) {
          <a class="transition hover:text-emerald-600" [routerLink]="crumb.link">{{ crumb.label }}</a>
        } @else {
          <span [class.font-medium]="last" [class.text-gray-700]="last">{{ crumb.label }}</span>
        }
        @if (!last) {
          <i class="fa-solid fa-chevron-right text-[8px] text-gray-400"></i>
        }
      }
    </nav>
  `,
})
export class BreadcrumbComponent {
  readonly items = input.required<Crumb[]>();
}
