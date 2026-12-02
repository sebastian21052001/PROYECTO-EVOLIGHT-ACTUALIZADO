/**
 * Página de registro de usuarios.
 * Envía los datos al servicio POST /registro del back-end Flask.
 */
import { Link, useNavigate } from "react-router-dom";
import FormularioAcceso from "../components/FormularioAcceso.jsx";
import { registrarUsuario } from "../services/authService.js";

const TIEMPO_REDIRECCION_MS = 1500;

function Registro() {
  const navegar = useNavigate();

  /** Registra al usuario y, si todo sale bien, lo envía al login. */
  const manejarRegistro = async (usuario, contrasena) => {
    const resultado = await registrarUsuario(usuario, contrasena);
    if (resultado.exito) {
      setTimeout(() => navegar("/login"), TIEMPO_REDIRECCION_MS);
    }
    return resultado;
  };

  return (
    <FormularioAcceso
      titulo="Crear cuenta"
      textoBoton="Registrarse"
      pedirConfirmacion
      alEnviar={manejarRegistro}
    >
      <p className="formulario__pie">
        ¿Ya tiene cuenta? <Link to="/login">Inicie sesión</Link>
      </p>
    </FormularioAcceso>
  );
}

export default Registro;
