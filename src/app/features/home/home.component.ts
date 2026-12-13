import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToastService } from '../../core/services/toast.service';
import { SliderComponent } from './components/slider/slider.component';
import { CategoryHomeComponent } from './components/category-home/category-home.component';
import { ProductComponent } from './components/product/product.component';

@Component({
  imports: [SliderComponent, ProductComponent, CategoryHomeComponent, RouterLink],
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './home.component.css',
  templateUrl: './home.component.html',
})
export class HomeComponent {
  private readonly toast = inject(ToastService);
  readonly email = signal('');

  readonly features = [
    {
      icon: 'fa-truck-fast',
      title: 'Free Shipping',
      subtitle: 'On orders over 500 EGP',
      tone: 'bg-blue-50 text-blue-500',
    },
    {
      icon: 'fa-money-bill-wave',
      title: 'Payment',
      subtitle: 'Cash on delivery only',
      tone: 'bg-emerald-50 text-emerald-600',
    },
    {
      icon: 'fa-rotate-left',
      title: 'Returns',
      subtitle: 'Return policy not configured',
      tone: 'bg-orange-50 text-orange-500',
    },
    {
      icon: 'fa-headset',
      title: 'Support',
      subtitle: 'Contact details not configured',
      tone: 'bg-violet-50 text-violet-500',
    },
  ];

  subscribe(event: Event): void {
    event.preventDefault();
    if (!this.email().trim()) {
      this.toast.show('Enter an email address to continue', 'error');
      return;
    }
    this.toast.show(
      'Newsletter signup is unavailable until a subscription service is configured.',
      'info',
    );
  }
}
