/**
 * Pie de página de la tienda.
 */
function PiePagina() {
  const anioActual = new Date().getFullYear();

  return (
    <footer className="pie">
      <p>
        EVOLIGHT © {anioActual} · Iluminación LED
      </p>
    </footer>
  );
}

export default PiePagina;
