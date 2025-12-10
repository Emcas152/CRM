/**
 * V Medical Spa - Brand Constants
 * Constantes de la marca según el Manual de Identidad Corporativa
 */

export const BRAND_COLORS = {
  gold: '#F0D17E',
  black: '#000000',
  anthracite: '#2E2E2E',
  white: '#FFFFFF',
} as const;

export const BRAND_COLORS_RGB = {
  gold: { r: 240, g: 209, b: 126 },
  black: { r: 0, g: 0, b: 0 },
  anthracite: { r: 46, g: 46, b: 46 },
  white: { r: 255, g: 255, b: 255 },
} as const;

export const BRAND_COLORS_CMYK = {
  gold: { c: 0, m: 13, y: 48, k: 6 },
  black: { c: 0, m: 0, y: 0, k: 100 },
  anthracite: { c: 0, m: 0, y: 0, k: 82 },
  white: { c: 0, m: 0, y: 0, k: 0 },
} as const;

export const FONT_WEIGHTS = {
  thin: 100,
  regular: 400,
  semibold: 600,
  black: 900,
} as const;

export const BRAND_INFO = {
  name: 'V Medical Spa',
  tagline: 'by DR. VARGAS',
  fullName: 'V Medical Spa by DR. VARGAS',
  philosophy: 'Belleza basada en la ciencia, diseñada para cada paciente.',
  
  doctor: {
    name: 'Dr. German Vargas',
    title: 'Director Médico',
    experience: 'Más de 25 años de experiencia',
  },
  
  mission: 'Unir ciencia médica, estética y bienestar para ofrecer resultados reales, seguros y medibles.',
  
  values: [
    'Ciencia médica certificada',
    'Estética avanzada',
    'Bienestar integral',
    'Resultados reales y medibles',
    'Tecnología FDA certificada',
    'Procedimientos mínimamente invasivos',
    'Atención ética y personalizada',
  ],
  
  certifications: [
    'FDA Approved Technologies',
    'Certified Medical Team',
    'Advanced Medical Standards',
  ],
} as const;

export const LOGO_VARIANTS = {
  vertical: 'vertical',
  horizontal: 'horizontal',
} as const;

export const LOGO_PATHS = {
  vertical: {
    gold: '/assets/images/logo/v-medical-spa-vertical-gold.svg',
    black: '/assets/images/logo/v-medical-spa-vertical-black.svg',
    white: '/assets/images/logo/v-medical-spa-vertical-white.svg',
  },
  horizontal: {
    gold: '/assets/images/logo/v-medical-spa-horizontal-gold.svg',
    black: '/assets/images/logo/v-medical-spa-horizontal-black.svg',
    white: '/assets/images/logo/v-medical-spa-horizontal-white.svg',
  },
  icon: {
    gold: '/assets/images/logo/v-medical-spa-icon-gold.svg',
    black: '/assets/images/logo/v-medical-spa-icon-black.svg',
    white: '/assets/images/logo/v-medical-spa-icon-white.svg',
  },
} as const;

export const SPACING_UNIT = 9; // px - basado en módulo 9x del brandbook

export const SPACING = {
  '1x': SPACING_UNIT * 1,   // 9px
  '2x': SPACING_UNIT * 2,   // 18px
  '3x': SPACING_UNIT * 3,   // 27px
  '4x': SPACING_UNIT * 4,   // 36px
  '5x': SPACING_UNIT * 5,   // 45px
  '6x': SPACING_UNIT * 6,   // 54px
  '9x': SPACING_UNIT * 9,   // 81px
} as const;

// Tipos TypeScript
export type BrandColor = keyof typeof BRAND_COLORS;
export type FontWeight = keyof typeof FONT_WEIGHTS;
export type LogoVariant = keyof typeof LOGO_VARIANTS;
export type SpacingKey = keyof typeof SPACING;
