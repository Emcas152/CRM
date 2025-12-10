# Instrucciones de Despliegue - CRM Spa Médico

## Configuración Aplicada

### Frontend
- **Base URL**: `/crm/`
- **API Backend**: `https://41252429.servicio-online.net/backend/public/api`
- **Archivos construidos**: `frontend/dist/frontend/`

### Estructura del Servidor
```
https://41252429.servicio-online.net/
├── crm/                    ← Frontend Angular (carpeta dist/frontend/)
│   ├── index.html
│   ├── .htaccess
│   ├── browser/
│   │   ├── assets/
│   │   └── *.js, *.css
│   └── server/
└── backend/                ← Backend PHP/Laravel
    └── public/
        └── api/
```

## Pasos para Desplegar

### 1. Subir el Frontend

Sube **todo el contenido** de la carpeta `frontend/dist/frontend/` a tu servidor en la ruta `/crm/`:

```bash
# Contenido a subir desde: frontend/dist/frontend/
# Destino en servidor: /public_html/crm/ (o /htdocs/crm/ según tu hosting)

- index.html
- .htaccess          ← ¡IMPORTANTE! Para las rutas de Angular
- browser/
- server/
```

### 2. Verificar el Backend

Asegúrate de que tu backend esté accesible en:
```
https://41252429.servicio-online.net/backend/public/api
```

### 3. Configurar CORS en el Backend

Verifica que el archivo de configuración CORS del backend permita peticiones desde:
```
https://41252429.servicio-online.net
```

Si usas Laravel, revisa:
- `backend/config/cors.php`
- Debe permitir el origen de tu dominio

Si usas PHP puro, añade estos headers al inicio de tus archivos API:
```php
header('Access-Control-Allow-Origin: https://41252429.servicio-online.net');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Credentials: true');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
```

### 4. Verificar Configuración del Servidor Web

#### Apache (.htaccess)
El archivo `.htaccess` ya está incluido en el build. Asegúrate de que:
- El módulo `mod_rewrite` esté habilitado
- `AllowOverride All` esté configurado en tu virtual host

#### Nginx
Si usas Nginx, necesitarás esta configuración:

```nginx
location /crm {
    alias /ruta/a/tu/servidor/crm;
    try_files $uri $uri/ /crm/index.html;

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

## Verificación Post-Despliegue

1. **Verifica que el sitio carga**:
   - Accede a: `https://41252429.servicio-online.net/crm/`
   - Deberías ver la pantalla de login

2. **Verifica los recursos**:
   - Abre DevTools (F12) → Network
   - Verifica que todos los archivos JS y CSS se carguen desde `/crm/`
   - No deberían haber errores 404

3. **Verifica el API**:
   - En la consola del navegador, verifica que las llamadas API vayan a:
   - `https://41252429.servicio-online.net/backend/public/api/...`

4. **Prueba la navegación**:
   - Navega por diferentes páginas
   - Refresca el navegador (F5) en una ruta interna
   - Las rutas deberían funcionar correctamente (no 404)

## Problemas Comunes

### Error 404 en las rutas
- **Causa**: El `.htaccess` no está funcionando
- **Solución**: Verifica que `mod_rewrite` esté habilitado y que `AllowOverride` permita `.htaccess`

### Recursos no cargan (404 en CSS/JS)
- **Causa**: El `base href` no está correcto
- **Solución**: El archivo ya está configurado con `<base href="/crm/">`. Verifica que hayas subido TODA la carpeta `dist/frontend/`

### Errores CORS
- **Causa**: El backend no permite peticiones desde tu dominio
- **Solución**: Configura CORS en el backend (ver sección 3)

### Las imágenes no cargan
- **Causa**: Rutas absolutas en lugar de relativas
- **Solución**: Verifica que uses `assets/...` en lugar de `/assets/...`

## Reconstruir la Aplicación

Si necesitas hacer cambios y reconstruir:

```bash
# Entrar a la carpeta del frontend
cd frontend

# Reconstruir para producción
npm run build

# Los archivos estarán en: frontend/dist/frontend/
```

## Credenciales de Prueba

Después del despliegue, puedes probar con estas credenciales:

- **Superadmin**: `superadmin@crm.com` / `superadmin123`
- **Admin**: `admin@crm.com` / `admin123`
- **Doctor**: `doctor@crm.com` / `doctor123`
- **Personal**: `staff@crm.com` / `staff123`
- **Paciente**: `patient@crm.com` / `patient123`

---

**Nota**: Las advertencias sobre `*.entry.js` durante el build son normales y no afectan el funcionamiento de la aplicación.
