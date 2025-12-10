# 🎨 Sistema de Temas Dark/Light Mode

El proyecto CRM incluye un sistema completo de temas que permite alternar entre **Dark Mode** (V Medical Spa) y **Light Mode**.

## ✨ Características

- ✅ **Dark Mode por defecto** (diseño premium V Medical Spa)
- ✅ **Light Mode** opcional para mayor accesibilidad
- ✅ **Toggle fácil** con botón en el dashboard (☀️/🌙)
- ✅ **Persistencia** en localStorage
- ✅ **Transiciones suaves** entre temas
- ✅ **Variables CSS** para fácil personalización
- ✅ **Responsive** en todos los dispositivos

## 🎯 Uso del Sistema

### Toggle de Tema

El botón de cambio de tema está ubicado en la **esquina superior derecha del sidebar** del dashboard:

- **Dark Mode**: Muestra ☀️ (clic para cambiar a Light)
- **Light Mode**: Muestra 🌙 (clic para cambiar a Dark)

La preferencia se guarda automáticamente en `localStorage` y persiste entre sesiones.

### Servicio de Tema

**Archivo**: [src/app/core/services/theme.ts](src/app/core/services/theme.ts)

```typescript
import { ThemeService } from '@app/core/services/theme';

export class MiComponente {
  private themeService = inject(ThemeService);

  // Leer estado actual
  isDark = this.themeService.isDarkMode();

  // Cambiar tema
  toggleTheme() {
    this.themeService.toggleTheme();
  }
}
```

## 🎨 Variables CSS Disponibles

### Dark Mode (Por Defecto)

```scss
// Fondos
--bg-primary: #000000;         // Negro profundo
--bg-secondary: #2E2E2E;       // Gris antracita
--bg-card: #2E2E2E;            // Cards
--bg-hover: rgba(240, 209, 126, 0.1);  // Hover dorado
--sidebar-bg: linear-gradient(135deg, #000000 0%, #2E2E2E 100%);

// Textos
--text-primary: #FFFFFF;       // Texto principal
--text-secondary: rgba(255, 255, 255, 0.7);  // Texto secundario
--text-muted: rgba(255, 255, 255, 0.5);      // Texto atenuado

// Acentos
--accent-primary: #F0D17E;     // Dorado
--accent-hover: #f3da9a;       // Dorado claro

// Bordes
--border-color: rgba(240, 209, 126, 0.2);  // Borde dorado
--border-muted: rgba(255, 255, 255, 0.1);  // Borde sutil

// Sombras
--shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.3);
--shadow-md: 0 4px 8px rgba(0, 0, 0, 0.4);
--shadow-lg: 0 8px 16px rgba(0, 0, 0, 0.5);
--shadow-gold: 0 4px 12px rgba(240, 209, 126, 0.3);
```

### Light Mode

```scss
// Fondos
--bg-primary: #ffffff;         // Blanco
--bg-secondary: #f8f9fa;       // Gris muy claro
--bg-card: #ffffff;            // Cards blancas
--bg-hover: rgba(240, 209, 126, 0.08);
--sidebar-bg: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);

// Textos
--text-primary: #1a202c;       // Texto oscuro
--text-secondary: #4a5568;     // Texto gris
--text-muted: #718096;         // Texto atenuado

// Acentos (dorado más oscuro para contraste)
--accent-primary: #d4a437;     // Dorado oscuro
--accent-hover: #c49430;       // Dorado más oscuro

// Bordes
--border-color: rgba(212, 164, 55, 0.3);
--border-muted: rgba(0, 0, 0, 0.1);

// Sombras (más sutiles)
--shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.08);
--shadow-md: 0 4px 8px rgba(0, 0, 0, 0.12);
--shadow-lg: 0 8px 16px rgba(0, 0, 0, 0.15);
--shadow-gold: 0 4px 12px rgba(212, 164, 55, 0.2);
```

### Estados (Ambos Temas)

```scss
// Success (Verde)
--success-bg: rgba(34, 197, 94, 0.1);
--success-text: #4ade80 (dark) / #16a34a (light);
--success-border: rgba(34, 197, 94, 0.3);

// Error (Rojo)
--error-bg: rgba(239, 68, 68, 0.1);
--error-text: #fca5a5 (dark) / #dc2626 (light);
--error-border: rgba(239, 68, 68, 0.3);

// Warning (Amarillo)
--warning-bg: rgba(251, 191, 36, 0.1);
--warning-text: #fcd34d (dark) / #ca8a04 (light);
--warning-border: rgba(251, 191, 36, 0.3);

// Info (Azul)
--info-bg: rgba(59, 130, 246, 0.1);
--info-text: #93c5fd (dark) / #2563eb (light);
--info-border: rgba(59, 130, 246, 0.3);
```

## 📝 Uso en Componentes

### En archivos SCSS/CSS

```scss
.mi-componente {
  background-color: var(--bg-card);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-md);

  &:hover {
    background-color: var(--bg-hover);
  }

  .titulo {
    color: var(--accent-primary);
  }

  .subtitulo {
    color: var(--text-secondary);
  }
}
```

### Clases Utilitarias

```html
<!-- Fondos -->
<div class="bg-primary">Fondo principal</div>
<div class="bg-secondary">Fondo secundario</div>
<div class="bg-card">Card con sombra y borde</div>

<!-- Textos -->
<p class="text-primary">Texto principal</p>
<p class="text-secondary">Texto secundario</p>
<p class="text-muted">Texto atenuado</p>
<p class="text-accent">Texto dorado</p>

<!-- Estados -->
<div class="alert-success">Mensaje de éxito</div>
<div class="alert-error">Mensaje de error</div>
<div class="alert-warning">Advertencia</div>
<div class="alert-info">Información</div>
```

## 🎨 Componentes Pre-estilizados

Todos los componentes del tema V Medical Spa se adaptan automáticamente:

### Cards

```html
<div class="v-card">
  <h2>Título de Card</h2>
  <p>Contenido que se adapta al tema automáticamente</p>
</div>

<div class="v-card v-card-gold">
  Card con borde dorado
</div>
```

### Inputs

```html
<input type="text" class="v-input" placeholder="Email">
<!-- Se adapta al tema con colores apropiados -->
```

### Botones

```html
<!-- Botón primario dorado (mismo en ambos temas) -->
<button class="btn-v-primary">Aceptar</button>

<!-- Botón secundario (se adapta al tema) -->
<button class="btn-v-secondary">Cancelar</button>
```

## 📐 Mejores Prácticas

### ✅ Usar Variables CSS

```scss
// ✅ CORRECTO
.mi-card {
  background: var(--bg-card);
  color: var(--text-primary);
}

// ❌ EVITAR
.mi-card {
  background: #2E2E2E;  // No se adaptará al Light Mode
  color: white;
}
```

### ✅ Evitar Colores Hardcodeados

```scss
// ✅ CORRECTO
border: 1px solid var(--border-color);

// ❌ EVITAR
border: 1px solid rgba(240, 209, 126, 0.2);
```

### ✅ Usar Clases Semánticas

```html
<!-- ✅ CORRECTO -->
<p class="text-muted">Texto secundario</p>

<!-- ❌ EVITAR -->
<p style="color: rgba(255,255,255,0.5)">Texto secundario</p>
```

## 🔧 Personalización

### Agregar Nuevas Variables

Edita [src/styles/_themes.scss](src/styles/_themes.scss):

```scss
:root, body {
  // ... variables existentes ...

  // Tu nueva variable
  --mi-variable: #valor-dark;
}

body.light-mode {
  // ... variables existentes ...

  // Valor para light mode
  --mi-variable: #valor-light;
}
```

### Crear Componente Adaptable

```scss
// mi-componente.scss
.mi-componente {
  // Usar variables CSS para adaptación automática
  background: var(--bg-card);
  color: var(--text-primary);
  border: 1px solid var(--border-color);

  .titulo {
    color: var(--accent-primary);
  }

  &:hover {
    background: var(--bg-hover);
    box-shadow: var(--shadow-md);
  }
}
```

## 🌐 Compatibilidad

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers
- ✅ SSR (Server-Side Rendering)

## 📱 Responsive

El sistema de temas funciona perfectamente en:

- 📱 Móvil (320px - 575px)
- 📲 Tablet (576px - 991px)
- 💻 Desktop (992px+)

## 🚀 Próximas Mejoras Sugeridas

1. **Auto-detect**: Detectar preferencia del sistema operativo
   ```typescript
   const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
   ```

2. **Más temas**: Agregar tema "High Contrast" para accesibilidad

3. **Animaciones**: Transiciones más elaboradas al cambiar tema

4. **Configuración por usuario**: Guardar preferencia en base de datos

## 💡 Tips

### Debugging

Para verificar qué tema está activo:

```typescript
// En el navegador
console.log(document.body.classList.contains('light-mode') ? 'Light' : 'Dark');

// En DevTools
getComputedStyle(document.body).getPropertyValue('--bg-primary');
```

### Testing

```typescript
// Forzar dark mode
localStorage.setItem('theme', 'dark');
location.reload();

// Forzar light mode
localStorage.setItem('theme', 'light');
location.reload();
```

---

**Sistema de Temas implementado con ❤️ para V Medical Spa CRM**
