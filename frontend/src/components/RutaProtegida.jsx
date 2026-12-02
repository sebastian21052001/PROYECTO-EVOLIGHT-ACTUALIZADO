/**
 * Componente que protege una página: si no hay sesión iniciada,
 * redirige al formulario de login.
 */
import { Navigate } from "react-router-dom";
import { useAutenticacion } from "../context/AuthContext.jsx";

function RutaProtegida({ children }) {
  const { usuarioActual } = useAutenticacion();

  if (!usuarioActual) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default RutaProtegida;
