/**
 * Página de inventario.
 *  - Vendedor: consulta el inventario disponible (solo lectura).
 *  - Personal de bodega: además puede actualizar el stock de cada producto.
 * Consume la API: GET /productos y PUT /productos/:id
 */
import { useEffect, useState } from "react";
import { useAutenticacion } from "../context/AuthContext.jsx";
import { obtenerProductos, actualizarProducto } from "../services/productoService.js";
import { formatearPrecio } from "../utils/formato.js";

// Si un producto tiene menos de estas unidades se marca como stock bajo
const STOCK_MINIMO = 30;

function Inventario() {
  const { rolActual } = useAutenticacion();
  const puedeEditar = rolActual === "bodega";

  const [listaProductos, setListaProductos] = useState([]);
  // Cantidades que escribe el personal de bodega: { idProducto: "nuevo stock" }
  const [stockEditado, setStockEditado] = useState({});
  const [mensaje, setMensaje] = useState(null);

  /** Consulta los productos en la API. */
  const cargarProductos = () => {
    obtenerProductos()
      .then((lista) => setListaProductos(lista))
      .catch(() => setMensaje({ tipo: "error", texto: "No se pudo conectar con el servidor." }));
  };

  // Cargar el inventario al abrir la página
  useEffect(() => {
    cargarProductos();
  }, []);

  /** Guarda el nuevo stock de un producto en la API. */
  const manejarGuardarStock = async (producto) => {
    const nuevoStock = stockEditado[producto.id];
    if (nuevoStock === undefined || nuevoStock === "") return;

    if (!Number.isInteger(Number(nuevoStock)) || Number(nuevoStock) < 0) {
      setMensaje({ tipo: "error", texto: "El stock debe ser un número entero igual o mayor que cero." });
      return;
    }

    const resultado = await actualizarProducto(producto.id, { stock: Number(nuevoStock) });
    setMensaje({ tipo: resultado.exito ? "exito" : "error", texto: resultado.mensaje });
    if (resultado.exito) {
      setStockEditado({ ...stockEditado, [producto.id]: undefined });
      cargarProductos();
    }
  };

  return (
    <section>
      <h1>Inventario</h1>
      <p className="aviso">
        {puedeEditar
          ? "Escriba la nueva cantidad y presione Guardar para actualizar el stock."
          : "Consulta del inventario disponible."}
      </p>

      {mensaje && <p className={`alerta alerta--${mensaje.tipo}`}>{mensaje.texto}</p>}

      <table className="tabla">
        <thead>
          <tr>
            <th>ID</th>
            <th>Producto</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Stock</th>
            {puedeEditar && <th>Actualizar stock</th>}
          </tr>
        </thead>
        <tbody>
          {listaProductos.map((producto) => (
            <tr key={producto.id}>
              <td>{producto.id}</td>
              <td>{producto.nombre}</td>
              <td>{producto.categoria}</td>
              <td>{formatearPrecio(producto.precio)}</td>
              <td>
                {producto.stock}
                {producto.stock < STOCK_MINIMO && <span className="etiqueta-alerta"> Stock bajo</span>}
              </td>
              {puedeEditar && (
                <td className="tabla__acciones">
                  <input
                    type="number"
                    min="0"
                    className="campo-cantidad"
                    value={stockEditado[producto.id] ?? ""}
                    placeholder={String(producto.stock)}
                    onChange={(evento) =>
                      setStockEditado({ ...stockEditado, [producto.id]: evento.target.value })
                    }
                  />
                  <button className="boton" onClick={() => manejarGuardarStock(producto)}>
                    Guardar
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default Inventario;
