import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Api } from './api';

export interface Patient {
  id: number;
  name: string;
  email: string;
  phone: string;
  date_of_birth: string;
  medical_history?: string;
  qr_code?: string;
  loyalty_points: number;
  created_at?: string;
  updated_at?: string;
  photos?: PatientPhoto[];
  documents?: PatientDocument[];
}

export interface PatientPhoto {
  id: number;
  patient_id: number;
  photo_type: 'before' | 'after';
  file_path: string;
  description?: string;
  taken_at: string;
  url?: string;
}

export interface PatientDocument {
  id: number;
  patient_id: number;
  document_type: string;
  file_path: string;
  description?: string;
  signed: boolean;
  signature?: string;
  signed_at?: string;
  url?: string;
}

@Injectable({
  providedIn: 'root'
})
export class Patient {
  private api = inject(Api);

  getPatients(params?: { search?: string; page?: number }): Observable<{ data: Patient[]; total: number }> {
    return this.api.get('patients', params);
  }

  getPatient(id: number): Observable<Patient> {
    return this.api.get(`patients/${id}`);
  }

  createPatient(data: Partial<Patient>): Observable<Patient> {
    return this.api.post('patients', data);
  }

  updatePatient(id: number, data: Partial<Patient>): Observable<Patient> {
    return this.api.put(`patients/${id}`, data);
  }

  deletePatient(id: number): Observable<void> {
    return this.api.delete(`patients/${id}`);
  }

  uploadPhoto(patientId: number, file: File, photoType: 'before' | 'after', description?: string): Observable<PatientPhoto> {
    const formData = new FormData();
    formData.append('photo', file);
    formData.append('photo_type', photoType);
    if (description) {
      formData.append('description', description);
    }
    return this.api.upload(`patients/${patientId}/photos`, formData);
  }

  uploadDocument(patientId: number, file: File, documentType: string, description?: string): Observable<PatientDocument> {
    const formData = new FormData();
    formData.append('document', file);
    formData.append('document_type', documentType);
    if (description) {
      formData.append('description', description);
    }
    return this.api.upload(`patients/${patientId}/documents`, formData);
  }

  signDocument(patientId: number, documentId: number, signature: string): Observable<PatientDocument> {
    return this.api.post(`patients/${patientId}/documents/${documentId}/sign`, { signature });
  }

  addLoyaltyPoints(patientId: number, points: number, description: string): Observable<Patient> {
    return this.api.post(`patients/${patientId}/loyalty/add`, { points, description });
  }

  redeemLoyaltyPoints(patientId: number, points: number, description: string): Observable<Patient> {
    return this.api.post(`patients/${patientId}/loyalty/redeem`, { points, description });
  }
}

