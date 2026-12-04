# Módulo de Gestión de Productos – EVOLIGHT

**Evidencia:** GA7-220501096-AA3-EV01 – Codificación de módulos del software stand-alone, web y móvil
**Repositorio:** https://github.com/sebastian21052001/PROYECTO-EVOLIGHT-ACTUALIZADO

## 1. Descripción del módulo

El módulo de Gestión de Productos permite manejar el catálogo de la tienda EVOLIGHT:

- El **cliente** puede ver los productos, buscarlos por nombre, filtrarlos por categoría y ver el detalle de cada uno.
- El **vendedor** puede consultar el inventario disponible.
- El **personal de bodega** puede actualizar el stock (inventario).
- El **administrador** puede crear, editar y eliminar productos (CRUD).

Cada actor inicia sesión con su usuario y el sistema le muestra los módulos de su rol, como lo indican los casos de uso CU-01 a CU-05 y la restricción "el acceso al sistema tendrá restricción al iniciar sesión por medio del rol y usuario".

**Usuarios de prueba (uno por actor):**

| Actor | Usuario | Contraseña | Entra a | Qué puede hacer |
|---|---|---|---|---|
| Cliente | `cliente` | `cliente123` | Catálogo | Ver productos, agregar al carrito y comprar |
| Vendedor | `vendedor` | `vendedor123` | Inventario | Consultar el inventario disponible (solo lectura) y comprar |
| Personal de bodega | `bodega` | `bodega123` | Inventario | Actualizar el stock de los productos |
| Administrador | `admin` | `admin123` | Administrar | Crear, editar y eliminar productos |

También se puede crear un usuario nuevo en **Registrarse**, eligiendo el rol en la lista (CU-01).

**Tipo de software:** web
**Frameworks usados:**
- **React** (con Vite) para la parte visual (front-end).
- **Flask** (Python) para los servicios web (back-end).

## 2. Casos de uso que cubre

El módulo se basa en el documento de requisitos del proyecto (modelo IEEE 830): las funciones del producto, los diagramas de casos de uso por actor y las descripciones CU-05 y CU-08.

**Funciones del producto que atiende**
- Mostrar catálogo de productos de forma digital
- Búsqueda rápida de productos
- Administrar inventario

**Casos de uso de los diagramas**

| Actor | Caso de uso | Dónde se cumple en el software |
|---|---|---|
| Cliente o consumidor | Revisar catálogo productos | Páginas **Inicio** y **Catálogo** |
| Cliente o consumidor | Búsqueda rápida de productos (función del producto) | Buscador y filtro por categoría del **Catálogo** |
| Vendedores o comerciales | Revisar inventario disponible | Página **Inventario** (solo lectura) |
| Administrador | Gestionar productos crear, editar o eliminar | Página **Administrar**: crear, editar y eliminar |
| Administrador | Gestionar precios y promociones (precios) | **Administrar** → Editar precio |
| Administrador | Revisar, modificar y aprobar inventarios | **Administrar** → tabla con el stock y opción de editarlo |
| Administrador | Gestionar categorías productos (asignar categoría) | **Administrar** → lista de categorías al crear o editar |
| Personal de bodega | Gestionar inventario | Página **Inventario** → actualizar stock |
| Todos | Cerrar sesión (CU-06) | Botón **Salir**, que pide confirmar antes de cerrar la sesión |

**Casos de uso descritos**

| Código | Caso de uso | Pasos que cubre el módulo |
|---|---|---|
| CU-05 | Iniciar sesión (Administradores) | Después de iniciar sesión, el administrador puede *agregar nuevos productos al catálogo y establecer precios y cantidades disponibles* |
| CU-08 | Realizar pedido | Paso 1: *visualización de los productos disponibles*. Paso 2: *seleccionar un producto y ver la información del producto* |

**Relación con el diagrama de componentes**

La interfaz **IProductos** del diagrama de componentes define `obtenerProductos()`, `agregarproductos()` y `eliminarproducto()`. En el código están en `frontend/src/services/productoService.js` como `obtenerProductos()`, `crearProducto()` y `eliminarProducto()`, y en la API como los servicios GET, POST y DELETE de `/productos`. Se sigue la misma arquitectura del diagrama: **Frontend → API REST → Controladores (funciones de Flask) → Datos**.

**Pendiente para próximas versiones**
- Visualizar y descargar fichas técnicas.
- Promociones (descuentos).
- Guardar los datos en la base de datos MySQL del diagrama (hoy se guardan en memoria).

## 3. Archivos del módulo

**Back-end (`backend/app.py`)**

| Función | Servicio | Qué hace |
|---|---|---|
| `listar_productos()` | GET `/productos` | Devuelve todos los productos |
| `consultar_producto()` | GET `/productos/<id>` | Devuelve un producto |
| `crear_producto()` | POST `/productos` | Crea un producto |
| `actualizar_producto()` | PUT `/productos/<id>` | Actualiza un producto |
| `eliminar_producto()` | DELETE `/productos/<id>` | Elimina un producto |
| `buscar_producto()` | — | Función de ayuda: busca un producto por id |
| `validar_numeros()` | — | Función de ayuda: revisa que precio y stock sean válidos |

**Front-end (`frontend/src/`)**

| Archivo | Qué hace |
|---|---|
| `services/productoService.js` | Funciones que llaman a los servicios de productos de la API |
| `pages/Catalogo.jsx` | Lista de productos con buscador y filtro por categoría |
| `pages/DetalleProducto.jsx` | Información completa de un producto |
| `pages/AdminProductos.jsx` | Formulario y tabla para crear, editar y eliminar productos (administrador) |
| `pages/Inventario.jsx` | Inventario: consulta (vendedor) y actualización de stock (bodega) |
| `components/RutaProtegida.jsx` | Deja entrar a cada página solo a los roles permitidos |
| `context/AuthContext.jsx` | Guarda el usuario y el rol que iniciaron sesión |
| `components/TarjetaProducto.jsx` | Tarjeta que muestra un producto en el catálogo |
| `data/productos.js` | Lista de categorías |
| `utils/formato.js` | Muestra los precios en pesos colombianos |

## 4. Validaciones

| Validación | En la página (React) | En la API (Flask) |
|---|---|---|
| Nombre, categoría, precio y stock obligatorios | ✔ | ✔ |
| Precio mayor que cero | ✔ | ✔ |
| Stock entero y no negativo | ✔ | ✔ |
| Nombre de máximo 60 caracteres | ✔ | — |
| Confirmar antes de eliminar | ✔ | — |
| Producto inexistente (id que no existe) | Mensaje "El producto no existe" | Respuesta 404 |

## 5. Funcionamiento

1. El usuario abre una página (por ejemplo, Catálogo).
2. React llama a la función del servicio (`obtenerProductos()`).
3. El servicio hace la petición a la API (`GET /api/productos`).
4. Flask responde con los datos en formato JSON.
5. React muestra los productos en pantalla.

Lo mismo pasa al crear (POST), editar (PUT) y eliminar (DELETE) desde la página Administrar.

## 6. Estándares de codificación

- **Python:** funciones y variables en `snake_case` (`crear_producto`, `id_producto`); comentario encima de cada servicio.
- **React:** componentes en `PascalCase` (`TarjetaProducto`); funciones y variables en `camelCase` (`obtenerProductos`); manejadores de eventos con el prefijo `manejar` (`manejarGuardar`); constantes en MAYÚSCULAS (`CATEGORIAS`).
- **CSS:** clases con nombres en español (`tarjeta__precio`, `boton--peligro`).
- Comentario al inicio de cada archivo y en cada función explicando qué hace.

## 7. Versionamiento

El proyecto se maneja con **Git** y está publicado en **GitHub**. Cada cambio se guarda con un commit que describe lo que se hizo.

## 8. Cómo ejecutar

**Solo con Python:**
```
pip install flask
python ver_sin_node.py
```
Abrir http://127.0.0.1:5000

- Catálogo: http://127.0.0.1:5000/catalogo
- Iniciar sesión: http://127.0.0.1:5000/login con alguno de los usuarios de prueba de la sección 1.
