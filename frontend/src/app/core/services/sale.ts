import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface SaleItem {
  product_id: number;
  quantity: number;
  price: number;
}

export interface Sale {
  id: number;
  user_id: number;
  patient_id?: number;
  total: number;
  payment_method: string;
  notes?: string;
  created_at: string;
  items?: any[];
  user?: any;
  patient?: any;
}

export interface CreateSaleData {
  patient_id?: number;
  payment_method: string;
  notes?: string;
  items: SaleItem[];
}

@Injectable({
  providedIn: 'root'
})
export class SaleService {
  private apiUrl = `${environment.apiUrl}/sales`;

  constructor(private http: HttpClient) {}

  getSales(params?: any): Observable<any> {
    return this.http.get(this.apiUrl, { params });
  }

  getSale(id: number): Observable<Sale> {
    return this.http.get<Sale>(`${this.apiUrl}/${id}`);
  }

  createSale(data: CreateSaleData): Observable<Sale> {
    return this.http.post<Sale>(this.apiUrl, data);
  }

  getStatistics(startDate?: string, endDate?: string): Observable<any> {
    const params: any = {};
    if (startDate) params.start_date = startDate;
    if (endDate) params.end_date = endDate;
    return this.http.get(`${this.apiUrl}/statistics`, { params });
  }
}
