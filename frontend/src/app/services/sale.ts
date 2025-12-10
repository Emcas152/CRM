import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Api } from './api';

export interface Sale {
  id: number;
  patient_id?: number;
  user_id: number;
  total: number;
  payment_method: 'cash' | 'card' | 'transfer' | 'credit';
  status: 'pending' | 'completed' | 'cancelled';
  notes?: string;
  created_at?: string;
  updated_at?: string;
  items?: SaleItem[];
  patient?: {
    id: number;
    name: string;
    email: string;
  };
  user?: {
    id: number;
    name: string;
  };
}

export interface SaleItem {
  id: number;
  sale_id: number;
  product_id: number;
  quantity: number;
  price: number;
  subtotal: number;
  product?: {
    id: number;
    name: string;
    type: string;
  };
}

export interface CreateSaleData {
  patient_id?: number;
  payment_method: 'cash' | 'card' | 'transfer' | 'credit';
  notes?: string;
  items: {
    product_id: number;
    quantity: number;
    price: number;
  }[];
}

@Injectable({
  providedIn: 'root'
})
export class Sale {
  private api = inject(Api);

  getSales(params?: { 
    start_date?: string; 
    end_date?: string; 
    patient_id?: number; 
    user_id?: number;
    status?: string;
    page?: number;
  }): Observable<{ data: Sale[]; total: number }> {
    return this.api.get('sales', params);
  }

  getSale(id: number): Observable<Sale> {
    return this.api.get(`sales/${id}`);
  }

  createSale(data: CreateSaleData): Observable<Sale> {
    return this.api.post('sales', data);
  }

  updateSaleStatus(id: number, status: 'pending' | 'completed' | 'cancelled'): Observable<Sale> {
    return this.api.put(`sales/${id}`, { status });
  }

  getSalesReport(startDate: string, endDate: string): Observable<{
    total_sales: number;
    total_amount: number;
    by_payment_method: any;
    by_product: any;
    daily_sales: any;
  }> {
    return this.api.get('sales/report', { start_date: startDate, end_date: endDate });
  }
}

