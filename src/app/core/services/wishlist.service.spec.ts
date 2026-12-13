import { TestBed } from '@angular/core/testing';
import { ToastService } from './toast.service';
import { WishlistService } from './wishlist.service';

describe('WishlistService', () => {
  it('starts with an empty wishlist', () => {
    TestBed.configureTestingModule({
      providers: [{ provide: ToastService, useValue: { show: vi.fn() } }],
    });

    const wishlist = TestBed.inject(WishlistService);

    expect(wishlist.items()).toEqual([]);
    expect(wishlist.count()).toBe(0);
  });
});
