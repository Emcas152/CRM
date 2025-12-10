/**
 * Ejemplo de componente usando el brandbook de V Medical Spa
 */

import { Component } from '@angular/core';
import { BRAND_INFO, BRAND_COLORS, LOGO_PATHS } from '@core/constants/brand.constants';

@Component({
  selector: 'app-hero-section',
  templateUrl: './hero-section.component.html',
  styleUrls: ['./hero-section.component.scss']
})
export class HeroSectionComponent {
  // Información de la marca
  brandName = BRAND_INFO.name;
  tagline = BRAND_INFO.tagline;
  philosophy = BRAND_INFO.philosophy;
  doctorName = BRAND_INFO.doctor.name;
  experience = BRAND_INFO.doctor.experience;
  
  // Colores (si necesitas usarlos dinámicamente)
  colors = BRAND_COLORS;
  
  // Logo
  logoPath = LOGO_PATHS.vertical.gold;
  
  // Valores
  values = BRAND_INFO.values;
  
  constructor() {}
  
  onScheduleAppointment(): void {
    // Lógica para agendar cita
    console.log('Agendar cita');
  }
  
  onLearnMore(): void {
    // Lógica para más información
    console.log('Más información');
  }
}
