import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { PatientService, Patient } from '../../../core/services/patient';
import { AuthService } from '../../../core/services/auth';
import { filter, Subscription } from 'rxjs';

@Component({
  selector: 'app-patient-list',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './patient-list.html',
  styleUrl: './patient-list.css',
})
export class PatientList implements OnInit, OnDestroy {
  patients = signal<Patient[]>([]);
  isLoading = signal(true);
  searchTerm = signal('');
  dateFrom = signal('');
  dateTo = signal('');
  private routerSubscription?: Subscription;

  constructor(
    private patientService: PatientService,
    private router: Router
    ,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadPatients();
    
    // Recargar pacientes cuando se navega de vuelta a esta ruta
    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        if (event.url.includes('/dashboard/patients') && !event.url.includes('/new') && !event.url.includes('/edit')) {
          this.loadPatients();
        }
      });
  }

  ngOnDestroy(): void {
    this.routerSubscription?.unsubscribe();
  }

  loadPatients(): void {
    this.isLoading.set(true);
    const params: any = {};
    if (this.searchTerm()) params.search = this.searchTerm();
    if (this.dateFrom()) params.date_from = this.dateFrom();
    if (this.dateTo()) params.date_to = this.dateTo();

    this.patientService.getPatients(params).subscribe({
      next: (response) => {
        // La respuesta tiene estructura: {success: true, data: {data: [...], total: N}}
        const patientsArray = response.data?.data || response.data || response;
        this.patients.set(Array.isArray(patientsArray) ? patientsArray : []);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading patients:', error);
        this.isLoading.set(false);
      }
    });
  }

  deletePatient(id: number): void {
    if (confirm('¿Estás seguro de eliminar este paciente?')) {
      this.patientService.deletePatient(id).subscribe({
        next: () => {
          this.loadPatients();
        },
        error: (error) => {
          console.error('Error deleting patient:', error);
          alert('Error al eliminar el paciente');
        }
      });
    }
  }
}
