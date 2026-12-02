/**
 * Tarjeta que muestra el resumen de un producto en el catálogo.
 * Recibe el producto por props y permite verlo o agregarlo al carrito.
 */
import { Link } from "react-router-dom";
import { useCarrito } from "../context/CarritoContext.jsx";
import { formatearPrecio } from "../utils/formato.js";

function TarjetaProducto({ producto }) {
  const { agregarAlCarrito } = useCarrito();
  const sinStock = producto.stock <= 0;

  return (
    <article className="tarjeta">
      <div className="tarjeta__imagen" aria-hidden="true">💡</div>
      <span className="tarjeta__categoria">{producto.categoria}</span>
      <h3 className="tarjeta__nombre">{producto.nombre}</h3>
      <p className="tarjeta__precio">{formatearPrecio(producto.precio)}</p>

      <div className="tarjeta__acciones">
        <Link to={`/producto/${producto.id}`} className="boton boton--secundario">
          Ver detalle
        </Link>
        <button
          className="boton"
          onClick={() => agregarAlCarrito(producto)}
          disabled={sinStock}
        >
          {sinStock ? "Agotado" : "Agregar"}
        </button>
      </div>
    </article>
  );
}

export default TarjetaProducto;
