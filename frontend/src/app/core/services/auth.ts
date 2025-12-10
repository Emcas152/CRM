import { Injectable, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { HttpParams, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'superadmin' | 'admin' | 'doctor' | 'staff' | 'patient';
  phone?: string;
  position?: string;
  specialization?: string;
  photo_url?: string;
  staff_id?: number;
  active?: number | boolean;
}

export interface LoginResponse {
  user: User;
  token: string;
  patient?: any;
}

export interface ProfileUpdateData {
  name?: string;
  email?: string;
  phone?: string;
  position?: string;
  specialization?: string;
  photo_url?: string;
}

export interface ChangePasswordData {
  current_password: string;
  new_password: string;
  confirm_password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'crm_token';
  private readonly USER_KEY = 'crm_user';
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);
  
  currentUser = signal<User | null>(null);

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.loadUserFromStorage();
  }

  login(email: string, password: string): Observable<LoginResponse> {
    // Usa JSON para compatibilidad universal y depuración
    const payload = { email, password };
    return this.http.post<LoginResponse>(`${environment.apiUrl}/login`, payload)
      .pipe(
        tap(response => {
          this.setSession(response);
        })
      );
  }

  registerPatient(data: any): Observable<LoginResponse> {
    // Detect backend-php-puro (usa /register en vez de /register-patient)
    const isPhpPuro = environment.apiUrl.includes('backend-php-puro') || environment.apiUrl.includes('localhost/crm/backend/public');
    const endpoint = isPhpPuro ? '/register' : '/register-patient';
    return this.http.post<LoginResponse>(`${environment.apiUrl}${endpoint}`, data)
      .pipe(
        tap(response => {
          this.setSession(response);
        })
      );
  }

  logout(): void {
    const token = this.getToken();
    if (token) {
      this.http.post(`${environment.apiUrl}/logout`, {}).subscribe();
    }
    this.clearSession();
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  getToken(): string | null {
    if (!this.isBrowser) return null;
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getUser(): User | null {
    return this.currentUser();
  }

  isRole(role: string): boolean {
    const user = this.currentUser();
    return user?.role === role;
  }

  getProfile(): Observable<{ success: boolean; data: any }> {
    return this.http.get<{ success: boolean; data: any }>(`${environment.apiUrl}/profile`)
      .pipe(
        tap(response => {
          if (response.success && response.data) {
            // Backend may return user directly or as { user: {...} }
            const user = response.data.user ?? response.data;
            this.currentUser.set(user);
            if (this.isBrowser) {
              localStorage.setItem(this.USER_KEY, JSON.stringify(user));
            }
          }
        })
      );
  }

  updateProfile(data: ProfileUpdateData): Observable<{ success: boolean; data: any; message: string }> {
    return this.http.put<{ success: boolean; data: any; message: string }>(`${environment.apiUrl}/profile`, data)
      .pipe(
        tap(response => {
          if (response.success && response.data) {
            const user = response.data.user ?? response.data;
            this.currentUser.set(user);
            if (this.isBrowser) {
              localStorage.setItem(this.USER_KEY, JSON.stringify(user));
            }
          }
        })
      );
  }

  changePassword(data: ChangePasswordData): Observable<{ success: boolean; message: string }> {
    return this.http.post<{ success: boolean; message: string }>(`${environment.apiUrl}/profile/change-password`, data);
  }

  uploadPhoto(file: File): Observable<{ success: boolean; data: { photo_url: string; filename: string }; message: string }> {
    const formData = new FormData();
    formData.append('photo', file);
    return this.http.post<{ success: boolean; data: { photo_url: string; filename: string }; message: string }>(
      `${environment.apiUrl}/profile/upload-photo`,
      formData
    ).pipe(
      tap(response => {
        if (response.success && response.data.photo_url) {
          const user = this.currentUser();
          if (user) {
            user.photo_url = response.data.photo_url;
            this.currentUser.set({ ...user });
            if (this.isBrowser) {
              localStorage.setItem(this.USER_KEY, JSON.stringify(user));
            }
          }
        }
      })
    );
  }

  private setSession(response: LoginResponse): void {
    if (!this.isBrowser) return;
    localStorage.setItem(this.TOKEN_KEY, response.token);
    localStorage.setItem(this.USER_KEY, JSON.stringify(response.user));
    this.currentUser.set(response.user);
  }

  private clearSession(): void {
    if (!this.isBrowser) return;
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.currentUser.set(null);
  }

  private loadUserFromStorage(): void {
    if (!this.isBrowser) return;
    const userJson = localStorage.getItem(this.USER_KEY);
    if (userJson) {
      try {
        const user = JSON.parse(userJson);
        this.currentUser.set(user);
      } catch (e) {
        this.clearSession();
      }
    }
  }
}
