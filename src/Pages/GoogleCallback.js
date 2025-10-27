import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { obtenerPerfil } from "../Servicios/autenticacion";
import "../Style/formulario.css";

export default function GoogleCallback() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();
  const [mensaje, setMensaje] = useState("Procesando autenticación con Google...");

  useEffect(() => {
    const procesarCallback = async () => {
      try {
        // Obtener el token de los parámetros de la URL
        const token = searchParams.get("token");

        if (!token) {
          setMensaje("❌ No se recibió token de autenticación.");
          setTimeout(() => navigate("/login"), 2000);
          return;
        }

        // Obtener información del usuario con el token
        const { usuario } = await obtenerPerfil(token);

        if (!usuario) {
          setMensaje("❌ No se pudo obtener información del usuario.");
          setTimeout(() => navigate("/login"), 2000);
          return;
        }

        // Guardar en el contexto de autenticación
        login(token, usuario);

        setMensaje("✅ Autenticación exitosa! Redirigiendo...");
        setTimeout(() => navigate("/dashboard"), 1500);
      } catch (error) {
        console.error("Error en callback de Google:", error);
        setMensaje("❌ Error al procesar autenticación: " + error.message);
        setTimeout(() => navigate("/login"), 3000);
      }
    };

    procesarCallback();
  }, [searchParams, login, navigate]);

  return (
    <div className="fondo-gradiente">
      <div className="contenedor-formulario">
        <div className="encabezado">
          <h1 className="titulo">Autenticación con Google</h1>
        </div>

        <div className="mensaje-general" style={{ textAlign: "center", padding: "40px 20px" }}>
          {mensaje}
        </div>

        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <div className="loading-spinner"></div>
        </div>
      </div>
    </div>
  );
}
