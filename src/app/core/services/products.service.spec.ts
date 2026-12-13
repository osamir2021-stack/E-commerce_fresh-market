import { TestBed } from '@angular/core/testing';
import { isSortOption, ProductsService } from './products.service';

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductsService);
  });

  it('filters known categories and rejects unknown category slugs', () => {
    expect(service.filter({ category: 'mens-fashion' }).length).toBeGreaterThan(0);
    expect(service.filter({ category: 'unknown-category' })).toEqual([]);
  });

  it('limits featured products to best sellers without mutating catalog order', () => {
    const originalOrder = service.all().map((product) => product.id);
    const featured = service.featured(10);

    expect(featured).toHaveLength(10);
    expect(featured[0].sold).toBeGreaterThanOrEqual(featured[1].sold);
    expect(service.all().map((product) => product.id)).toEqual(originalOrder);
  });

  it('searches products and sorts by price', () => {
    const results = service.filter({ query: 'Nike', sort: 'price-asc' });

    expect(results.length).toBeGreaterThan(0);
    expect(results.every((product) => product.brand === 'Nike')).toBe(true);
    expect(results.map((product) => product.price)).toEqual(
      [...results].map((product) => product.price).sort((a, b) => a - b),
    );
  });

  it('recognizes only supported sort options', () => {
    expect(isSortOption('rating')).toBe(true);
    expect(isSortOption('invalid')).toBe(false);
  });
});
