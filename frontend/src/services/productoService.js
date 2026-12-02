/**
 * Servicio de productos.
 * Maneja las operaciones CRUD (crear, consultar, actualizar, eliminar)
 * guardando el catálogo en el localStorage del navegador.
 * Más adelante estas funciones se pueden cambiar por llamadas a una API.
 */
import { PRODUCTOS_INICIALES } from "../data/productos.js";

const CLAVE_ALMACENAMIENTO = "luzstore_productos";

/** Consulta todos los productos. */
export function obtenerProductos() {
  try {
    const guardados = localStorage.getItem(CLAVE_ALMACENAMIENTO);
    return guardados ? JSON.parse(guardados) : PRODUCTOS_INICIALES;
  } catch {
    return PRODUCTOS_INICIALES;
  }
}

/** Consulta un producto por su id. */
export function obtenerProductoPorId(id) {
  return obtenerProductos().find((producto) => producto.id === Number(id));
}

/** Guarda la lista completa en el navegador. */
function guardarProductos(productos) {
  try {
    localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(productos));
  } catch {
    // Si el navegador no permite guardar, los cambios solo duran en la sesión
  }
  return productos;
}

/** Crea un producto nuevo asignándole el siguiente id disponible. */
export function crearProducto(datosProducto) {
  const productos = obtenerProductos();
  const nuevoId = productos.length ? Math.max(...productos.map((p) => p.id)) + 1 : 1;
  return guardarProductos([...productos, { ...datosProducto, id: nuevoId }]);
}

/** Actualiza un producto existente. */
export function actualizarProducto(id, datosProducto) {
  const productos = obtenerProductos().map((producto) =>
    producto.id === id ? { ...producto, ...datosProducto, id } : producto
  );
  return guardarProductos(productos);
}

/** Elimina un producto por su id. */
export function eliminarProducto(id) {
  return guardarProductos(obtenerProductos().filter((producto) => producto.id !== id));
}
