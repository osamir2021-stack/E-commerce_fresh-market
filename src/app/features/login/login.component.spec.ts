import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('updates and validates credentials through Signal Forms', () => {
    const email = fixture.nativeElement.querySelector('input[type="email"]') as HTMLInputElement;
    const password = fixture.nativeElement.querySelector(
      'input[type="password"]',
    ) as HTMLInputElement;

    email.value = 'user@example.com';
    email.dispatchEvent(new Event('input'));
    password.value = 'demo-password';
    password.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(component.credentials()).toEqual({
      email: 'user@example.com',
      password: 'demo-password',
      remember: false,
    });
    expect(component.loginForm().valid()).toBe(true);
  });
});
