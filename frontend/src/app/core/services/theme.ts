import { Injectable, signal, effect, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);
  
  // V Medical Spa usa dark mode por defecto
  isDarkMode = signal<boolean>(true);

  constructor() {
    if (this.isBrowser) {
      // Cargar preferencia guardada, por defecto dark mode
      const savedTheme = localStorage.getItem('theme');
      this.isDarkMode.set(savedTheme !== 'light'); // dark por defecto
      this.applyTheme();

      // Aplicar tema cuando cambie
      effect(() => {
        this.applyTheme();
      });
    }
  }

  toggleTheme(): void {
    this.isDarkMode.update(current => !current);
    if (this.isBrowser) {
      localStorage.setItem('theme', this.isDarkMode() ? 'dark' : 'light');
    }
  }

  private applyTheme(): void {
    if (this.isBrowser) {
      const body = document.body;
      if (this.isDarkMode()) {
        body.classList.add('dark-mode');
        body.classList.remove('light-mode');
      } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
      }
    }
  }
}
