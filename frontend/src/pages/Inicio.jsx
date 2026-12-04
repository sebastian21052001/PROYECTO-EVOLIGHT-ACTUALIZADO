/**
 * Página de inicio: presentación de la tienda y productos destacados.
 * Los productos se consultan en la API (GET /productos).
 */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TarjetaProducto from "../components/TarjetaProducto.jsx";
import { obtenerProductos } from "../services/productoService.js";

const CANTIDAD_DESTACADOS = 3;

function Inicio() {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState("");

  // Al abrir la página se consultan los productos en la API
  useEffect(() => {
    obtenerProductos()
      .then((lista) => setProductos(lista))
      .catch(() => setError("No se pudo conectar con el servidor."));
  }, []);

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
      {error && <p className="alerta alerta--error">{error}</p>}
      <div className="cuadricula">
        {productos.slice(0, CANTIDAD_DESTACADOS).map((producto) => (
          <TarjetaProducto key={producto.id} producto={producto} />
        ))}
      </div>
    </section>
  );
}

export default Inicio;
