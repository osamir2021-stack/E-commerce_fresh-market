import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Slide {
  title: string;
  subtitle: string;
  primary: string;
  secondary: string;
  tint: string;
}

@Component({
  selector: 'app-slider',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './slider.component.css',
  templateUrl: './slider.component.html',
})
export class SliderComponent {
  readonly slides: Slide[] = [
    {
      title: 'Fresh Products Delivered to your Door',
      subtitle: 'Get 20% off your first order',
      primary: 'Shop Now',
      secondary: 'View Deals',
      tint: 'from-emerald-950/80 via-emerald-800/55 to-emerald-500/10',
    },
    {
      title: 'Exotic Vegetables Picked Daily',
      subtitle: 'Save 25% on our premium vegetable selection',
      primary: 'Explore Now',
      secondary: 'View Deals',
      tint: 'from-lime-950/80 via-emerald-800/50 to-emerald-500/10',
    },
    {
      title: 'Organic Fruits For Every Family',
      subtitle: 'Up to 40% off selected organic favourites',
      primary: 'Shop Organic',
      secondary: 'View Deals',
      tint: 'from-teal-950/80 via-emerald-800/50 to-emerald-400/10',
    },
  ];

  readonly active = signal(0);

  previous(): void {
    this.active.update((index) => (index === 0 ? this.slides.length - 1 : index - 1));
  }

  next(): void {
    this.active.update((index) => (index === this.slides.length - 1 ? 0 : index + 1));
  }

  goTo(index: number): void {
    this.active.set(index);
  }

  slide(): Slide {
    return this.slides[this.active()];
  }
}
