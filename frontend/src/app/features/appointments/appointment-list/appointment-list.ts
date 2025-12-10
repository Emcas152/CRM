import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppointmentService, Appointment } from '../../../core/services/appointment';
import { PatientService, Patient } from '../../../core/services/patient';
import { AuthService, User } from '../../../core/services/auth';

@Component({
  selector: 'app-appointment-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css',
})
export class AppointmentList implements OnInit {
  appointments = signal<Appointment[]>([]);
  patients = signal<Patient[]>([]);
  staffMembers = signal<User[]>([]);
  isLoading = signal(false);
  
  // Calendario
  currentDate = new Date();
  selectedDate = signal<Date>(new Date());
  calendarDays = computed(() => this.generateCalendarDays());
  
  // Filtros
  dateFrom = signal<string>('');
  dateTo = signal<string>('');
  statusFilter = signal<string>('');
  
  // Modal nueva cita
  showModal = signal(false);
  newAppointment = {
    patient_id: 0,
    staff_member_id: 0,
    appointment_date: '',
    appointment_time: '09:00:00',
    service: '',
    notes: ''
  };

  // Modal recordatorio IA
  showAIModal = signal(false);
  aiReminderText = signal('');
  currentAppointment = signal<Appointment | null>(null);
  isGeneratingAI = signal(false);

  constructor(
    private appointmentService: AppointmentService,
    private patientService: PatientService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadAppointments();
    this.loadPatients();
    this.loadStaffMembers();
    this.loadMonthAppointments(); // Cargar citas del mes para indicadores
  }

  loadAppointments(): void {
    this.isLoading.set(true);
    
    // Construir parámetros de búsqueda
    const params: any = {};
    
    // Si hay filtros activos, usarlos en lugar de la fecha seleccionada
    if (this.dateFrom() || this.dateTo() || this.statusFilter()) {
      if (this.dateFrom()) params.date_from = this.dateFrom();
      if (this.dateTo()) params.date_to = this.dateTo();
      if (this.statusFilter()) params.status = this.statusFilter();
    } else {
      // Si no hay filtros, usar la fecha seleccionada del calendario
      params.date = this.formatDate(this.selectedDate());
    }
    
    this.appointmentService.getAppointments(params).subscribe({
      next: (response: any) => {
        const appointmentsArray = response.data?.data || response.data || response;
        this.appointments.set(Array.isArray(appointmentsArray) ? appointmentsArray : []);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  onDateFromChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.dateFrom.set(target.value);
    this.loadAppointments();
  }

  onDateToChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.dateTo.set(target.value);
    this.loadAppointments();
  }

  onStatusChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.statusFilter.set(target.value);
    this.loadAppointments();
  }

  clearFilters(): void {
    this.dateFrom.set('');
    this.dateTo.set('');
    this.statusFilter.set('');
    this.loadAppointments();
  }

  loadPatients(): void {
    this.patientService.getPatients().subscribe({
      next: (response) => {
        const patientsArray = response.data?.data || response.data || response;
        this.patients.set(Array.isArray(patientsArray) ? patientsArray : []);
      },
      error: (error) => {
        console.error('Error loading patients:', error);
        this.patients.set([]);
      }
    });
  }

  loadStaffMembers(): void {
    // Por ahora solo obtenemos el usuario actual
    const currentUser = this.authService.currentUser();
    if (currentUser) {
      this.staffMembers.set([currentUser]);
      this.newAppointment.staff_member_id = currentUser.id;
    }
  }

  generateCalendarDays(): (number | null)[] {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    
    // Obtener el día de la semana del primer día (0 = domingo, 1 = lunes, etc.)
    let firstDayOfWeek = firstDay.getDay();
    // Ajustar para que lunes sea 0 (en lugar de domingo)
    firstDayOfWeek = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;
    
    // Crear array con espacios vacíos al inicio
    const days: (number | null)[] = [];
    
    // Agregar días vacíos antes del primer día del mes
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push(null);
    }
    
    // Agregar los días del mes
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    
    return days;
  }

  getMonthName(): string {
    return this.currentDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
  }

  isToday(day: number): boolean {
    const today = new Date();
    return day === today.getDate() &&
           this.currentDate.getMonth() === today.getMonth() &&
           this.currentDate.getFullYear() === today.getFullYear();
  }

  isSelectedDay(day: number): boolean {
    const selected = this.selectedDate();
    return day === selected.getDate() &&
           this.currentDate.getMonth() === selected.getMonth() &&
           this.currentDate.getFullYear() === selected.getFullYear();
  }

  hasAppointments(day: number): boolean {
    // Verificar si este día tiene citas
    const checkDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), day);
    const dateStr = this.formatDate(checkDate);
    return this.appointments().some(apt => {
      const aptDate = apt.appointment_date.split(' ')[0]; // Obtener solo la fecha
      return aptDate === dateStr;
    });
  }

  selectDay(day: number): void {
    const newDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), day);
    this.selectedDate.set(newDate);
    this.loadAppointments();
  }

  previousMonth(): void {
    this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() - 1, 1);
    this.calendarDays();
    this.loadMonthAppointments(); // Recargar indicadores del nuevo mes
  }

  nextMonth(): void {
    this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 1);
    this.calendarDays();
    this.loadMonthAppointments(); // Recargar indicadores del nuevo mes
  }

  openNewAppointmentModal(): void {
    const selected = this.selectedDate();
    this.newAppointment = {
      patient_id: 0,
      staff_member_id: this.staffMembers()[0]?.id || 0,
      appointment_date: this.formatDate(selected), // Solo la fecha en formato YYYY-MM-DD
      appointment_time: '09:00:00',
      service: '',
      notes: ''
    };
    this.showModal.set(true);
  }

  closeModal(): void {
    this.showModal.set(false);
  }

  createAppointment(): void {
    if (!this.newAppointment.patient_id || !this.newAppointment.service) {
      alert('Por favor complete los campos requeridos');
      return;
    }

    this.appointmentService.createAppointment(this.newAppointment).subscribe({
      next: () => {
        this.loadAppointments(); // Recargar citas del día seleccionado
        this.loadMonthAppointments(); // Recargar todas las citas del mes para los indicadores
        this.closeModal();
      },
      error: (error) => {
        console.error('Error:', error);
        alert('Error al crear la cita');
      }
    });
  }

  loadMonthAppointments(): void {
    // Cargar todas las citas del mes actual para mostrar indicadores en el calendario
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    // No filtrar por fecha específica para obtener todas las citas del mes
    this.appointmentService.getAppointments({}).subscribe({
      next: (response: any) => {
        const allAppointments = response.data?.data || response.data || response;
        // Guardar todas las citas para los indicadores del calendario
        this.appointments.set(Array.isArray(allAppointments) ? allAppointments : []);
      }
    });
  }

  sendEmailReminder(appointment: Appointment): void {
    if (!appointment.patient_email && !appointment.patient?.email) {
      alert('Este paciente no tiene email registrado');
      return;
    }

    const confirmSend = confirm(`¿Enviar recordatorio por email a ${appointment.patient_name || appointment.patient?.name}?`);
    if (!confirmSend) return;

    this.appointmentService.sendEmailReminder(appointment.id).subscribe({
      next: (response) => {
        alert('✅ Recordatorio enviado exitosamente por email');
      },
      error: (error) => {
        console.error('Error sending email:', error);
        alert('❌ Error al enviar el email. Verifica la configuración SMTP.');
      }
    });
  }

  sendWhatsAppReminder(appointment: Appointment): void {
    const phone = appointment.patient?.phone;
    if (!phone) {
      alert('Este paciente no tiene número de teléfono registrado');
      return;
    }

    const patientName = appointment.patient_name || appointment.patient?.name;
    const confirmSend = confirm(`¿Enviar recordatorio por WhatsApp a ${patientName} (${phone})?`);
    if (!confirmSend) return;

    this.appointmentService.sendWhatsAppReminder(appointment.id).subscribe({
      next: (response) => {
        alert('✅ Recordatorio enviado exitosamente por WhatsApp');
      },
      error: (error) => {
        console.error('Error sending WhatsApp:', error);
        const errorMsg = error.error?.message || 'Error al enviar WhatsApp. Verifica las credenciales de Twilio en .env';
        alert('❌ ' + errorMsg);
      }
    });
  }

  generateAIReminder(appointment: Appointment): void {
    this.currentAppointment.set(appointment);
    this.aiReminderText.set('');
    this.showAIModal.set(true);
    this.isGeneratingAI.set(true);

    this.appointmentService.generateAIReminder(appointment.id).subscribe({
      next: (response) => {
        this.aiReminderText.set(response.data?.reminder || response.reminder || 'Recordatorio generado');
        this.isGeneratingAI.set(false);
      },
      error: (error) => {
        console.error('Error generating AI reminder:', error);
        this.isGeneratingAI.set(false);
        alert('❌ Error al generar recordatorio con IA. Verifica tu OPENAI_API_KEY en .env');
        this.showAIModal.set(false);
      }
    });
  }

  closeAIModal(): void {
    this.showAIModal.set(false);
    this.aiReminderText.set('');
    this.currentAppointment.set(null);
  }

  copyToClipboard(text: string): void {
    navigator.clipboard.writeText(text).then(() => {
      alert('✅ Texto copiado al portapapeles');
    }).catch(() => {
      alert('❌ Error al copiar el texto');
    });
  }

  updateStatus(appointment: Appointment, status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled'): void {
    this.appointmentService.updateStatus(appointment.id, status).subscribe({
      next: () => {
        this.loadAppointments();
      }
    });
  }

  deleteAppointment(id: number): void {
    if (!confirm('¿Estás seguro de eliminar esta cita?')) return;
    
    this.appointmentService.deleteAppointment(id).subscribe({
      next: () => {
        this.loadAppointments();
      }
    });
  }

  formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  formatDateTime(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day} 09:00:00`;
  }

  getStatusBadgeClass(status: string): string {
    const classes: Record<string, string> = {
      'scheduled': 'badge-scheduled',
      'confirmed': 'badge-confirmed',
      'completed': 'badge-completed',
      'cancelled': 'badge-cancelled'
    };
    return classes[status] || '';
  }

  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      'scheduled': 'Programada',
      'confirmed': 'Confirmada',
      'completed': 'Completada',
      'cancelled': 'Cancelada'
    };
    return labels[status] || status;
  }
}
