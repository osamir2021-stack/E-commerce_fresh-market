import { TestBed } from '@angular/core/testing';
import { ToastService } from './toast.service';
import { ProductsService } from './products.service';
import { CartService, MAX_CART_QUANTITY } from './cart.service';

describe('CartService', () => {
  let cart: CartService;
  let products: ProductsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: ToastService, useValue: { show: vi.fn() } }],
    });
    cart = TestBed.inject(CartService);
    products = TestBed.inject(ProductsService);
  });

  it('starts with an empty cart', () => {
    expect(cart.lines()).toEqual([]);
    expect(cart.itemCount()).toBe(0);
  });

  it('derives item counts, subtotal, shipping, and total from its signal state', () => {
    const [first, second] = products.all();
    cart.add(first, 2, false);
    cart.add(second, 1, false);

    expect(cart.itemCount()).toBe(3);
    expect(cart.uniqueCount()).toBe(2);
    expect(cart.subtotal()).toBe(first.price * 2 + second.price);
    expect(cart.shipping()).toBe(cart.subtotal() >= 500 ? 0 : 50);
    expect(cart.total()).toBe(cart.subtotal() + cart.shipping());
  });

  it('merges duplicate products without exceeding the per-product limit', () => {
    const [product] = products.all();
    cart.add(product, MAX_CART_QUANTITY - 1, false);
    cart.add(product, 1, false);

    expect(cart.lines()).toHaveLength(1);
    expect(cart.lines()[0].quantity).toBe(MAX_CART_QUANTITY);

    cart.add(product, 1, false);
    expect(cart.lines()[0].quantity).toBe(MAX_CART_QUANTITY);
  });

  it.each([0, -1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, MAX_CART_QUANTITY + 1])(
    'rejects invalid quantities (%s)',
    (quantity) => {
      const [product] = products.all();
      cart.add(product, quantity, false);
      expect(cart.lines()).toEqual([]);
    },
  );

  it('does not add an out-of-stock product', () => {
    const [product] = products.all();
    cart.add({ ...product, inStock: false }, 1, false);

    expect(cart.lines()).toEqual([]);
  });

  it('does not replace a valid quantity with an invalid one', () => {
    const [product] = products.all();
    cart.add(product, 2, false);

    cart.updateQuantity(product.id, Number.NaN);

    expect(cart.lines()[0].quantity).toBe(2);
  });
});
