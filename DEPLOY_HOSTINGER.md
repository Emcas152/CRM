# Guía de Despliegue en Hostinger

Esta guía te ayudará a desplegar el CRM de Spa Médico en un servidor Hostinger (hosting compartido).

## 📋 Requisitos Previos

- Cuenta de Hostinger con acceso a:
  - Panel de control (hPanel o cPanel)
  - Acceso SSH (recomendado)
  - Base de datos MySQL
  - PHP 8.0 o superior
- Cliente FTP (FileZilla, WinSCP) si no usas SSH

## 🚀 Paso 1: Preparar el Servidor

### 1.1 Crear Base de Datos

1. Accede al panel de control de Hostinger
2. Ve a **Bases de Datos MySQL**
3. Crea una nueva base de datos:
   - Nombre: `crm_spa`
   - Usuario: Anota el usuario y contraseña

### 1.2 Verificar Versión de PHP

1. En el panel, ve a **Configuración PHP**
2. Asegúrate de tener PHP 8.0 o superior
3. Habilita las extensiones necesarias:
   - `mysqli`
   - `pdo_mysql`
   - `mbstring`
   - `openssl`
   - `fileinfo`
   - `gd` (opcional, para QR codes)

## 📤 Paso 2: Subir Archivos

### Opción A: Usando Git (Recomendado)

Si tienes acceso SSH:

```bash
ssh tu_usuario@tu_servidor.hostinger.com
cd public_html
git clone https://github.com/tu-usuario/crm-spa.git temp
mv temp/backend/* .
mv temp/backend/.* . 2>/dev/null
rm -rf temp
```

### Opción B: Usando FTP

1. Conecta con FileZilla a tu servidor
2. Navega a `public_html/`
3. Sube el contenido de la carpeta `backend/` (NO la carpeta en sí)
4. Asegúrate de subir también archivos ocultos como `.env`

## ⚙️ Paso 3: Configurar el Backend

### 3.1 Copiar y Configurar .env

```bash
# Si usas SSH
cd ~/public_html
cp .env.example .env
nano .env
```

Edita el archivo `.env` con estos valores:

```env
APP_NAME="CRM Spa Médico"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://tudominio.com

DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=nombre_de_tu_base_de_datos
DB_USERNAME=usuario_de_tu_base_de_datos
DB_PASSWORD=contraseña_de_tu_base_de_datos

FILESYSTEM_DISK=public
# O configurar S3 (recomendado):
# FILESYSTEM_DISK=s3
# AWS_ACCESS_KEY_ID=tu_key
# AWS_SECRET_ACCESS_KEY=tu_secret
# AWS_DEFAULT_REGION=us-east-1
# AWS_BUCKET=tu-bucket

SANCTUM_STATEFUL_DOMAINS=tudominio.com,www.tudominio.com
```

### 3.2 Instalar Dependencias

```bash
cd ~/public_html
composer install --no-dev --optimize-autoloader
```

Si `composer` no está disponible, descarga composer.phar:

```bash
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php composer.phar install --no-dev --optimize-autoloader
```

### 3.3 Generar APP_KEY

```bash
php artisan key:generate
```

### 3.4 Ejecutar Migraciones

```bash
php artisan migrate --force
```

### 3.5 Crear Enlace de Storage

```bash
php artisan storage:link
```

### 3.6 Optimizar Caché

```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

## 🔒 Paso 4: Configurar Permisos

```bash
chmod -R 755 ~/public_html
chmod -R 775 ~/public_html/storage
chmod -R 775 ~/public_html/bootstrap/cache
```

## 🌐 Paso 5: Configurar Dominio

### 5.1 Ajustar Document Root

En Hostinger, el document root debe apuntar a `public_html/public`.

1. Ve al panel de control
2. Busca **Dominios** o **Gestión de Dominios**
3. Edita tu dominio
4. Cambia el document root a `/public_html/public`

### 5.2 Configurar .htaccess

El archivo `public/.htaccess` ya está incluido. Verifica que contenga:

```apache
<IfModule mod_rewrite.c>
    <IfModule mod_negotiation.c>
        Options -MultiViews -Indexes
    </IfModule>

    RewriteEngine On

    # Handle Authorization Header
    RewriteCond %{HTTP:Authorization} .
    RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]

    # Redirect Trailing Slashes
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_URI} (.+)/$
    RewriteRule ^ %1 [L,R=301]

    # Handle Front Controller
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteRule ^ index.php [L]
</IfModule>
```

## 🔐 Paso 6: Configurar HTTPS (SSL)

1. En el panel de Hostinger, ve a **SSL**
2. Activa el certificado SSL gratuito (Let's Encrypt)
3. Fuerza HTTPS añadiendo en `public/.htaccess` (antes de las otras reglas):

```apache
# Force HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

## 📱 Paso 7: Desplegar Frontend (Angular)

### 7.1 Compilar Aplicación

En tu máquina local:

```bash
cd frontend
npm run build --configuration production
```

### 7.2 Subir Archivos

1. Los archivos compilados estarán en `frontend/dist/`
2. Sube el contenido a un subdominio o carpeta separada (ej: `app.tudominio.com`)
3. O usa un servicio como Vercel/Netlify para el frontend

### 7.3 Configurar API URL

Antes de compilar, edita `frontend/src/environments/environment.prod.ts`:

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://tudominio.com/api'
};
```

## 🗄️ Paso 8: Configurar Backups

### 8.1 Backup de Base de Datos (Cron Job)

Crea un script `backup-db.sh`:

```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mysqldump -u usuario -pcontraseña base_de_datos > ~/backups/db_$DATE.sql
find ~/backups -name "db_*.sql" -mtime +7 -delete
```

Añade un cron job en el panel:

```
0 2 * * * ~/backup-db.sh
```

### 8.2 Backup de Archivos

Si usas almacenamiento local, configura backups a S3 o Google Drive.

## ✅ Paso 9: Verificar Instalación

1. Visita `https://tudominio.com/api/`
2. Deberías ver un error 404 de Laravel (es normal)
3. Prueba el endpoint: `https://tudominio.com/api/me`
4. Deberías recibir error 401 (no autenticado) - esto confirma que la API funciona

## 🧪 Paso 10: Crear Usuario Administrador

```bash
php artisan tinker
```

```php
$user = new App\Models\User;
$user->name = 'Admin';
$user->email = 'admin@tudominio.com';
$user->password = bcrypt('tu_contraseña_segura');
$user->role = 'admin';
$user->save();
```

## 🚨 Solución de Problemas Comunes

### Error 500

- Verifica permisos de `storage/` y `bootstrap/cache/`
- Revisa logs en `storage/logs/laravel.log`
- Verifica que `.env` esté configurado correctamente

### Error de Base de Datos

- Verifica credenciales en `.env`
- Asegúrate de que el usuario de BD tiene todos los permisos
- Verifica que el host sea `localhost` (no 127.0.0.1)

### Archivos No se Suben

- Verifica permisos de `storage/app/public`
- Ejecuta `php artisan storage:link` de nuevo
- Verifica que `FILESYSTEM_DISK` esté en `public` o `s3`

### CORS Errors

- Añade tu dominio a `SANCTUM_STATEFUL_DOMAINS` en `.env`
- Limpia caché: `php artisan config:clear`

## 📊 Monitoreo y Mantenimiento

### Logs

```bash
tail -f storage/logs/laravel.log
```

### Limpiar Caché

```bash
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear
```

### Actualizar Aplicación

```bash
git pull origin main
composer install --no-dev
php artisan migrate --force
php artisan config:cache
php artisan route:cache
```

## 🔐 Seguridad Adicional

1. **Ocultar versión de PHP**: En `.htaccess` añade `ServerSignature Off`
2. **Proteger archivos sensibles**: Asegúrate de que `.env` no sea accesible
3. **Firewall**: Usa el firewall de Hostinger si está disponible
4. **Rate Limiting**: Laravel incluye rate limiting por defecto
5. **Auditoría**: Revisa logs regularmente

## 📞 Soporte

Si encuentras problemas:
1. Revisa los logs en `storage/logs/`
2. Contacta al soporte de Hostinger para problemas del servidor
3. Consulta la documentación de Laravel: https://laravel.com/docs

---

**¡Listo!** Tu CRM de Spa Médico debería estar funcionando en Hostinger.
