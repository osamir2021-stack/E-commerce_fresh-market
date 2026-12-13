import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../core/services/products.service';
import { PageHeroComponent } from '../../shared/ui/page-hero.component';

@Component({
  imports: [PageHeroComponent, RouterLink],
  selector: 'app-categories',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './categories.component.css',
  templateUrl: './categories.component.html',
})
export class CategoriesComponent {
  readonly productsService = inject(ProductsService);
  readonly categories = this.productsService.categories;
}
