import React, { createContext, useState, useContext, useEffect } from 'react';
import {
  obtenerToken,
  guardarToken,
  eliminarToken,
  verificarToken,
  obtenerPerfil
} from '../Servicios/autenticacion';

const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [autenticado, setAutenticado] = useState(false);

  // Verificar si hay una sesión activa al cargar la app
  useEffect(() => {
    const verificarSesion = async () => {
      const tokenGuardado = obtenerToken();

      if (!tokenGuardado) {
        setCargando(false);
        return;
      }

      try {
        // Verificar que el token sea válido
        await verificarToken(tokenGuardado);

        // Obtener datos del usuario
        const { usuario: datosUsuario } = await obtenerPerfil(tokenGuardado);

        setToken(tokenGuardado);
        setUsuario(datosUsuario);
        setAutenticado(true);
      } catch (error) {
        console.error('Error al verificar sesión:', error);
        // Si el token no es válido, eliminar
        eliminarToken();
        setToken(null);
        setUsuario(null);
        setAutenticado(false);
      } finally {
        setCargando(false);
      }
    };

    verificarSesion();
  }, []);

  const login = (tokenRecibido, datosUsuario) => {
    guardarToken(tokenRecibido);
    setToken(tokenRecibido);
    setUsuario(datosUsuario);
    setAutenticado(true);
  };

  const logout = () => {
    eliminarToken();
    setToken(null);
    setUsuario(null);
    setAutenticado(false);
  };

  const actualizarUsuario = (nuevosDatos) => {
    setUsuario((prev) => ({ ...prev, ...nuevosDatos }));
  };

  const value = {
    usuario,
    token,
    autenticado,
    cargando,
    login,
    logout,
    actualizarUsuario
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
