import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Patient {
  id: number;
  name: string;
  email: string;
  phone?: string;
  birthday?: string;
  address?: string;
  nit?: string;
  qr_code?: string;
  loyalty_points: number;
  created_at: string;
  photos?: any[];
  documents?: any[];
}

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private apiUrl = `${environment.apiUrl}/patients`;

  constructor(private http: HttpClient) {}

  getPatients(params?: any): Observable<any> {
    return this.http.get(this.apiUrl, { params });
  }

  getPatient(id: number): Observable<Patient> {
    return this.http.get<Patient>(`${this.apiUrl}/${id}`);
  }

  createPatient(data: Partial<Patient>): Observable<Patient> {
    return this.http.post<Patient>(this.apiUrl, data);
  }

  updatePatient(id: number, data: Partial<Patient>): Observable<Patient> {
    return this.http.put<Patient>(`${this.apiUrl}/${id}`, data);
  }

  deletePatient(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  uploadPhoto(id: number, file: File, type: string, notes?: string): Observable<any> {
    const formData = new FormData();
    formData.append('photo', file);
    formData.append('type', type);
    if (notes) formData.append('notes', notes);
    return this.http.post(`${this.apiUrl}/${id}/upload-photo`, formData);
  }

  uploadDocument(id: number, file: File, name: string, type: string): Observable<any> {
    const formData = new FormData();
    formData.append('document', file);
    formData.append('name', name);
    formData.append('type', type);
    return this.http.post(`${this.apiUrl}/${id}/upload-document`, formData);
  }

  addLoyaltyPoints(id: number, points: number): Observable<any> {
    // Backend expects action 'loyalty-add' (single segment). Use hyphen to match router.
    return this.http.post(`${this.apiUrl}/${id}/loyalty-add`, { points });
  }

  redeemLoyaltyPoints(id: number, points: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${id}/loyalty-redeem`, { points });
  }
}
