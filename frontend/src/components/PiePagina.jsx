/**
 * Pie de página con los datos del proyecto formativo.
 */
function PiePagina() {
  const anioActual = new Date().getFullYear();

  return (
    <footer className="pie">
      <p>
        EVOLIGHT © {anioActual} · Proyecto formativo ADSO - SENA · Sebastián Muñoz Erazo
      </p>
    </footer>
  );
}

export default PiePagina;
