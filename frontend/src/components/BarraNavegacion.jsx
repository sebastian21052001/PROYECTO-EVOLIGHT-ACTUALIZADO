/**
 * Barra de navegación superior.
 * Muestra el logo, los enlaces principales y las opciones de sesión.
 * Los enlaces cambian según el rol (actor) del usuario que inició sesión.
 */
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAutenticacion, NOMBRES_ROLES } from "../context/AuthContext.jsx";
import { useCarrito } from "../context/CarritoContext.jsx";

function BarraNavegacion() {
  const { usuarioActual, rolActual, cerrarSesion } = useAutenticacion();
  const { totalUnidades } = useCarrito();
  const navegar = useNavigate();

  // Qué enlaces ve cada actor
  const puedeComprar = !usuarioActual || rolActual === "cliente" || rolActual === "vendedor";
  const veInventario = rolActual === "vendedor" || rolActual === "bodega";
  const esAdministrador = rolActual === "administrador";

  /** Pide confirmación (CU-06), cierra la sesión y lleva al usuario al login. */
  const manejarCerrarSesion = () => {
    if (window.confirm("¿Desea cerrar sesión?")) {
      cerrarSesion();
      navegar("/login");
    }
  };

  return (
    <header className="barra">
      <Link to="/" className="barra__logo">
        💡 EVOLIGHT
      </Link>

      <nav className="barra__enlaces">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/catalogo">Catálogo</NavLink>
        {veInventario && <NavLink to="/inventario">Inventario</NavLink>}
        {esAdministrador && <NavLink to="/admin">Administrar</NavLink>}
        {puedeComprar && (
          <NavLink to="/carrito">
            🛒 Carrito <span className="insignia">{totalUnidades}</span>
          </NavLink>
        )}
      </nav>

      <div className="barra__sesion">
        {usuarioActual ? (
          <>
            <span>
              Hola, {usuarioActual} ({NOMBRES_ROLES[rolActual]})
            </span>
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
