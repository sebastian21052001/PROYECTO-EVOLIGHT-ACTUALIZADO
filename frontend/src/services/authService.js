/**
 * Servicio de autenticación.
 * Consume los servicios web del back-end Flask (evidencia AA5-EV01):
 *   POST /registro  -> registra un usuario
 *   POST /login     -> valida usuario y contraseña
 * Las rutas llevan el prefijo /api porque Vite las redirige al servidor Flask.
 */

const URL_API = "/api";

/**
 * Envía una petición POST con datos en formato JSON.
 * @param {string} ruta - Ruta del servicio (ej: "/login").
 * @param {object} datos - Objeto con usuario y contrasena.
 * @returns {Promise<{exito: boolean, mensaje: string}>}
 */
async function enviarPeticion(ruta, datos) {
  try {
    const respuesta = await fetch(URL_API + ruta, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    });

    // El back-end siempre responde un JSON con la clave "mensaje" (y "rol" en el login)
    const cuerpo = await respuesta.json().catch(() => ({}));
    return {
      exito: respuesta.ok,
      mensaje: cuerpo.mensaje || "Respuesta inesperada del servidor",
      rol: cuerpo.rol,
    };
  } catch {
    // Error de red: el servidor Flask no está encendido
    return {
      exito: false,
      mensaje: "No se pudo conectar con el servidor. Verifique que el back-end esté en ejecución.",
    };
  }
}

/** Registra un usuario nuevo con su rol. */
export function registrarUsuario(usuario, contrasena, rol) {
  return enviarPeticion("/registro", { usuario, contrasena, rol });
}

/** Inicia sesión con un usuario existente. */
export function iniciarSesion(usuario, contrasena) {
  return enviarPeticion("/login", { usuario, contrasena });
}
