import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BrandesComponent } from './brandes.component';

describe('BrandesComponent', () => {
  let component: BrandesComponent;
  let fixture: ComponentFixture<BrandesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrandesComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(BrandesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
