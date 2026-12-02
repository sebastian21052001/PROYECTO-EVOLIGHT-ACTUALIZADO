/**
 * Componente principal: define la estructura general (barra, contenido, pie)
 * y las rutas de cada página del e-commerce.
 */
import { Routes, Route } from "react-router-dom";
import BarraNavegacion from "./components/BarraNavegacion.jsx";
import PiePagina from "./components/PiePagina.jsx";
import RutaProtegida from "./components/RutaProtegida.jsx";
import Inicio from "./pages/Inicio.jsx";
import Catalogo from "./pages/Catalogo.jsx";
import DetalleProducto from "./pages/DetalleProducto.jsx";
import Carrito from "./pages/Carrito.jsx";
import IniciarSesion from "./pages/IniciarSesion.jsx";
import Registro from "./pages/Registro.jsx";
import AdminProductos from "./pages/AdminProductos.jsx";
import NoEncontrada from "./pages/NoEncontrada.jsx";

function App() {
  return (
    <div className="aplicacion">
      <BarraNavegacion />

      <main className="contenido">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/producto/:id" element={<DetalleProducto />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/login" element={<IniciarSesion />} />
          <Route path="/registro" element={<Registro />} />
          {/* La administración solo se muestra si el usuario inició sesión */}
          <Route
            path="/admin"
            element={
              <RutaProtegida>
                <AdminProductos />
              </RutaProtegida>
            }
          />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>

      <PiePagina />
    </div>
  );
}

export default App;
