/**
 * Página de inicio de sesión.
 * Envía usuario y contraseña al servicio POST /login del back-end Flask.
 */
import { Link, useNavigate } from "react-router-dom";
import FormularioAcceso from "../components/FormularioAcceso.jsx";
import { iniciarSesion } from "../services/authService.js";
import { useAutenticacion } from "../context/AuthContext.jsx";

const TIEMPO_REDIRECCION_MS = 1000;

// Página a la que entra cada actor después de iniciar sesión
const PAGINA_INICIAL_POR_ROL = {
  cliente: "/catalogo",
  vendedor: "/inventario",
  bodega: "/inventario",
  administrador: "/admin",
};

function IniciarSesion() {
  const { abrirSesion } = useAutenticacion();
  const navegar = useNavigate();

  /** Llama al back-end; si responde bien, guarda la sesión y lleva al módulo de su rol. */
  const manejarLogin = async (usuario, contrasena) => {
    const resultado = await iniciarSesion(usuario, contrasena);
    if (resultado.exito) {
      abrirSesion(usuario, resultado.rol);
      setTimeout(() => navegar(PAGINA_INICIAL_POR_ROL[resultado.rol] || "/catalogo"), TIEMPO_REDIRECCION_MS);
    }
    return resultado;
  };

  return (
    <FormularioAcceso titulo="Iniciar sesión" textoBoton="Ingresar" alEnviar={manejarLogin}>
      <p className="formulario__pie">
        ¿No tiene cuenta? <Link to="/registro">Regístrese aquí</Link>
      </p>
    </FormularioAcceso>
  );
}

export default IniciarSesion;
