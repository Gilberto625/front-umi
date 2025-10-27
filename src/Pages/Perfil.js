import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { actualizarPerfil } from "../Servicios/autenticacion";
import CampoTexto from "../ForRegistro/CampoTexto";
import "../Style/formulario.css";

export default function Perfil() {
  const navigate = useNavigate();
  const { usuario, token, actualizarUsuario, logout } = useAuth();

  const [valores, setValores] = useState({
    nombre: "",
    ap: "",
    am: "",
    telefono: "",
  });

  const [enviando, setEnviando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    if (usuario) {
      setValores({
        nombre: usuario.nombre || "",
        ap: usuario.ap || "",
        am: usuario.am || "",
        telefono: usuario.telefono || "",
      });
    }
  }, [usuario]);

  const actualizar = (e) => {
    const { name, value } = e.target;
    setValores((v) => ({ ...v, [name]: value }));
  };

  const enviar = async (e) => {
    e.preventDefault();
    setMensaje("");

    try {
      setEnviando(true);

      const datosActualizados = {
        nombre: valores.nombre,
        ap: valores.ap,
        am: valores.am,
        telefono: valores.telefono.replace(/\D/g, ""),
      };

      const res = await actualizarPerfil(token, datosActualizados);

      if (res.ok && res.usuario) {
        actualizarUsuario(res.usuario);
        setMensaje("✅ Perfil actualizado correctamente.");
      }
    } catch (err) {
      setMensaje("❌ " + (err.message || "Error al actualizar perfil"));
    } finally {
      setEnviando(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="fondo-gradiente">
      <div className="contenedor-formulario">
        <div className="encabezado">
          <h1 className="titulo">Editar Perfil</h1>
          <p className="subtitulo">Actualiza tu información personal</p>
        </div>

        {mensaje && <div className="mensaje-general">{mensaje}</div>}

        <form onSubmit={enviar} noValidate>
          <div className="grid-campos">
            <CampoTexto
              etiqueta="Nombre"
              nombre="nombre"
              valor={valores.nombre}
              onCambio={actualizar}
              placeholder="Ej. Juan"
              autoComplete="given-name"
            />

            <CampoTexto
              etiqueta="Apellido Paterno"
              nombre="ap"
              valor={valores.ap}
              onCambio={actualizar}
              placeholder="Ej. Pérez"
              autoComplete="family-name"
            />

            <CampoTexto
              etiqueta="Apellido Materno"
              nombre="am"
              valor={valores.am}
              onCambio={actualizar}
              placeholder="Ej. García"
              autoComplete="family-name"
            />

            <CampoTexto
              etiqueta="Teléfono"
              nombre="telefono"
              valor={valores.telefono}
              onCambio={actualizar}
              placeholder="(55) 1234 5678"
              autoComplete="tel"
            />
          </div>

          <div className="info-readonly">
            <div className="grupo-campo">
              <label className="etiqueta-campo">Email (no editable)</label>
              <p className="info-texto">{usuario?.email}</p>
            </div>

            <div className="grupo-campo">
              <label className="etiqueta-campo">Username (no editable)</label>
              <p className="info-texto">{usuario?.username}</p>
            </div>
          </div>

          <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
            <button
              className="boton-principal"
              type="submit"
              disabled={enviando}
              style={{ flex: "1" }}
            >
              {enviando ? "Guardando..." : "Guardar Cambios"}
            </button>

            <button
              type="button"
              className="boton-secundario"
              onClick={() => navigate("/dashboard")}
              style={{ flex: "1" }}
            >
              Cancelar
            </button>
          </div>

          <p className="nota-legal" style={{ marginTop: "16px" }}>
            <button type="button" className="btn-ver" onClick={handleLogout}>
              Cerrar Sesión
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
