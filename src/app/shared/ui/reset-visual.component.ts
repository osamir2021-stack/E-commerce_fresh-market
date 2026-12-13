import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export interface ResetFeature {
  icon: string;
  label: string;
}

@Component({
  selector: 'app-reset-visual',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="rounded-2xl bg-gradient-to-br from-[#eefdf3] via-[#f6fdf9] to-[#e3f9ec] p-8 shadow-inner shadow-emerald-900/5 sm:p-10">
      <div class="relative mx-auto flex h-52 w-full max-w-xs items-center justify-center">
        <div class="absolute left-0 top-6 h-36 w-36 rounded-full bg-emerald-200/40 blur-sm"></div>
        <div class="absolute bottom-2 right-0 h-32 w-32 rounded-full bg-emerald-300/25 blur-sm"></div>
        <div class="absolute right-12 top-0 h-14 w-14 rounded-full bg-emerald-200/40"></div>

        <div class="absolute left-8 top-1 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-md shadow-emerald-900/10">
          <i class="fa-solid fa-envelope text-xs"></i>
        </div>
        <div class="absolute bottom-8 right-10 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-md shadow-emerald-900/10">
          <i class="fa-solid fa-shield-halved text-xs"></i>
        </div>

        <div class="relative flex h-24 w-24 items-center justify-center rounded-2xl bg-white text-4xl text-emerald-600 shadow-xl shadow-emerald-900/15 ring-1 ring-emerald-100">
          <i class="fa-solid fa-lock"></i>
        </div>

        <div class="absolute bottom-0 left-1/2 flex -translate-x-1/2 gap-1.5">
          <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
          <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
          <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
        </div>
      </div>
    </div>

    <h2 class="mt-6 text-center text-xl font-bold tracking-tight text-gray-900">{{ title() }}</h2>
    <p class="mx-auto mt-2 max-w-sm text-center text-sm leading-relaxed text-gray-500">{{ subtitle() }}</p>

    <div class="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] text-gray-500">
      @for (feature of features(); track feature.label) {
        <span class="flex items-center gap-1.5">
          <i [class]="'fa-solid text-emerald-600 ' + feature.icon"></i>
          {{ feature.label }}
        </span>
      }
    </div>
  `,
})
export class ResetVisualComponent {
  readonly title = input('Reset Your Password');
  readonly subtitle = input(
    "Don't worry, it happens to the best of us. We'll help you get back into your account in no time.",
  );
  readonly features = input<ResetFeature[]>([
    { icon: 'fa-envelope-circle-check', label: 'Email Verification' },
    { icon: 'fa-shield-halved', label: 'Secure Reset' },
    { icon: 'fa-lock', label: 'Encrypted' },
  ]);
}
