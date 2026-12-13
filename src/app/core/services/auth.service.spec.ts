import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { ToastService } from './toast.service';

describe('AuthService', () => {
  let service: AuthService;
  const toast = { show: vi.fn() };

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [{ provide: ToastService, useValue: toast }],
    });
    service = TestBed.inject(AuthService);
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    localStorage.clear();
    sessionStorage.clear();
    vi.clearAllMocks();
  });

  it('creates a persistent session when remember is enabled', () => {
    service.login('user@example.com', 'Test User', true);

    const storedUser = JSON.parse(localStorage.getItem('freshcart-user') ?? 'null');
    expect(storedUser.email).toBe('user@example.com');
    expect(storedUser.id).toMatch(/^USR-/);
    expect(sessionStorage.getItem('freshcart-user')).toBeNull();
  });

  it('creates a session-only login when remember is disabled', () => {
    service.login('user@example.com', 'Test User', false);

    expect(localStorage.getItem('freshcart-user')).toBeNull();
    expect(sessionStorage.getItem('freshcart-user')).not.toBeNull();
  });

  it('removes persistent and session-only sessions on logout', () => {
    service.login('user@example.com', 'Test User', false);
    service.logout();

    expect(localStorage.getItem('freshcart-user')).toBeNull();
    expect(sessionStorage.getItem('freshcart-user')).toBeNull();
    expect(service.user()).toBeNull();
  });

  it('rejects invalid login and registration data', () => {
    expect(service.login('not-an-email', 'Test User')).toBe(false);
    expect(service.register('Test User', 'not-an-email', '01012345678')).toBe(false);
    expect(service.user()).toBeNull();
    expect(localStorage.getItem('freshcart-user')).toBeNull();
    expect(sessionStorage.getItem('freshcart-user')).toBeNull();
  });

  it('normalizes registration data before persisting it', () => {
    service.register('  Test User  ', ' USER@Example.com ', ' 01012345678 ');

    expect(service.user()).toMatchObject({
      name: 'Test User',
      email: 'user@example.com',
      phone: '01012345678',
    });
  });

  it('does not apply invalid profile changes', () => {
    service.login('user@example.com', 'Test User');
    service.updateProfile({ email: 'invalid' });

    expect(service.user()?.email).toBe('user@example.com');
  });

  it('rejects a restored session with an elevated role', () => {
    localStorage.setItem(
      'freshcart-user',
      JSON.stringify({
        id: 'USR-1',
        name: 'Test User',
        email: 'user@example.com',
        phone: '01012345678',
        role: 'Admin',
      }),
    );
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [{ provide: ToastService, useValue: toast }],
    });
    service = TestBed.inject(AuthService);

    expect(service.user()).toBeNull();
    expect(localStorage.getItem('freshcart-user')).toBeNull();
  });

  it('falls back to a valid session when persistent storage is invalid', () => {
    localStorage.setItem('freshcart-user', '{invalid');
    sessionStorage.setItem(
      'freshcart-user',
      JSON.stringify({
        id: 'USR-1',
        name: 'Test User',
        email: 'user@example.com',
        phone: '01012345678',
        role: 'User',
      }),
    );
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [{ provide: ToastService, useValue: toast }],
    });
    service = TestBed.inject(AuthService);

    expect(service.user()?.email).toBe('user@example.com');
    expect(localStorage.getItem('freshcart-user')).toBeNull();
  });
});
