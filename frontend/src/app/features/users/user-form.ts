import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { UserService } from '../../core/services/user';
import { AuthService, User } from '../../core/services/auth';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm implements OnInit {
  userForm: FormGroup;
  isEditMode = signal(false);
  userId = signal<number | null>(null);
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private authService: AuthService,
  public router: Router,
    private route: ActivatedRoute
  ) {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      role: ['staff', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode.set(true);
      this.userId.set(+id);
      this.loadUser(+id);
      this.userForm.get('password')?.clearValidators();
      this.userForm.get('password')?.updateValueAndValidity();
    }
  }

  loadUser(id: number): void {
    this.isLoading.set(true);
    this.userService.getUser(id).subscribe({
      next: (user) => {
        this.userForm.patchValue({
          name: user.name,
          email: user.email,
          role: user.role
        });
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set('Error al cargar usuario');
        this.isLoading.set(false);
      }
    });
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }
    this.isLoading.set(true);
    this.errorMessage.set(null);
    const formData = this.userForm.value;
    if (this.isEditMode()) {
      this.userService.updateUser(this.userId()!, formData).subscribe({
        next: () => {
          this.router.navigate(['/dashboard/users']);
        },
        error: (error) => {
          this.errorMessage.set('Error al actualizar usuario');
          this.isLoading.set(false);
        }
      });
    } else {
      this.userService.createUser(formData).subscribe({
        next: () => {
          this.router.navigate(['/dashboard/users']);
        },
        error: (error) => {
          this.errorMessage.set('Error al crear usuario');
          this.isLoading.set(false);
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/dashboard/users']);
  }
}
