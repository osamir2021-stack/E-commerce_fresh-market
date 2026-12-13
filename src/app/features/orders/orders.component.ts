import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Order, OrderStatus } from '../../core/models/models';
import { OrdersService } from '../../core/services/orders.service';
import { BreadcrumbComponent } from '../../shared/ui/breadcrumb.component';

@Component({
  imports: [BreadcrumbComponent, RouterLink, DecimalPipe],
  selector: 'app-orders',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './orders.component.css',
  templateUrl: './orders.component.html',
})
export class OrdersComponent {
  readonly ordersService = inject(OrdersService);

  readonly orders = this.ordersService.orders;
  readonly expanded = signal<string[]>([this.ordersService.orders()[0]?.id ?? '']);

  readonly orderCount = computed(() => this.orders().length);

  isExpanded(id: string): boolean {
    return this.expanded().includes(id);
  }

  toggle(id: string): void {
    this.expanded.update((ids) =>
      ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id],
    );
  }

  itemCount(order: Order): number {
    return order.items.reduce((total, item) => total + item.quantity, 0);
  }

  subtotal(order: Order): number {
    return order.items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0,
    );
  }

  statusTone(status: OrderStatus): string {
    switch (status) {
      case 'Processing':
        return 'bg-amber-50 text-amber-600';
      case 'On the way':
        return 'bg-blue-50 text-blue-600';
      case 'Delivered':
        return 'bg-emerald-50 text-emerald-600';
      case 'Cancelled':
        return 'bg-red-50 text-red-500';
    }
  }

  statusDot(status: OrderStatus): string {
    switch (status) {
      case 'Processing':
        return 'bg-amber-400';
      case 'On the way':
        return 'bg-blue-500';
      case 'Delivered':
        return 'bg-emerald-500';
      case 'Cancelled':
        return 'bg-red-500';
    }
  }
}
