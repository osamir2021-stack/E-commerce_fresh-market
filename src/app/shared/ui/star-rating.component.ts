import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

type Star = 'full' | 'half' | 'empty';

@Component({
  selector: 'app-star-rating',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="'flex items-center gap-0.5 text-amber-400 ' + size()" [attr.aria-label]="'Rated ' + rating() + ' out of 5'">
      @for (star of stars(); track $index) {
        <i
          class="fa-solid"
          [class.fa-star]="star === 'full' || star === 'empty'"
          [class.fa-star-half-stroke]="star === 'half'"
          [class.fa-regular]="star === 'empty'"
        ></i>
      }
    </div>
  `,
})
export class StarRatingComponent {
  readonly rating = input.required<number>();
  readonly size = input('text-[11px]');

  readonly stars = computed<Star[]>(() => {
    const rating = this.rating();
    return Array.from({ length: 5 }, (_, index) => {
      const value = rating - index;
      if (value >= 1) {
        return 'full';
      }
      if (value >= 0.5) {
        return 'half';
      }
      return 'empty';
    });
  });
}
