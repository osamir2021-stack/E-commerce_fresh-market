import { DecimalPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { REVIEWS } from '../../core/data/mock-data';
import type { Product } from '../../core/models/models';
import { CartService, MAX_CART_QUANTITY } from '../../core/services/cart.service';
import { ProductsService } from '../../core/services/products.service';
import { ToastService } from '../../core/services/toast.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { BreadcrumbComponent } from '../../shared/ui/breadcrumb.component';
import { ProductCardComponent } from '../../shared/ui/product-card.component';
import { QuantityStepperComponent } from '../../shared/ui/quantity-stepper.component';
import { StarRatingComponent } from '../../shared/ui/star-rating.component';

type Tab = 'details' | 'reviews' | 'shipping';

@Component({
  imports: [
    BreadcrumbComponent,
    ProductCardComponent,
    QuantityStepperComponent,
    StarRatingComponent,
    DecimalPipe,
  ],
  selector: 'app-details',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './details.component.css',
  templateUrl: './details.component.html',
})
export class DetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly productsService = inject(ProductsService);
  readonly cart = inject(CartService);
  readonly wishlist = inject(WishlistService);
  private readonly toast = inject(ToastService);

  private readonly params = toSignal(this.route.queryParamMap, { initialValue: null });

  readonly product = computed<Product>(() => {
    const id = Number(this.params()?.get('id') ?? 2);
    return this.productsService.getById(id) ?? this.productsService.products()[1];
  });

  readonly selectedImage = linkedSignal({
    source: () => this.product(),
    computation: (product) => product.gallery[0],
  });
  readonly quantity = linkedSignal({
    source: () => this.product().id,
    computation: () => 1,
  });
  readonly tab = signal<Tab>('details');
  readonly reviews = REVIEWS;

  readonly related = computed(() => this.productsService.related(this.product(), 5));
  readonly gallery = computed(() => this.product().gallery);
  readonly maxQuantity = MAX_CART_QUANTITY;

  setTab(tab: Tab): void {
    this.tab.set(tab);
  }

  addToCart(): void {
    this.cart.add(this.product(), this.quantity());
  }

  buyNow(): void {
    if (this.cart.add(this.product(), this.quantity(), false)) {
      this.router.navigate(['/checkout']);
    }
  }

  toggleWishlist(): void {
    this.wishlist.toggle(this.product());
  }

  async share(): Promise<void> {
    if (typeof navigator === 'undefined' || !navigator.clipboard) {
      this.toast.show('Clipboard access is unavailable in this browser', 'error');
      return;
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      this.toast.show('Product link copied to clipboard', 'info');
    } catch (error) {
      this.toast.show(
        error instanceof Error ? error.message : 'Could not copy the product link.',
        'error',
      );
    }
  }
}
