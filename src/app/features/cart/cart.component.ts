import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService, MAX_CART_QUANTITY } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { BreadcrumbComponent } from '../../shared/ui/breadcrumb.component';
import { QuantityStepperComponent } from '../../shared/ui/quantity-stepper.component';

@Component({
  imports: [BreadcrumbComponent, QuantityStepperComponent, RouterLink, DecimalPipe],
  selector: 'app-cart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './cart.component.css',
  templateUrl: './cart.component.html',
})
export class CartComponent {
  readonly cart = inject(CartService);
  private readonly toast = inject(ToastService);
  readonly promoOpen = signal(false);
  readonly promoCode = signal('');
  readonly maxQuantity = MAX_CART_QUANTITY;

  sku(id: number): string {
    return `5CA0${id.toString(16).toUpperCase().padStart(2, '0')}`;
  }

  updateQuantity(productId: number, quantity: number): void {
    this.cart.updateQuantity(productId, quantity);
  }

  remove(productId: number): void {
    this.cart.remove(productId);
    this.toast.show('Item removed from cart', 'info');
  }

  clear(): void {
    this.cart.clear();
    this.toast.show('Cart cleared', 'info');
  }

  applyPromo(): void {
    if (!this.promoCode().trim()) {
      this.toast.show('Enter a promo code', 'error');
      return;
    }
    this.toast.show('Promo codes are unavailable until a discount service is configured.', 'error');
  }
}
