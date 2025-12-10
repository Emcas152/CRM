import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Appointment {
  id: number;
  patient_id: number;
  staff_member_id: number | null;
  appointment_date: string;
  appointment_time: string;
  service: string;
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'pending';
  notes?: string;
  created_at?: string;
  updated_at?: string;
  patient_name?: string; // Nombre del paciente desde JOIN
  patient_email?: string; // Email del paciente desde JOIN
  patient?: {
    id: number;
    name: string;
    email: string;
    phone?: string;
  };
  staff_member?: {
    id: number;
    name: string;
    position?: string;
    specialization?: string;
  };
}

export interface AvailableSlot {
  time: string;
  available: boolean;
  formatted?: string;
}

export interface CreateAppointment {
  patient_id: number;
  staff_member_id?: number;
  appointment_date: string;
  appointment_time: string;
  service: string;
  status?: 'scheduled' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
}

export interface UpdateAppointment {
  patient_id?: number;
  staff_member_id?: number;
  appointment_date?: string;
  appointment_time?: string;
  service?: string;
  status?: 'scheduled' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/appointments`;

  getAppointments(params?: { date?: string; patient_id?: number; staff_member_id?: number; status?: string }): Observable<{ data: Appointment[] }> {
    return this.http.get<any>(this.apiUrl, { params: params as any });
  }

  getAppointment(id: number): Observable<Appointment> {
    return this.http.get<Appointment>(`${this.apiUrl}/${id}`);
  }

  createAppointment(appointment: CreateAppointment): Observable<Appointment> {
    return this.http.post<Appointment>(this.apiUrl, appointment);
  }

  updateAppointment(id: number, appointment: UpdateAppointment): Observable<Appointment> {
    return this.http.put<Appointment>(`${this.apiUrl}/${id}`, appointment);
  }

  deleteAppointment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  updateStatus(id: number, status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled'): Observable<Appointment> {
    return this.http.patch<Appointment>(`${this.apiUrl}/${id}/status`, { status });
  }

  sendEmailReminder(id: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/${id}/send-email`, {});
  }

  generateAIReminder(id: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/${id}/generate-reminder`, {});
  }

  sendWhatsAppReminder(id: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/${id}/send-whatsapp`, {});
  }

  getAvailableSlots(date: string, staffMemberId?: number): Observable<AvailableSlot[]> {
    // Generar slots de 9:00 AM a 5:00 PM cada 30 minutos
    return new Observable(observer => {
      const slots: AvailableSlot[] = [];
      const hours = [9, 10, 11, 12, 13, 14, 15, 16, 17];
      const minutes = ['00', '30'];

      hours.forEach(hour => {
        minutes.forEach(minute => {
          const time = `${hour.toString().padStart(2, '0')}:${minute}:00`;
          const formattedTime = this.formatTime(time);
          slots.push({ time, available: true, formatted: formattedTime });
        });
      });

      // Obtener citas existentes para ese día
      const params: any = { date };
      if (staffMemberId) {
        params.staff_member_id = staffMemberId;
      }

      this.getAppointments(params).subscribe({
        next: (response) => {
          // Manejar respuesta paginada de Laravel
          const appointments = response.data || [];
          const bookedTimes = appointments.map(apt => apt.appointment_time);
          
          // Marcar slots como no disponibles si ya están reservados
          const availableSlots = slots.map(slot => ({
            ...slot,
            available: !bookedTimes.includes(slot.time)
          }));

          observer.next(availableSlots);
          observer.complete();
        },
        error: (error) => {
          // Si hay error, devolver todos los slots como disponibles
          console.error('Error loading appointments:', error);
          observer.next(slots);
          observer.complete();
        }
      });
    });
  }

  private formatTime(time: string): string {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:${minutes} ${period}`;
  }
}
