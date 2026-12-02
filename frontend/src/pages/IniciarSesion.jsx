/**
 * Página de inicio de sesión.
 * Envía usuario y contraseña al servicio POST /login del back-end Flask.
 */
import { Link, useNavigate } from "react-router-dom";
import FormularioAcceso from "../components/FormularioAcceso.jsx";
import { iniciarSesion } from "../services/authService.js";
import { useAutenticacion } from "../context/AuthContext.jsx";

const TIEMPO_REDIRECCION_MS = 1000;

function IniciarSesion() {
  const { abrirSesion } = useAutenticacion();
  const navegar = useNavigate();

  /** Llama al back-end; si responde bien, guarda la sesión y redirige. */
  const manejarLogin = async (usuario, contrasena) => {
    const resultado = await iniciarSesion(usuario, contrasena);
    if (resultado.exito) {
      abrirSesion(usuario);
      setTimeout(() => navegar("/catalogo"), TIEMPO_REDIRECCION_MS);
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
