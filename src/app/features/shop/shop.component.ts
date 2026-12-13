import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import type { Crumb } from '../../shared/ui/breadcrumb.component';
import { PageHeroComponent } from '../../shared/ui/page-hero.component';
import { PaginationComponent } from '../../shared/ui/pagination.component';
import { ProductCardComponent } from '../../shared/ui/product-card.component';
import {
  isSortOption,
  PRODUCTS_PER_PAGE,
  ProductsService,
  type SortOption,
} from '../../core/services/products.service';

@Component({
  imports: [PageHeroComponent, ProductCardComponent, PaginationComponent, RouterLink],
  selector: 'app-shop',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './shop.component.css',
  templateUrl: './shop.component.html',
})
export class ShopComponent {
  private readonly route = inject(ActivatedRoute);
  readonly productsService = inject(ProductsService);

  readonly sort = signal<SortOption>('relevance');
  private readonly params = toSignal(this.route.queryParamMap, { initialValue: null });

  readonly categorySlug = computed(() => this.params()?.get('category') ?? '');
  readonly brandSlug = computed(() => this.params()?.get('brand') ?? '');

  readonly categoryName = computed(() => {
    const slug = this.categorySlug();
    return slug
      ? (this.productsService.categories.find((item) => item.slug === slug)?.name ?? '')
      : '';
  });

  readonly brandName = computed(() => {
    const slug = this.brandSlug();
    return slug ? (this.productsService.brands.find((item) => item.slug === slug)?.name ?? '') : '';
  });

  readonly title = computed(() => this.categoryName() || this.brandName() || 'All Products');
  readonly subtitle = computed(() => {
    if (this.categoryName()) {
      return `Explore our ${this.categoryName().toLowerCase()} collection`;
    }
    if (this.brandName()) {
      return `Shop the latest products from ${this.brandName()}`;
    }
    return 'Explore our complete product collection';
  });

  readonly crumbs = computed<Crumb[]>(() => [
    { label: 'Home', link: '/' },
    { label: 'All Products', link: '/shop' },
    ...(this.title() === 'All Products' ? [] : [{ label: this.title() }]),
  ]);

  readonly products = computed(() =>
    this.productsService.filter({
      category: this.categorySlug(),
      brand: this.brandName(),
      sort: this.sort(),
    }),
  );

  readonly page = linkedSignal({
    source: () => `${this.categorySlug()}|${this.brandSlug()}|${this.sort()}`,
    computation: () => 1,
  });
  readonly pageCount = computed(() => Math.ceil(this.products().length / PRODUCTS_PER_PAGE));
  readonly currentPage = computed(() =>
    this.pageCount() ? Math.min(this.page(), this.pageCount()) : 1,
  );
  readonly pageProducts = computed(() => {
    const start = (this.currentPage() - 1) * PRODUCTS_PER_PAGE;
    return this.products().slice(start, start + PRODUCTS_PER_PAGE);
  });

  setSort(value: string): void {
    if (isSortOption(value)) {
      this.sort.set(value);
    }
  }

  setPage(page: number): void {
    this.page.set(Math.min(Math.max(1, Math.trunc(page)), Math.max(1, this.pageCount())));
  }
}
