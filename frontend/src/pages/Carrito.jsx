/**
 * Página del carrito: lista los productos agregados, permite cambiar
 * cantidades, eliminarlos y finalizar la compra (simulada).
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCarrito } from "../context/CarritoContext.jsx";
import { useAutenticacion } from "../context/AuthContext.jsx";
import { formatearPrecio } from "../utils/formato.js";

function Carrito() {
  const { itemsCarrito, cambiarCantidad, quitarDelCarrito, vaciarCarrito, totalPagar } =
    useCarrito();
  const { usuarioActual } = useAutenticacion();
  const [mensajeCompra, setMensajeCompra] = useState("");

  /** Simula la compra: exige sesión iniciada y vacía el carrito. */
  const finalizarCompra = () => {
    if (!usuarioActual) {
      setMensajeCompra("Debe iniciar sesión para finalizar la compra.");
      return;
    }
    setMensajeCompra(`¡Gracias ${usuarioActual}! Su pedido por ${formatearPrecio(totalPagar)} fue registrado.`);
    vaciarCarrito();
  };

  if (itemsCarrito.length === 0) {
    return (
      <section>
        <h1>Carrito</h1>
        {mensajeCompra && <p className="alerta alerta--exito">{mensajeCompra}</p>}
        <p className="aviso">El carrito está vacío.</p>
        <Link to="/catalogo" className="boton">Ir al catálogo</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Carrito</h1>

      <table className="tabla">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Precio</th>
            <th>Cantidad</th>
            <th>Subtotal</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {itemsCarrito.map(({ producto, cantidad }) => (
            <tr key={producto.id}>
              <td>{producto.nombre}</td>
              <td>{formatearPrecio(producto.precio)}</td>
              <td>
                <input
                  type="number"
                  min="1"
                  max={producto.stock}
                  value={cantidad}
                  onChange={(evento) => cambiarCantidad(producto.id, Number(evento.target.value))}
                  className="campo-cantidad"
                />
              </td>
              <td>{formatearPrecio(producto.precio * cantidad)}</td>
              <td>
                <button className="boton boton--peligro" onClick={() => quitarDelCarrito(producto.id)}>
                  Quitar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="resumen">
        <p>
          Total a pagar: <strong>{formatearPrecio(totalPagar)}</strong>
        </p>
        {mensajeCompra && <p className="alerta alerta--error">{mensajeCompra}</p>}
        <div className="tarjeta__acciones">
          <button className="boton boton--secundario" onClick={vaciarCarrito}>
            Vaciar carrito
          </button>
          <button className="boton" onClick={finalizarCompra}>
            Finalizar compra
          </button>
        </div>
      </div>
    </section>
  );
}

export default Carrito;
