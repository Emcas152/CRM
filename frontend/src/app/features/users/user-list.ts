import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService, User } from '../../core/services/auth';
import { UserService } from '../../core/services/user';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit {
  users = signal<User[]>([]);
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);

  constructor(
    private userService: UserService,
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading.set(true);
    this.userService.getUsers().subscribe({
      next: (response) => {
        this.users.set(response.data || response);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set('Error al cargar usuarios');
        this.isLoading.set(false);
      }
    });
  }

  goToCreate(): void {
    this.router.navigate(['/dashboard/users/new']);
  }

  goToEdit(id: number): void {
    this.router.navigate(['/dashboard/users', id, 'edit']);
  }

  changePassword(id: number): void {
    const pwd = prompt('Ingrese la nueva contraseña para el usuario (mínimo 6 caracteres):');
    if (!pwd) return;
    if (pwd.length < 6) {
      alert('La contraseña debe tener al menos 6 caracteres');
      return;
    }
    this.userService.updateUser(id, { password: pwd }).subscribe({
      next: () => {
        alert('Contraseña actualizada');
      },
      error: () => {
        alert('Error al actualizar contraseña');
      }
    });
  }

  toggleActive(id: number, currentActive: number | boolean | undefined): void {
    const willBan = currentActive === 1 || currentActive === true;
    const ok = confirm(willBan ? '¿Confirma que desea banear (desactivar) a este usuario?' : '¿Confirma que desea activar a este usuario?');
    if (!ok) return;
    this.userService.updateUser(id, { active: willBan ? 0 : 1 }).subscribe({
      next: () => {
        this.loadUsers();
      },
      error: () => {
        alert('Error al actualizar estado del usuario');
      }
    });
  }
}
