import { computed, inject, Injectable, signal } from '@angular/core';
import type { CartLine, Product } from '../models/models';
import { ToastService } from './toast.service';

export const MAX_CART_QUANTITY = 99;

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly toast = inject(ToastService);

  readonly lines = signal<CartLine[]>([]);

  readonly itemCount = computed(() =>
    this.lines().reduce((total, line) => total + line.quantity, 0),
  );

  readonly uniqueCount = computed(() => this.lines().length);

  readonly subtotal = computed(() =>
    this.lines().reduce((total, line) => total + line.product.price * line.quantity, 0),
  );

  readonly shipping = computed(() => (this.subtotal() >= 500 || this.subtotal() === 0 ? 0 : 50));

  readonly total = computed(() => this.subtotal() + this.shipping());

  add(product: Product, quantity = 1, notify = true): boolean {
    if (!product.inStock) {
      this.toast.show(`${product.title} is currently out of stock`, 'error');
      return false;
    }
    if (!this.isValidQuantity(quantity)) {
      this.toast.show(`Choose a quantity between 1 and ${MAX_CART_QUANTITY}`, 'error');
      return false;
    }

    const current = this.lines();
    const existing = current.find((line) => line.product.id === product.id);
    if (existing && existing.quantity + quantity > MAX_CART_QUANTITY) {
      this.toast.show(`You can add up to ${MAX_CART_QUANTITY} of this product`, 'error');
      return false;
    }

    if (existing) {
      this.lines.set(
        current.map((line) =>
          line.product.id === product.id ? { ...line, quantity: line.quantity + quantity } : line,
        ),
      );
    } else {
      this.lines.set([...current, { product, quantity }]);
    }
    if (notify) {
      this.toast.show(`${product.title} added to cart`);
    }
    return true;
  }

  updateQuantity(productId: number, quantity: number): void {
    if (!this.isValidQuantity(quantity)) {
      this.toast.show(`Choose a quantity between 1 and ${MAX_CART_QUANTITY}`, 'error');
      return;
    }
    this.lines.set(
      this.lines().map((line) => (line.product.id === productId ? { ...line, quantity } : line)),
    );
  }

  increment(productId: number): void {
    const line = this.lines().find((item) => item.product.id === productId);
    if (line) {
      this.updateQuantity(productId, line.quantity + 1);
    }
  }

  decrement(productId: number): void {
    const line = this.lines().find((item) => item.product.id === productId);
    if (line) {
      this.updateQuantity(productId, line.quantity - 1);
    }
  }

  private isValidQuantity(quantity: number): boolean {
    return Number.isSafeInteger(quantity) && quantity >= 1 && quantity <= MAX_CART_QUANTITY;
  }

  remove(productId: number): void {
    this.lines.set(this.lines().filter((line) => line.product.id !== productId));
  }

  clear(): void {
    this.lines.set([]);
  }
}
