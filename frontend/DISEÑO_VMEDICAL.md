# 🎨 Diseño V Medical Spa - Frontend Angular

Este proyecto ha sido configurado con el diseño premium de **V Medical Spa** basado en su Manual de Identidad Corporativa.

## ✨ Configuración Completada

### 1. Sistema de Estilos SCSS

Se ha implementado un sistema completo de estilos basado en el brandbook de V Medical Spa:

#### Archivos de Estilos

```
frontend/src/styles/
├── _colors.scss        # Paleta de colores corporativos
├── _typography.scss    # Tipografía Montserrat
├── _variables.scss     # Variables y sistema de espaciado 9x
├── _theme.scss         # Tema y componentes base
├── _responsive.scss    # Sistema de grid y utilidades responsive
└── styles.scss         # Archivo principal
```

#### Constantes TypeScript

```
frontend/src/app/core/constants/
└── brand.constants.ts  # Constantes de marca (colores, espaciado, logos)
```

### 2. Paleta de Colores

- **Dorado Primario**: `#F0D17E` - Color central de la marca
- **Negro Profundo**: `#000000` - Fondo principal y sofisticación
- **Gris Antracita**: `#2E2E2E` - Fondos secundarios y elegancia
- **Blanco**: `#FFFFFF` - Texto y contraste

### 3. Tipografía

**Montserrat** (Google Fonts) - Cargada automáticamente

- **Thin**: 100
- **Regular**: 400
- **Semibold**: 600
- **Black**: 900 (títulos principales)

### 4. Sistema de Espaciado

Basado en módulo **9x** (9px):

```scss
$spacing-1x: 9px
$spacing-2x: 18px
$spacing-3x: 27px
$spacing-4x: 36px
$spacing-5x: 45px
$spacing-6x: 54px
$spacing-9x: 81px
```

### 5. Sistema Responsive

#### Breakpoints

```scss
xs: 0px
sm: 576px
md: 768px
lg: 992px
xl: 1200px
xxl: 1400px
```

#### Grid System

```html
<!-- Container responsive -->
<div class="container">
  <div class="row">
    <div class="col-12 col-md-6 col-lg-4">
      Contenido
    </div>
  </div>
</div>
```

#### Clases Utilitarias

```html
<!-- Display -->
<div class="d-none d-md-block"></div>

<!-- Text alignment -->
<p class="text-center text-md-left"></p>

<!-- Spacing -->
<div class="m-4x p-3x"></div>
<div class="mb-2x mt-4x"></div>

<!-- Flex -->
<div class="d-flex justify-content-center align-items-center"></div>
```

## 🎯 Componentes Estilizados

### Login

El componente de login ha sido completamente rediseñado con:

- ✅ Fondo degradado negro/antracita
- ✅ Tarjeta glassmorphism con borde dorado
- ✅ Inputs estilizados con tema oscuro
- ✅ Botón primario dorado con hover effects
- ✅ Animaciones de entrada (fadeInUp)
- ✅ Totalmente responsive (móvil, tablet, desktop)

**Archivo**: [login.scss](src/app/features/auth/login/login.scss)

## 📚 Uso en Componentes

### En archivos SCSS de componentes

```scss
@import '../../../../styles/variables';

.mi-componente {
  background-color: $color-gold;
  padding: $spacing-4x;
  border-radius: $border-radius-md;

  h1 {
    font-weight: $font-weight-black;
    color: $color-white;
  }
}

// Usar mixins responsive
@include respond-to('md') {
  .mi-componente {
    padding: $spacing-6x;
  }
}
```

### En archivos TypeScript

```typescript
import { BRAND_COLORS, BRAND_INFO } from '@app/core/constants/brand.constants';

export class MiComponente {
  brandName = BRAND_INFO.name; // "V Medical Spa"
  goldColor = BRAND_COLORS.gold; // "#F0D17E"
}
```

### En templates HTML

```html
<!-- Usando clases del tema -->
<button class="btn-v-primary">Agendar Cita</button>
<button class="btn-v-secondary">Más Información</button>

<!-- Cards -->
<div class="v-card v-card-gold">
  <h2 class="v-section-header">Nuestros Servicios</h2>
  <p>Contenido...</p>
</div>

<!-- Inputs -->
<input type="text" class="v-input" placeholder="Nombre">

<!-- Utilidades -->
<p class="text-gold">Texto dorado</p>
<div class="bg-anthracite p-4x">Contenedor con padding</div>
```

## 🎨 Clases de Componentes Disponibles

### Botones

```html
<button class="btn-v-primary">Botón Primario</button>
<button class="btn-v-secondary">Botón Secundario</button>
<button class="btn-v-outline-white">Botón Outline</button>
```

### Cards

```html
<div class="v-card">Tarjeta básica</div>
<div class="v-card v-card-gold">Tarjeta con borde dorado</div>
```

### Inputs

```html
<input type="text" class="v-input" placeholder="Email">
```

### Headers de Sección

```html
<h2 class="v-section-header">Nuestros Servicios</h2>
<!-- Incluye línea dorada inferior automáticamente -->
```

### Dividers

```html
<div class="v-divider"></div>
<div class="v-divider-vertical"></div>
```

### Links

```html
<a href="#" class="v-link">Enlace dorado</a>
```

### Badges

```html
<span class="v-badge">Nuevo</span>
```

## 🚀 Desarrollo

### Iniciar servidor de desarrollo

```bash
cd frontend
npm install
npm start
```

### Compilar para producción

```bash
npm run build
```

El proyecto se compilará en `dist/frontend/`

## 📐 Mejores Prácticas

1. **Usar variables SCSS** en lugar de valores hardcodeados
2. **Mantener el sistema de espaciado** de 9x para consistencia
3. **Preferir las clases del tema** antes de crear estilos custom
4. **Importar solo lo necesario** en cada componente
5. **Usar mixins responsive** para media queries

## 🎯 Próximos Pasos Sugeridos

### Para implementar en otros componentes:

1. **Dashboard**: Aplicar cards doradas y gráficos con colores de marca
2. **Pacientes**: Tablas con tema oscuro y botones dorados
3. **Productos**: Grid responsive con cards premium
4. **POS (Ventas)**: Interfaz táctil con botones grandes y accesibles

### Ejemplo de conversión de componente:

```scss
// Antes (sin tema)
.my-component {
  background: white;
  padding: 20px;
}

// Después (con tema V Medical)
@import '../../../../styles/variables';

.my-component {
  background: $color-anthracite;
  padding: $spacing-4x;
  border: 1px solid rgba($color-gold, 0.2);
  border-radius: $border-radius-lg;

  @include respond-to('md') {
    padding: $spacing-6x;
  }
}
```

## 🌐 Compatibilidad

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Design

Todos los componentes están optimizados para:

- 📱 **Móvil**: 320px - 575px
- 📲 **Tablet**: 576px - 991px
- 💻 **Desktop**: 992px - 1199px
- 🖥️ **Large Desktop**: 1200px+

## 🔧 Troubleshooting

### Error de compilación SCSS

Si encuentras errores de `@extend` o `lighten()`:
- Los archivos ya están corregidos para evitar estos errores
- Se usan colores calculados manualmente en lugar de funciones deprecated

### Fuentes no se cargan

La fuente Montserrat se carga desde Google Fonts en `_typography.scss`. Verifica tu conexión a internet.

## 📞 Referencias

- **Manual de Identidad Corporativa**: V Medical Spa by DR. VARGAS
- **Filosofía**: "Belleza basada en la ciencia, diseñada para cada paciente"
- **Valores**: Ciencia médica certificada, Tecnología FDA aprobada, Procedimientos mínimamente invasivos

---

**Configurado con ❤️ usando el brandbook de V Medical Spa**
