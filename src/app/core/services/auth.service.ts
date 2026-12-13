import { computed, inject, Injectable, signal } from '@angular/core';
import { SEED_ADDRESSES } from '../data/mock-data';
import type { Address, User } from '../models/models';
import { ToastService } from './toast.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly toast = inject(ToastService);
  private readonly storageKey = 'freshcart-user';

  readonly user = signal<User | null>(this.restore());
  readonly isLoggedIn = computed(() => this.user() !== null);
  readonly addresses = signal<Address[]>([...SEED_ADDRESSES]);

  login(email: string, name = 'Usama', remember = true): boolean {
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedName = name.trim();
    if (!this.isValidEmail(normalizedEmail) || !normalizedName || normalizedName.length > 100) {
      this.toast.show('Enter a valid email address and name to continue.', 'error');
      return false;
    }

    const user: User = {
      id: this.createUserId(),
      name: normalizedName,
      email: normalizedEmail,
      phone: '01097514862',
      role: 'User',
    };
    if (!this.persist(user, remember)) {
      return false;
    }
    this.user.set(user);
    this.toast.show(`Signed in to the local demo profile as ${user.name}.`, 'info');
    return true;
  }

  register(name: string, email: string, phone: string): boolean {
    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPhone = phone.trim();
    if (
      !normalizedName ||
      normalizedName.length > 100 ||
      !this.isValidEmail(normalizedEmail) ||
      !normalizedPhone ||
      normalizedPhone.length > 40
    ) {
      this.toast.show('Enter your name, a valid email address, and phone number.', 'error');
      return false;
    }

    const user: User = {
      id: this.createUserId(),
      name: normalizedName,
      email: normalizedEmail,
      phone: normalizedPhone,
      role: 'User',
    };
    if (!this.persist(user, true)) {
      return false;
    }
    this.user.set(user);
    this.toast.show('Local demo profile created in this browser.');
    return true;
  }

  updateProfile(patch: Partial<Pick<User, 'name' | 'email' | 'phone'>>): void {
    const current = this.user();
    if (!current) {
      this.toast.show('Sign in before updating your profile.', 'error');
      return;
    }
    const normalizedPatch = {
      ...patch,
      ...(patch.name !== undefined ? { name: patch.name.trim() } : {}),
      ...(patch.email !== undefined ? { email: patch.email.trim().toLowerCase() } : {}),
      ...(patch.phone !== undefined ? { phone: patch.phone.trim() } : {}),
    };
    const user = { ...current, ...normalizedPatch };
    if (
      !user.name ||
      !this.isValidEmail(user.email) ||
      !user.phone ||
      user.name.length > 100 ||
      user.phone.length > 40
    ) {
      this.toast.show('Enter a valid name, email address, and phone number.', 'error');
      return;
    }
    const remember = this.isRemembered();
    if (remember === null || !this.persist(user, remember)) {
      return;
    }
    this.user.set(user);
    this.toast.show('Profile updated successfully');
  }

  logout(): void {
    let storageError: unknown;
    if (this.isBrowser()) {
      try {
        localStorage.removeItem(this.storageKey);
      } catch (error) {
        storageError = error;
      }
      try {
        sessionStorage.removeItem(this.storageKey);
      } catch (error) {
        storageError ??= error;
      }
    }
    this.user.set(null);
    if (storageError) {
      const reason = storageError instanceof Error ? ` ${storageError.message}` : '';
      this.toast.show(
        `Signed out for this page, but could not clear the saved session.${reason}`,
        'error',
      );
    } else {
      this.toast.show('You have been signed out', 'info');
    }
  }

  addAddress(address: Omit<Address, 'id'>): void {
    this.addresses.set([...this.addresses(), { ...address, id: `addr-${Date.now()}` }]);
    this.toast.show('Address added to this demo session.');
  }

  updateAddress(address: Address): void {
    this.addresses.set(this.addresses().map((item) => (item.id === address.id ? address : item)));
    this.toast.show('Address updated in this demo session.');
  }

  removeAddress(id: string): void {
    this.addresses.set(this.addresses().filter((item) => item.id !== id));
    this.toast.show('Address removed', 'info');
  }

  private restore(): User | null {
    if (!this.isBrowser()) {
      return null;
    }

    const invalidCopies: Storage[] = [];
    let storageError: unknown;

    for (const getStorage of [() => window.localStorage, () => window.sessionStorage]) {
      const result = this.readStoredUser(getStorage, invalidCopies);
      if (result.user) {
        const cleanupError = result.cleanupError;
        if (cleanupError) {
          this.toast.show(
            this.storageErrorMessage('Could not clear an invalid saved session.', cleanupError),
            'error',
          );
        }
        if (storageError) {
          this.toast.show(
            this.storageErrorMessage('Could not check every saved session.', storageError),
            'error',
          );
        }
        return result.user;
      }
      storageError ??= result.storageError;
    }

    const cleanupError = this.clearInvalidCopies(invalidCopies);
    if (storageError || cleanupError) {
      this.toast.show(
        this.storageErrorMessage(
          'Could not restore the saved session.',
          storageError ?? cleanupError,
        ),
        'error',
      );
    } else if (invalidCopies.length > 0) {
      this.toast.show('The saved demo session was invalid and has been cleared.', 'error');
    }
    return null;
  }

  private readStoredUser(
    getStorage: () => Storage,
    invalidCopies: Storage[],
  ): { user: User | null; cleanupError?: unknown; storageError?: unknown } {
    try {
      const storage = getStorage();
      const raw = storage.getItem(this.storageKey);
      if (!raw) {
        return { user: null };
      }

      let value: unknown;
      try {
        value = JSON.parse(raw);
      } catch {
        invalidCopies.push(storage);
        return { user: null };
      }

      if (this.isUser(value)) {
        return {
          user: value,
          cleanupError: this.clearInvalidCopies(invalidCopies),
        };
      }

      invalidCopies.push(storage);
      return { user: null };
    } catch (error) {
      return { user: null, storageError: error };
    }
  }

  private persist(user: User, remember: boolean): boolean {
    if (!this.isBrowser()) {
      return true;
    }

    try {
      const storage = remember ? window.localStorage : window.sessionStorage;
      const otherStorage = remember ? window.sessionStorage : window.localStorage;
      const previousValue = storage.getItem(this.storageKey);
      storage.setItem(this.storageKey, JSON.stringify(user));

      try {
        otherStorage.removeItem(this.storageKey);
      } catch (error) {
        try {
          if (previousValue === null) {
            storage.removeItem(this.storageKey);
          } else {
            storage.setItem(this.storageKey, previousValue);
          }
        } catch (rollbackError) {
          this.toast.show(
            this.storageErrorMessage(
              'Could not clear the previous session or restore the saved session.',
              rollbackError,
            ),
            'error',
          );
          return false;
        }
        this.toast.show(
          this.storageErrorMessage('Could not clear the previous saved session.', error),
          'error',
        );
        return false;
      }
    } catch (error) {
      this.toast.show(this.storageErrorMessage('Could not save your session.', error), 'error');
      return false;
    }
    return true;
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined';
  }

  private isRemembered(): boolean | null {
    try {
      return this.isBrowser() && window.localStorage.getItem(this.storageKey) !== null;
    } catch (error) {
      this.toast.show(
        this.storageErrorMessage('Could not read the saved session preference.', error),
        'error',
      );
      return null;
    }
  }

  private isUser(value: unknown): value is User {
    if (!value || typeof value !== 'object') {
      return false;
    }

    const user = value as Record<string, unknown>;
    return (
      typeof user['id'] === 'string' &&
      user['id'].length > 0 &&
      typeof user['name'] === 'string' &&
      user['name'].trim().length > 0 &&
      user['name'].length <= 100 &&
      typeof user['email'] === 'string' &&
      this.isValidEmail(user['email']) &&
      typeof user['phone'] === 'string' &&
      user['phone'].trim().length > 0 &&
      user['phone'].length <= 40 &&
      user['role'] === 'User'
    );
  }

  private clearInvalidCopies(storages: Storage[]): unknown {
    let storageError: unknown;
    for (const storage of storages) {
      try {
        storage.removeItem(this.storageKey);
      } catch (error) {
        storageError ??= error;
      }
    }
    return storageError;
  }

  private isValidEmail(email: string): boolean {
    return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  private createUserId(): string {
    const randomId = globalThis.crypto?.randomUUID?.();
    return `USR-${randomId ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`}`;
  }

  private storageErrorMessage(message: string, error: unknown): string {
    const reason = error instanceof Error ? ` ${error.message}` : '';
    return `${message}${reason}`;
  }
}
