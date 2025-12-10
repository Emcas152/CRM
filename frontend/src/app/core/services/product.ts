import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  cost?: number;
  type: 'product' | 'service';
  stock?: number;
  low_stock_alert?: number;
  created_at: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) {}

  getProducts(params?: any): Observable<any> {
    return this.http.get(this.apiUrl, { params });
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  createProduct(data: Partial<Product>): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, data);
  }

  updateProduct(id: number, data: Partial<Product>): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, data);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  adjustStock(id: number, quantity: number, operation: 'add' | 'subtract' | 'set'): Observable<Product> {
    // Backend expects field name 'type' with values 'add'|'subtract'|'set'
    return this.http.post<Product>(`${this.apiUrl}/${id}/adjust-stock`, { quantity, type: operation });
  }

  uploadImage(id: number, file: File): Observable<any> {
    const form = new FormData();
    form.append('image', file);
    return this.http.post(`${this.apiUrl}/${id}/upload-image`, form);
  }
}
