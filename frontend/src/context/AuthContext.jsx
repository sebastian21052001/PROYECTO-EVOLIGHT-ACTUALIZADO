/**
 * Contexto de autenticación.
 * Comparte entre todos los componentes el usuario que inició sesión,
 * su rol (cliente, vendedor, bodega o administrador) y las funciones para entrar y salir.
 */
import { createContext, useContext, useState } from "react";

const ContextoAutenticacion = createContext(null);

const CLAVE_SESION = "evolight_sesion";

// Nombre de cada rol para mostrarlo en pantalla
export const NOMBRES_ROLES = {
  cliente: "Cliente",
  vendedor: "Vendedor",
  bodega: "Personal de bodega",
  administrador: "Administrador",
};

/** Lee la sesión guardada en sessionStorage (si existe). */
function leerSesionGuardada() {
  try {
    return JSON.parse(sessionStorage.getItem(CLAVE_SESION));
  } catch {
    return null;
  }
}

export function ProveedorAutenticacion({ children }) {
  // sesion = { usuario: "sebas", rol: "cliente" } o null si no hay sesión
  const [sesion, setSesion] = useState(leerSesionGuardada);

  /** Guarda el usuario y su rol cuando el back-end confirma el login. */
  const abrirSesion = (usuario, rol) => {
    const nuevaSesion = { usuario, rol };
    setSesion(nuevaSesion);
    try {
      sessionStorage.setItem(CLAVE_SESION, JSON.stringify(nuevaSesion));
    } catch {
      // Sin almacenamiento, la sesión dura mientras la página esté abierta
    }
  };

  /** Cierra la sesión del usuario. */
  const cerrarSesion = () => {
    setSesion(null);
    try {
      sessionStorage.removeItem(CLAVE_SESION);
    } catch {
      // Nada que limpiar
    }
  };

  const valor = {
    usuarioActual: sesion ? sesion.usuario : null,
    rolActual: sesion ? sesion.rol : null,
    abrirSesion,
    cerrarSesion,
  };

  return <ContextoAutenticacion.Provider value={valor}>{children}</ContextoAutenticacion.Provider>;
}

/** Hook personalizado para usar la autenticación en cualquier componente. */
export function useAutenticacion() {
  return useContext(ContextoAutenticacion);
}
