import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZoneChangeDetection } from '@angular/core';
import { PatientService } from './patient';
import { environment } from '../../../environments/environment';

describe('PatientService - Functional Tests', () => {
  let service: PatientService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZoneChangeDetection({ eventCoalescing: true }),
        provideHttpClient(),
        provideHttpClientTesting(),
        PatientService
      ]
    });

    service = TestBed.inject(PatientService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get list of patients', (done) => {
    const mockPatients = {
      data: [
        { id: 1, name: 'John Doe', email: 'john@test.com', loyalty_points: 100, created_at: '2024-01-01' }
      ],
      total: 1
    };

    service.getPatients().subscribe((response: any) => {
      expect(response.data.length).toBe(1);
      expect(response.data[0].name).toBe('John Doe');
      done();
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/patients`);
    expect(req.request.method).toBe('GET');
    req.flush(mockPatients);
  });

  it('should get single patient', (done) => {
    const mockPatient = { id: 1, name: 'John Doe', email: 'john@test.com', loyalty_points: 100, created_at: '2024-01-01' };

    service.getPatient(1).subscribe((patient: any) => {
      expect(patient.name).toBe('John Doe');
      done();
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/patients/1`);
    req.flush(mockPatient);
  });

  it('should create new patient', (done) => {
    const newPatient = { name: 'Jane Smith', email: 'jane@test.com' };

    service.createPatient(newPatient).subscribe((patient: any) => {
      expect(patient.name).toBe('Jane Smith');
      done();
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/patients`);
    expect(req.request.method).toBe('POST');
    req.flush({ id: 2, ...newPatient, loyalty_points: 0, created_at: '2024-01-01' });
  });

  it('should update patient', (done) => {
    const updates = { name: 'John Updated' };

    service.updatePatient(1, updates).subscribe((patient: any) => {
      expect(patient.name).toBe('John Updated');
      done();
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/patients/1`);
    expect(req.request.method).toBe('PUT');
    req.flush({ id: 1, ...updates, email: 'john@test.com', loyalty_points: 100, created_at: '2024-01-01' });
  });

  it('should delete patient', (done) => {
    service.deletePatient(1).subscribe(() => {
      expect(true).toBe(true);
      done();
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/patients/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush({});
  });

  it('should upload patient photo', (done) => {
    const file = new File(['photo'], 'test.jpg', { type: 'image/jpeg' });
    const mockResponse = { success: true, data: { photo_url: '/uploads/test.jpg' } };

    service.uploadPhoto(1, file, 'before').subscribe((response: any) => {
      expect(response.success).toBe(true);
      done();
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/patients/1/upload-photo`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body instanceof FormData).toBe(true);
    req.flush(mockResponse);
  });

  it('should add loyalty points', (done) => {
    const mockResponse = { success: true, data: { loyalty_points: 150 } };

    service.addLoyaltyPoints(1, 50).subscribe((response: any) => {
      expect(response.data.loyalty_points).toBe(150);
      done();
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/patients/1/loyalty-add`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ points: 50 });
    req.flush(mockResponse);
  });

  it('should redeem loyalty points', (done) => {
    const mockResponse = { success: true, data: { loyalty_points: 50 } };

    service.redeemLoyaltyPoints(1, 50).subscribe((response: any) => {
      expect(response.data.loyalty_points).toBe(50);
      done();
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/patients/1/loyalty-redeem`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should handle patient not found error', (done) => {
    service.getPatient(999).subscribe(
      () => fail('should have failed'),
      (error: any) => {
        expect(error.status).toBe(404);
        done();
      }
    );

    const req = httpMock.expectOne(`${environment.apiUrl}/patients/999`);
    req.flush({ message: 'Patient not found' }, { status: 404, statusText: 'Not Found' });
  });
});
