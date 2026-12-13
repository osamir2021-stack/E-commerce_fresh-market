import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeroComponent } from './page-hero.component';

@Component({
  selector: 'app-account-shell',
  imports: [PageHeroComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-hero
      title="My Account"
      subtitle="Manage your addresses and account settings"
      icon="fa-user"
      tone="green"
      [crumbs]="[{ label: 'Home', link: '/' }, { label: 'My Account' }]"
    ></app-page-hero>

    <section class="bg-[#fafbfc] py-8 lg:py-10">
      <div class="container grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start">
        <aside class="rounded-xl border border-gray-200 bg-white p-3 shadow-sm lg:sticky lg:top-32">
          <p class="px-3 pb-2 pt-1 text-[13px] font-bold text-gray-900">My Account</p>
          <nav class="space-y-1">
            <a routerLink="/account/addresses" [class]="linkClass('addresses')">
              <span class="flex items-center gap-2.5">
                <span [class]="iconClass('addresses')">
                  <i class="fa-solid fa-location-dot text-[11px]"></i>
                </span>
                My Addresses
              </span>
              <i class="fa-solid fa-chevron-right text-[8px] text-gray-300"></i>
            </a>
            <a routerLink="/account/settings" [class]="linkClass('settings')">
              <span class="flex items-center gap-2.5">
                <span [class]="iconClass('settings')">
                  <i class="fa-solid fa-gear text-[11px]"></i>
                </span>
                Settings
              </span>
              <i class="fa-solid fa-chevron-right text-[8px] text-gray-300"></i>
            </a>
          </nav>
        </aside>

        <div class="min-w-0">
          <ng-content />
        </div>
      </div>
    </section>
  `,
})
export class AccountShellComponent {
  readonly active = input<'settings' | 'addresses'>('settings');

  linkClass(section: 'settings' | 'addresses'): string {
    const base =
      'flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-xs font-medium transition';
    return this.active() === section
      ? `${base} bg-emerald-50 font-semibold text-emerald-700`
      : `${base} text-gray-600 hover:bg-gray-50`;
  }

  iconClass(section: 'settings' | 'addresses'): string {
    const base = 'flex h-7 w-7 items-center justify-center rounded-md';
    return this.active() === section
      ? `${base} bg-emerald-600 text-white`
      : `${base} bg-gray-100 text-gray-500`;
  }
}
