/**
 * Punto de entrada de la aplicación.
 * Monta el componente App dentro del div#root y envuelve la app con:
 *  - BrowserRouter: manejo de rutas (páginas).
 *  - ProveedorAutenticacion: sesión del usuario.
 *  - ProveedorCarrito: productos agregados al carrito.
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { ProveedorAutenticacion } from "./context/AuthContext.jsx";
import { ProveedorCarrito } from "./context/CarritoContext.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ProveedorAutenticacion>
        <ProveedorCarrito>
          <App />
        </ProveedorCarrito>
      </ProveedorAutenticacion>
    </BrowserRouter>
  </StrictMode>
);
