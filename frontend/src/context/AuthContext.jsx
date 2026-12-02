/**
 * Contexto de autenticación.
 * Comparte entre todos los componentes el usuario que inició sesión
 * y las funciones para entrar y salir.
 */
import { createContext, useContext, useState } from "react";

const ContextoAutenticacion = createContext(null);

const CLAVE_SESION = "luzstore_usuario";

/** Lee el usuario guardado en sessionStorage (si existe). */
function leerUsuarioGuardado() {
  try {
    return sessionStorage.getItem(CLAVE_SESION);
  } catch {
    return null;
  }
}

export function ProveedorAutenticacion({ children }) {
  const [usuarioActual, setUsuarioActual] = useState(leerUsuarioGuardado);

  /** Guarda el usuario cuando el back-end confirma el login. */
  const abrirSesion = (usuario) => {
    setUsuarioActual(usuario);
    try {
      sessionStorage.setItem(CLAVE_SESION, usuario);
    } catch {
      // Sin almacenamiento, la sesión dura mientras la página esté abierta
    }
  };

  /** Cierra la sesión del usuario. */
  const cerrarSesion = () => {
    setUsuarioActual(null);
    try {
      sessionStorage.removeItem(CLAVE_SESION);
    } catch {
      // Nada que limpiar
    }
  };

  return (
    <ContextoAutenticacion.Provider value={{ usuarioActual, abrirSesion, cerrarSesion }}>
      {children}
    </ContextoAutenticacion.Provider>
  );
}

/** Hook personalizado para usar la autenticación en cualquier componente. */
export function useAutenticacion() {
  return useContext(ContextoAutenticacion);
}
