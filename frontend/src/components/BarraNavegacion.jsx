/**
 * Barra de navegación superior.
 * Muestra el logo, los enlaces principales, el contador del carrito
 * y las opciones de sesión según si el usuario está autenticado.
 */
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAutenticacion } from "../context/AuthContext.jsx";
import { useCarrito } from "../context/CarritoContext.jsx";

function BarraNavegacion() {
  const { usuarioActual, cerrarSesion } = useAutenticacion();
  const { totalUnidades } = useCarrito();
  const navegar = useNavigate();

  /** Cierra la sesión y lleva al usuario al inicio. */
  const manejarCerrarSesion = () => {
    cerrarSesion();
    navegar("/");
  };

  return (
    <header className="barra">
      <Link to="/" className="barra__logo">
        💡 EVOLIGHT
      </Link>

      <nav className="barra__enlaces">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/catalogo">Catálogo</NavLink>
        {/* El enlace de administración solo aparece con sesión iniciada */}
        {usuarioActual && <NavLink to="/admin">Administrar</NavLink>}
        <NavLink to="/carrito">
          🛒 Carrito <span className="insignia">{totalUnidades}</span>
        </NavLink>
      </nav>

      <div className="barra__sesion">
        {usuarioActual ? (
          <>
            <span>Hola, {usuarioActual}</span>
            <button className="boton boton--secundario" onClick={manejarCerrarSesion}>
              Salir
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="boton boton--secundario">Ingresar</Link>
            <Link to="/registro" className="boton">Registrarse</Link>
          </>
        )}
      </div>
    </header>
  );
}

export default BarraNavegacion;
