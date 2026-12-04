/**
 * Formulario reutilizable para Iniciar sesión y Registrarse.
 * Hace las validaciones del lado del cliente antes de llamar al back-end.
 *
 * Props:
 *  - titulo: texto del encabezado.
 *  - textoBoton: texto del botón de envío.
 *  - pedirConfirmacion: si es true, muestra el campo "confirmar contraseña".
 *  - pedirRol: si es true, muestra la lista para elegir el rol (registro).
 *  - alEnviar: función async (usuario, contrasena, rol) => { exito, mensaje }.
 *  - children: contenido adicional debajo del formulario (enlaces).
 */
import { useState } from "react";
import { NOMBRES_ROLES } from "../context/AuthContext.jsx";

const LONGITUD_MINIMA_USUARIO = 3;
const LONGITUD_MINIMA_CONTRASENA = 4;
// Solo letras, números, punto y guion bajo
const PATRON_USUARIO = /^[a-zA-Z0-9._]+$/;

function FormularioAcceso({ titulo, textoBoton, pedirConfirmacion = false, pedirRol = false, alEnviar, children }) {
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [confirmacion, setConfirmacion] = useState("");
  const [rol, setRol] = useState("cliente");
  const [mensaje, setMensaje] = useState(null); // { tipo: "exito" | "error", texto }
  const [cargando, setCargando] = useState(false);

  /** Revisa los campos y devuelve el texto del error, o null si todo está bien. */
  const validarCampos = () => {
    if (!usuario.trim() || !contrasena) return "Todos los campos son obligatorios.";
    if (usuario.trim().length < LONGITUD_MINIMA_USUARIO)
      return `El usuario debe tener al menos ${LONGITUD_MINIMA_USUARIO} caracteres.`;
    if (!PATRON_USUARIO.test(usuario.trim()))
      return "El usuario solo puede tener letras, números, punto o guion bajo.";
    if (contrasena.length < LONGITUD_MINIMA_CONTRASENA)
      return `La contraseña debe tener al menos ${LONGITUD_MINIMA_CONTRASENA} caracteres.`;
    if (pedirConfirmacion && contrasena !== confirmacion) return "Las contraseñas no coinciden.";
    return null;
  };

  /** Maneja el envío del formulario (evento onSubmit). */
  const manejarEnvio = async (evento) => {
    evento.preventDefault(); // Evita que la página se recargue

    const error = validarCampos();
    if (error) {
      setMensaje({ tipo: "error", texto: error });
      return;
    }

    setCargando(true);
    const resultado = await alEnviar(usuario.trim(), contrasena, rol);
    setCargando(false);
    setMensaje({ tipo: resultado.exito ? "exito" : "error", texto: resultado.mensaje });
  };

  return (
    <section className="formulario-contenedor">
      <form className="formulario" onSubmit={manejarEnvio} noValidate>
        <h1>{titulo}</h1>

        <label htmlFor="usuario">Usuario</label>
        <input
          id="usuario"
          type="text"
          value={usuario}
          onChange={(evento) => setUsuario(evento.target.value)}
          autoComplete="username"
        />

        <label htmlFor="contrasena">Contraseña</label>
        <input
          id="contrasena"
          type="password"
          value={contrasena}
          onChange={(evento) => setContrasena(evento.target.value)}
          autoComplete={pedirConfirmacion ? "new-password" : "current-password"}
        />

        {pedirConfirmacion && (
          <>
            <label htmlFor="confirmacion">Confirmar contraseña</label>
            <input
              id="confirmacion"
              type="password"
              value={confirmacion}
              onChange={(evento) => setConfirmacion(evento.target.value)}
              autoComplete="new-password"
            />
          </>
        )}

        {pedirRol && (
          <>
            <label htmlFor="rol">Rol</label>
            <select id="rol" value={rol} onChange={(evento) => setRol(evento.target.value)}>
              {Object.entries(NOMBRES_ROLES).map(([valor, nombre]) => (
                <option key={valor} value={valor}>
                  {nombre}
                </option>
              ))}
            </select>
          </>
        )}

        {mensaje && <p className={`alerta alerta--${mensaje.tipo}`}>{mensaje.texto}</p>}

        <button type="submit" className="boton boton--grande" disabled={cargando}>
          {cargando ? "Enviando..." : textoBoton}
        </button>

        {children}
      </form>
    </section>
  );
}

export default FormularioAcceso;
