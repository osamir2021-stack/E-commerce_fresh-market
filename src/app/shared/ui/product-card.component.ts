import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Product } from '../../core/models/models';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { StarRatingComponent } from './star-rating.component';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, StarRatingComponent, DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="group relative flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-[0_12px_30px_-18px_rgba(22,163,74,0.45)]"
    >
      <div class="relative aspect-[3/4] overflow-hidden bg-[#f6f6f6]">
        <a
          [routerLink]="['/details']"
          [queryParams]="{ id: product().id }"
          class="block h-full w-full"
        >
          <img
            [src]="product().image"
            [alt]="product().title"
            loading="lazy"
            class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </a>

        @if (product().discount) {
          <span
            class="absolute left-2.5 top-2.5 rounded-md bg-red-500 px-2 py-0.5 text-[10px] font-semibold text-white"
          >
            -{{ product().discount }}%
          </span>
        }

        <div class="absolute right-2.5 top-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            class="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-gray-500 shadow-sm transition hover:bg-emerald-600 hover:text-white"
            [class.text-red-500]="wishlist.has(product().id)"
            (click)="toggleWishlist()"
            [attr.aria-label]="
              wishlist.has(product().id) ? 'Remove from wishlist' : 'Add to wishlist'
            "
          >
            <i
              class="fa-heart text-[11px]"
              [class.fa-solid]="wishlist.has(product().id)"
              [class.fa-regular]="!wishlist.has(product().id)"
            ></i>
          </button>
          <button
            type="button"
            class="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-gray-500 shadow-sm transition hover:bg-emerald-600 hover:text-white"
            (click)="compare()"
            aria-label="Compare product"
          >
            <i class="fa-solid fa-arrow-rotate-right text-[11px]"></i>
          </button>
          <a
            [routerLink]="['/details']"
            [queryParams]="{ id: product().id }"
            class="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-gray-500 shadow-sm transition hover:bg-emerald-600 hover:text-white"
            aria-label="Quick view"
          >
            <i class="fa-regular fa-eye text-[11px]"></i>
          </a>
        </div>
      </div>

      <div class="flex flex-1 flex-col p-3.5">
        <p class="text-[11px] text-gray-500">{{ product().category }}</p>
        <a
          [routerLink]="['/details']"
          [queryParams]="{ id: product().id }"
          class="mt-1 line-clamp-2 min-h-[2.25rem] text-[13px] font-semibold leading-[1.15rem] text-gray-800 transition hover:text-emerald-600"
        >
          {{ product().title }}
        </a>

        <div class="mt-1.5 flex items-center gap-1.5">
          <app-star-rating [rating]="product().rating" />
          <span class="text-[10px] text-gray-400"
            >{{ product().rating }} ({{ product().reviews }})</span
          >
        </div>

        <div class="mt-2 flex items-end justify-between gap-2">
          <div class="flex flex-wrap items-baseline gap-1.5">
            <span class="text-base font-bold text-gray-900"
              >{{ product().price | number }} EGP</span
            >
            @if (product().oldPrice) {
              <span class="text-[11px] text-gray-400 line-through"
                >{{ product().oldPrice | number }} EGP</span
              >
            }
          </div>
          <button
            type="button"
            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white shadow-sm transition hover:bg-emerald-700 active:scale-95 disabled:cursor-not-allowed disabled:bg-gray-300"
            (click)="addToCart()"
            [disabled]="!product().inStock"
            [attr.aria-label]="product().inStock ? 'Add to cart' : 'Out of stock'"
          >
            <i class="fa-solid fa-plus text-xs"></i>
          </button>
        </div>
      </div>
    </article>
  `,
})
export class ProductCardComponent {
  readonly product = input.required<Product>();

  readonly cart = inject(CartService);
  readonly wishlist = inject(WishlistService);
  private readonly toast = inject(ToastService);

  addToCart(): void {
    this.cart.add(this.product());
  }

  toggleWishlist(): void {
    this.wishlist.toggle(this.product());
  }

  compare(): void {
    this.toast.show('Product comparison is not available in this demo', 'info');
  }
}
