import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../../../core/services/patient';

@Component({
  selector: 'app-patient-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './patient-form.html',
  styleUrl: './patient-form.css',
})
export class PatientForm implements OnInit {
  patientForm: FormGroup;
  isEditMode = signal(false);
  patientId = signal<number | null>(null);
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);

  constructor(
    private fb: FormBuilder,
    private patientService: PatientService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.patientForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      birthday: [''],
      nit: [''],
      address: ['']
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode.set(true);
      this.patientId.set(+id);
      this.loadPatient(+id);
    }
  }

  loadPatient(id: number): void {
    this.isLoading.set(true);
    this.patientService.getPatient(id).subscribe({
      next: (response) => {
        // Soporta respuesta directa o {success, data}
        const patient = (response && (response as any).data) ? (response as any).data : response;
        this.patientForm.patchValue({
          name: patient.name,
          email: patient.email,
          phone: patient.phone || '',
          birthday: patient.birthday || '',
          address: patient.address || ''
        });
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading patient:', error);
        this.errorMessage.set('Error al cargar el paciente');
        this.isLoading.set(false);
      }
    });
  }

  onSubmit(): void {
    if (this.patientForm.invalid) {
      this.patientForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);

    const formData = this.patientForm.value;

    if (this.isEditMode()) {
      this.patientService.updatePatient(this.patientId()!, formData).subscribe({
        next: () => {
          this.router.navigate(['/dashboard/patients', this.patientId()]);
        },
        error: (error) => {
          console.error('Error updating patient:', error);
          this.errorMessage.set('Error al actualizar el paciente');
          this.isLoading.set(false);
        }
      });
    } else {
      this.patientService.createPatient(formData).subscribe({
        next: (patient) => {
          this.router.navigate(['/dashboard/patients', patient.id]);
        },
        error: (error) => {
          console.error('Error creating patient:', error);
          this.errorMessage.set('Error al crear el paciente');
          this.isLoading.set(false);
        }
      });
    }
  }

  cancel(): void {
    if (this.isEditMode()) {
      this.router.navigate(['/dashboard/patients', this.patientId()]);
    } else {
      this.router.navigate(['/dashboard/patients']);
    }
  }
}
