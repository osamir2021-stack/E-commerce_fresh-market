import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import type { Address } from '../../core/models/models';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { OrdersService } from '../../core/services/orders.service';
import { ToastService } from '../../core/services/toast.service';
import { BreadcrumbComponent } from '../../shared/ui/breadcrumb.component';

@Component({
  imports: [BreadcrumbComponent, RouterLink, DecimalPipe],
  selector: 'app-checkout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './checkout.component.css',
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent {
  readonly cart = inject(CartService);
  readonly auth = inject(AuthService);
  private readonly orders = inject(OrdersService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  readonly selectedAddress = signal(this.auth.addresses()[0]?.id ?? '');
  readonly useNewAddress = signal(false);
  readonly city = signal(this.auth.addresses()[0]?.city ?? '');
  readonly street = signal(this.auth.addresses()[0]?.street ?? '');
  readonly phone = signal(this.auth.addresses()[0]?.phone ?? '');
  readonly placing = signal(false);
  readonly paymentMethod = signal<'cod' | 'visa' | 'mastercard' | 'amex'>('cod');
  readonly cardName = signal('');
  readonly cardNumber = signal('');
  readonly cardExpiry = signal('');
  readonly cardCvc = signal('');

  readonly summaryLines = computed(() => this.cart.lines().slice(0, 3));

  selectSaved(address: Address): void {
    this.selectedAddress.set(address.id);
    this.useNewAddress.set(false);
    this.city.set(address.city);
    this.street.set(address.street);
    this.phone.set(address.phone);
  }

  chooseNew(): void {
    this.selectedAddress.set('');
    this.useNewAddress.set(true);
    this.city.set('');
    this.street.set('');
    this.phone.set('');
  }

  selectPayment(method: 'cod' | 'visa' | 'mastercard' | 'amex'): void {
    this.paymentMethod.set(method);
  }

  async placeOrder(): Promise<void> {
    if (this.placing()) {
      return;
    }

    if (!this.validateOrder()) {
      return;
    }

    this.placing.set(true);
    const address: Address = {
      id: this.selectedAddress() || 'new-address',
      name: this.city(),
      city: this.city(),
      street: this.street(),
      phone: this.phone(),
    };

    if (this.useNewAddress()) {
      this.auth.addAddress({
        name: this.city(),
        city: this.city(),
        street: this.street(),
        phone: this.phone(),
      });
    }

    this.orders.placeOrder(this.cart.lines(), address, this.cart.shipping());
    this.cart.clear();
    try {
      await this.router.navigate(['/orders']);
    } catch (error) {
      this.toast.show(
        error instanceof Error ? error.message : 'Order was placed, but navigation failed.',
        'error',
      );
    } finally {
      this.placing.set(false);
    }
  }

  private validateOrder(): boolean {
    if (this.cart.lines().length === 0) {
      this.toast.show('Your cart is empty', 'error');
      return false;
    }
    if (this.cart.lines().some((line) => !line.product.inStock)) {
      this.toast.show('Remove out-of-stock products before placing your order', 'error');
      return false;
    }
    if (!this.city().trim() || !this.street().trim()) {
      this.toast.show('Please complete your shipping address', 'error');
      return false;
    }
    if (!/^01[0125]\d{8}$/.test(this.phone().trim())) {
      this.toast.show('Enter a valid 11-digit Egyptian mobile number', 'error');
      return false;
    }
    return this.validateCardDetails();
  }

  private validateCardDetails(): boolean {
    if (this.paymentMethod() === 'cod') {
      return true;
    }

    const cardNumber = this.cardNumber().replace(/\s/g, '');
    const validNumber =
      (this.paymentMethod() === 'visa' && /^4\d{12}(?:\d{3})?$/.test(cardNumber)) ||
      (this.paymentMethod() === 'mastercard' &&
        /^(?:5[1-5]\d{14}|2(?:2(?:2[1-9]|[3-9]\d)\d{12}|[3-6]\d{13}|7(?:0\d|1\d|20)\d{12}))$/.test(
          cardNumber,
        )) ||
      (this.paymentMethod() === 'amex' && /^3[47]\d{13}$/.test(cardNumber));
    if (!validNumber) {
      this.toast.show('Enter a valid card number for the selected payment method', 'error');
      return false;
    }
    if (!this.cardName().trim()) {
      this.toast.show('Enter the name on the card', 'error');
      return false;
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(this.cardExpiry().trim())) {
      this.toast.show('Enter a valid expiry date in MM/YY format', 'error');
      return false;
    }
    if (!/^\d{3,4}$/.test(this.cardCvc().trim())) {
      this.toast.show('Enter a valid card security code', 'error');
      return false;
    }
    return true;
  }
}
