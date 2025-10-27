// Define la URL base de tu API (Backend en puerto 4000 + prefijo de rutas)
const BASE_URL = "http://localhost:4000/api";

// ==================== REGISTRO ====================

export async function registrarUsuario(payload) {
  const r = await fetch(`${BASE_URL}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || "No se pudo registrar");
  return data;
}

export async function verificarRegistro2FA({ tempToken, codigo }) {
  const r = await fetch(`${BASE_URL}/users/register/2fa/verificar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tempToken, codigo }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || "Código inválido o expirado");
  return data;
}

export async function reenviarRegistro2FA({ tempToken }) {
  const r = await fetch(`${BASE_URL}/users/register/2fa/reenviar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tempToken }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || "No se pudo reenviar");
  return data;
}

// ==================== LOGIN ====================

export async function loginUsuario({ username, contrasena }) {
  const r = await fetch(`${BASE_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, contrasena }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || "Credenciales inválidas");
  return data;
}

export async function verificarLogin2FA({ tempToken, codigo }) {
  const r = await fetch(`${BASE_URL}/users/login/2fa/verificar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tempToken, codigo }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || "Código inválido o expirado");
  return data;
}

export async function reenviarLogin2FA({ tempToken }) {
  const r = await fetch(`${BASE_URL}/users/login/2fa/reenviar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tempToken }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || "No se pudo reenviar");
  return data;
}

// ==================== RUTAS PROTEGIDAS ====================

export async function obtenerPerfil(token) {
  const r = await fetch(`${BASE_URL}/protected/perfil`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || "No se pudo obtener el perfil");
  return data;
}

export async function actualizarPerfil(token, datosActualizados) {
  const r = await fetch(`${BASE_URL}/protected/perfil`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(datosActualizados),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || "No se pudo actualizar el perfil");
  return data;
}

export async function verificarToken(token) {
  const r = await fetch(`${BASE_URL}/protected/verificar-token`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || "Token inválido");
  return data;
}

// ==================== UTILIDADES ====================

export function guardarToken(token) {
  localStorage.setItem('authToken', token);
}

export function obtenerToken() {
  return localStorage.getItem('authToken');
}

export function eliminarToken() {
  localStorage.removeItem('authToken');
}

export function estaAutenticado() {
  return !!obtenerToken();
}