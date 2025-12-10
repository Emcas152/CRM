import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZoneChangeDetection } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth';
import { environment } from '../../../environments/environment';

describe('AuthService - Functional Tests', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  let router: jasmine.SpyObj<Router>;

  beforeEach(() => {
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      providers: [
        provideZoneChangeDetection({ eventCoalescing: true }),
        provideHttpClient(),
        provideHttpClientTesting(),
        AuthService,
        { provide: Router, useValue: routerSpy }
      ]
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    localStorage.clear();
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login successfully', (done) => {
    const mockResponse = {
      user: { id: 1, name: 'Test User', email: 'test@test.com', role: 'admin' },
      token: 'test-token-123'
    };

    service.login('test@test.com', 'password').subscribe(response => {
      expect(response.token).toBe('test-token-123');
      expect(service.currentUser()?.name).toBe('Test User');
      done();
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/login`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should handle login error', (done) => {
    service.login('wrong@test.com', 'wrongpass').subscribe(
      () => fail('should have failed'),
      error => {
        expect(error.status).toBe(401);
        done();
      }
    );

    const req = httpMock.expectOne(`${environment.apiUrl}/login`);
    req.flush({ message: 'Invalid credentials' }, { status: 401, statusText: 'Unauthorized' });
  });

  it('should check if user is authenticated', () => {
    expect(service.isAuthenticated()).toBe(false);
    
    localStorage.setItem('crm_token', 'test-token');
    expect(service.isAuthenticated()).toBe(true);
  });

  it('should logout and clear session', () => {
    localStorage.setItem('crm_token', 'test-token');
    service.currentUser.set({ id: 1, name: 'Test', email: 'test@test.com', role: 'admin' });

    service.logout();

    const req = httpMock.expectOne(`${environment.apiUrl}/logout`);
    req.flush({});

    expect(localStorage.getItem('crm_token')).toBeNull();
    expect(service.currentUser()).toBeNull();
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('should get token from localStorage', () => {
    expect(service.getToken()).toBeNull();
    
    localStorage.setItem('crm_token', 'my-token');
    expect(service.getToken()).toBe('my-token');
  });

  it('should check user role', () => {
    expect(service.isRole('admin')).toBe(false);
    
    service.currentUser.set({ id: 1, name: 'Admin', email: 'admin@test.com', role: 'admin' });
    expect(service.isRole('admin')).toBe(true);
    expect(service.isRole('patient')).toBe(false);
  });

  it('should register new patient', (done) => {
    const mockResponse = {
      user: { id: 2, name: 'New Patient', email: 'patient@test.com', role: 'patient' },
      token: 'new-token'
    };

    service.registerPatient({
      name: 'New Patient',
      email: 'patient@test.com',
      password: 'password123'
    }).subscribe(response => {
      expect(response.user.role).toBe('patient');
      done();
    });

    const req = httpMock.expectOne(req => req.url.includes('/register'));
    req.flush(mockResponse);
  });

  it('should get user profile', (done) => {
    const mockProfile = {
      success: true,
      data: {
        user: { id: 1, name: 'Test User', email: 'test@test.com', role: 'admin' }
      }
    };

    service.getProfile().subscribe(response => {
      expect(response.success).toBe(true);
      expect(service.currentUser()?.name).toBe('Test User');
      done();
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/profile`);
    req.flush(mockProfile);
  });

  it('should update profile', (done) => {
    const mockResponse = {
      success: true,
      data: { user: { id: 1, name: 'Updated Name', email: 'test@test.com', role: 'admin' } },
      message: 'Profile updated'
    };

    service.updateProfile({ name: 'Updated Name' }).subscribe(response => {
      expect(response.success).toBe(true);
      expect(service.currentUser()?.name).toBe('Updated Name');
      done();
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/profile`);
    expect(req.request.method).toBe('PUT');
    req.flush(mockResponse);
  });

  it('should change password', (done) => {
    const mockResponse = { success: true, message: 'Password changed' };

    service.changePassword({
      current_password: 'oldpass',
      new_password: 'newpass',
      confirm_password: 'newpass'
    }).subscribe(response => {
      expect(response.success).toBe(true);
      done();
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/profile/change-password`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });
});
