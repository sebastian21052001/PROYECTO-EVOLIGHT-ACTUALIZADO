/**
 * Página del catálogo: lista todos los productos y permite
 * buscarlos por nombre y filtrarlos por categoría.
 * Los productos se consultan en la API (GET /productos).
 */
import { useEffect, useState } from "react";
import TarjetaProducto from "../components/TarjetaProducto.jsx";
import { obtenerProductos } from "../services/productoService.js";
import { CATEGORIAS } from "../data/productos.js";

function Catalogo() {
  const [textoBusqueda, setTextoBusqueda] = useState("");
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todas");
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState("");

  // Al abrir la página se consultan los productos en la API
  useEffect(() => {
    obtenerProductos()
      .then((lista) => setProductos(lista))
      .catch(() => setError("No se pudo conectar con el servidor."));
  }, []);

  // Filtrar productos según la búsqueda y la categoría elegida
  const productosFiltrados = productos.filter((producto) => {
    const coincideNombre = producto.nombre
      .toLowerCase()
      .includes(textoBusqueda.trim().toLowerCase());
    const coincideCategoria =
      categoriaSeleccionada === "Todas" || producto.categoria === categoriaSeleccionada;
    return coincideNombre && coincideCategoria;
  });

  return (
    <section>
      <h1>Catálogo</h1>

      <div className="filtros">
        <input
          type="search"
          placeholder="Buscar producto..."
          value={textoBusqueda}
          onChange={(evento) => setTextoBusqueda(evento.target.value)}
        />
        <select
          value={categoriaSeleccionada}
          onChange={(evento) => setCategoriaSeleccionada(evento.target.value)}
        >
          <option value="Todas">Todas las categorías</option>
          {CATEGORIAS.map((categoria) => (
            <option key={categoria} value={categoria}>
              {categoria}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="alerta alerta--error">{error}</p>}

      {productosFiltrados.length === 0 ? (
        <p className="aviso">No se encontraron productos.</p>
      ) : (
        <div className="cuadricula">
          {productosFiltrados.map((producto) => (
            <TarjetaProducto key={producto.id} producto={producto} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Catalogo;
