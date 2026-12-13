import { computed, inject, Injectable, signal } from '@angular/core';
import type { Product } from '../models/models';
import { ToastService } from './toast.service';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private readonly toast = inject(ToastService);

  readonly items = signal<Product[]>([]);
  readonly count = computed(() => this.items().length);

  has(productId: number): boolean {
    return this.items().some((product) => product.id === productId);
  }

  toggle(product: Product): void {
    if (this.has(product.id)) {
      this.remove(product.id);
      this.toast.show(`${product.title} removed from wishlist`, 'info');
      return;
    }
    this.items.set([...this.items(), product]);
    this.toast.show(`${product.title} saved to wishlist`);
  }

  remove(productId: number): void {
    this.items.set(this.items().filter((product) => product.id !== productId));
  }

  clear(): void {
    this.items.set([]);
  }
}
