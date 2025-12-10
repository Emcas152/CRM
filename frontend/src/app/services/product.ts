import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Api } from './api';

export interface Product {
  id: number;
  name: string;
  description?: string;
  type: 'product' | 'service';
  price: number;
  stock_quantity: number;
  low_stock_threshold: number;
  sku?: string;
  created_at?: string;
  updated_at?: string;
}

@Injectable({
  providedIn: 'root'
})
export class Product {
  private api = inject(Api);

  getProducts(params?: { search?: string; type?: 'product' | 'service'; page?: number }): Observable<{ data: Product[]; total: number }> {
    return this.api.get('products', params);
  }

  getProduct(id: number): Observable<Product> {
    return this.api.get(`products/${id}`);
  }

  createProduct(data: Partial<Product>): Observable<Product> {
    return this.api.post('products', data);
  }

  updateProduct(id: number, data: Partial<Product>): Observable<Product> {
    return this.api.put(`products/${id}`, data);
  }

  deleteProduct(id: number): Observable<void> {
    return this.api.delete(`products/${id}`);
  }

  adjustStock(id: number, quantity: number, type: 'add' | 'subtract', notes?: string): Observable<Product> {
    return this.api.post(`products/${id}/stock`, { quantity, type, notes });
  }

  getLowStockProducts(): Observable<Product[]> {
    return this.api.get('products', { low_stock: true });
  }
}

