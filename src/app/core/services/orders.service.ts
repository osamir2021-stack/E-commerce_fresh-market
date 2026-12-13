import { computed, inject, Injectable, signal } from '@angular/core';
import { SEED_ORDERS } from '../data/mock-data';
import type { Address, CartLine, Order } from '../models/models';
import { ToastService } from './toast.service';

@Injectable({ providedIn: 'root' })
export class OrdersService {
  private readonly toast = inject(ToastService);
  readonly orders = signal<Order[]>([...SEED_ORDERS]);
  readonly count = computed(() => this.orders().length);

  placeOrder(lines: CartLine[], address: Address, shipping: number): Order {
    const total = lines.reduce(
      (sum, line) => sum + line.product.price * line.quantity,
      0,
    );
    const order: Order = {
      id: String(Math.floor(80000 + Math.random() * 9999)),
      status: 'Processing',
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      items: lines.map((line) => ({ product: line.product, quantity: line.quantity })),
      city: address.city,
      address: `${address.street}, ${address.city}`,
      phone: address.phone,
      shipping,
      total: total + shipping,
    };
    this.orders.set([order, ...this.orders()]);
    this.toast.show('Demo order saved in this browser session.', 'info');
    return order;
  }
}
