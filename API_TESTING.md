# API Endpoints - Testing Guide

Base URL: `http://localhost:8000/api`

## 🔐 Autenticación

### Login
```http
POST /login
Content-Type: application/json

{
  "email": "admin@crm.com",
  "password": "admin123"
}
```

**Response:**
```json
{
  "user": {
    "id": 1,
    "name": "Admin CRM",
    "email": "admin@crm.com",
    "role": "admin"
  },
  "token": "1|abc123..."
}
```

### Register Patient
```http
POST /register-patient
Content-Type: application/json

{
  "name": "Nuevo Paciente",
  "email": "nuevo@example.com",
  "password": "password123",
  "phone": "+34 600 000 000",
  "birthday": "1995-05-15"
}
```

### Get Current User
```http
GET /me
Authorization: Bearer {token}
```

### Logout
```http
POST /logout
Authorization: Bearer {token}
```

## 👥 Pacientes

### List Patients
```http
GET /patients
Authorization: Bearer {token}

# Con búsqueda
GET /patients?search=ana
```

### Get Patient
```http
GET /patients/1
Authorization: Bearer {token}
```

### Create Patient
```http
POST /patients
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "María Torres",
  "email": "maria@example.com",
  "phone": "+34 600 111 222",
  "birthday": "1988-12-10",
  "address": "Calle Test 123"
}
```

### Update Patient
```http
PUT /patients/1
Authorization: Bearer {token}
Content-Type: application/json

{
  "phone": "+34 600 999 888"
}
```

### Upload Photo
```http
POST /patients/1/upload-photo
Authorization: Bearer {token}
Content-Type: multipart/form-data

photo: [file]
type: before  # or: after, other
notes: "Primera sesión"
```

### Upload Document
```http
POST /patients/1/upload-document
Authorization: Bearer {token}
Content-Type: multipart/form-data

document: [file]
name: "Consentimiento informado"
type: consent  # or: contract, prescription, lab_result, other
requires_signature: true
```

### Sign Document
```http
POST /patients/1/documents/1/sign
Authorization: Bearer {token}
Content-Type: multipart/form-data

signature: [image file]
```

### Add Loyalty Points
```http
POST /patients/1/loyalty/add
Authorization: Bearer {token}
Content-Type: application/json

{
  "points": 10
}
```

### Redeem Loyalty Points
```http
POST /patients/1/loyalty/redeem
Authorization: Bearer {token}
Content-Type: application/json

{
  "points": 50
}
```

## 📦 Productos

### List Products
```http
GET /products
Authorization: Bearer {token}

# Filtros
GET /products?type=product  # or: service
GET /products?active=true
GET /products?search=crema
```

### Get Product
```http
GET /products/1
Authorization: Bearer {token}
```

### Create Product
```http
POST /products
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Producto Test",
  "sku": "PT-001",
  "description": "Descripción del producto",
  "price": 49.99,
  "stock": 100,
  "type": "product",
  "active": true
}
```

### Update Product
```http
PUT /products/1
Authorization: Bearer {token}
Content-Type: application/json

{
  "price": 45.00,
  "stock": 90
}
```

### Adjust Stock
```http
POST /products/1/adjust-stock
Authorization: Bearer {token}
Content-Type: application/json

{
  "quantity": 10,
  "type": "add"  # or: subtract, set
}
```

### Delete Product
```http
DELETE /products/1
Authorization: Bearer {token}
```

## 🛒 Ventas (TPV)

### List Sales
```http
GET /sales
Authorization: Bearer {token}

# Filtros
GET /sales?from=2025-10-01&to=2025-10-31
GET /sales?patient_id=1
GET /sales?status=completed
```

### Get Sale
```http
GET /sales/1
Authorization: Bearer {token}
```

### Create Sale (TPV)
```http
POST /sales
Authorization: Bearer {token}
Content-Type: application/json

{
  "patient_id": 1,
  "discount": 10.00,
  "payment_method": "card",
  "items": [
    {
      "product_id": 1,
      "quantity": 1
    },
    {
      "product_id": 4,
      "quantity": 2
    }
  ]
}
```

**Payment Methods:** `cash`, `card`, `transfer`, `other`

### Cancel Sale
```http
DELETE /sales/1
Authorization: Bearer {token}
```

### Get Statistics
```http
GET /sales-statistics
Authorization: Bearer {token}

# Con rango de fechas
GET /sales-statistics?from=2025-10-01&to=2025-10-31
```

## 📊 Usuarios de Prueba

| Rol | Email | Password |
|-----|-------|----------|
| Admin | admin@crm.com | admin123 |
| Doctor | doctor@crm.com | doctor123 |
| Staff | staff@crm.com | staff123 |
| Patient | ana@example.com | patient123 |
| Patient | carlos@example.com | patient123 |

## 🧪 Testing con cURL

### Login Example
```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@crm.com","password":"admin123"}'
```

### Get Patients (with token)
```bash
TOKEN="tu_token_aqui"
curl -X GET http://localhost:8000/api/patients \
  -H "Authorization: Bearer $TOKEN"
```

### Create Sale
```bash
TOKEN="tu_token_aqui"
curl -X POST http://localhost:8000/api/sales \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "patient_id": 1,
    "payment_method": "cash",
    "items": [
      {"product_id": 1, "quantity": 1},
      {"product_id": 4, "quantity": 2}
    ]
  }'
```

## 🔄 Common Response Codes

- `200 OK` - Success
- `201 Created` - Resource created
- `204 No Content` - Deleted successfully
- `400 Bad Request` - Validation error
- `401 Unauthorized` - Not authenticated
- `403 Forbidden` - Not authorized
- `404 Not Found` - Resource not found
- `500 Server Error` - Internal error

## 📝 Notes

- All authenticated endpoints require the `Authorization: Bearer {token}` header
- Tokens are obtained from the `/login` endpoint
- File uploads use `multipart/form-data`
- Dates are in `YYYY-MM-DD` format
- Prices are in decimal format (e.g., `49.99`)
