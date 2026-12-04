/**
 * Componente que protege una página:
 *  - Si no hay sesión iniciada, redirige al formulario de login.
 *  - Si se indica rolesPermitidos y el rol del usuario no está, muestra un aviso.
 */
import { Navigate } from "react-router-dom";
import { useAutenticacion } from "../context/AuthContext.jsx";

function RutaProtegida({ children, rolesPermitidos }) {
  const { usuarioActual, rolActual } = useAutenticacion();

  if (!usuarioActual) {
    return <Navigate to="/login" replace />;
  }
  if (rolesPermitidos && !rolesPermitidos.includes(rolActual)) {
    return <p className="alerta alerta--error">Su rol no tiene acceso a esta sección.</p>;
  }
  return children;
}

export default RutaProtegida;
