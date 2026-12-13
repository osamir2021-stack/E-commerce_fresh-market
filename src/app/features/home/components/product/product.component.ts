import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../../../core/services/products.service';
import { ProductCardComponent } from '../../../../shared/ui/product-card.component';

@Component({
  selector: 'app-product',
  imports: [ProductCardComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './product.component.css',
  templateUrl: './product.component.html',
})
export class ProductComponent {
  private readonly productsService = inject(ProductsService);

  readonly productList = computed(() => this.productsService.featured());
}
