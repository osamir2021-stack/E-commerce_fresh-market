import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { OrdersService } from '../../core/services/orders.service';
import { ToastService } from '../../core/services/toast.service';
import { CheckoutComponent } from './checkout.component';

describe('CheckoutComponent', () => {
  let component: CheckoutComponent;
  let fixture: ComponentFixture<CheckoutComponent>;
  const placeOrder = vi.fn();
  const showToast = vi.fn();

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutComponent],
      providers: [
        provideRouter([]),
        { provide: OrdersService, useValue: { placeOrder } },
        { provide: ToastService, useValue: { show: showToast } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CheckoutComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('does not place an order with an invalid Egyptian mobile number', async () => {
    component.phone.set('not-a-phone');

    await component.placeOrder();

    expect(placeOrder).not.toHaveBeenCalled();
    expect(showToast).toHaveBeenCalledWith(
      'Enter a valid 11-digit Egyptian mobile number',
      'error',
    );
  });

  it('allows Visa to be selected as a payment method', () => {
    component.selectPayment('visa');

    expect(component.paymentMethod()).toBe('visa');
  });
});
