import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { AccountShellComponent } from '../../../shared/ui/account-shell.component';

@Component({
  imports: [AccountShellComponent],
  selector: 'app-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './settings.component.html',
})
export class SettingsComponent {
  private readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);

  readonly user = this.auth.user;
  readonly userId = computed(() => this.auth.user()?.id ?? '—');
  readonly role = computed(() => this.auth.user()?.role ?? 'Guest');

  readonly name = linkedSignal({
    source: () => this.auth.user(),
    computation: (user) => user?.name ?? 'Usama',
  });
  readonly email = linkedSignal({
    source: () => this.auth.user(),
    computation: (user) => user?.email ?? 'usama@example.com',
  });
  readonly phone = linkedSignal({
    source: () => this.auth.user(),
    computation: (user) => user?.phone ?? '01097514862',
  });

  saveProfile(event: Event): void {
    event.preventDefault();
    if (!this.name().trim() || !this.email().trim() || !this.phone().trim()) {
      this.toast.show('Please complete all profile fields', 'error');
      return;
    }
    const patch = {
      name: this.name().trim(),
      email: this.email().trim(),
      phone: this.phone().trim(),
    };
    if (this.auth.user()) {
      this.auth.updateProfile(patch);
    } else {
      this.auth.login(patch.email, patch.name);
      this.auth.updateProfile({ phone: patch.phone });
    }
  }
}
