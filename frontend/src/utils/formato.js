/**
 * Funciones de utilidad para dar formato a los datos.
 */

/** Convierte un número a pesos colombianos. Ej: 6500 -> "$ 6.500" */
export function formatearPrecio(valor) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(valor);
}
