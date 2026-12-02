/**
 * Página de detalle: muestra la información completa de un producto.
 * El id del producto llega por la URL (/producto/:id).
 */
import { useParams, Link } from "react-router-dom";
import { obtenerProductoPorId } from "../services/productoService.js";
import { useCarrito } from "../context/CarritoContext.jsx";
import { formatearPrecio } from "../utils/formato.js";

function DetalleProducto() {
  const { id } = useParams();
  const { agregarAlCarrito } = useCarrito();
  const producto = obtenerProductoPorId(id);

  // Si el id no existe se informa al usuario
  if (!producto) {
    return (
      <section>
        <p className="aviso">El producto no existe.</p>
        <Link to="/catalogo" className="boton">Volver al catálogo</Link>
      </section>
    );
  }

  return (
    <section className="detalle">
      <div className="detalle__imagen" aria-hidden="true">💡</div>
      <div>
        <span className="tarjeta__categoria">{producto.categoria}</span>
        <h1>{producto.nombre}</h1>
        <p className="detalle__precio">{formatearPrecio(producto.precio)}</p>
        <p>{producto.descripcion}</p>
        <p>
          Disponibles: <strong>{producto.stock}</strong> unidades
        </p>
        <div className="tarjeta__acciones">
          <button
            className="boton"
            onClick={() => agregarAlCarrito(producto)}
            disabled={producto.stock <= 0}
          >
            Agregar al carrito
          </button>
          <Link to="/catalogo" className="boton boton--secundario">
            Volver
          </Link>
        </div>
      </div>
    </section>
  );
}

export default DetalleProducto;
