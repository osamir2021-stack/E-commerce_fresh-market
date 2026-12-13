import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { ProductsService } from '../../core/services/products.service';
import { WishlistService } from '../../core/services/wishlist.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './navbar.component.css',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  readonly auth = inject(AuthService);
  readonly cart = inject(CartService);
  readonly wishlist = inject(WishlistService);
  readonly productsService = inject(ProductsService);
  private readonly router = inject(Router);

  readonly menuOpen = signal(false);
  readonly categoriesOpen = signal(false);
  readonly query = signal('');

  readonly firstName = computed(() => this.auth.user()?.name?.split(' ')[0] ?? '');

  onSearch(value: string): void {
    this.query.set(value);
  }

  submitSearch(event: Event): void {
    event.preventDefault();
    const query = this.query().trim();
    this.menuOpen.set(false);
    this.router.navigate(['/search'], { queryParams: query ? { q: query } : {} });
  }

  signOut(): void {
    this.auth.logout();
    this.menuOpen.set(false);
    this.router.navigate(['/']);
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }
}
