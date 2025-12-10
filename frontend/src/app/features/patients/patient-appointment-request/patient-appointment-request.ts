import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { PatientService, Patient } from '../../../core/services/patient';
import { AppointmentService, AvailableSlot } from '../../../core/services/appointment';

@Component({
  selector: 'app-patient-appointment-request',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patient-appointment-request.html',
  styleUrl: './patient-appointment-request.css',
})
export class PatientAppointmentRequest implements OnInit {
  private authService = inject(AuthService);
  private patientService = inject(PatientService);
  private appointmentService = inject(AppointmentService);
  private router = inject(Router);

  currentUser = this.authService.currentUser;
  patient = signal<Patient | null>(null);
  isLoading = signal(true);
  isSubmitting = signal(false);
  availableSlots = signal<AvailableSlot[]>([]);
  loadingSlots = signal(false);

  // Formulario
  selectedDate = signal('');
  selectedTime = signal('');
  selectedService = signal('');
  notes = signal('');
  errorMessage = signal('');
  successMessage = signal('');

  // Lista de servicios disponibles
  services = [
    { value: 'Consulta General', label: '🩺 Consulta General' },
    { value: 'Botox', label: '💉 Botox' },
    { value: 'Ácido Hialurónico', label: '💧 Ácido Hialurónico' },
    { value: 'Limpieza Facial', label: '✨ Limpieza Facial' },
    { value: 'HydraFacial', label: '💆 HydraFacial' },
    { value: 'Peeling Químico', label: '🧪 Peeling Químico' },
    { value: 'Depilación Láser', label: '⚡ Depilación Láser' },
    { value: 'Masaje Relajante', label: '💆‍♀️ Masaje Relajante' },
    { value: 'Tratamiento Corporal', label: '🧘 Tratamiento Corporal' },
  ];

  ngOnInit(): void {
    this.loadPatientProfile();
    this.setMinDate();
  }

  loadPatientProfile(): void {
    const user = this.currentUser();
    if (!user || user.role !== 'patient') {
      this.router.navigate(['/dashboard']);
      return;
    }

    this.patientService.getPatients().subscribe({
      next: (response: any) => {
        const patients = response?.data?.data ?? response?.data ?? response;
        if (!Array.isArray(patients)) {
          console.warn('Expected patients array but got:', patients);
          this.isLoading.set(false);
          return;
        }
        const patient = patients.find((p: Patient) => p.email === user.email);
        if (patient) {
          this.patientService.getPatient(patient.id).subscribe({
            next: (fullPatient: Patient) => {
              this.patient.set(fullPatient);
              this.isLoading.set(false);
            },
            error: (error: any) => {
              console.error('Error al cargar detalles del paciente:', error);
              this.isLoading.set(false);
            }
          });
        } else {
          this.isLoading.set(false);
        }
      },
      error: (error: any) => {
        console.error('Error al buscar paciente:', error);
        this.isLoading.set(false);
      }
    });
  }

  setMinDate(): void {
    const today = new Date();
    const year = today.getFullYear();
    const month = (today.getMonth() + 1).toString().padStart(2, '0');
    const day = today.getDate().toString().padStart(2, '0');
    this.selectedDate.set(`${year}-${month}-${day}`);
  }

  onDateChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.selectedDate.set(input.value);
    this.selectedTime.set(''); // Reset selected time
    this.loadAvailableSlots();
  }

  loadAvailableSlots(): void {
    const date = this.selectedDate();
    if (!date) return;

    this.loadingSlots.set(true);
    this.appointmentService.getAvailableSlots(date).subscribe({
      next: (slots) => {
        this.availableSlots.set(slots);
        this.loadingSlots.set(false);
      },
      error: (error) => {
        console.error('Error loading slots:', error);
        this.loadingSlots.set(false);
      }
    });
  }

  onTimeSelect(time: string): void {
    this.selectedTime.set(time);
  }

  onServiceChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.selectedService.set(select.value);
  }

  onNotesChange(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;
    this.notes.set(textarea.value);
  }

  canSubmit(): boolean {
    return !!(
      this.selectedDate() &&
      this.selectedTime() &&
      this.selectedService() &&
      !this.isSubmitting()
    );
  }

  submitRequest(): void {
    if (!this.canSubmit()) return;

    const patient = this.patient();
    if (!patient) {
      this.errorMessage.set('No se pudo identificar el paciente');
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    const appointmentData = {
      patient_id: patient.id,
      appointment_date: this.selectedDate(),
      appointment_time: this.selectedTime(),
      service: this.selectedService(),
      notes: this.notes() || undefined,
      status: 'scheduled' as const
    };

    this.appointmentService.createAppointment(appointmentData).subscribe({
      next: (response) => {
        this.successMessage.set('¡Cita solicitada exitosamente! Te contactaremos para confirmar.');
        this.isSubmitting.set(false);
        
        // Resetear formulario después de 2 segundos
        setTimeout(() => {
          this.resetForm();
        }, 2000);
      },
      error: (error) => {
        console.error('Error creating appointment:', error);
        this.errorMessage.set(
          error.error?.message || 
          'Error al solicitar la cita. Por favor, intenta nuevamente.'
        );
        this.isSubmitting.set(false);
      }
    });
  }

  resetForm(): void {
    this.setMinDate();
    this.selectedTime.set('');
    this.selectedService.set('');
    this.notes.set('');
    this.availableSlots.set([]);
    this.successMessage.set('');
    this.errorMessage.set('');
  }

  getMinDate(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = (today.getMonth() + 1).toString().padStart(2, '0');
    const day = today.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  getSelectedTimeFormatted(): string {
    const slot = this.availableSlots().find(s => s.time === this.selectedTime());
    return slot?.formatted || '';
  }
}
