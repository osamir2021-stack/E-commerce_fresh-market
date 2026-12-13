import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../../../core/services/products.service';

@Component({
  selector: 'app-category-home',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './category-home.component.css',
  templateUrl: './category-home.component.html',
})
export class CategoryHomeComponent {
  readonly productsService = inject(ProductsService);
}
