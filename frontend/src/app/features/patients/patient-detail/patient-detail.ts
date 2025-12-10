import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PatientService, Patient } from '../../../core/services/patient';

@Component({
  selector: 'app-patient-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './patient-detail.html',
  styleUrl: './patient-detail.css',
})
export class PatientDetail implements OnInit {
  patient = signal<Patient | null>(null);
  isLoading = signal(true);
  selectedFile = signal<File | null>(null);
  photoType = signal<string>('before');
  uploadingPhoto = signal(false);

  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadPatient(+id);
    }
  }

  loadPatient(id: number): void {
    this.isLoading.set(true);
    this.patientService.getPatient(id).subscribe({
      next: (patient) => {
        this.patient.set(patient);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading patient:', error);
        this.isLoading.set(false);
      }
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile.set(input.files[0]);
    }
  }

  uploadPhoto(): void {
    const patient = this.patient();
    const file = this.selectedFile();
    
    if (!patient || !file) return;

    this.uploadingPhoto.set(true);
    this.patientService.uploadPhoto(patient.id, file, this.photoType(), '').subscribe({
      next: () => {
        this.uploadingPhoto.set(false);
        this.selectedFile.set(null);
        this.loadPatient(patient.id);
        alert('Foto subida exitosamente');
      },
      error: (error) => {
        console.error('Error uploading photo:', error);
        this.uploadingPhoto.set(false);
        alert('Error al subir la foto');
      }
    });
  }

  addPoints(): void {
    const patient = this.patient();
    if (!patient) return;

    const points = prompt('¿Cuántos puntos deseas agregar?');
    if (points && !isNaN(+points)) {
      this.patientService.addLoyaltyPoints(patient.id, +points).subscribe({
        next: () => {
          this.loadPatient(patient.id);
          alert(`${points} puntos agregados exitosamente`);
        },
        error: (error) => {
          console.error('Error adding points:', error);
          alert('Error al agregar puntos');
        }
      });
    }
  }

  redeemPoints(): void {
    const patient = this.patient();
    if (!patient) return;

    const points = prompt(`Puntos disponibles: ${patient.loyalty_points}\n¿Cuántos puntos deseas canjear?`);
    if (points && !isNaN(+points)) {
      if (+points > patient.loyalty_points) {
        alert('No hay suficientes puntos disponibles');
        return;
      }
      this.patientService.redeemLoyaltyPoints(patient.id, +points).subscribe({
        next: () => {
          this.loadPatient(patient.id);
          alert(`${points} puntos canjeados exitosamente`);
        },
        error: (error) => {
          console.error('Error redeeming points:', error);
          alert('Error al canjear puntos');
        }
      });
    }
  }
}
