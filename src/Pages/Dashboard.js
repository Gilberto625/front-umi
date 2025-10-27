import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../Style/formulario.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const { usuario, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="fondo-gradiente">
      <div className="contenedor-formulario" style={{ maxWidth: "800px" }}>
        <div className="encabezado">
          <h1 className="titulo">Dashboard</h1>
          <p className="subtitulo">Bienvenido, {usuario?.nombre}!</p>
        </div>

        <div className="info-usuario">
          <h3>Información de tu cuenta</h3>
          <div className="grid-campos">
            <div className="grupo-campo">
              <label className="etiqueta-campo">Nombre completo</label>
              <p className="info-texto">
                {usuario?.nombre} {usuario?.ap} {usuario?.am}
              </p>
            </div>

            <div className="grupo-campo">
              <label className="etiqueta-campo">Nombre de usuario</label>
              <p className="info-texto">{usuario?.username}</p>
            </div>

            <div className="grupo-campo">
              <label className="etiqueta-campo">Email</label>
              <p className="info-texto">{usuario?.email}</p>
            </div>

            <div className="grupo-campo">
              <label className="etiqueta-campo">Rol</label>
              <p className="info-texto">{usuario?.rol}</p>
            </div>

            <div className="grupo-campo">
              <label className="etiqueta-campo">Método de autenticación</label>
              <p className="info-texto">
                {usuario?.authProvider === "google" ? "Google OAuth" : "Local"}
              </p>
            </div>

            <div className="grupo-campo">
              <label className="etiqueta-campo">Cuenta verificada</label>
              <p className="info-texto">
                {usuario?.verificado ? "✅ Sí" : "❌ No"}
              </p>
            </div>
          </div>

          <div style={{ marginTop: "24px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button
              className="boton-principal"
              onClick={() => navigate("/perfil")}
              style={{ flex: "1", minWidth: "200px" }}
            >
              Editar Perfil
            </button>

            <button
              className="boton-secundario"
              onClick={handleLogout}
              style={{ flex: "1", minWidth: "200px" }}
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
