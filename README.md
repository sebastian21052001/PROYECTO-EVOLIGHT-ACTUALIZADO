# LuzStore – Front-end del e-commerce de iluminación LED

**Evidencia:** GA7-220501096-AA4-EV03 – Componente front-end del proyecto formativo y proyectos de clase
**Aprendiz:** Sebastián Muñoz Erazo – ADSO, ficha 3336134 – SENA
**Repositorio:** https://github.com/sebastian21052001/SEBASTIAN-MU-OZ-ERAZO

## Descripción
Front-end en **React** (con Vite) de una tienda en línea de productos de iluminación LED.
Consume el servicio web de registro e inicio de sesión hecho en Python/Flask en la evidencia AA5-EV01
(se incluye en la carpeta `backend/` para poder ejecutar el proyecto completo).

## Funcionalidades
| Módulo | Descripción |
|---|---|
| Inicio | Portada y productos destacados |
| Catálogo | Lista de productos con búsqueda por nombre y filtro por categoría |
| Detalle | Información completa de un producto (ruta `/producto/:id`) |
| Carrito | Agregar, cambiar cantidad, quitar, vaciar y finalizar compra (simulada) |
| Registro | Crea usuarios con el servicio `POST /registro` del back-end |
| Inicio de sesión | Valida usuarios con el servicio `POST /login` del back-end |
| Administrar | CRUD de productos (crear, consultar, actualizar, eliminar). Solo con sesión iniciada |

Validaciones del lado del cliente: campos obligatorios, longitud mínima, caracteres permitidos en el usuario,
confirmación de contraseña, precio mayor que cero y stock entero no negativo.

## Tecnologías
- React 19 + Vite
- React Router (navegación entre páginas)
- Context API (sesión y carrito compartidos)
- Python + Flask (back-end de autenticación, AA5-EV01)
- Git y GitHub (control de versiones)

## Estructura del proyecto
```
SEBASTIAN_MUNOZ_AA4_EV03/
├── backend/                 Servicio Flask de registro/login (AA5-EV01)
├── frontend/
│   ├── index.html
│   ├── vite.config.js       Proxy /api -> http://127.0.0.1:5000
│   └── src/
│       ├── main.jsx         Punto de entrada
│       ├── App.jsx          Rutas de la aplicación
│       ├── components/      Componentes reutilizables (barra, tarjeta, formulario...)
│       ├── pages/           Páginas (Inicio, Catalogo, Carrito, AdminProductos...)
│       ├── context/         Estado global: AuthContext y CarritoContext
│       ├── services/        Comunicación con la API y CRUD de productos
│       ├── data/            Datos iniciales del catálogo
│       └── utils/           Funciones de formato
├── enlace_repositorio.txt
└── README.md
```

## Estándares de codificación aplicados
- **Componentes y archivos de componentes:** PascalCase (`TarjetaProducto.jsx`, `BarraNavegacion`).
- **Variables y funciones:** camelCase y nombres descriptivos en español (`totalPagar`, `agregarAlCarrito`).
- **Manejadores de eventos:** prefijo `manejar` (`manejarEnvio`, `manejarEliminar`).
- **Hooks personalizados:** prefijo `use` (`useCarrito`, `useAutenticacion`).
- **Constantes:** MAYÚSCULAS_CON_GUION_BAJO (`PRODUCTOS_INICIALES`, `LONGITUD_MINIMA_CONTRASENA`).
- **Carpetas:** minúsculas, organizadas por responsabilidad.
- **Clases CSS:** BEM en español (`tarjeta__precio`, `boton--peligro`).
- **Comentarios:** encabezado en cada archivo y en cada función explicando qué hace.
- Indentación de 2 espacios y comillas dobles.

## Cómo ejecutar
Requisitos: Node.js 18 o superior y Python 3.

**1. Back-end (terminal 1)**
```bash
cd backend
pip install -r requirements.txt
python app.py
```

**2. Front-end (terminal 2)**
```bash
cd frontend
npm install
npm run dev
```
Abrir http://localhost:5173

> Nota: los usuarios del back-end se guardan en memoria, así que se borran al reiniciar Flask.
> Los productos del panel de administración se guardan en el navegador (localStorage).
