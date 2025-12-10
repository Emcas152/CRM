# CRM Spa Médico - Frontend Angular 20

## 🎯 Estado del Proyecto

### ✅ Completado

#### Infraestructura
- [x] Angular 20.3.7 con SSR
- [x] Standalone components (sin módulos)
- [x] Zoneless change detection
- [x] HttpClient con withFetch() para SSR
- [x] Auth guard y auth interceptor
- [x] Servicios para Patient, Product, Sale

#### Autenticación
- [x] Login con formulario reactivo
- [x] Validación de credenciales
- [x] Almacenamiento seguro de token (localStorage con isPlatformBrowser)
- [x] Redirección automática después del login

#### Dashboard
- [x] Layout con sidebar responsive
- [x] Navegación basada en roles (staff/patient)
- [x] Menú dinámico según permisos
- [x] Información de usuario actual
- [x] Logout funcional

#### Gestión de Pacientes
- [x] Lista de pacientes con búsqueda y filtros
- [x] Detalle de paciente con toda la información
- [x] Formulario de creación/edición
- [x] Sistema de fotos (antes/después/perfil)
- [x] Programa de lealtad con puntos
- [x] Visualización de código QR (usando angularx-qrcode)
- [x] Lista de documentos

#### Gestión de Productos/Servicios
- [x] Lista de productos y servicios
- [x] Distinción visual entre producto y servicio
- [x] Modal de ajuste de stock (agregar/restar/establecer)
- [x] Alertas de stock bajo
- [x] Formulario de creación/edición
- [x] Campos condicionales según tipo

#### Punto de Venta (TPV/POS)
- [x] Catálogo de productos en grid visual
- [x] Carrito de compras con cantidades
- [x] Selector de cliente (opcional)
- [x] Métodos de pago (efectivo/tarjeta/transferencia)
- [x] Cálculo automático del total
- [x] Procesamiento de venta con API

### 📋 Pendiente

- [ ] Gestión de citas (appointments)
- [ ] Perfil del usuario (my-profile)
- [ ] Mis documentos para pacientes (my-documents)
- [ ] Mi programa de lealtad para pacientes (my-loyalty)
- [ ] Lista de ventas históricas
- [ ] Reportes y estadísticas
- [ ] Gestión de documentos con e-firma
- [ ] Integración con almacenamiento en la nube
- [ ] Escaneo de códigos QR
- [ ] Notificaciones en tiempo real

## 🚀 Cómo Probar

### 1. Iniciar el Backend (Laravel)

```powershell
cd C:\Users\edwin\Desktop\CRM\backend
php artisan serve
```

El backend estará disponible en: http://localhost:8000

### 2. Iniciar el Frontend (Angular)

```powershell
cd C:\Users\edwin\Desktop\CRM\frontend
ng serve
```

O si ya está corriendo, el frontend está en: http://localhost:4200

### 3. Credenciales de Prueba

**Staff (Administrador):**
- Email: `admin@spa.com`
- Password: `password`

**Staff (Empleado):**
- Email: `staff@spa.com`
- Password: `password`

**Paciente:**
- Email: `patient@spa.com`
- Password: `password`

## 📱 Flujo de Trabajo Completo

### Como Staff:

1. **Login** en http://localhost:4200/login
2. **Dashboard** muestra todas las opciones del menú
3. **Pacientes**:
   - Ver lista completa
   - Crear nuevo paciente
   - Ver detalle con fotos y documentos
   - Editar información
   - Eliminar paciente
   - Subir fotos (antes/después/perfil)
   - Gestionar puntos de lealtad
4. **Productos**:
   - Ver inventario
   - Crear productos o servicios
   - Editar precio, costo, stock
   - Ajustar stock (agregar/restar/establecer)
   - Ver alertas de stock bajo
5. **TPV (Punto de Venta)**:
   - Seleccionar productos del catálogo
   - Agregar al carrito con cantidades
   - Seleccionar cliente (opcional, para puntos)
   - Elegir método de pago
   - Procesar venta
   - ✨ El backend automáticamente:
     - Decrementa el stock de productos
     - Otorga puntos de lealtad (1 punto por cada $10)
     - Registra la venta

### Como Paciente:

1. **Login** en http://localhost:4200/login
2. **Dashboard** muestra opciones limitadas:
   - Mi Perfil
   - Mis Documentos
   - Mi Programa de Lealtad
   - Mis Citas
3. *Nota: Estas secciones aún están pendientes de implementación*

## 🏗️ Estructura de Archivos

```
frontend/src/app/
├── core/
│   ├── guards/
│   │   └── auth-guard.ts          # Protege rutas autenticadas
│   ├── interceptors/
│   │   └── auth-interceptor.ts    # Agrega token a requests
│   └── services/
│       ├── auth.service.ts        # Login, logout, estado auth
│       ├── patient.ts             # CRUD pacientes
│       ├── product.ts             # CRUD productos
│       └── sale.ts                # Crear ventas
├── features/
│   ├── auth/
│   │   └── login/                 # Componente de login
│   ├── dashboard/
│   │   ├── dashboard.*            # Layout principal
│   │   └── home/                  # Página de inicio
│   ├── patients/
│   │   ├── patient-list/          # Lista de pacientes
│   │   ├── patient-detail/        # Detalle con fotos y QR
│   │   └── patient-form/          # Crear/editar paciente
│   ├── products/
│   │   ├── product-list/          # Lista con modal de stock
│   │   └── product-form/          # Crear/editar producto
│   └── pos/
│       └── pos-sale/              # Punto de venta (TPV)
└── app.routes.ts                  # Configuración de rutas
```

## 🔧 Tecnologías Utilizadas

- **Angular 20.3.7** - Framework principal
- **TypeScript** - Lenguaje de programación
- **RxJS** - Programación reactiva
- **Signals** - Gestión de estado reactivo
- **SSR (Server-Side Rendering)** - Renderizado del lado del servidor
- **angularx-qrcode** - Generación de códigos QR
- **Standalone Components** - Sin NgModules
- **Zoneless** - Sin Zone.js para mejor performance

## 🎨 Características de UI/UX

- Diseño responsive para móviles y escritorio
- Sidebar con navegación basada en roles
- Badges de colores para identificar tipos (producto/servicio)
- Alertas visuales para stock bajo
- Modal para ajustes rápidos de stock
- Grid visual de productos en el TPV
- Carrito interactivo con cantidades
- Confirmaciones antes de eliminar
- Estados de carga (isLoading signals)
- Formularios reactivos con validación

## 📊 Integración con Backend

Todos los componentes están conectados al backend Laravel:

- **GET** `/api/patients` - Lista de pacientes
- **POST** `/api/patients` - Crear paciente
- **GET** `/api/patients/{id}` - Detalle de paciente
- **PUT** `/api/patients/{id}` - Actualizar paciente
- **DELETE** `/api/patients/{id}` - Eliminar paciente
- **POST** `/api/patients/{id}/photos` - Subir foto
- **POST** `/api/patients/{id}/points/add` - Agregar puntos
- **POST** `/api/patients/{id}/points/redeem` - Canjear puntos

- **GET** `/api/products` - Lista de productos
- **POST** `/api/products` - Crear producto
- **PUT** `/api/products/{id}` - Actualizar producto
- **DELETE** `/api/products/{id}` - Eliminar producto
- **POST** `/api/products/{id}/adjust-stock` - Ajustar stock

- **POST** `/api/sales` - Crear venta (procesa todo automáticamente)
- **GET** `/api/sales` - Listar ventas
- **GET** `/api/sales/{id}` - Detalle de venta

## 🐛 Soluciones a Problemas Comunes

### Error: localStorage is not defined (SSR)
✅ **Solucionado**: Todos los accesos a localStorage están envueltos en `isPlatformBrowser()` checks.

### Warning: withFetch() no configurado
✅ **Solucionado**: HttpClient configurado con `withFetch()` en `app.config.ts`.

### Rutas no encontradas después del refresh
✅ **Prevenido**: El backend Laravel tiene una ruta catch-all que sirve `index.html` para todas las rutas no-API.

### Stock negativo al hacer venta
✅ **Prevenido**: El backend valida que haya suficiente stock antes de procesar la venta.

## 📝 Próximos Pasos Recomendados

1. **Implementar gestión de citas** con calendario
2. **Crear componentes para perfil de usuario**
3. **Agregar vista de historial de ventas**
4. **Implementar reportes y estadísticas**
5. **Agregar sistema de notificaciones**
6. **Crear módulo de e-firma de documentos**
7. **Integrar almacenamiento en la nube (AWS S3 / Google Cloud)**
8. **Agregar escaneo de códigos QR desde la cámara**
9. **Implementar búsqueda avanzada y filtros**
10. **Agregar exportación a Excel/PDF**

## 💡 Consejos de Desarrollo

- Usa `ng generate component features/nombre/componente --standalone` para crear nuevos componentes
- Todos los componentes usan signals para estado reactivo
- Las rutas anidadas van dentro de `dashboard` como children
- El `authGuard` protege todas las rutas del dashboard
- El `authInterceptor` agrega el token automáticamente
- Usa `isPlatformBrowser()` para cualquier código que acceda APIs del navegador
- Los formularios reactivos van con `ReactiveFormsModule`
- Para [(ngModel)] en templates, importa `FormsModule`

## 🎉 ¡Disfruta tu CRM!

Este sistema ya tiene la base sólida para un CRM completo de spa médico. Puedes expandirlo según tus necesidades específicas.
