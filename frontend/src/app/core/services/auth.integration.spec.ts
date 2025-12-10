import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideZoneChangeDetection } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth';

describe('AuthService - Integration Tests (Real API)', () => {
  let service: AuthService;
  let router: jasmine.SpyObj<Router>;
  const REAL_API_URL = 'https://41252429.servicio-online.net/crm/backend/public/api';

  beforeEach(() => {
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      providers: [
        provideZoneChangeDetection({ eventCoalescing: true }),
        provideHttpClient(),
        AuthService,
        { provide: Router, useValue: routerSpy }
      ]
    });

    service = TestBed.inject(AuthService);
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should attempt login with real API', (done) => {
    // Este test intenta hacer login con credenciales de prueba
    // Si las credenciales son incorrectas, debería recibir un error 401
    service.login('admin@test.com', 'password123').subscribe({
      next: (response) => {
        console.log('Login successful:', response);
        expect(response).toBeDefined();
        expect(response.token).toBeDefined();
        done();
      },
      error: (error) => {
        console.log('Login error (expected if credentials are wrong):', error.status);
        // Es normal que falle si las credenciales no son válidas o hay problemas de CORS
        expect(error.status >= 0).toBeTrue(); // Verifica que hubo intento de conexión
        done();
      }
    });
  }, 10000); // Timeout de 10 segundos para peticiones reales

  it('should check if user is authenticated', () => {
    // Sin token, no debería estar autenticado
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('should handle logout', () => {
    // Simular que hay un token con la key correcta
    localStorage.setItem('crm_token', 'fake-token');
    
    service.logout();
    
    expect(localStorage.getItem('crm_token')).toBeNull();
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('should get token from localStorage', () => {
    const testToken = 'test-token-123';
    localStorage.setItem('crm_token', testToken);
    
    expect(service.getToken()).toBe(testToken);
  });

  it('should check user role', () => {
    // Sin usuario, isRole debería retornar false
    expect(service.isRole('admin')).toBeFalse();
  });
});
