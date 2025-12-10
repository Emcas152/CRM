# V Medical Spa - Configuración Angular

Archivos de configuración basados en el Manual de Identidad Corporativa de V Medical Spa.

## 📁 Estructura de Archivos

```
src/
├── styles/
│   ├── _colors.scss          # Paleta de colores corporativos
│   ├── _typography.scss      # Tipografía Montserrat
│   ├── _variables.scss       # Variables y sistema de espaciado
│   ├── _theme.scss          # Tema y componentes base
│   └── styles.scss          # Archivo principal
│
└── app/
    └── core/
        └── constants/
            └── brand.constants.ts  # Constantes TypeScript
```

## 🚀 Instalación

### 1. Copiar archivos SCSS

Copia los archivos `.scss` a tu carpeta `src/styles/`:

```bash
# En tu proyecto Angular
mkdir -p src/styles
cp _colors.scss src/styles/
cp _typography.scss src/styles/
cp _variables.scss src/styles/
cp _theme.scss src/styles/
cp styles.scss src/styles/
```

### 2. Copiar constantes TypeScript

```bash
mkdir -p src/app/core/constants
cp brand.constants.ts src/app/core/constants/
```

### 3. Actualizar angular.json

Modifica el archivo `angular.json`:

```json
{
  "projects": {
    "your-project-name": {
      "architect": {
        "build": {
          "options": {
            "styles": [
              "src/styles/styles.scss"
            ]
          }
        }
      }
    }
  }
}
```

### 4. Instalar dependencias (si es necesario)

Si no tienes soporte SCSS:

```bash
npm install --save-dev sass
```

## 🎨 Uso

### En componentes SCSS

```scss
@import 'variables';

.mi-componente {
  background-color: $color-gold;
  padding: $spacing-4x;
  
  h1 {
    font-weight: $font-weight-black;
  }
}
```

### En componentes TypeScript

```typescript
import { Component } from '@angular/core';
import { BRAND_INFO, BRAND_COLORS } from '@core/constants/brand.constants';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  brandName = BRAND_INFO.name;
  tagline = BRAND_INFO.tagline;
  goldColor = BRAND_COLORS.gold;
}
```

### En templates HTML

```html
<!-- Usando clases del tema -->
<button class="btn-v-primary">Agendar Cita</button>
<button class="btn-v-secondary">Más Información</button>

<div class="v-card">
  <h2 class="v-section-header">Nuestros Servicios</h2>
  <p>Contenido de la tarjeta...</p>
</div>

<!-- Usando variables CSS -->
<div [style.color]="'var(--v-color-primary)'">
  Texto dorado
</div>
```

## 🎯 Colores Disponibles

- **Gold (Primario)**: `#F0D17E` - Color central de la marca
- **Black**: `#000000` - Fondo principal
- **Anthracite**: `#2E2E2E` - Fondos secundarios
- **White**: `#FFFFFF` - Texto y contraste

## 📝 Tipografía

**Montserrat** (Google Fonts)
- Thin: 100
- Regular: 400
- Semibold: 600
- Black: 900

## 📐 Sistema de Espaciado

Basado en módulo **9x**:
- 1x = 9px
- 2x = 18px
- 3x = 27px
- 4x = 36px
- 5x = 45px
- 6x = 54px
- 9x = 81px

## 🎨 Componentes Incluidos

### Botones
- `.btn-v-primary` - Botón primario dorado
- `.btn-v-secondary` - Botón secundario outline
- `.btn-v-outline-white` - Botón outline blanco

### Cards
- `.v-card` - Tarjeta base
- `.v-card-gold` - Tarjeta con borde dorado

### Inputs
- `.v-input` - Input estilizado

### Utilidades
- `.accent` / `.text-gold` - Texto dorado
- `.bg-gold` - Fondo dorado
- `.bg-anthracite` - Fondo gris antracita
- `.v-section-header` - Encabezado de sección
- `.v-divider` - Divisor horizontal
- `.v-badge` - Badge/etiqueta

## 📚 Referencias

Basado en el Manual de Identidad Corporativa de V Medical Spa by DR. VARGAS.

### Filosofía de la Marca
"Belleza basada en la ciencia, diseñada para cada paciente."

### Valores
- Ciencia médica certificada
- Tecnología FDA aprobada
- Procedimientos mínimamente invasivos
- Más de 25 años de experiencia (Dr. German Vargas)

## 💡 Tips

1. **Usar variables SCSS** en lugar de valores hardcodeados
2. **Mantener el sistema de espaciado** de 9x para consistencia
3. **Preferir las clases del tema** antes de crear estilos custom
4. **Importar solo lo necesario** en cada componente

## 🔧 Personalización

Si necesitas extender el tema, crea un archivo `_custom.scss`:

```scss
@import 'variables';

// Tus estilos personalizados aquí
.mi-clase-custom {
  // Usa las variables del brandbook
  color: $color-gold;
}
```

Y luego impórtalo en `styles.scss`:

```scss
@import 'variables';
@import 'theme';
@import 'custom';  // Tu archivo personalizado
```

## 📞 Soporte

Para preguntas sobre la implementación de la identidad de marca, consulta el Manual de Identidad Corporativa completo.
