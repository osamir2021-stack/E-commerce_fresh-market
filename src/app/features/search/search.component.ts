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
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import type { Product } from '../../core/models/models';
import { CartService } from '../../core/services/cart.service';
import {
  isSortOption,
  PRODUCTS_PER_PAGE,
  ProductsService,
  type SortOption,
} from '../../core/services/products.service';
import { BreadcrumbComponent } from '../../shared/ui/breadcrumb.component';
import { PaginationComponent } from '../../shared/ui/pagination.component';
import { ProductCardComponent } from '../../shared/ui/product-card.component';
import { StarRatingComponent } from '../../shared/ui/star-rating.component';

@Component({
  imports: [
    BreadcrumbComponent,
    ProductCardComponent,
    PaginationComponent,
    StarRatingComponent,
    RouterLink,
    DecimalPipe,
  ],
  selector: 'app-search',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './search.component.css',
  templateUrl: './search.component.html',
})
export class SearchComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly productsService = inject(ProductsService);
  readonly cart = inject(CartService);

  private readonly params = toSignal(this.route.queryParamMap, { initialValue: null });

  readonly query = computed(() => this.params()?.get('q') ?? '');
  readonly draft = linkedSignal(() => this.query());
  readonly selectedCategories = signal<string[]>([]);
  readonly selectedBrands = signal<string[]>([]);
  readonly minPrice = signal<number | null>(null);
  readonly maxPrice = signal<number | null>(null);
  readonly sort = signal<SortOption>('relevance');
  readonly view = signal<'grid' | 'list'>('grid');
  readonly filtersOpen = signal(false);

  readonly topBrands = computed(() => this.productsService.brands.slice(0, 10));

  readonly results = computed<Product[]>(() => {
    let items = this.productsService.filter({
      query: this.query(),
      minPrice: this.minPrice(),
      maxPrice: this.maxPrice(),
      sort: this.sort(),
    });

    const categories = this.selectedCategories();
    if (categories.length) {
      items = items.filter((product) =>
        categories.some((slug) => this.productsService.matchesCategory(product, slug)),
      );
    }

    const brands = this.selectedBrands();
    if (brands.length) {
      const names = this.productsService.brands
        .filter((brand) => brands.includes(brand.slug))
        .map((brand) => brand.name.toLowerCase());
      items = items.filter((product) => names.includes(product.brand.toLowerCase()));
    }

    return items;
  });

  readonly page = linkedSignal({
    source: () =>
      JSON.stringify([
        this.query(),
        this.selectedCategories(),
        this.selectedBrands(),
        this.minPrice(),
        this.maxPrice(),
        this.sort(),
      ]),
    computation: () => 1,
  });
  readonly pageCount = computed(() => Math.ceil(this.results().length / PRODUCTS_PER_PAGE));
  readonly currentPage = computed(() =>
    this.pageCount() ? Math.min(this.page(), this.pageCount()) : 1,
  );
  readonly pageResults = computed(() => {
    const start = (this.currentPage() - 1) * PRODUCTS_PER_PAGE;
    return this.results().slice(start, start + PRODUCTS_PER_PAGE);
  });

  submit(): void {
    const q = this.draft().trim();
    this.router.navigate(['/search'], { queryParams: q ? { q } : {} });
    this.filtersOpen.set(false);
  }

  toggleCategory(slug: string): void {
    this.selectedCategories.update((items) =>
      items.includes(slug) ? items.filter((item) => item !== slug) : [...items, slug],
    );
  }

  isCategory(slug: string): boolean {
    return this.selectedCategories().includes(slug);
  }

  toggleBrand(slug: string): void {
    this.selectedBrands.update((items) =>
      items.includes(slug) ? items.filter((item) => item !== slug) : [...items, slug],
    );
  }

  isBrand(slug: string): boolean {
    return this.selectedBrands().includes(slug);
  }

  setPrice(min: number | null, max: number | null): void {
    this.minPrice.set(min);
    this.maxPrice.set(max);
  }

  updateMin(value: string): void {
    this.minPrice.set(value ? Number(value) : null);
  }

  updateMax(value: string): void {
    this.maxPrice.set(value ? Number(value) : null);
  }

  setSort(value: string): void {
    if (isSortOption(value)) {
      this.sort.set(value);
    }
  }

  setPage(page: number): void {
    this.page.set(Math.min(Math.max(1, Math.trunc(page)), Math.max(1, this.pageCount())));
  }

  reset(): void {
    this.selectedCategories.set([]);
    this.selectedBrands.set([]);
    this.minPrice.set(null);
    this.maxPrice.set(null);
    this.sort.set('relevance');
  }

  add(product: Product): void {
    this.cart.add(product);
  }
}
