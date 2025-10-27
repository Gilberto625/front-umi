import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CampoTexto from "./CampoTexto";
import CampoContrasena from "./Campocontrasena";
import FormularioCodigo2FA from "./FormularioCodigo2FA";
import { loginUsuario, verificarLogin2FA } from "../Servicios/autenticacion";
import { useAuth } from "../context/AuthContext";
import "../Style/formulario.css";

export default function LoginFormulario() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [valores, setValores] = useState({
    username: "",
    contrasena: "",
  });

  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [mensajeGeneral, setMensajeGeneral] = useState("");

  // Estado 2FA
  const [otpActivo, setOtpActivo] = useState(false);
  const [otpTempToken, setOtpTempToken] = useState(null);
  const [otpCanal, setOtpCanal] = useState(null);
  const [otpDestino, setOtpDestino] = useState(null);

  const actualizar = (e) => {
    const { name, value } = e.target;
    setValores((v) => ({ ...v, [name]: value }));
  };

  const validar = () => {
    const e = {};

    if (!valores.username.trim()) {
      e.username = "El nombre de usuario o email es obligatorio.";
    }

    if (!valores.contrasena) {
      e.contrasena = "La contraseña es obligatoria.";
    }

    setErrores(e);
    return Object.keys(e).length === 0;
  };

  const enviar = async (e) => {
    e.preventDefault();
    setMensajeGeneral("");
    if (!validar()) return;

    try {
      setEnviando(true);

      // Paso 1: Verificar credenciales
      const res = await loginUsuario({
        username: valores.username,
        contrasena: valores.contrasena,
      });

      // Si requiere 2FA
      if (res?.requires2fa) {
        setOtpActivo(true);
        setOtpTempToken(res.tempToken);
        setOtpCanal(res.canal);
        setOtpDestino(res.destino);
        setMensajeGeneral("📨 Revisa tu código de verificación.");
        return;
      }

      // Login sin 2FA (en caso de que lo implementes así)
      if (res?.token && res?.usuario) {
        login(res.token, res.usuario);
        setMensajeGeneral("✅ Inicio de sesión exitoso.");
        setTimeout(() => navigate("/dashboard"), 1000);
      }
    } catch (err) {
      setMensajeGeneral("❌ " + (err.message || "Credenciales inválidas"));
    } finally {
      setEnviando(false);
    }
  };

  const completar2FA = async () => {
    // Esta función se llama desde FormularioCodigo2FA cuando se verifica el código
    // El componente hijo ya maneja la verificación, aquí recibimos la confirmación
    setMensajeGeneral("✅ Inicio de sesión exitoso.");
    setTimeout(() => navigate("/dashboard"), 1000);
  };

  return (
    <div className="fondo-gradiente">
      <div className="contenedor-formulario">
        <div className="encabezado">
          <h1 className="titulo">Iniciar Sesión</h1>
          <p className="subtitulo">Accede a tu cuenta</p>
        </div>

        {mensajeGeneral && (
          <div className="mensaje-general">{mensajeGeneral}</div>
        )}

        {!otpActivo ? (
          <form onSubmit={enviar} noValidate>
            <div className="grid-campos">
              <CampoTexto
                etiqueta="Usuario o Email"
                nombre="username"
                valor={valores.username}
                onCambio={actualizar}
                placeholder="usuario o email@ejemplo.com"
                error={errores.username}
                autoComplete="username"
              />

              <CampoContrasena
                etiqueta="Contraseña"
                nombre="contrasena"
                valor={valores.contrasena}
                onCambio={actualizar}
                placeholder="••••••••"
                error={errores.contrasena}
              />
            </div>

            <button className="boton-principal" type="submit" disabled={enviando}>
              {enviando ? "Verificando..." : "Iniciar Sesión"}
            </button>

            {/* Botón de Google OAuth */}
            <button
              type="button"
              className="boton-google"
              onClick={() => {
                window.location.href = "http://localhost:4000/api/auth/google";
              }}
            >
              <svg width="18" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                <path fill="none" d="M0 0h48v48H0z"/>
              </svg>
              Continuar con Google
            </button>

            <p className="nota-legal">
              ¿No tienes cuenta?{" "}
              <button
                type="button"
                className="btn-ver"
                onClick={() => navigate("/registro")}
              >
                Regístrate aquí
              </button>
            </p>
          </form>
        ) : (
          <FormularioCodigo2FA
            tempToken={otpTempToken}
            destino={otpDestino}
            canal={otpCanal}
            onExito={completar2FA}
            onVolver={() => {
              setOtpActivo(false);
              setOtpTempToken(null);
              setOtpCanal(null);
              setOtpDestino(null);
            }}
            esLogin={true}
          />
        )}
      </div>
    </div>
  );
}
