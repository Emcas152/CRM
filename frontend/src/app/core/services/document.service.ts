import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface DocumentItem {
  id: number;
  patient_id: number;
  title?: string;
  filename: string;
  original_filename?: string;
  mime?: string;
  size?: number;
  signed?: number;
  created_at?: string;
  url?: string;
}

@Injectable({ providedIn: 'root' })
export class DocumentService {
  private base = environment.apiUrl;

  constructor(private http: HttpClient) {}

  list(patientId: number): Observable<{ success: boolean; data: DocumentItem[]; total: number }> {
    return this.http.get<{ success: boolean; data: DocumentItem[]; total: number }>(`${this.base}/documents?patient_id=${patientId}`);
  }

  upload(formData: FormData) {
    return this.http.post<{ success: boolean; data: DocumentItem; message: string }>(`${this.base}/documents`, formData);
  }

  downloadUrl(documentId: number) {
    return `${this.base}/documents/${documentId}/download`;
  }

  viewUrl(documentId: number) {
    return `${this.base}/documents/${documentId}/view`;
  }

  // Opens the viewer in a new tab (simple integration)
  openViewer(documentId: number, newTab = true) {
    const url = this.viewUrl(documentId);
    if (newTab) {
      window.open(url, '_blank');
    } else {
      // Open in a centered popup
      const w = 1000, h = 800;
      const left = (screen.width/2)-(w/2);
      const top = (screen.height/2)-(h/2);
      window.open(url, 'docviewer', `toolbar=0,location=0,menubar=0,width=${w},height=${h},top=${top},left=${left}`);
    }
  }
}
