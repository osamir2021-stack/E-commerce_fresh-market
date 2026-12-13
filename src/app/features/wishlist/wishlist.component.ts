import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Product } from '../../core/models/models';
import { CartService } from '../../core/services/cart.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { BreadcrumbComponent } from '../../shared/ui/breadcrumb.component';

@Component({
  imports: [BreadcrumbComponent, RouterLink, DecimalPipe],
  selector: 'app-wishlist',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './wishlist.component.css',
  templateUrl: './wishlist.component.html',
})
export class WishlistComponent {
  readonly wishlist = inject(WishlistService);
  private readonly cart = inject(CartService);

  readonly items = this.wishlist.items;
  readonly count = computed(() => this.items().length);

  addToCart(product: Product): void {
    this.cart.add(product);
  }

  remove(productId: number): void {
    this.wishlist.remove(productId);
  }

  clear(): void {
    this.wishlist.clear();
  }
}
