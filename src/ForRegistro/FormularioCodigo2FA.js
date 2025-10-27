import React, { useState } from "react";
import {
  verificarRegistro2FA,
  reenviarRegistro2FA,
  verificarLogin2FA,
  reenviarLogin2FA
} from "../Servicios/autenticacion";
import { useAuth } from "../context/AuthContext";

export default function FormularioCodigo2FA({
  tempToken,
  destino,
  onExito,
  onVolver,
  esLogin = false
}) {
  const { login } = useAuth();
  const [codigo, setCodigo] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [msg, setMsg] = useState("");

  const enviar = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      setEnviando(true);

      if (esLogin) {
        // Verificar código de login
        const res = await verificarLogin2FA({ tempToken, codigo });
        setMsg("✅ Inicio de sesión exitoso.");

        // Guardar token y usuario en el contexto
        if (res.token && res.usuario) {
          login(res.token, res.usuario);
        }

        onExito && onExito();
      } else {
        // Verificar código de registro
        await verificarRegistro2FA({ tempToken, codigo });
        setMsg("✅ Verificado. Tu cuenta está lista.");
        onExito && onExito();
      }
    } catch (err) {
      setMsg("❌ " + (err.message || "Error al verificar"));
    } finally {
      setEnviando(false);
    }
  };

  const reenviar = async () => {
    setMsg("");
    try {
      setEnviando(true);

      if (esLogin) {
        await reenviarLogin2FA({ tempToken });
      } else {
        await reenviarRegistro2FA({ tempToken });
      }

      setMsg("✔️ Código reenviado a " + destino);
    } catch (err) {
      setMsg("❌ " + (err.message || "No se pudo reenviar"));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="contenedor-formulario">
      <div className="encabezado">
        <h1 className="titulo">
          {esLogin ? "Verificación de Login" : "Verifica tu cuenta"}
        </h1>
        <p className="subtitulo">Enviamos un código a <b>{destino}</b></p>
      </div>

      {msg && <div className="mensaje-general">{msg}</div>}

      <form onSubmit={enviar}>
        <div className="grid-campos">
          <div className="grupo-campo">
            <label className="etiqueta-campo" htmlFor="codigo">Código</label>
            <input
              id="codigo"
              name="codigo"
              className="input-campo"
              placeholder="123456"
              value={codigo}
              onChange={(e) => setCodigo(e.target.value.replace(/\D/g, "").slice(0, 6))}
            />
          </div>
        </div>

        <button className="boton-principal" type="submit" disabled={enviando || codigo.length !== 6}>
          {enviando ? "Verificando..." : "Confirmar"}
        </button>

        <p className="nota-legal" style={{ marginTop: 12 }}>
          ¿No te llegó? <button type="button" className="btn-ver" onClick={reenviar} disabled={enviando}>Reenviar código</button>
        </p>

        <p className="nota-legal">
          <button type="button" className="btn-ver" onClick={onVolver}>Volver</button>
        </p>
      </form>
    </div>
  );
}
