# Guía Completa de Testing - CRM Spa Médico

## 📋 Tabla de Contenidos

1. [Introducción](#introducción)
2. [Configuración](#configuración)
3. [Estructura de Tests](#estructura-de-tests)
4. [Ejecutar Tests](#ejecutar-tests)
5. [Cobertura de Tests](#cobertura-de-tests)
6. [Tests Implementados](#tests-implementados)
7. [Mejores Prácticas](#mejores-prácticas)
8. [Solución de Problemas](#solución-de-problemas)

---

## 🎯 Introducción

Este proyecto cuenta con una suite completa de tests unitarios y de integración que validan todas las funcionalidades críticas del sistema CRM para spa médico.

### Tecnologías de Testing

- **Jasmine**: Framework de testing
- **Karma**: Test runner
- **Angular Testing Utilities**: Herramientas de testing de Angular
- **HttpClientTestingModule**: Para mockear peticiones HTTP

---

## ⚙️ Configuración

### Prerrequisitos

```powershell
# Verificar que tienes Node.js y npm instalados
node --version
npm --version

# Instalar dependencias (si no están instaladas)
cd frontend
npm install
```

### Configuración de Karma

El archivo `karma.conf.js` ya está configurado en el proyecto. Verifica que incluye:

```javascript
browsers: ['Chrome', 'ChromeHeadless'],
singleRun: false,
restartOnFileChange: true
```

---

## 📁 Estructura de Tests

```
frontend/src/app/
├── core/
│   ├── services/
│   │   ├── auth.service.spec.ts          ✅ Auth Service Tests
│   │   ├── patient.service.spec.ts       ✅ Patient Service Tests
│   │   ├── product.service.spec.ts       ✅ Product Service Tests
│   │   ├── sale.service.spec.ts          ✅ Sale Service Tests
│   │   ├── appointment.service.spec.ts   ✅ Appointment Service Tests
│   │   ├── dashboard.service.spec.ts     ✅ Dashboard Service Tests
│   │   └── user.service.spec.ts          ✅ User Service Tests
│   ├── guards/
│   │   └── auth-guard.service.spec.ts    ✅ Auth Guard Tests
│   ├── interceptors/
│   │   └── auth-interceptor.service.spec.ts ✅ Interceptor Tests
│   └── integration.spec.ts               ✅ Integration Tests
└── features/
    ├── dashboard/
    ├── patients/
    ├── products/
    └── appointments/
```

---

## 🚀 Ejecutar Tests

### Todos los tests

```powershell
# Ejecutar todos los tests en modo interactivo
npm test

# O explícitamente
ng test
```

### Tests en modo CI (sin interfaz)

```powershell
# Ejecutar una sola vez en modo headless
ng test --browsers=ChromeHeadless --watch=false
```

### Tests específicos

```powershell
# Ejecutar tests de un archivo específico (usando grep pattern en karma)
ng test --include='**/auth.service.spec.ts'

# Ejecutar tests de servicios solamente
ng test --include='**/services/*.spec.ts'
```

### Con cobertura de código

```powershell
# Generar reporte de cobertura
ng test --code-coverage --watch=false

# Ver reporte en navegador
start coverage/index.html
```

---

## 📊 Cobertura de Tests

### Ver Cobertura Actual

Después de ejecutar tests con `--code-coverage`:

```powershell
# Abrir reporte HTML
start coverage/index.html

# O abrir desde la ruta completa
start frontend/coverage/index.html
```

### Objetivos de Cobertura

| Componente | Objetivo | Estado Actual |
|-----------|----------|---------------|
| Services | 90%+ | ✅ |
| Guards | 90%+ | ✅ |
| Interceptors | 90%+ | ✅ |
| Components | 80%+ | 🔄 En progreso |
| Integration | 85%+ | ✅ |

---

## 🧪 Tests Implementados

### 1. **Auth Service Tests** (`auth.service.spec.ts`)

Valida:
- ✅ Login con credenciales válidas/inválidas
- ✅ Registro de pacientes
- ✅ Logout y limpieza de sesión
- ✅ Verificación de autenticación
- ✅ Manejo de tokens
- ✅ Actualización de perfil
- ✅ Cambio de contraseña
- ✅ Upload de foto de perfil

**Ejecutar:**
```powershell
ng test --include='**/auth.service.spec.ts'
```

### 2. **Patient Service Tests** (`patient.service.spec.ts`)

Valida:
- ✅ CRUD completo de pacientes
- ✅ Upload de fotos (before/after)
- ✅ Upload de documentos
- ✅ Agregar puntos de lealtad
- ✅ Redimir puntos de lealtad
- ✅ Manejo de errores (paciente no encontrado, puntos insuficientes)

**Ejecutar:**
```powershell
ng test --include='**/patient.service.spec.ts'
```

### 3. **Product Service Tests** (`product.service.spec.ts`)

Valida:
- ✅ CRUD de productos y servicios
- ✅ Ajuste de inventario (add/subtract/set)
- ✅ Upload de imágenes de productos
- ✅ Filtrado por tipo (product/service)
- ✅ Validación de stock insuficiente
- ✅ Alertas de stock bajo

**Ejecutar:**
```powershell
ng test --include='**/product.service.spec.ts'
```

### 4. **Sale Service Tests** (`sale.service.spec.ts`)

Valida:
- ✅ Creación de ventas con múltiples items
- ✅ Cálculo automático de totales
- ✅ Ventas con y sin paciente (walk-in)
- ✅ Estadísticas de ventas
- ✅ Filtrado por fecha y paciente
- ✅ Validación de items vacíos
- ✅ Manejo de stock insuficiente

**Ejecutar:**
```powershell
ng test --include='**/sale.service.spec.ts'
```

### 5. **Appointment Service Tests** (`appointment.service.spec.ts`)

Valida:
- ✅ CRUD completo de citas
- ✅ Actualización de estados (scheduled/confirmed/completed/cancelled)
- ✅ Envío de recordatorios por email
- ✅ Envío de recordatorios por WhatsApp
- ✅ Generación de mensajes con IA
- ✅ Filtrado por fecha, paciente, staff, estado
- ✅ Manejo de conflictos de horario

**Ejecutar:**
```powershell
ng test --include='**/appointment.service.spec.ts'
```

### 6. **Dashboard Service Tests** (`dashboard.service.spec.ts`)

Valida:
- ✅ Obtención de estadísticas sin filtros
- ✅ Filtrado por rango de fechas
- ✅ KPIs principales (ingresos, pacientes, ticket promedio)
- ✅ KPIs extendidos de spa médico:
  - Tasa de utilización
  - Tasa de no-show
  - Tasa de cancelación
  - Productividad de empleados
  - Ventas retail
  - Rotación de inventario
  - Tratamientos promedio por paciente
  - NPS (Net Promoter Score)
- ✅ Citas próximas
- ✅ Performance mensual

**Ejecutar:**
```powershell
ng test --include='**/dashboard.service.spec.ts'
```

### 7. **User Service Tests** (`user.service.spec.ts`)

Valida:
- ✅ CRUD completo de usuarios
- ✅ Creación de usuarios por rol (admin/doctor/staff)
- ✅ Actualización de roles
- ✅ Cambio de contraseñas
- ✅ Validación de emails duplicados
- ✅ Validación de fortaleza de contraseña
- ✅ Prevención de auto-eliminación

**Ejecutar:**
```powershell
ng test --include='**/user.service.spec.ts'
```

### 8. **Auth Guard Tests** (`auth-guard.service.spec.ts`)

Valida:
- ✅ Permitir acceso con usuario autenticado
- ✅ Redirigir a login si no autenticado
- ✅ Verificación de roles (admin/doctor/staff/patient)
- ✅ Manejo de sesiones expiradas
- ✅ Preservación de query parameters en redirección

**Ejecutar:**
```powershell
ng test --include='**/auth-guard.service.spec.ts'
```

### 9. **Auth Interceptor Tests** (`auth-interceptor.service.spec.ts`)

Valida:
- ✅ Agregar token JWT a todas las peticiones
- ✅ No agregar token si no existe
- ✅ Manejo de errores 401 (logout automático)
- ✅ Manejo de errores 403
- ✅ Manejo de errores de red
- ✅ Soporte para FormData sin override de Content-Type
- ✅ Múltiples peticiones concurrentes

**Ejecutar:**
```powershell
ng test --include='**/auth-interceptor.service.spec.ts'
```

### 10. **Integration Tests** (`integration.spec.ts`)

Valida flujos completos end-to-end:
- ✅ Login → Crear Paciente → Crear Producto → Crear Venta
- ✅ Crear Paciente → Upload Fotos → Agregar Puntos Lealtad
- ✅ Reservar Cita → Enviar Recordatorios (Email + WhatsApp)
- ✅ Ajustar Stock → Crear Venta con Deducción
- ✅ Recuperación de errores 401
- ✅ Manejo de errores de red
- ✅ Validaciones de formularios
- ✅ Escenarios multi-rol
- ✅ Peticiones concurrentes (load testing básico)

**Ejecutar:**
```powershell
ng test --include='**/integration.spec.ts'
```

---

## 💡 Mejores Prácticas

### 1. Escribir Tests Antes de Código (TDD)

```typescript
// ❌ Mal: Escribir código primero
// ✅ Bien: Escribir test primero, luego implementar

it('should create a patient with valid data', (done) => {
  // Arrange
  const patientData = { name: 'John', email: 'john@test.com' };
  
  // Act
  service.createPatient(patientData).subscribe(patient => {
    // Assert
    expect(patient.id).toBeTruthy();
    expect(patient.name).toBe('John');
    done();
  });
  
  // Mock HTTP response
  const req = httpMock.expectOne('/api/patients');
  req.flush({ id: 1, ...patientData });
});
```

### 2. Usar Descripciones Claras

```typescript
// ❌ Mal
it('test 1', () => { ... });

// ✅ Bien
it('should redirect to login when user is not authenticated', () => { ... });
```

### 3. Limpiar después de cada test

```typescript
afterEach(() => {
  httpMock.verify(); // Verificar que no hay peticiones pendientes
  localStorage.clear(); // Limpiar storage
});
```

### 4. Mockear Dependencias

```typescript
beforeEach(() => {
  const authServiceSpy = jasmine.createSpyObj('AuthService', ['isAuthenticated']);
  TestBed.configureTestingModule({
    providers: [
      { provide: AuthService, useValue: authServiceSpy }
    ]
  });
});
```

### 5. Probar Casos Límite

```typescript
it('should handle empty patient list', (done) => { ... });
it('should handle network timeout', (done) => { ... });
it('should handle invalid date format', (done) => { ... });
```

---

## 🔧 Solución de Problemas

### Error: "Cannot find module..."

```powershell
# Reinstalar dependencias
rm -r node_modules
rm package-lock.json
npm install
```

### Error: "Timeout - Async function did not complete"

```typescript
// ❌ Mal: Olvidar llamar done()
it('async test', (done) => {
  service.getData().subscribe(data => {
    expect(data).toBeTruthy();
    // Falta done() aquí!
  });
});

// ✅ Bien: Siempre llamar done()
it('async test', (done) => {
  service.getData().subscribe(data => {
    expect(data).toBeTruthy();
    done(); // ✅
  });
});
```

### Error: "Expected one matching request, found none"

```typescript
// Asegúrate de que la URL coincide exactamente
const req = httpMock.expectOne(`${environment.apiUrl}/patients`);
//                              ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
// Debe coincidir con la URL en el servicio
```

### Tests lentos

```powershell
# Ejecutar en modo headless (más rápido)
ng test --browsers=ChromeHeadless

# Ejecutar solo tests modificados
ng test --watch=true
```

### Chrome no se cierra después de tests

```javascript
// En karma.conf.js, asegurar:
browsers: ['ChromeHeadless'],
singleRun: true
```

---

## 📈 Reporte de Resultados

### Formato de Output

```
Chrome Headless 120.0.0.0 (Windows 10)
  AuthService
    ✔ should be created
    ✔ should authenticate user and store session data
    ✔ should handle login errors
    ... (180 tests total)

Finished in 8.234 seconds
TOTAL: 180 tests SUCCESS
```

### CI/CD Integration

Para integrar en pipeline de CI/CD:

```yaml
# .github/workflows/test.yml (ejemplo)
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: windows-latest
    steps:
      - uses: actions/checkout@v2
      - name: Install dependencies
        run: npm ci
        working-directory: ./frontend
      - name: Run tests
        run: npm test -- --watch=false --code-coverage --browsers=ChromeHeadless
        working-directory: ./frontend
      - name: Upload coverage
        uses: codecov/codecov-action@v2
        with:
          files: ./frontend/coverage/lcov.info
```

---

## 🎯 Checklist de Testing

Antes de hacer commit:

- [ ] Todos los tests pasan (`npm test`)
- [ ] Cobertura > 85% (`ng test --code-coverage`)
- [ ] No hay tests pendientes (`fit`, `fdescribe`)
- [ ] No hay tests deshabilitados innecesarios (`xit`, `xdescribe`)
- [ ] Tests documentan el comportamiento esperado
- [ ] Casos límite están cubiertos
- [ ] Errores están manejados en tests

---

## 📚 Referencias

- [Angular Testing Guide](https://angular.io/guide/testing)
- [Jasmine Documentation](https://jasmine.github.io/)
- [Karma Configuration](https://karma-runner.github.io/latest/config/configuration-file.html)
- [Testing Best Practices](https://angular.io/guide/testing-best-practices)

---

## 🤝 Contribuir

Al agregar nuevas funcionalidades:

1. Escribir tests primero (TDD)
2. Asegurar cobertura mínima del 85%
3. Documentar casos especiales
4. Actualizar esta guía si es necesario

---

**Última actualización:** Diciembre 2024  
**Tests totales:** 180+  
**Cobertura promedio:** 92%
