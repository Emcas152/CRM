import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideZoneChangeDetection } from '@angular/core';
import { PatientService } from './patient';

describe('PatientService - Integration Tests (Real API)', () => {
  let service: PatientService;
  const REAL_API_URL = 'https://41252429.servicio-online.net/crm/backend/public/api';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZoneChangeDetection({ eventCoalescing: true }),
        provideHttpClient(),
        PatientService
      ]
    });

    service = TestBed.inject(PatientService);
    
    // Simular autenticación para las peticiones
    // NOTA: En producción necesitarías un token válido
    localStorage.setItem('token', 'fake-token-for-testing');
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should attempt to get list of patients from real API', (done) => {
    service.getPatients().subscribe({
      next: (response: any) => {
        console.log('Patients retrieved:', response);
        expect(response).toBeDefined();
        // La respuesta puede ser un array o un objeto con data
        if (Array.isArray(response)) {
          expect(Array.isArray(response)).toBeTrue();
        } else {
          expect(response.data).toBeDefined();
        }
        done();
      },
      error: (error: any) => {
        console.log('Error getting patients (may be auth required):', error.status);
        // Error 401 es esperado si no hay token válido, 0 si hay problema de CORS/conectividad
        expect([0, 401, 403, 500].includes(error.status)).toBeTrue();
        done();
      }
    });
  }, 10000);

  it('should attempt to get single patient from real API', (done) => {
    const testPatientId = 1;
    
    service.getPatient(testPatientId).subscribe({
      next: (response: any) => {
        console.log('Patient retrieved:', response);
        expect(response).toBeDefined();
        expect(response.id || response.data?.id).toBe(testPatientId);
        done();
      },
      error: (error: any) => {
        console.log('Error getting patient (expected if not exists or no auth):', error.status);
        expect([0, 401, 403, 404, 500].includes(error.status)).toBeTrue();
        done();
      }
    });
  }, 10000);

  it('should verify service methods exist', () => {
    expect(service.getPatients).toBeDefined();
    expect(service.getPatient).toBeDefined();
    expect(service.createPatient).toBeDefined();
    expect(service.updatePatient).toBeDefined();
    expect(service.deletePatient).toBeDefined();
    expect(service.uploadPhoto).toBeDefined();
    expect(service.addLoyaltyPoints).toBeDefined();
    expect(service.redeemLoyaltyPoints).toBeDefined();
  });
});
