import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth';
import { PatientService, Patient } from '../../../core/services/patient';
import { QRCodeComponent } from 'angularx-qrcode';

@Component({
  selector: 'app-patient-loyalty',
  standalone: true,
  imports: [CommonModule, QRCodeComponent],
  templateUrl: './patient-loyalty.html',
  styleUrl: './patient-loyalty.css',
})
export class PatientLoyalty implements OnInit {
  private authService = inject(AuthService);
  private patientService = inject(PatientService);
  
  currentUser = this.authService.currentUser;
  patient = signal<Patient | null>(null);
  isLoading = signal(true);

  ngOnInit(): void {
    this.loadPatientProfile();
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
}
