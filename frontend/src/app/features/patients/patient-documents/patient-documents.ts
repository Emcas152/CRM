import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth';
import { PatientService, Patient } from '../../../core/services/patient';

@Component({
  selector: 'app-patient-documents',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patient-documents.html',
  styleUrl: './patient-documents.css',
})
export class PatientDocuments implements OnInit {
  private authService = inject(AuthService);
  private patientService = inject(PatientService);
  
  currentUser = this.authService.currentUser;
  patient = signal<Patient | null>(null);
  isLoading = signal(true);
  uploadInProgress = signal(false);
  selectedFile: File | null = null;
  selectedType: string = 'before';

  ngOnInit(): void {
    this.loadPatientProfile();
  }

  onFileSelected(ev: Event) {
    const input = ev.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    } else {
      this.selectedFile = null;
    }
  }

  uploadPhoto() {
    if (!this.patient() || !this.selectedFile) return;
    this.uploadInProgress.set(true);
    const id = this.patient()!.id;
    this.patientService.uploadPhoto(id, this.selectedFile, this.selectedType).subscribe({
      next: (res: any) => {
        // refresh patient
        this.patientService.getPatient(id).subscribe({ next: (p) => { this.patient.set(p); this.uploadInProgress.set(false); this.selectedFile = null; }, error: () => this.uploadInProgress.set(false) });
      },
      error: (err: any) => {
        console.error('Error subiendo foto:', err);
        this.uploadInProgress.set(false);
      }
    });
  }

  loadPatientProfile(): void {
    const user = this.currentUser();
    if (!user || user.role !== 'patient') {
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

  formatDate(date: string | null): string {
    if (!date) return 'No especificado';
    return new Date(date).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
