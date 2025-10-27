# Frontend UMI - Sistema de Autenticación con 2FA y Google OAuth

Frontend desarrollado en React con sistema completo de autenticación de dos factores (2FA) por correo electrónico y autenticación con Google OAuth 2.0.

## 🚀 Características

✅ **Registro de usuarios** con validación completa de datos
✅ **Autenticación 2FA** por correo electrónico en registro y login
✅ **Login con Google OAuth 2.0**
✅ **Gestión de sesión** con JWT y Context API
✅ **Rutas protegidas** con React Router
✅ **Dashboard de usuario** con información de la cuenta
✅ **Perfil editable** de usuario
✅ **Diseño responsive** y moderno
✅ **Validación en tiempo real** de formularios

## 📋 Requisitos Previos

- Node.js (v14 o superior)
- npm o yarn
- Backend UMI corriendo en `http://localhost:4000`

## 🔧 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/Gilberto625/front-umi.git
cd front-umi
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar el backend

Asegúrate de que el backend esté corriendo en `http://localhost:4000`.
La URL del backend está configurada en `src/Servicios/autenticacion.js`

### 4. Iniciar la aplicación

```bash
npm start
```

La aplicación se abrirá en `http://localhost:3000`

## 🗺️ Rutas de la Aplicación

### Rutas Públicas
- `/login` → Página de inicio de sesión
- `/registro` → Página de registro de usuarios
- `/auth/google/success` → Callback de Google OAuth

### Rutas Protegidas
- `/dashboard` → Dashboard principal del usuario
- `/perfil` → Página de edición de perfil

## 🔐 Flujos de Autenticación

### Registro
1. Completar formulario → 2. Recibir código por email → 3. Verificar código 2FA

### Login
1. Ingresar credenciales → 2. Recibir código 2FA → 3. Verificar código → 4. Acceso al dashboard

### Google OAuth
1. Click en "Continuar con Google" → 2. Autorizar → 3. Redirección automática

## 📦 Scripts Disponibles

```bash
npm start     # Iniciar en desarrollo
npm run build # Build de producción
npm test      # Ejecutar tests
```

## 🛡️ Seguridad

- Validación de formularios
- Tokens JWT en localStorage
- Rutas protegidas con `ProtectedRoute`
- Verificación automática de sesión
- Logout automático si token inválido

## 👤 Autor

**Gilberto625**

---

Desarrollado con ❤️ usando React
