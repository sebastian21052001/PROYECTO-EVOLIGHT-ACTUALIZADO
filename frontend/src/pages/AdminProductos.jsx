/**
 * Página de administración de productos (solo rol administrador).
 * Implementa el CRUD consumiendo la API:
 * consultar (GET), crear (POST), actualizar (PUT) y eliminar (DELETE).
 */
import { useEffect, useState } from "react";
import {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "../services/productoService.js";
import { CATEGORIAS } from "../data/productos.js";
import { formatearPrecio } from "../utils/formato.js";

// Valores vacíos del formulario
const PRODUCTO_VACIO = {
  nombre: "",
  categoria: CATEGORIAS[0],
  precio: "",
  stock: "",
  descripcion: "",
};

function AdminProductos() {
  const [listaProductos, setListaProductos] = useState([]);
  const [formulario, setFormulario] = useState(PRODUCTO_VACIO);
  const [idEnEdicion, setIdEnEdicion] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  /** Consulta los productos en la API y actualiza la tabla. */
  const cargarProductos = () => {
    obtenerProductos()
      .then((lista) => setListaProductos(lista))
      .catch(() => setMensaje({ tipo: "error", texto: "No se pudo conectar con el servidor." }));
  };

  // Cargar los productos al abrir la página
  useEffect(() => {
    cargarProductos();
  }, []);

  /** Actualiza el campo del formulario que cambió (evento onChange). */
  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setFormulario({ ...formulario, [name]: value });
  };

  /** Valida los datos del producto. Devuelve el texto del error o null. */
  const validarProducto = () => {
    if (!formulario.nombre.trim() || formulario.precio === "" || formulario.stock === "")
      return "Nombre, precio y stock son obligatorios.";
    if (formulario.nombre.trim().length > 60) return "El nombre no puede superar 60 caracteres.";
    if (Number(formulario.precio) <= 0) return "El precio debe ser mayor que cero.";
    if (!Number.isInteger(Number(formulario.stock)) || Number(formulario.stock) < 0)
      return "El stock debe ser un número entero igual o mayor que cero.";
    return null;
  };

  /** Guarda el producto: crea uno nuevo o actualiza el que se está editando. */
  const manejarGuardar = async (evento) => {
    evento.preventDefault();

    const error = validarProducto();
    if (error) {
      setMensaje({ tipo: "error", texto: error });
      return;
    }

    const datosProducto = {
      ...formulario,
      nombre: formulario.nombre.trim(),
      precio: Number(formulario.precio),
      stock: Number(formulario.stock),
    };

    // Si hay un id en edición se actualiza, si no se crea uno nuevo
    let resultado;
    if (idEnEdicion) {
      resultado = await actualizarProducto(idEnEdicion, datosProducto);
    } else {
      resultado = await crearProducto(datosProducto);
    }

    // El mensaje viene de la API
    setMensaje({ tipo: resultado.exito ? "exito" : "error", texto: resultado.mensaje });
    if (resultado.exito) {
      limpiarFormulario();
      cargarProductos();
    }
  };

  /** Carga los datos de un producto en el formulario para editarlo. */
  const manejarEditar = (producto) => {
    setIdEnEdicion(producto.id);
    setFormulario({
      nombre: producto.nombre,
      categoria: producto.categoria,
      precio: String(producto.precio),
      stock: String(producto.stock),
      descripcion: producto.descripcion || "",
    });
    setMensaje(null);
  };

  /** Elimina un producto después de pedir confirmación. */
  const manejarEliminar = async (producto) => {
    if (window.confirm(`¿Eliminar "${producto.nombre}"?`)) {
      const resultado = await eliminarProducto(producto.id);
      setMensaje({ tipo: resultado.exito ? "exito" : "error", texto: resultado.mensaje });
      if (idEnEdicion === producto.id) limpiarFormulario();
      cargarProductos();
    }
  };

  /** Deja el formulario vacío y sale del modo edición. */
  const limpiarFormulario = () => {
    setFormulario(PRODUCTO_VACIO);
    setIdEnEdicion(null);
  };

  return (
    <section>
      <h1>Administrar productos</h1>

      <form className="formulario formulario--ancho" onSubmit={manejarGuardar} noValidate>
        <h2>{idEnEdicion ? "Editar producto" : "Nuevo producto"}</h2>

        <div className="formulario__fila">
          <div>
            <label htmlFor="nombre">Nombre</label>
            <input id="nombre" name="nombre" value={formulario.nombre} onChange={manejarCambio} />
          </div>
          <div>
            <label htmlFor="categoria">Categoría</label>
            <select id="categoria" name="categoria" value={formulario.categoria} onChange={manejarCambio}>
              {CATEGORIAS.map((categoria) => (
                <option key={categoria} value={categoria}>
                  {categoria}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="precio">Precio (COP)</label>
            <input id="precio" name="precio" type="number" min="1" value={formulario.precio} onChange={manejarCambio} />
          </div>
          <div>
            <label htmlFor="stock">Stock</label>
            <input id="stock" name="stock" type="number" min="0" value={formulario.stock} onChange={manejarCambio} />
          </div>
        </div>

        <label htmlFor="descripcion">Descripción</label>
        <textarea id="descripcion" name="descripcion" rows="2" value={formulario.descripcion} onChange={manejarCambio} />

        {mensaje && <p className={`alerta alerta--${mensaje.tipo}`}>{mensaje.texto}</p>}

        <div className="tarjeta__acciones">
          <button type="submit" className="boton">
            {idEnEdicion ? "Guardar cambios" : "Crear producto"}
          </button>
          {idEnEdicion && (
            <button type="button" className="boton boton--secundario" onClick={limpiarFormulario}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      <table className="tabla">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {listaProductos.map((producto) => (
            <tr key={producto.id}>
              <td>{producto.id}</td>
              <td>{producto.nombre}</td>
              <td>{producto.categoria}</td>
              <td>{formatearPrecio(producto.precio)}</td>
              <td>{producto.stock}</td>
              <td className="tabla__acciones">
                <button className="boton boton--secundario" onClick={() => manejarEditar(producto)}>
                  Editar
                </button>
                <button className="boton boton--peligro" onClick={() => manejarEliminar(producto)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default AdminProductos;
