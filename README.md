# 🚀 Backend Profesional con Node.js, Express, MongoDB Atlas y JWT

API RESTful completa desarrollada con Node.js y Express, conectada a MongoDB Atlas, implementando autenticación JWT, gestión de usuarios, CRUD de productos y sistema de contacto.

## 📋 Descripción

Este proyecto forma parte de un laboratorio Full Stack donde se construye un backend profesional capaz de servir como API para una aplicación React.

Incluye:

- 🔐 Autenticación JWT
- 👤 Registro e inicio de sesión de usuarios
- 🛒 CRUD completo de productos
- 📩 Sistema de mensajes de contacto
- 🍃 MongoDB Atlas como base de datos
- 🛡️ Middleware de autenticación y validación
- 🌐 API RESTful escalable
- ⚙️ Variables de entorno seguras

---

## 🏗️ Arquitectura

```text
Frontend React
      │
      ▼
Node.js + Express
      │
      ▼
MongoDB Atlas
```

---

## 📂 Estructura del Proyecto

```text
backend/
│
├── config/
│   └── database.js
│
├── controllers/
│   ├── authController.js
│   ├── productController.js
│   └── contactController.js
│
├── middleware/
│   ├── authMiddleware.js
│   ├── logger.js
│   └── validationMiddleware.js
│
├── models/
│   ├── User.js
│   ├── Product.js
│   └── ContactMessage.js
│
├── routes/
│   ├── auth.js
│   ├── products.js
│   └── contact.js
│
├── scripts/
│
├── utils/
│
├── .env
├── .gitignore
├── package.json
└── server.js
```

---

## 🛠️ Tecnologías Utilizadas

### Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- dotenv
- cors

### Desarrollo

- Nodemon

---

## ⚙️ Instalación

### Clonar repositorio

```bash
git clone https://github.com/Sir-Gabriel90xp/backend-profesional-con-Node.js-Express-MongoDB-Atlas-y-JWT.git
```

Entrar al proyecto:

```bash
cd backend-profesional-con-Node.js-Express-MongoDB-Atlas-y-JWT
```

Instalar dependencias:

```bash
npm install
```

---

## 🔐 Variables de Entorno

Crear archivo `.env`

```env
PORT=5000

MONGO_URI=tu_cadena_de_conexion_mongodb

JWT_SECRET=tu_clave_secreta_jwt

FRONTEND_URL=http://localhost:3000
```

---

## ▶️ Ejecutar Proyecto

Modo desarrollo:

```bash
npm run dev
```

Modo producción:

```bash
npm start
```

---

## 📡 Endpoints Principales

### Autenticación

#### Registro

```http
POST /api/auth/register
```

#### Login

```http
POST /api/auth/login
```

#### Perfil

```http
GET /api/auth/profile
```

---

### Productos

#### Obtener productos

```http
GET /api/products
```

#### Obtener producto por ID

```http
GET /api/products/:id
```

#### Crear producto

```http
POST /api/products
```

#### Actualizar producto

```http
PUT /api/products/:id
```

#### Eliminar producto

```http
DELETE /api/products/:id
```

---

### Contacto

#### Enviar mensaje

```http
POST /api/contact
```

#### Obtener mensajes

```http
GET /api/contact
```

---

## 🔒 Seguridad

- Contraseñas encriptadas con bcrypt
- Autenticación basada en JWT
- Variables sensibles protegidas mediante `.env`
- Middleware de autorización
- Protección de rutas privadas

---

## 📦 Base de Datos

MongoDB Atlas es utilizado para almacenar:

### Usuarios

```json
{
  "name": "Gabriel",
  "email": "gabriel@email.com",
  "password": "hashed_password",
  "role": "user"
}
```

### Productos

```json
{
  "name": "Laptop",
  "price": 50000,
  "stock": 10
}
```

### Mensajes de Contacto

```json
{
  "name": "Cliente",
  "email": "cliente@email.com",
  "subject": "Consulta",
  "message": "Necesito información"
}
```

---

## 🚀 Futuras Mejoras

- Subida de imágenes con Cloudinary
- Roles y permisos avanzados
- Dashboard administrativo
- Logs avanzados
- Docker
- Tests automatizados
- CI/CD con GitHub Actions

---

## 👨‍💻 Autor

**Gabriel (Sir-Gabriel90xp)**

GitHub:
👉 https://github.com/Sir-Gabriel90xp

---

## 📄 Licencia

Este proyecto fue desarrollado con fines educativos y de aprendizaje Full Stack utilizando Node.js, Express y MongoDB Atlas.
