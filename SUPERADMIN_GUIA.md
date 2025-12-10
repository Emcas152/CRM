# 🔐 Guía de Superadmin - CRM V Medical Spa

## ✅ Sistema Completamente Implementado

El rol de **Superadmin** ha sido implementado con acceso total al sistema.

---

## 📋 Paso 1: Crear el Usuario Superadmin

### Opción A - Crear Superadmin (Recomendado)

Abre tu navegador y accede a:

```
http://localhost/backend-php-puro/public/create-superadmin.php
```

O si estás en producción:

```
https://41252429.servicio-online.net/backend-php-puro/public/create-superadmin.php
```

Este script:
- ✅ Crea el usuario superadmin si no existe
- ✅ Actualiza la contraseña si ya existe
- ✅ Verifica que todo esté correcto

### Opción B - Crear Todos los Usuarios de Prueba

```
http://localhost/backend-php-puro/public/seed-data.php
```

Esto creará:
- ✅ superadmin@crm.com / superadmin123
- ✅ admin@crm.com / admin123
- ✅ doctor@crm.com / doctor123
- ✅ staff@crm.com / staff123
- ✅ patient@crm.com / patient123

---

## 🔍 Paso 2: Verificar que Todo Funcione

Accede a:

```
http://localhost/backend-php-puro/public/debug-login.php
```

Este script te mostrará:
- ✅ Todos los usuarios en la base de datos
- ✅ Si el superadmin existe
- ✅ Si la contraseña es correcta (superadmin123)
- ✅ Si el token JWT se genera correctamente

**Resultado Esperado:**
- ✅ Usuario encontrado
- ✅ CONTRASEÑA CORRECTA (verde)
- ✅ Token JWT generado exitosamente

---

## 🚀 Paso 3: Iniciar Sesión

### Credenciales del Superadmin:

```
Email:    superadmin@crm.com
Password: superadmin123
```

1. Ve a: `http://localhost:4200/login`
2. Ingresa las credenciales
3. Click en "Iniciar sesión"

---

## 🎯 Permisos del Superadmin

### Acceso Total a Todas las Rutas:

✅ **Dashboard** - Vista general del sistema
✅ **Pacientes** - Crear, editar, eliminar, ver
✅ **Productos** - Gestión completa de inventario
✅ **POS/Ventas** - Sistema de punto de venta
✅ **Citas** - Gestión de appointments
✅ **Usuarios** - CRUD completo de usuarios
✅ **Perfil** - Gestión de perfil propio

### Gestión de Usuarios (Privilegios Especiales):

El superadmin puede:

1. **Crear usuarios de cualquier rol:**
   - ✅ Superadmin
   - ✅ Admin
   - ✅ Doctor
   - ✅ Staff
   - ✅ Patient

2. **Editar cualquier usuario:**
   - ✅ Cambiar nombre, email, teléfono
   - ✅ Cambiar rol (incluso a superadmin)
   - ✅ Resetear contraseñas
   - ✅ Activar/Desactivar usuarios

3. **Eliminar cualquier usuario:**
   - ✅ Puede eliminar cualquier rol (excepto a sí mismo)
   - ✅ Puede eliminar otros superadmins

---

## 🔒 Reglas de Seguridad

### Jerarquía de Roles:

```
SUPERADMIN > ADMIN > DOCTOR > STAFF > PATIENT
```

### Restricciones Importantes:

1. **Solo Superadmin puede:**
   - ✅ Crear otros superadmins
   - ✅ Modificar otros superadmins
   - ✅ Eliminar otros superadmins

2. **Admin puede:**
   - ✅ Crear/modificar/eliminar: admin, doctor, staff, patient
   - ❌ NO puede gestionar superadmins

3. **Protecciones:**
   - ❌ No puedes eliminar tu propio usuario
   - ✅ Validación de emails únicos
   - ✅ Contraseñas con hash bcrypt
   - ✅ Tokens JWT seguros

---

## 📡 API de Usuarios

### Endpoint: `/api/users`

**Acceso:** Superadmin, Admin

### Listar Usuarios
```http
GET /api/users
GET /api/users?role=admin
GET /api/users?search=nombre
```

### Ver Usuario
```http
GET /api/users/1
```

### Crear Usuario
```http
POST /api/users
Content-Type: application/json

{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "password123",
  "role": "admin",
  "phone": "555-1234"
}
```

### Actualizar Usuario
```http
PUT /api/users/1
Content-Type: application/json

{
  "name": "Juan Actualizado",
  "email": "juan.nuevo@example.com",
  "role": "doctor",
  "phone": "555-5678",
  "active": true,
  "password": "nuevapass123"
}
```

### Eliminar Usuario
```http
DELETE /api/users/1
```

---

## 🛠️ Solución de Problemas

### Problema: "Credenciales incorrectas"

**Solución 1:** Crear/actualizar el usuario
```
http://localhost/backend-php-puro/public/create-superadmin.php
```

**Solución 2:** Verificar el diagnóstico
```
http://localhost/backend-php-puro/public/debug-login.php
```

### Problema: La página se congela al hacer login

**Causa:** El usuario no existe en la base de datos

**Solución:**
1. Ve a `debug-login.php`
2. Verifica si el usuario existe
3. Si no existe, ejecuta `create-superadmin.php`

### Problema: "Acceso denegado" al entrar a una ruta

**Causa:** El frontend no reconoce el rol superadmin

**Solución:**
1. Cierra sesión
2. Limpia el localStorage del navegador
3. Vuelve a hacer login

---

## 📁 Archivos Importantes

### Frontend:
- `src/app/core/services/auth.ts` - Servicio de autenticación
- `src/app/core/guards/role.guard.ts` - Guard de roles
- `src/app/app.routes.ts` - Rutas del sistema
- `src/app/features/users/` - Componentes de gestión de usuarios

### Backend:
- `backend-php-puro/api/users/index.php` - CRUD de usuarios
- `backend-php-puro/api/auth/login.php` - Login
- `backend-php-puro/public/create-superadmin.php` - Crear superadmin
- `backend-php-puro/public/debug-login.php` - Diagnóstico
- `backend-php-puro/public/seed-data.php` - Datos de prueba

---

## ✅ Checklist de Verificación

Antes de usar el sistema, verifica:

- [ ] ¿Ejecutaste `create-superadmin.php`?
- [ ] ¿El script mostró "success: true"?
- [ ] ¿`debug-login.php` muestra "CONTRASEÑA CORRECTA"?
- [ ] ¿Puedes hacer login con superadmin@crm.com?
- [ ] ¿Ves el menú "Usuarios" en el sidebar?
- [ ] ¿Puedes acceder a todas las rutas sin errores?

---

## 🎨 UI/UX

### Logo del Login
- Desktop: **450px** de ancho
- Mobile: **320px** de ancho
- Archivo: `/assets/logo.png`

### Dashboard
- Logo horizontal dorado (dark mode)
- Logo horizontal oscuro (light mode)
- Toggle de tema en la esquina superior derecha

---

## 📞 Soporte

Si tienes problemas:

1. **Ejecuta el diagnóstico:**
   ```
   http://localhost/backend-php-puro/public/debug-login.php
   ```

2. **Revisa los logs del backend:**
   ```
   backend-php-puro/api/logs/errors.log
   ```

3. **Revisa la consola del navegador:**
   - F12 → Console
   - Busca errores en rojo

---

**Última actualización:** 2025-11-28
**Estado:** ✅ Producción Ready
**Versión:** 1.0.0
