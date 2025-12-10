# 🚀 Guía de Despliegue - Frontend y Backend PHP Puro

## ✅ Estado Actual

### Frontend Angular - Compilado ✓
- **Ubicación**: `C:\Users\edwin\Desktop\CRM\frontend\dist\frontend\browser\`
- **Archivo ZIP**: `C:\Users\edwin\Desktop\CRM\frontend\frontend-produccion.zip`
- **API URL**: `https://41252429.servicio-online.net/backend/api`
- **Tamaño**: ~187 KB (bundle comprimido)

### Backend PHP Puro - Listo ✓
- **Ubicación**: `C:\Users\edwin\Desktop\CRM\backend-php-puro\`
- **Base de Datos**: Hostalia configurada
- **URL Servidor**: `https://41252429.servicio-online.net/backend`

---

## 📤 Paso 1: Subir Backend PHP Puro

### A. Via FTP (FileZilla)

1. **Conectar a Hostalia:**
   - Host: `ftp.41252429.servicio-online.net`
   - Usuario: Tu usuario de FTP
   - Puerto: 21 (FTP) o 22 (SFTP)

2. **Subir carpeta backend:**
   ```
   Local: C:\Users\edwin\Desktop\CRM\backend-php-puro\
   Remoto: /httpdocs/backend/
   ```

3. **Estructura en el servidor:**
   ```
   /httpdocs/
   └── backend/
       ├── api/
       ├── config/
       ├── core/
       ├── public/
       ├── .env
       ├── .htaccess
       └── install.sql
   ```

### B. Configurar Permisos

En el servidor, asegúrate de que estas carpetas tengan permisos de escritura (755):

```bash
chmod 755 backend/storage
chmod 755 backend/logs
chmod 755 backend/uploads
```

### C. Verificar Instalación

Visita: `https://41252429.servicio-online.net/backend/test.php`

Deberías ver todos los tests pasando ✓

---

## 📤 Paso 2: Subir Frontend Angular

### A. Descomprimir ZIP

1. Descomprime `frontend-produccion.zip` en tu PC
2. Verás estos archivos:
   ```
   browser/
   ├── index.html
   ├── main-P633T4JA.js
   ├── styles-QYHQGFXB.css
   ├── polyfills-SDVVQGWK.js
   └── ...
   ```

### B. Subir via FTP

**Opción 1: Carpeta separada (Recomendado)**
```
Remoto: /httpdocs/app/
```

**Opción 2: Raíz del dominio**
```
Remoto: /httpdocs/
```

### C. Crear .htaccess para Angular

Sube este archivo `.htaccess` en la carpeta del frontend:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Si el archivo existe, servir directamente
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  
  # Redirigir todo a index.html
  RewriteRule ^(.*)$ index.html [L]
</IfModule>

# Habilitar compresión gzip
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>

# Cache para archivos estáticos
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType application/x-javascript "access plus 1 month"
  ExpiresByType text/javascript "access plus 1 month"
</IfModule>

# Headers de seguridad
Header set X-Content-Type-Options "nosniff"
Header set X-Frame-Options "SAMEORIGIN"
Header set X-XSS-Protection "1; mode=block"
```

---

## 🌐 Paso 3: Configurar URLs

### A. Opción 1: Usar Carpetas (Más Simple)

```
Frontend: https://41252429.servicio-online.net/app/
Backend:  https://41252429.servicio-online.net/backend/api
```

**Ventaja**: No requiere configuración extra

### B. Opción 2: Usar Subdominios (Más Profesional)

1. **En cPanel > Subdominios**, crear:
   - `app.41252429.servicio-online.net` → apunta a `/httpdocs/app/`
   - `api.41252429.servicio-online.net` → apunta a `/httpdocs/backend/public/`

2. **Actualizar CORS en backend** (`.env`):
   ```env
   CORS_ALLOWED_ORIGINS=https://app.41252429.servicio-online.net,http://localhost:4200
   ```

3. **URLs finales:**
   ```
   Frontend: https://app.41252429.servicio-online.net/
   Backend:  https://api.41252429.servicio-online.net/api
   ```

---

## ✅ Paso 4: Verificar Funcionamiento

### 1. Backend
```bash
# Test general
https://41252429.servicio-online.net/backend/test.php

# Endpoint de login
https://41252429.servicio-online.net/backend/api/login

# Debería retornar: 
# {"error":"Validation failed: El campo email es requerido..."}
```

### 2. Frontend
```bash
# Página principal
https://41252429.servicio-online.net/app/

# Debería cargar la aplicación Angular
# Si ves "Cannot GET /app/algo" → falta .htaccess
```

### 3. Integración
1. Abre el frontend
2. Intenta hacer login con:
   - Email: `admin@crmmedico.com`
   - Password: `admin123`
3. Debería entrar al dashboard

---

## 🔧 Solución de Problemas Comunes

### Error 404 en rutas Angular
**Problema**: Al recargar `/app/dashboard` da 404

**Solución**: Falta `.htaccess` en carpeta del frontend. Súbelo con el contenido del Paso 2.C

### Error CORS
**Problema**: "Access to XMLHttpRequest blocked by CORS policy"

**Solución**: 
1. Verifica `CORS_ALLOWED_ORIGINS` en `/backend/.env`
2. Debe incluir la URL exacta del frontend
3. Si cambias, reinicia Apache o espera 5 minutos

### Backend no conecta a BD
**Problema**: "Database connection failed"

**Solución**:
1. Verifica credenciales en `/backend/.env`:
   ```env
   DB_HOST=PMYSQL188.dns-servicio.com
   DB_NAME=10968060_crm_spa_medico
   DB_USER=crm_admin
   DB_PASS=$Ow1P5Oqj~t8cina
   ```
2. Verifica que la BD existe en cPanel > MySQL

### Error 500 en backend
**Problema**: Error 500 al llamar API

**Solución**:
1. Revisa logs: `/backend/storage/logs/app.log`
2. Verifica permisos:
   ```bash
   chmod 755 backend/storage
   chmod 755 backend/logs
   ```

---

## 📝 Checklist Final

- [ ] Backend subido a `/httpdocs/backend/`
- [ ] `.env` configurado con datos de Hostalia
- [ ] `install.sql` ejecutado (test.php pasa)
- [ ] Frontend subido a `/httpdocs/app/`
- [ ] `.htaccess` creado en carpeta frontend
- [ ] URLs de frontend/backend configuradas
- [ ] CORS configurado correctamente
- [ ] Login funciona correctamente
- [ ] Dashboard carga datos
- [ ] SSL/HTTPS activo

---

## 🎉 ¡Listo!

Tu aplicación CRM está desplegada en producción:

**Frontend**: https://41252429.servicio-online.net/app/  
**Backend**: https://41252429.servicio-online.net/backend/api

**Credenciales Admin**:
- Email: `admin@crmmedico.com`
- Password: `admin123`

---

## 📊 Próximos Pasos Opcionales

1. **Dominio personalizado**: Configura `spa-medico.com` en vez de IP
2. **SSL Certificado**: Ya viene con Hostalia (Let's Encrypt)
3. **Backup automático**: Programa en cPanel > Cron Jobs
4. **Monitoreo**: Instala Google Analytics
5. **CDN**: Usa Cloudflare para mejorar velocidad

---

**Nota**: Guarda este archivo como referencia para futuras actualizaciones.
