/**
 * Contexto del carrito de compras.
 * Guarda los productos agregados, sus cantidades y calcula el total.
 */
import { createContext, useContext, useState } from "react";

const ContextoCarrito = createContext(null);

export function ProveedorCarrito({ children }) {
  // Cada ítem tiene: { producto, cantidad }
  const [itemsCarrito, setItemsCarrito] = useState([]);

  /** Agrega un producto; si ya existe, suma una unidad. */
  const agregarAlCarrito = (producto) => {
    setItemsCarrito((itemsActuales) => {
      const existe = itemsActuales.find((item) => item.producto.id === producto.id);
      if (existe) {
        return itemsActuales.map((item) =>
          item.producto.id === producto.id
            ? { ...item, cantidad: Math.min(item.cantidad + 1, producto.stock) }
            : item
        );
      }
      return [...itemsActuales, { producto, cantidad: 1 }];
    });
  };

  /** Cambia la cantidad de un producto (mínimo 1, máximo el stock). */
  const cambiarCantidad = (idProducto, cantidad) => {
    setItemsCarrito((itemsActuales) =>
      itemsActuales.map((item) =>
        item.producto.id === idProducto
          ? { ...item, cantidad: Math.max(1, Math.min(cantidad, item.producto.stock)) }
          : item
      )
    );
  };

  /** Quita un producto del carrito. */
  const quitarDelCarrito = (idProducto) => {
    setItemsCarrito((itemsActuales) =>
      itemsActuales.filter((item) => item.producto.id !== idProducto)
    );
  };

  /** Vacía el carrito completo. */
  const vaciarCarrito = () => setItemsCarrito([]);

  // Valores calculados a partir de los ítems
  const totalUnidades = itemsCarrito.reduce((suma, item) => suma + item.cantidad, 0);
  const totalPagar = itemsCarrito.reduce(
    (suma, item) => suma + item.producto.precio * item.cantidad,
    0
  );

  return (
    <ContextoCarrito.Provider
      value={{
        itemsCarrito,
        agregarAlCarrito,
        cambiarCantidad,
        quitarDelCarrito,
        vaciarCarrito,
        totalUnidades,
        totalPagar,
      }}
    >
      {children}
    </ContextoCarrito.Provider>
  );
}

/** Hook personalizado para usar el carrito en cualquier componente. */
export function useCarrito() {
  return useContext(ContextoCarrito);
}
