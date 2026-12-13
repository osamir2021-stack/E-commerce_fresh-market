import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Crumb } from './breadcrumb.component';

@Component({
  selector: 'app-page-hero',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="relative overflow-hidden text-white"
      [class.bg-gradient-to-r]="true"
      [class.from-emerald-600]="tone() === 'green'"
      [class.to-emerald-500]="tone() === 'green'"
      [class.from-violet-600]="tone() === 'purple'"
      [class.to-fuchsia-500]="tone() === 'purple'"
    >
      <div class="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-white/10"></div>
      <div class="pointer-events-none absolute -bottom-28 right-40 h-56 w-56 rounded-full bg-white/5"></div>
      <div class="pointer-events-none absolute -left-24 bottom-0 h-52 w-52 rounded-full bg-black/5"></div>

      <div class="container relative py-7 lg:py-10">
        <nav class="mb-3 flex flex-wrap items-center gap-2 text-xs text-white/80" aria-label="Breadcrumb">
          @for (crumb of crumbs(); track $index; let last = $last) {
            @if (crumb.link && !last) {
              <a class="transition hover:text-white" [routerLink]="crumb.link">{{ crumb.label }}</a>
            } @else {
              <span [class.text-white]="last">{{ crumb.label }}</span>
            }
            @if (!last) {
              <i class="fa-solid fa-chevron-right text-[8px] text-white/50"></i>
            }
          }
        </nav>

        <div class="flex items-center gap-4">
          <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-2xl shadow-inner backdrop-blur-sm">
            <i [class]="'fa-solid ' + icon()"></i>
          </div>
          <div>
            <h1 class="text-2xl font-bold tracking-tight sm:text-3xl">{{ title() }}</h1>
            @if (subtitle()) {
              <p class="mt-1 text-sm text-white/85">{{ subtitle() }}</p>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class PageHeroComponent {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly icon = input('fa-layer-group');
  readonly tone = input<'green' | 'purple'>('green');
  readonly crumbs = input<Crumb[]>([]);
}
