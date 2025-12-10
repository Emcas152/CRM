# CRM para Spa Médico — Laravel + Angular

Sistema CRM completo para gestión de spa médico con control de staff, inventario, TPV, gestión de pacientes, firma electrónica y sistema de lealtad.

## ✨ Características

- **Control de Staff**: Roles diferenciados (Admin, Doctor, Staff, Paciente)
- **Inventario**: Gestión completa de productos y servicios con control de stock
- **TPV (Punto de Venta)**: Sistema de ventas integrado con descuentos y múltiples métodos de pago
- **Gestión de Pacientes**: Perfiles completos con código QR único
- **Sistema de Lealtad**: Acumulación y canje de puntos por compras
- **Fotos Before/After**: Galería de fotos con categorización
- **Documentos y Firma Electrónica**: Carga y firma de documentos (consentimientos, contratos)
- **Cloud Storage**: Almacenamiento de archivos en local o S3
- **API RESTful**: Backend Laravel con autenticación Sanctum

## 📁 Estructura del Proyecto

```
CRM/
├── backend/          # API Laravel con Sanctum
│   ├── app/
│   │   ├── Models/
│   │   └── Http/Controllers/Api/
│   ├── database/
│   │   └── migrations/
│   └── routes/
│       └── api.php
├── frontend/         # Aplicación Angular 20
│   └── src/
└── README.md
```

## 🚀 Instalación y Configuración

### Backend (Laravel)

1. **Instalar dependencias**:
```bash
cd backend
composer install
```

2. **Configurar variables de entorno**:
```bash
cp .env.example .env
php artisan key:generate
```

3. **Configurar base de datos** en `.env`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=crm_spa
DB_USERNAME=root
DB_PASSWORD=
```

4. **Ejecutar migraciones**:
```bash
php artisan migrate
```

5. **Crear enlace de storage**:
```bash
php artisan storage:link
```

6. **Iniciar servidor**:
```bash
php artisan serve
# El servidor estará disponible en http://localhost:8000
```

### Frontend (Angular)

1. **Instalar dependencias**:
```bash
cd frontend
npm install
```

2. **Configurar URL del backend** en `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000/api'
};
```

3. **Iniciar servidor de desarrollo**:
```bash
ng serve
# La aplicación estará disponible en http://localhost:4200
```

## 📋 API Endpoints

### Autenticación
- `POST /api/login` - Login de usuario
- `POST /api/register-patient` - Registro de paciente
- `POST /api/logout` - Cerrar sesión
- `GET /api/me` - Obtener usuario actual

### Pacientes
- `GET /api/patients` - Listar pacientes
- `POST /api/patients` - Crear paciente
- `GET /api/patients/{id}` - Ver paciente
- `PUT /api/patients/{id}` - Actualizar paciente
- `POST /api/patients/{id}/upload-photo` - Subir foto (before/after)
- `POST /api/patients/{id}/upload-document` - Subir documento
- `POST /api/patients/{id}/loyalty/add` - Añadir puntos
- `POST /api/patients/{id}/loyalty/redeem` - Canjear puntos

### Productos
- `GET /api/products` - Listar productos/servicios
- `POST /api/products` - Crear producto
- `PUT /api/products/{id}` - Actualizar producto
- `POST /api/products/{id}/adjust-stock` - Ajustar inventario

### Ventas (TPV)
- `GET /api/sales` - Listar ventas
- `POST /api/sales` - Crear venta
- `GET /api/sales/{id}` - Ver venta
- `GET /api/sales-statistics` - Estadísticas de ventas

## 🔐 Roles y Permisos

- **Admin**: Acceso total al sistema
- **Doctor**: Gestión de pacientes, documentos y firma electrónica
- **Staff**: TPV, ventas, inventario básico
- **Paciente**: Acceso a su perfil, documentos y puntos de lealtad

## 📦 Despliegue en Hostinger

Ver el archivo `DEPLOY_HOSTINGER.md` para instrucciones detalladas de despliegue en hosting compartido.

### Resumen rápido:
1. Subir archivos vía FTP/SSH
2. Configurar `.env` con credenciales de base de datos
3. Ejecutar `composer install --no-dev --optimize-autoloader`
4. Ejecutar `php artisan migrate --force`
5. Configurar permisos de `storage/` y `bootstrap/cache/`
6. Configurar almacenamiento S3 (recomendado para archivos médicos)

## 🗄️ Base de Datos

El sistema utiliza SQLite por defecto para desarrollo. Para producción, se recomienda MySQL/PostgreSQL.

### Tablas principales:
- `users` - Usuarios del sistema
- `patients` - Perfiles de pacientes
- `products` - Productos y servicios
- `sales` - Ventas registradas
- `sale_items` - Items de cada venta
- `patient_photos` - Fotos before/after
- `patient_documents` - Documentos y firmas

## 🔧 Configuración Adicional

### Almacenamiento en Cloud (S3)

Editar `.env`:
```env
FILESYSTEM_DISK=s3
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
AWS_DEFAULT_REGION=us-east-1
AWS_BUCKET=crm-spa-bucket
```

### Habilitar Extensión GD para QR Codes

En `php.ini`, descomentar:
```ini
extension=gd
```

Luego instalar:
```bash
composer require simplesoftwareio/simple-qrcode
```

## 🧪 Testing

```bash
# Backend
cd backend
php artisan test

# Frontend
cd frontend
ng test
```

## 📝 Notas Importantes

- **Seguridad**: Cambiar `APP_KEY` en producción
- **CORS**: Configurar dominios permitidos en `config/sanctum.php`
- **Backups**: Implementar respaldos automáticos de base de datos y archivos
- **HTTPS**: Usar SSL en producción para proteger datos médicos
- **Compliance**: Asegurar cumplimiento con regulaciones de privacidad médica (HIPAA, GDPR)

## 📧 Soporte

Para preguntas o soporte, contacta al equipo de desarrollo.

## 📄 Licencia

Propietario - Todos los derechos reservados
