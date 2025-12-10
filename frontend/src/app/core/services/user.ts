import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface SysUser {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'doctor' | 'staff' | 'patient';
  created_at?: string;
  active?: number | boolean;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {
    // Forzar inclusión del API URL en el bundle de producción
    console.log('API URL:', environment.apiUrl);
  }

  getUsers(params?: any): Observable<any> {
    return this.http.get(this.apiUrl, { params });
  }

  getUser(id: number): Observable<SysUser> {
    return this.http.get<SysUser>(`${this.apiUrl}/${id}`);
  }

  createUser(data: Partial<SysUser> & { password: string }): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  updateUser(id: number, data: Partial<SysUser> & { password?: string }): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
