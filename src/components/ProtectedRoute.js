import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { autenticado, cargando } = useAuth();

  if (cargando) {
    return (
      <div className="fondo-gradiente">
        <div className="contenedor-formulario">
          <div className="encabezado">
            <h1 className="titulo">Cargando...</h1>
          </div>
          <div style={{ textAlign: "center", padding: "40px" }}>
            <div className="loading-spinner"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!autenticado) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
