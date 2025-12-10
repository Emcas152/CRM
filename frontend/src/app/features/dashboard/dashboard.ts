import { Component, computed, inject, Renderer2 } from '@angular/core';
import { getMenuForRole } from '../../core/menu';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { ThemeService } from '../../core/services/theme';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  private authService = inject(AuthService);
  private router = inject(Router);
  private renderer = inject(Renderer2);
  themeService = inject(ThemeService);

  currentUser = this.authService.currentUser;
  
  menuItems = computed(() => {
    const user = this.currentUser();
    if (!user) return [];
    return getMenuForRole(user.role);
  });

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  toggleSidebar(): void {
    const has = document.body.classList.contains('sidebar-open');
    if (has) {
      this.renderer.removeClass(document.body, 'sidebar-open');
    } else {
      this.renderer.addClass(document.body, 'sidebar-open');
    }
  }

  closeSidebar(): void {
    this.renderer.removeClass(document.body, 'sidebar-open');
  }
}
