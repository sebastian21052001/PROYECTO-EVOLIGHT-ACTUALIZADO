/**
 * Servicio de productos.
 * Consume los servicios CRUD de la API:
 *   GET    /productos       -> todos los productos
 *   GET    /productos/:id   -> un producto
 *   POST   /productos       -> crear
 *   PUT    /productos/:id   -> actualizar
 *   DELETE /productos/:id   -> eliminar
 */

const URL_API = "/api";

/** Consulta todos los productos. Devuelve una lista. */
export async function obtenerProductos() {
  const respuesta = await fetch(URL_API + "/productos");
  return respuesta.json();
}

/** Consulta un producto por su id. Devuelve el producto o null si no existe. */
export async function obtenerProductoPorId(id) {
  const respuesta = await fetch(URL_API + "/productos/" + id);
  if (!respuesta.ok) return null;
  return respuesta.json();
}

/**
 * Envía una petición con datos JSON (POST, PUT o DELETE).
 * Devuelve { exito, mensaje } con el mensaje que responde la API.
 */
async function enviar(metodo, ruta, datos) {
  try {
    const respuesta = await fetch(URL_API + ruta, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: datos ? JSON.stringify(datos) : undefined,
    });
    const cuerpo = await respuesta.json();
    return { exito: respuesta.ok, mensaje: cuerpo.mensaje };
  } catch {
    return { exito: false, mensaje: "No se pudo conectar con el servidor." };
  }
}

/** Crea un producto nuevo. */
export function crearProducto(datosProducto) {
  return enviar("POST", "/productos", datosProducto);
}

/** Actualiza un producto existente. */
export function actualizarProducto(id, datosProducto) {
  return enviar("PUT", "/productos/" + id, datosProducto);
}

/** Elimina un producto. */
export function eliminarProducto(id) {
  return enviar("DELETE", "/productos/" + id);
}

/** Registra un pedido con los productos del carrito (POST /pedidos). */
export function crearPedido(usuario, itemsCarrito) {
  const productos = itemsCarrito.map((item) => ({
    producto_id: item.producto.id,
    cantidad: item.cantidad,
  }));
  return enviar("POST", "/pedidos", { usuario, productos });
}
