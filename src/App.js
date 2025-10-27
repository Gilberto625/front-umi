import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Páginas
import RegistroFormulario from "./ForRegistro/Registroformulario";
import LoginFormulario from "./ForRegistro/LoginFormulario";
import Dashboard from "./Pages/Dashboard";
import Perfil from "./Pages/Perfil";
import GoogleCallback from "./Pages/GoogleCallback";

// Servicios
import { registrarUsuario } from "./Servicios/autenticacion";

// Estilos
import "./Style/formulario.css";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Rutas públicas */}
          <Route
            path="/registro"
            element={<RegistroFormulario alEnviar={registrarUsuario} />}
          />
          <Route path="/login" element={<LoginFormulario />} />

          {/* Callback de Google OAuth */}
          <Route
            path="/auth/google/success"
            element={<GoogleCallback />}
          />

          {/* Rutas protegidas */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/perfil"
            element={
              <ProtectedRoute>
                <Perfil />
              </ProtectedRoute>
            }
          />

          {/* Redireccionamiento por defecto */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
