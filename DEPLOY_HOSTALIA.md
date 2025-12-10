# Guía de Despliegue en Hostalia

Esta guía te ayudará a desplegar el CRM de Spa Médico en un servidor Hostalia (hosting compartido).

## 📋 Requisitos Previos

- Cuenta de Hostalia con acceso a:
  - Panel de control (cPanel)
  - Acceso FTP/SFTP
  - Base de datos MySQL/MariaDB
  - PHP 8.1 o superior
- Cliente FTP (FileZilla, WinSCP)
- Acceso SSH (opcional, si tu plan lo incluye)

## 🚀 Paso 1: Preparar el Servidor

### 1.1 Acceder al cPanel

1. Ve a https://cpanel.tudominio.com o usa el enlace que te proporcionó Hostalia
2. Ingresa con tus credenciales de cPanel

### 1.2 Crear Base de Datos MySQL

1. En cPanel, busca **"Bases de datos MySQL"** o **"MySQL Databases"**
2. En la sección **"Crear nueva base de datos"**:
   - Nombre: `crm_spa_medico` (se creará como `tuusuario_crm_spa_medico`)
   - Click en **"Crear base de datos"**
3. En la sección **"Agregar nuevo usuario"**:
   - Usuario: `crm_admin`
   - Contraseña: Genera una contraseña segura y guárdala
   - Click en **"Crear usuario"**
4. En **"Agregar usuario a la base de datos"**:
   - Selecciona el usuario creado
   - Selecciona la base de datos creada
   - Click en **"Agregar"**
   - Marca **"TODOS LOS PRIVILEGIOS"**
   - Click en **"Realizar cambios"**

**📝 Anota estos datos:**
- Nombre de BD: `tuusuario_crm_spa_medico`
- Usuario BD: `tuusuario_crm_admin`
- Contraseña BD: (la que generaste) $Ow1P5Oqj~t8cina
- Host BD: `localhost`

### 1.3 Verificar Versión de PHP

1. En cPanel, busca **"Selector de PHP"** o **"MultiPHP Manager"**
2. Selecciona tu dominio
3. Cambia la versión a **PHP 8.1** o **8.2** (recomendado)
4. Click en **"Aplicar"**

### 1.4 Habilitar Extensiones PHP

1. En **"Selector de PHP"**, click en **"Opciones"**
2. Habilita las siguientes extensiones:
   - ✅ `mysqli`
   - ✅ `pdo_mysql`
   - ✅ `mbstring`
   - ✅ `openssl`
   - ✅ `fileinfo`
   - ✅ `curl`
   - ✅ `zip`
   - ✅ `gd` (para QR codes)
   - ✅ `xml`
   - ✅ `dom`
   - ✅ `xmlwriter`
3. Click en **"Guardar"**

### 1.5 Aumentar Límites PHP (Opcional pero Recomendado)

En **"Selector de PHP"** > **"Opciones"**, ajusta:
- `memory_limit`: 256M
- `upload_max_filesize`: 20M
- `post_max_size`: 20M
- `max_execution_time`: 300

## 📤 Paso 2: Preparar Archivos para Subir

### 2.1 En tu Computadora Local

1. Abre una terminal en la carpeta del proyecto:

```bash
cd C:\Users\edwin\Desktop\CRM\backend
```

2. Crea un archivo `.env` de producción:

```bash
# Windows PowerShell
Copy-Item .env.example .env.production
```

3. Edita `.env.production` con los datos de Hostalia:

```env
APP_NAME="CRM Spa Médico"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://tudominio.com

# Datos de tu base de datos de Hostalia
DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=tuusuario_crm_spa_medico
DB_USERNAME=tuusuario_crm_admin
DB_PASSWORD=tu_contraseña_de_bd

# Sistema de archivos
FILESYSTEM_DISK=public

# Dominios permitidos (tu dominio real)
SANCTUM_STATEFUL_DOMAINS=tudominio.com,www.tudominio.com

# Configuración de correo (opcional)
MAIL_MAILER=smtp
MAIL_HOST=smtp.hostalia.com
MAIL_PORT=587
MAIL_USERNAME=tucorreo@tudominio.com
MAIL_PASSWORD=tu_contraseña_email
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=noreply@tudominio.com
MAIL_FROM_NAME="${APP_NAME}"
```

4. Instala dependencias de producción:

```bash
composer install --no-dev --optimize-autoloader
```

5. Genera una clave de aplicación nueva:

```bash
php artisan key:generate
```

6. Copia el valor de `APP_KEY` del archivo `.env` local al `.env.production`

7. Crea un archivo ZIP con todo el backend:

```bash
# En Windows PowerShell
Compress-Archive -Path * -DestinationPath ..\backend-hostalia.zip
```

## 📁 Paso 3: Estructura de Carpetas en Hostalia

Hostalia usa esta estructura típica:
```
/home/tuusuario/
├── public_html/          # Carpeta pública (document root)
│   └── (aquí NO va Laravel directamente)
├── domains/
└── (otras carpetas)
```

**IMPORTANTE**: Laravel debe estar FUERA de `public_html` por seguridad.

## 📤 Paso 4: Subir Archivos por FTP

### 4.1 Conectar con FileZilla

1. Abre FileZilla
2. Configura la conexión:
   - **Host**: ftp.tudominio.com o la IP que te dio Hostalia
   - **Usuario**: Tu usuario de cPanel
   - **Contraseña**: Tu contraseña de cPanel
   - **Puerto**: 21 (FTP) o 22 (SFTP si está disponible)
3. Click en **"Conexión rápida"**

### 4.2 Crear Estructura de Carpetas

1. En FileZilla, lado derecho (servidor), navega a `/home/tuusuario/`
2. Crea una carpeta llamada `laravel`:
   - Click derecho > **"Crear directorio"** > Nombre: `laravel`

### 4.3 Subir Backend

1. En FileZilla, navega a la carpeta `laravel` que creaste
2. En el lado izquierdo (local), navega a `C:\Users\edwin\Desktop\CRM\`
3. Arrastra el archivo `backend-hostalia.zip` a la carpeta `laravel`
4. Espera a que termine la subida

### 4.4 Descomprimir en el Servidor

#### Opción A: Con cPanel File Manager (Recomendado)

1. En cPanel, abre **"Administrador de archivos"**
2. Navega a `/home/tuusuario/laravel/`
3. Click derecho en `backend-hostalia.zip`
4. Selecciona **"Extraer"**
5. Click en **"Extract Files"**
6. Elimina el archivo ZIP después de extraer

#### Opción B: Con SSH (si tienes acceso)

```bash
ssh tuusuario@tudominio.com
cd ~/laravel
unzip backend-hostalia.zip
rm backend-hostalia.zip
```

### 4.5 Configurar Permisos

En **cPanel File Manager**:

1. Selecciona la carpeta `storage`
2. Click en **"Permisos"** o **"Change Permissions"**
3. Marca: `755` para directorios
4. Click en **"Cambiar permisos de todos los subdirectorios"**
5. Click en **"Cambiar permisos"**

Repite para:
- `bootstrap/cache` → 755
- `storage/logs` → 755
- `storage/framework` → 755
- `storage/app` → 755

## ⚙️ Paso 5: Configurar el Backend

### 5.1 Renombrar archivo .env

En **File Manager**:
1. Navega a `/home/tuusuario/laravel/`
2. Busca el archivo `.env.production`
3. Click derecho > **"Rename"**
4. Cambia el nombre a `.env`

### 5.2 Ejecutar Migraciones

#### Opción A: Terminal SSH

```bash
cd ~/laravel
php artisan migrate --force
php artisan db:seed --force
```

#### Opción B: Crear archivo PHP temporal

Si no tienes SSH, crea un archivo `install.php` en `public_html`:

```php
<?php
// install.php - ELIMINAR DESPUÉS DE USAR
require_once(__DIR__ . '/../laravel/bootstrap/app.php');

$app->make(\Illuminate\Contracts\Console\Kernel::class)->bootstrap();

echo "Ejecutando migraciones...\n";
Artisan::call('migrate', ['--force' => true]);
echo Artisan::output();

echo "\nEjecutando seeders...\n";
Artisan::call('db:seed', ['--force' => true]);
echo Artisan::output();

echo "\nCreando enlace de storage...\n";
Artisan::call('storage:link');
echo Artisan::output();

echo "\nOptimizando...\n";
Artisan::call('config:cache');
Artisan::call('route:cache');
Artisan::call('view:cache');

echo "\n✅ Instalación completada. ELIMINA ESTE ARCHIVO.";
?>
```

Visita: `https://tudominio.com/install.php`

**⚠️ IMPORTANTE**: Elimina `install.php` inmediatamente después de usarlo.

### 5.3 Optimizar Aplicación

Si tienes SSH:

```bash
cd ~/laravel
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan optimize
```

## 🌐 Paso 6: Configurar Document Root

### 6.1 Apuntar el Dominio a la Carpeta Public

En **cPanel**:

1. Busca **"Dominios"** o **"Addon Domains"**
2. Click en el ícono de carpeta/lápiz junto a tu dominio
3. Cambia **"Document Root"** a: `/home/tuusuario/laravel/public`
4. Guarda los cambios

### 6.2 Crear Enlace Simbólico (Alternativa)

Si no puedes cambiar el document root, crea un enlace simbólico:

```bash
# Con SSH
cd ~/public_html
rm -rf *  # ⚠️ CUIDADO: Esto borra todo en public_html
ln -s ~/laravel/public/* .
```

O con File Manager:
1. Borra todo el contenido de `public_html`
2. Copia todo el contenido de `laravel/public/` a `public_html/`

### 6.3 Configurar .htaccess

Verifica que `public_html/.htaccess` contenga:

```apache
<IfModule mod_rewrite.c>
    <IfModule mod_negotiation.c>
        Options -MultiViews -Indexes
    </IfModule>

    RewriteEngine On

    # Force HTTPS
    RewriteCond %{HTTPS} off
    RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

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

# Deny access to sensitive files
<FilesMatch "^\.">
    Order allow,deny
    Deny from all
</FilesMatch>
```

## 🔐 Paso 7: Configurar SSL (HTTPS)

### 7.1 Activar SSL en cPanel

1. En cPanel, busca **"SSL/TLS"** o **"Let's Encrypt SSL"**
2. Selecciona tu dominio
3. Click en **"Instalar certificado SSL"** o **"Install Certificate"**
4. Espera a que se active (puede tardar unos minutos)

### 7.2 Forzar HTTPS

El `.htaccess` del paso anterior ya incluye la redirección HTTPS.

Verifica también en el `.env`:
```env
APP_URL=https://tudominio.com
```

## 👤 Paso 8: Crear Usuario Administrador

### Opción A: Con SSH

```bash
cd ~/laravel
php artisan tinker
```

Luego ejecuta:

```php
$user = new App\Models\User;
$user->name = 'Administrador';
$user->email = 'admin@tudominio.com';
$user->password = bcrypt('tu_contraseña_segura_123');
$user->role = 'admin';
$user->save();
exit
```

### Opción B: Con archivo PHP temporal

Crea `create-admin.php` en `public_html`:

```php
<?php
// create-admin.php - ELIMINAR DESPUÉS DE USAR
require_once(__DIR__ . '/../laravel/bootstrap/app.php');

$app->make(\Illuminate\Contracts\Console\Kernel::class)->bootstrap();

use App\Models\User;

$user = new User;
$user->name = 'Administrador';
$user->email = 'admin@tudominio.com';
$user->password = bcrypt('CambiarEstaContraseña123!');
$user->role = 'admin';
$user->save();

echo "✅ Usuario administrador creado:\n";
echo "Email: admin@tudominio.com\n";
echo "Contraseña: CambiarEstaContraseña123!\n";
echo "\n⚠️ ELIMINA ESTE ARCHIVO INMEDIATAMENTE";
?>
```

Visita: `https://tudominio.com/create-admin.php`

**⚠️ ELIMINA** el archivo inmediatamente.

## 📱 Paso 9: Desplegar Frontend Angular

### 9.1 Compilar Aplicación (En tu PC Local)

1. Edita `frontend/src/environments/environment.prod.ts`:

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://tudominio.com/api'
};
```

2. Compila:

```bash
cd frontend
npm install
npm run build --configuration production
```

3. Los archivos compilados estarán en `frontend/dist/frontend/browser/`

### 9.2 Opciones de Despliegue

#### Opción A: Subdominio Separado (Recomendado)

1. En cPanel, crea un subdominio: `app.tudominio.com`
2. Sube el contenido de `dist/frontend/browser/` a la carpeta del subdominio
3. Crea un archivo `.htaccess` en esa carpeta:

```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteBase /
    RewriteRule ^index\.html$ - [L]
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.html [L]
</IfModule>

# Force HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

#### Opción B: Carpeta /app en el Mismo Dominio

1. Crea carpeta `app` en `public_html/`
2. Sube archivos compilados a `public_html/app/`
3. Accede en: `https://tudominio.com/app/`

#### Opción C: Usar Servicio Externo (Más Fácil)

Usa **Vercel** o **Netlify** (gratis):

1. Sube tu proyecto a GitHub
2. Conecta tu repo en Vercel/Netlify
3. Configura la variable de entorno: `API_URL=https://tudominio.com/api`
4. Despliega automáticamente

## ✅ Paso 10: Verificar Instalación

### 10.1 Verificar Backend

Visita estas URLs:

1. `https://tudominio.com/` → Debería mostrar página de Laravel
2. `https://tudominio.com/api/` → Error 404 (normal)
3. `https://tudominio.com/api/me` → Error 401 "Unauthenticated" (correcto)

### 10.2 Verificar Frontend

1. Visita `https://app.tudominio.com/` (o donde desplegaste)
2. Deberías ver la página de login
3. Intenta iniciar sesión con:
   - Email: `admin@tudominio.com`
   - Password: (la que configuraste)

### 10.3 Probar Funcionalidad

1. Login exitoso ✅
2. Dashboard carga ✅
3. Crear un paciente ✅
4. Subir una foto ✅
5. Crear una cita ✅

## 🚨 Solución de Problemas

### Error 500 - Internal Server Error

**Solución:**

1. Verifica los logs:
   - cPanel > **"Error Log"** o **"Logs"**
   - Descarga y revisa `~/laravel/storage/logs/laravel.log`

2. Verifica permisos:
```bash
chmod -R 755 ~/laravel
chmod -R 775 ~/laravel/storage
chmod -R 775 ~/laravel/bootstrap/cache
```

3. Limpia caché:
```bash
cd ~/laravel
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear
```

### Error de Base de Datos

**Solución:**

1. Verifica credenciales en `.env`:
   - DB_HOST debe ser `localhost`
   - Usuario y BD deben tener el prefijo de tu cuenta
   - Contraseña correcta

2. Prueba conexión creando `test-db.php`:

```php
<?php
$host = 'localhost';
$db = 'tuusuario_crm_spa_medico';
$user = 'tuusuario_crm_admin';
$pass = 'tu_contraseña';

$conn = mysqli_connect($host, $user, $pass, $db);

if ($conn) {
    echo "✅ Conexión exitosa";
} else {
    echo "❌ Error: " . mysqli_connect_error();
}
?>
```

### Error: "No Application Encryption Key"

**Solución:**

```bash
cd ~/laravel
php artisan key:generate
php artisan config:cache
```

### Archivos No se Suben

**Solución:**

1. Verifica permisos:
```bash
chmod -R 775 ~/laravel/storage/app/public
```

2. Verifica enlace simbólico:
```bash
cd ~/laravel
php artisan storage:link
```

3. Verifica límites PHP en cPanel > **"Selector de PHP"** > **"Opciones"**

### CORS Errors en Frontend

**Solución:**

1. Verifica el archivo `.env`:
```env
SANCTUM_STATEFUL_DOMAINS=tudominio.com,app.tudominio.com,www.tudominio.com
```

2. Limpia caché:
```bash
php artisan config:cache
```

3. Verifica `config/cors.php`:
```php
'allowed_origins' => ['https://app.tudominio.com'],
```

### Error 404 en Rutas de Angular

**Solución:**

Verifica el `.htaccess` en la carpeta del frontend (ver Paso 9.2).

## 🔧 Mantenimiento

### Actualizar Aplicación

1. Haz cambios en tu PC local
2. Exporta solo archivos modificados
3. Sube por FTP
4. Si hay cambios en BD:
```bash
php artisan migrate --force
```
5. Limpia caché:
```bash
php artisan config:cache
php artisan route:cache
```

### Backup Automático

#### Backup de Base de Datos (Cron Job)

1. En cPanel > **"Cron Jobs"**
2. Añade:
   - Frecuencia: Diario a las 2 AM
   - Comando:
```bash
/usr/bin/mysqldump -u tuusuario_crm_admin -pTU_CONTRASEÑA tuusuario_crm_spa_medico > /home/tuusuario/backups/db_$(date +\%Y\%m\%d).sql
```

#### Backup de Archivos

1. En cPanel > **"Backup Wizard"**
2. Programa backups semanales
3. Descarga manualmente una vez al mes

### Monitorear Logs

Revisa periódicamente:
- `~/laravel/storage/logs/laravel.log`
- cPanel > **"Error Log"**

## 📊 Optimizaciones de Rendimiento

### 1. OPcache

En cPanel > **"Selector de PHP"** > **"Opciones"**:
- Activa `opcache`

### 2. Caché de Configuración

```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### 3. Cloudflare (Opcional)

1. Crea cuenta en Cloudflare (gratis)
2. Añade tu dominio
3. Cambia los nameservers en Hostalia
4. Activa modo CDN

## 🔐 Seguridad Adicional

### 1. Proteger Directorios Sensibles

Crea `.htaccess` en `~/laravel/`:

```apache
Order Deny,Allow
Deny from all
```

### 2. Deshabilitar Listado de Directorios

En `public_html/.htaccess`:

```apache
Options -Indexes
```

### 3. Ocultar Información de PHP

En cPanel > **"Selector de PHP"** > **"Opciones"**:
- `expose_php`: Off

### 4. Configurar Firewall de Aplicación

En cPanel > **"ModSecurity"** (si está disponible):
- Activa para tu dominio

### 5. Limitar Intentos de Login

Laravel incluye throttling por defecto, pero puedes ajustarlo en:
`app/Http/Kernel.php`

## 📞 Soporte

### Recursos

- **Documentación Laravel**: https://laravel.com/docs
- **Soporte Hostalia**: https://www.hostalia.com/soporte/
- **Panel cPanel**: https://cpanel.tudominio.com:2083

### Problemas Comunes

1. Si el sitio no carga: Revisa document root en cPanel
2. Si hay errores 500: Revisa logs en storage/logs/
3. Si no funciona SSL: Espera 15 minutos y limpia caché del navegador
4. Problemas de rendimiento: Activa caché y OPcache

## ✨ Checklist Final

- [x] Base de datos creada
- [x] PHP 8.1+ configurado
- [x] Extensiones PHP habilitadas
- [x] Archivos subidos y descomprimidos
- [x] Archivo .env configurado
- [x] Migraciones ejecutadas
- [x] Permisos configurados
- [x] Document root apuntando a /public
- [x] SSL activado y HTTPS forzado
- [x] Usuario admin creado
- [x] Frontend desplegado
- [x] Backup programado
- [x] Todo probado ✅

---

**¡Felicidades!** Tu CRM de Spa Médico está funcionando en Hostalia. 🎉

## 🆘 ¿Necesitas Ayuda?

Si encuentras problemas específicos de Hostalia:
1. Contacta su soporte técnico (tienen chat en vivo)
2. Menciona que usas Laravel 11 + PHP 8.1
3. Proporciona los logs del error

**Tiempo estimado de instalación**: 1-2 horas
