/**
 * Página de inicio: presentación de la tienda y productos destacados.
 */
import { Link } from "react-router-dom";
import TarjetaProducto from "../components/TarjetaProducto.jsx";
import { obtenerProductos } from "../services/productoService.js";

const CANTIDAD_DESTACADOS = 3;

function Inicio() {
  // Se muestran los primeros productos como destacados
  const productosDestacados = obtenerProductos().slice(0, CANTIDAD_DESTACADOS);

  return (
    <section>
      <div className="portada">
        <h1>Iluminación LED para tu hogar y negocio</h1>
        <p>Bombillos, paneles, reflectores y tiras LED con envío a todo Colombia.</p>
        <Link to="/catalogo" className="boton boton--grande">
          Ver catálogo
        </Link>
      </div>

      <h2>Productos destacados</h2>
      <div className="cuadricula">
        {productosDestacados.map((producto) => (
          <TarjetaProducto key={producto.id} producto={producto} />
        ))}
      </div>
    </section>
  );
}

export default Inicio;
