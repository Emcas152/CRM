import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface DashboardStats {
  monthly_income: number;
  monthly_income_change: number;
  new_patients_month: number;
  new_patients_change: number;
  average_ticket: number;
  average_ticket_change: number;
  return_rate: number;
  today_appointments: number;
  low_stock_products: number;
  upcoming_appointments: {
    id: number;
    patient_name: string;
    time: string;
    service: string;
  }[];
  monthly_performance: {
    month: string;
    amount: number;
  }[];
  // Optional extended KPIs for a medical spa
  utilization_rate?: number; // %
  no_show_rate?: number; // %
  cancellation_rate?: number; // %
  employee_productivity?: number; // income per practitioner
  retail_sales?: number; // monetary
  inventory_turnover?: number; // times
  avg_treatments_per_patient?: number;
  nps?: number; // Net Promoter Score
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/dashboard`;

  getStats(params?: { date_from?: string; date_to?: string }): Observable<{ data: DashboardStats }> {
    let url = `${this.apiUrl}/stats`;
    if (params && (params.date_from || params.date_to)) {
      const q = new URLSearchParams();
      if (params.date_from) q.append('date_from', params.date_from);
      if (params.date_to) q.append('date_to', params.date_to);
      url += `?${q.toString()}`;
    }
    return this.http.get<{ data: DashboardStats }>(url);
  }
}
