import { Injectable, signal } from '@angular/core';
import { BRANDS, CATEGORIES, PRODUCTS } from '../data/mock-data';
import type { Brand, Category, Product } from '../models/models';

export type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
export const PRODUCTS_PER_PAGE = 12;

export function isSortOption(value: string): value is SortOption {
  return ['relevance', 'price-asc', 'price-desc', 'rating', 'newest'].includes(value);
}

export interface ProductFilters {
  query?: string;
  category?: string;
  brand?: string;
  minPrice?: number | null;
  maxPrice?: number | null;
  sort?: SortOption;
}

@Injectable({ providedIn: 'root' })
export class ProductsService {
  readonly products = signal<Product[]>(PRODUCTS);
  readonly categories: Category[] = CATEGORIES;
  readonly brands: Brand[] = BRANDS;

  all(): Product[] {
    return this.products();
  }

  getById(id: number): Product | undefined {
    return this.products().find((product) => product.id === id);
  }

  featured(count = 10): Product[] {
    if (!Number.isSafeInteger(count) || count <= 0) {
      return [];
    }

    return [...this.products()].sort((a, b) => b.sold - a.sold).slice(0, count);
  }

  related(product: Product, count = 5): Product[] {
    const sameCategory = this.products().filter(
      (item) => item.id !== product.id && item.category === product.category,
    );
    if (sameCategory.length >= count) {
      return sameCategory.slice(0, count);
    }
    const extra = this.products().filter(
      (item) => item.id !== product.id && !sameCategory.some((same) => same.id === item.id),
    );
    return [...sameCategory, ...extra].slice(0, count);
  }

  filter(filters: ProductFilters): Product[] {
    const query = (filters.query ?? '').trim().toLowerCase();
    let items = this.products().filter((product) => {
      if (query) {
        const haystack = `${product.title} ${product.category} ${product.brand}`.toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      if (filters.category && !this.matchesCategory(product, filters.category)) {
        return false;
      }
      if (filters.brand && product.brand.toLowerCase() !== filters.brand.toLowerCase()) {
        return false;
      }
      if (filters.minPrice != null && product.price < filters.minPrice) {
        return false;
      }
      if (filters.maxPrice != null && product.price > filters.maxPrice) {
        return false;
      }
      return true;
    });

    switch (filters.sort) {
      case 'price-asc':
        items = [...items].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        items = [...items].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        items = [...items].sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        items = [...items].sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }
    return items;
  }

  matchesCategory(product: Product, slug: string): boolean {
    const category = this.categories.find((item) => item.slug === slug);
    if (!category) {
      return false;
    }
    return product.category.toLowerCase() === category.name.toLowerCase();
  }
}
