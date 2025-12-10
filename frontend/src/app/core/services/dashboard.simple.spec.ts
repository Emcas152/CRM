import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZoneChangeDetection } from '@angular/core';
import { DashboardService } from './dashboard';
import { environment } from '../../../environments/environment';

describe('DashboardService - Functional Tests', () => {
  let service: DashboardService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZoneChangeDetection({ eventCoalescing: true }),
        provideHttpClient(),
        provideHttpClientTesting(),
        DashboardService
      ]
    });

    service = TestBed.inject(DashboardService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get dashboard stats', (done) => {
    const mockStats = {
      data: {
        monthly_income: 50000,
        monthly_income_change: 15.5,
        new_patients_month: 25,
        new_patients_change: 10.2,
        average_ticket: 500,
        average_ticket_change: -5.3,
        return_rate: 68.5,
        today_appointments: 8,
        low_stock_products: 3,
        upcoming_appointments: [],
        monthly_performance: []
      }
    };

    service.getStats().subscribe(response => {
      expect(response.data.monthly_income).toBe(50000);
      expect(response.data.new_patients_month).toBe(25);
      done();
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/dashboard/stats`);
    expect(req.request.method).toBe('GET');
    req.flush(mockStats);
  });

  it('should get stats with date filter', (done) => {
    const mockStats = { data: { monthly_income: 30000, new_patients_month: 15, average_ticket: 450, return_rate: 70, today_appointments: 5, low_stock_products: 2, upcoming_appointments: [], monthly_performance: [], monthly_income_change: 0, new_patients_change: 0, average_ticket_change: 0 } };

    service.getStats({ date_from: '2024-01-01', date_to: '2024-01-31' }).subscribe(response => {
      expect(response.data.monthly_income).toBe(30000);
      done();
    });

    const req = httpMock.expectOne(req => 
      req.url.includes('/dashboard/stats') &&
      req.url.includes('date_from=2024-01-01')
    );
    req.flush(mockStats);
  });

  it('should include extended KPIs', (done) => {
    const mockStats = {
      data: {
        monthly_income: 50000,
        monthly_income_change: 15.5,
        new_patients_month: 25,
        new_patients_change: 10.2,
        average_ticket: 500,
        average_ticket_change: -5.3,
        return_rate: 68.5,
        today_appointments: 8,
        low_stock_products: 3,
        upcoming_appointments: [],
        monthly_performance: [],
        utilization_rate: 75.5,
        no_show_rate: 8.2,
        cancellation_rate: 5.1,
        employee_productivity: 15000,
        retail_sales: 12000,
        inventory_turnover: 4.5,
        avg_treatments_per_patient: 3.2,
        nps: 68
      }
    };

    service.getStats().subscribe(response => {
      expect(response.data.utilization_rate).toBe(75.5);
      expect(response.data.no_show_rate).toBe(8.2);
      expect(response.data.nps).toBe(68);
      done();
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/dashboard/stats`);
    req.flush(mockStats);
  });

  it('should handle API errors', (done) => {
    service.getStats().subscribe(
      () => fail('should have failed'),
      (error: any) => {
        expect(error.status).toBe(500);
        done();
      }
    );

    const req = httpMock.expectOne(`${environment.apiUrl}/dashboard/stats`);
    req.flush({ message: 'Server error' }, { status: 500, statusText: 'Internal Server Error' });
  });
});
