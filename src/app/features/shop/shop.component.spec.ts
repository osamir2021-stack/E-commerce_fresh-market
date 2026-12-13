import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ShopComponent } from './shop.component';

describe('ShopComponent', () => {
  let component: ShopComponent;
  let fixture: ComponentFixture<ShopComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShopComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ShopComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('limits product rendering to a page and resets paging when sort changes', () => {
    expect(component.pageCount()).toBe(4);
    expect(component.pageProducts()).toHaveLength(12);

    component.setPage(2);
    expect(component.currentPage()).toBe(2);
    expect(component.pageProducts()).toHaveLength(12);

    component.setSort('price-asc');
    expect(component.currentPage()).toBe(1);
  });
});
