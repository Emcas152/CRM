import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { PatientService, Patient } from '../../../core/services/patient';

@Component({
  selector: 'app-patient-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './patient-profile.html',
  styleUrl: './patient-profile.css',
})
export class PatientProfile implements OnInit {
  private authService = inject(AuthService);
  private patientService = inject(PatientService);
  
  currentUser = this.authService.currentUser;
  patient = signal<Patient | null>(null);
  isLoading = signal(true);
  // Edit state for patient to edit own data
  editMode = signal(false);
  editForm: Partial<Patient> = {};

  ngOnInit(): void {
    this.loadPatientProfile();
  }

  enterEdit(): void {
    const p = this.patient();
    if (!p) return;
    this.editForm = {
      name: p.name,
      email: p.email,
      phone: p.phone,
      birthday: p.birthday,
      address: p.address,
      nit: (p as any).nit ?? ''
    };
    this.editMode.set(true);
  }

  cancelEdit(): void {
    this.editMode.set(false);
    this.editForm = {};
  }

  saveEdit(): void {
    const p = this.patient();
    if (!p) return;
    this.isLoading.set(true);
    // Only allow updating allowed fields
    const payload: any = {
      name: this.editForm.name,
      phone: this.editForm.phone,
      birthday: this.editForm.birthday,
      address: this.editForm.address,
      nit: (this.editForm as any).nit
    };
    this.patientService.updatePatient(p.id, payload).subscribe({
      next: (updated: Patient) => {
        this.patient.set(updated);
        this.editMode.set(false);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error updating patient:', err);
        this.isLoading.set(false);
      }
    });
  }

  loadPatientProfile(): void {
    const user = this.currentUser();
    if (!user || user.role !== 'patient') {
      return;
    }

    // Buscar el paciente por el email del usuario
    this.patientService.getPatients().subscribe({
      next: (response: any) => {
        // Normalizar respuesta: backend devuelve { data: [...], total } o directamente [...]
        const patients = response?.data?.data ?? response?.data ?? response;
        if (!Array.isArray(patients)) {
          console.warn('Expected patients array but got:', patients);
          this.isLoading.set(false);
          return;
        }
        const patient = patients.find((p: Patient) => p.email === user.email);
        if (patient) {
          // Cargar detalles completos del paciente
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

  calculateAge(birthday: string | null): number {
    if (!birthday) return 0;
    const today = new Date();
    const birthDate = new Date(birthday);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }

  formatDate(date: string | null): string {
    if (!date) return 'No especificado';
    return new Date(date).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  // Safe initial getter for avatar: falls back to email or '?' if no name/email
  getInitial(): string {
    const p = this.patient();
    if (!p) return '?';
    const src = p.name || p.email || '';
    return src && src.length > 0 ? src.charAt(0).toUpperCase() : '?';
  }
}
