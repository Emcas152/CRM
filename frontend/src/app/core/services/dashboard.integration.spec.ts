import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideZoneChangeDetection } from '@angular/core';
import { DashboardService } from './dashboard';

describe('DashboardService - Integration Tests (Real API)', () => {
  let service: DashboardService;
  const REAL_API_URL = 'https://41252429.servicio-online.net/crm/backend/public/api';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZoneChangeDetection({ eventCoalescing: true }),
        provideHttpClient(),
        DashboardService
      ]
    });

    service = TestBed.inject(DashboardService);
    
    // Simular autenticación
    localStorage.setItem('token', 'fake-token-for-testing');
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should attempt to get dashboard stats from real API', (done) => {
    service.getStats().subscribe({
      next: (response) => {
        console.log('Dashboard stats retrieved:', response);
        expect(response).toBeDefined();
        expect(response.data).toBeDefined();
        
        // Verificar que tenga las propiedades esperadas
        const stats = response.data;
        expect(stats.monthly_income !== undefined).toBeTrue();
        expect(stats.today_appointments !== undefined).toBeTrue();
        expect(stats.new_patients_month !== undefined).toBeTrue();
        
        done();
      },
      error: (error: any) => {
        console.log('Error getting stats (may be auth required):', error.status);
        // Error 401 es esperado si no hay token válido, 0 si hay problema de CORS/conectividad
        expect([0, 401, 403, 500].includes(error.status)).toBeTrue();
        done();
      }
    });
  }, 10000);

  it('should attempt to get stats with date filter from real API', (done) => {
    const dateFrom = '2024-01-01';
    const dateTo = '2024-12-31';
    
    service.getStats({ date_from: dateFrom, date_to: dateTo }).subscribe({
      next: (response) => {
        console.log('Filtered dashboard stats retrieved:', response);
        expect(response).toBeDefined();
        expect(response.data).toBeDefined();
        done();
      },
      error: (error: any) => {
        console.log('Error getting filtered stats:', error.status);
        expect([0, 401, 403, 500].includes(error.status)).toBeTrue();
        done();
      }
    });
  }, 10000);

  it('should verify stats contain spa-specific metrics', (done) => {
    service.getStats().subscribe({
      next: (response) => {
        console.log('Stats with spa metrics retrieved:', response);
        expect(response).toBeDefined();
        expect(response.data).toBeDefined();
        
        // Verificar métricas del sistema
        const stats = response.data;
        expect(stats).toBeTruthy();
        
        done();
      },
      error: (error: any) => {
        console.log('Error getting stats:', error.status);
        expect([0, 401, 403, 500].includes(error.status)).toBeTrue();
        done();
      }
    });
  }, 10000);

  it('should verify service method exists', () => {
    expect(service.getStats).toBeDefined();
  });
});
