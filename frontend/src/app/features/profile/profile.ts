import { Component, OnInit, signal, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService, User, ProfileUpdateData, ChangePasswordData } from '../../core/services/auth';
import { environment } from '../../../environments/environment';
import QRCode from 'qrcode';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent implements OnInit, AfterViewInit {
  @ViewChild('qrCanvas') qrCanvas!: ElementRef<HTMLCanvasElement>;

  user = signal<User | null>(null);
  loading = signal(false);
  saving = signal(false);
  uploading = signal(false);

  // Tabs
  activeTab = signal<'info' | 'password'>('info');

  // Formulario de información
  profileForm: ProfileUpdateData = {
    name: '',
    email: '',
    phone: '',
    position: '',
    specialization: ''
  };

  // Formulario de contraseña
  passwordForm: ChangePasswordData = {
    current_password: '',
    new_password: '',
    confirm_password: ''
  };

  // Mensajes
  successMessage = signal<string | null>(null);
  errorMessage = signal<string | null>(null);

  // Preview de foto
  photoPreview = signal<string | null>(null);
  selectedFile: File | null = null;

  constructor(public authService: AuthService) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  ngAfterViewInit(): void {
    // El código QR se generará después de que el usuario se cargue
    setTimeout(() => {
      if (this.user()) {
        this.generateQRCode();
      }
    }, 500);
  }

  loadProfile(): void {
    this.loading.set(true);
    this.authService.getProfile().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          // Normalizar: backend puede devolver { user: {...} } o el user directamente
          const userData: any = response.data.user ?? response.data;
          // Si el backend incluye staff_member crear campos útiles en userData
          if (response.data.staff_member) {
            userData.position = response.data.staff_member.position ?? userData.position;
            userData.specialization = response.data.staff_member.position ?? userData.specialization;
            userData.staff_member = response.data.staff_member;
            // Preferir phone del staff_member si existe
            if (response.data.staff_member.phone) {
              userData.phone = response.data.staff_member.phone;
            }
          }
          this.user.set(userData);
          this.populateForm(userData);
          if (userData.photo_url) {
            this.photoPreview.set(environment.apiUrl.replace('/api', '') + userData.photo_url);
          }
          // Regenerar QR code cuando se cargue el perfil
          setTimeout(() => this.generateQRCode(), 100);
        }
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading profile:', error);
        this.showError('Error al cargar el perfil');
        this.loading.set(false);
      }
    });
  }

  populateForm(user: User): void {
    this.profileForm = {
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      position: user.position || '',
      specialization: user.specialization || ''
    };
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      
      // Validar tipo
      if (!file.type.startsWith('image/')) {
        this.showError('Por favor selecciona una imagen válida');
        return;
      }
      
      // Validar tamaño (5MB)
      if (file.size > 5 * 1024 * 1024) {
        this.showError('La imagen es demasiado grande. Máximo 5MB');
        return;
      }
      
      this.selectedFile = file;
      
      // Preview
      const reader = new FileReader();
      reader.onload = (e) => {
        this.photoPreview.set(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  }

  uploadPhoto(): void {
    if (!this.selectedFile) {
      this.showError('Por favor selecciona una imagen');
      return;
    }
    
    this.uploading.set(true);
    this.authService.uploadPhoto(this.selectedFile).subscribe({
      next: (response) => {
        if (response.success) {
          this.showSuccess(response.message || 'Foto actualizada exitosamente');
          this.selectedFile = null;
          // Actualizar preview con la URL real
          const user = this.user();
          if (user?.photo_url) {
            this.photoPreview.set(environment.apiUrl.replace('/api', '') + user.photo_url);
          }
        }
        this.uploading.set(false);
      },
      error: (error) => {
        console.error('Error uploading photo:', error);
        this.showError(error.error?.message || 'Error al subir la foto');
        this.uploading.set(false);
      }
    });
  }

  updateProfile(): void {
    if (!this.validateProfileForm()) {
      return;
    }
    
    this.saving.set(true);
    this.authService.updateProfile(this.profileForm).subscribe({
      next: (response) => {
        if (response.success) {
          this.showSuccess(response.message || 'Perfil actualizado exitosamente');
          const userData = response.data.user ?? response.data;
          this.user.set(userData);
        }
        this.saving.set(false);
      },
      error: (error) => {
        console.error('Error updating profile:', error);
        this.showError(error.error?.message || 'Error al actualizar el perfil');
        this.saving.set(false);
      }
    });
  }

  changePassword(): void {
    if (!this.validatePasswordForm()) {
      return;
    }
    
    this.saving.set(true);
    this.authService.changePassword(this.passwordForm).subscribe({
      next: (response) => {
        if (response.success) {
          this.showSuccess(response.message || 'Contraseña actualizada exitosamente');
          this.resetPasswordForm();
        }
        this.saving.set(false);
      },
      error: (error) => {
        console.error('Error changing password:', error);
        this.showError(error.error?.message || 'Error al cambiar la contraseña');
        this.saving.set(false);
      }
    });
  }

  validateProfileForm(): boolean {
    if (!this.profileForm.name?.trim()) {
      this.showError('El nombre es requerido');
      return false;
    }
    
    if (!this.profileForm.email?.trim()) {
      this.showError('El email es requerido');
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.profileForm.email)) {
      this.showError('El email no es válido');
      return false;
    }
    
    return true;
  }

  validatePasswordForm(): boolean {
    if (!this.passwordForm.current_password) {
      this.showError('La contraseña actual es requerida');
      return false;
    }
    
    if (!this.passwordForm.new_password) {
      this.showError('La nueva contraseña es requerida');
      return false;
    }
    
    if (this.passwordForm.new_password.length < 6) {
      this.showError('La contraseña debe tener al menos 6 caracteres');
      return false;
    }
    
    if (this.passwordForm.new_password !== this.passwordForm.confirm_password) {
      this.showError('Las contraseñas no coinciden');
      return false;
    }
    
    return true;
  }

  resetPasswordForm(): void {
    this.passwordForm = {
      current_password: '',
      new_password: '',
      confirm_password: ''
    };
  }

  setActiveTab(tab: 'info' | 'password'): void {
    this.activeTab.set(tab);
    this.clearMessages();
  }

  showSuccess(message: string): void {
    this.successMessage.set(message);
    this.errorMessage.set(null);
    setTimeout(() => this.successMessage.set(null), 5000);
  }

  showError(message: string): void {
    this.errorMessage.set(message);
    this.successMessage.set(null);
    setTimeout(() => this.errorMessage.set(null), 5000);
  }

  clearMessages(): void {
    this.successMessage.set(null);
    this.errorMessage.set(null);
  }

  getRoleName(role: string): string {
    const roles: { [key: string]: string } = {
      'admin': 'Administrador',
      'doctor': 'Doctor',
      'staff': 'Personal',
      'patient': 'Paciente'
    };
    return roles[role] || role;
  }

  getInitials(name?: string | null): string {
    // name puede ser undefined; intentar derivar a partir del email si no hay nombre
    const value = (name && String(name).trim()) || this.user()?.email || '';
    if (!value) return '';
    const parts = value.split(/\s+/).filter(Boolean);
    let initials = '';
    if (parts.length > 0) {
      initials = parts.map(w => (w && w.charAt(0)) || '').join('');
    } else {
      initials = value.charAt(0) || '';
    }
    return initials.toUpperCase().slice(0, 2);
  }

  generateQRCode(): void {
    if (!this.qrCanvas) {
      console.log('Canvas no disponible aún');
      return;
    }

    if (!this.user()) {
      console.log('Usuario no disponible aún');
      return;
    }

    const user = this.user()!;
    const qrData = JSON.stringify({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone || '',
      position: user.position || '',
      specialization: user.specialization || ''
    });

    try {
      const canvas = this.qrCanvas.nativeElement;
      console.log('Generando QR code con datos:', qrData);

      QRCode.toCanvas(canvas, qrData, {
        width: 200,
        margin: 2,
        color: {
          dark: '#1a1a1a',
          light: '#ffffff'
        }
      }, (error) => {
        if (error) {
          console.error('Error generando QR:', error);
          this.showError('Error al generar código QR');
        } else {
          console.log('QR code generado exitosamente');
        }
      });
    } catch (error) {
      console.error('Error en generateQRCode:', error);
    }
  }

  downloadQR(): void {
    if (!this.qrCanvas) {
      return;
    }

    const canvas = this.qrCanvas.nativeElement;
    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    const user = this.user();

    link.download = `perfil-${user?.name.replace(/\s+/g, '-').toLowerCase() || 'usuario'}-qr.png`;
    link.href = url;
    link.click();

    this.showSuccess('Código QR descargado exitosamente');
  }
}
