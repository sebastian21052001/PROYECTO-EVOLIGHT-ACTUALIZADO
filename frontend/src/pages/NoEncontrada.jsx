/**
 * Página que se muestra cuando la ruta no existe (error 404).
 */
import { Link } from "react-router-dom";

function NoEncontrada() {
  return (
    <section>
      <h1>Página no encontrada</h1>
      <p className="aviso">La dirección que busca no existe.</p>
      <Link to="/" className="boton">Volver al inicio</Link>
    </section>
  );
}

export default NoEncontrada;
