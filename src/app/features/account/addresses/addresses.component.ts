import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import type { Address } from '../../../core/models/models';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { AccountShellComponent } from '../../../shared/ui/account-shell.component';

@Component({
  imports: [AccountShellComponent],
  selector: 'app-addresses',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './addresses.component.html',
})
export class AddressesComponent {
  readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);

  readonly addresses = this.auth.addresses;
  readonly formOpen = signal(false);
  readonly editingId = signal<string | null>(null);
  readonly isEditing = computed(() => this.editingId() !== null);

  readonly name = signal('');
  readonly city = signal('');
  readonly street = signal('');
  readonly phone = signal('');

  openAdd(): void {
    this.editingId.set(null);
    this.name.set('');
    this.city.set('');
    this.street.set('');
    this.phone.set('');
    this.formOpen.set(true);
  }

  openEdit(address: Address): void {
    this.editingId.set(address.id);
    this.name.set(address.name);
    this.city.set(address.city);
    this.street.set(address.street);
    this.phone.set(address.phone);
    this.formOpen.set(true);
  }

  close(): void {
    this.formOpen.set(false);
  }

  remove(address: Address): void {
    this.auth.removeAddress(address.id);
  }

  save(event: Event): void {
    event.preventDefault();
    if (!this.name().trim() || !this.city().trim() || !this.street().trim() || !this.phone().trim()) {
      this.toast.show('Please complete all address fields', 'error');
      return;
    }
    const data = {
      name: this.name().trim(),
      city: this.city().trim(),
      street: this.street().trim(),
      phone: this.phone().trim(),
    };
    const editingId = this.editingId();
    if (editingId) {
      this.auth.updateAddress({ id: editingId, ...data });
    } else {
      this.auth.addAddress(data);
    }
    this.formOpen.set(false);
  }
}
