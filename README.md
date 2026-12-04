# EVOLIGHT – Tienda en línea de iluminación LED

**Evidencias:** GA7-220501096-AA3-EV01 (módulo de gestión de productos), GA7-220501096-AA4-EV03 (front-end) y GA7-220501096-AA5-EV03 (servicios web del proyecto)
**Repositorio:** https://github.com/sebastian21052001/PROYECTO-EVOLIGHT-ACTUALIZADO

## Descripción
Tienda en línea de productos de iluminación LED.
- **Back-end (`backend/app.py`):** API en Python/Flask con servicios de usuarios, productos y pedidos.
- **Front-end (`frontend/`):** página en React (con Vite) que consume esos servicios.

📄 Documentación de cada servicio: [DOCUMENTACION_SERVICIOS.md](DOCUMENTACION_SERVICIOS.md)

📦 Módulo de gestión de productos: [MODULO_GESTION_PRODUCTOS.md](MODULO_GESTION_PRODUCTOS.md)

## Usuarios de prueba (un actor por usuario)

| Actor | Usuario | Contraseña | Entra a | Qué puede hacer |
|---|---|---|---|---|
| Cliente | `cliente` | `cliente123` | Catálogo | Ver productos, agregar al carrito y comprar |
| Vendedor | `vendedor` | `vendedor123` | Inventario | Consultar el inventario disponible (solo lectura) y comprar |
| Personal de bodega | `bodega` | `bodega123` | Inventario | Actualizar el stock de los productos |
| Administrador | `admin` | `admin123` | Administrar | Crear, editar y eliminar productos |


## Funcionalidades
| Módulo | Descripción |
|---|---|
| Inicio | Portada y productos destacados |
| Catálogo | Lista de productos con búsqueda por nombre y filtro por categoría |
| Detalle | Información completa de un producto (ruta `/producto/:id`) |
| Carrito | Agregar, cambiar cantidad, quitar, vaciar y finalizar compra (`POST /pedidos`) |
| Registro | Crea usuarios con su rol con el servicio `POST /registro` |
| Inicio de sesión | Valida usuarios con el servicio `POST /login` del back-end |
| Catálogo y detalle | Productos consultados con `GET /productos` |
| Inventario | Vendedor consulta y personal de bodega actualiza el stock (`GET` y `PUT /productos`) |
| Administrar | CRUD de productos con `GET`, `POST`, `PUT` y `DELETE /productos`. Solo administrador |

Validaciones del lado del cliente: campos obligatorios, longitud mínima, caracteres permitidos en el usuario,
confirmación de contraseña, precio mayor que cero y stock entero no negativo.

## Tecnologías
- React 19 + Vite
- React Router (navegación entre páginas)
- Context API (sesión y carrito compartidos)
- Python + Flask (API del proyecto)
- Git y GitHub (control de versiones)

## Estructura del proyecto
```
EVOLIGHT/
├── backend/                 API en Flask (app.py)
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
│       ├── data/            Lista de categorías
│       └── utils/           Funciones de formato
├── vista_previa/            Página compilada (para ver sin Node.js)
├── ver_sin_node.py          Ejecuta API + página solo con Python
├── DOCUMENTACION_SERVICIOS.md
├── MODULO_GESTION_PRODUCTOS.md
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

**Opción fácil (solo Python):** `python ver_sin_node.py` y abrir http://127.0.0.1:5000

**Opción con Node.js** (requisitos: Node.js 18 o superior y Python 3):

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

> Nota: los datos de la API (usuarios, productos y pedidos) se guardan en memoria,
> así que vuelven a su estado inicial al reiniciar el servidor.
