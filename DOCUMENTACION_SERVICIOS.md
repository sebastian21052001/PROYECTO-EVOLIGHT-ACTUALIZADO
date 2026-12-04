# Documentación de los servicios – API EVOLIGHT

**Evidencia:** GA7-220501096-AA5-EV03 – Diseño y desarrollo de servicios web (proyecto)
**Repositorio:** https://github.com/sebastian21052001/PROYECTO-EVOLIGHT-ACTUALIZADO

## Información general

- **Tecnología:** Python + Flask
- **Archivo:** `backend/app.py`
- **URL base:** `http://127.0.0.1:5000`
- **Formato de datos:** JSON
- **Ejecutar:** `cd backend` → `pip install -r requirements.txt` → `python app.py`

Los datos se guardan en memoria (listas de Python), así que se reinician cada vez que se apaga el servidor.

**Usuarios de prueba:** `cliente / cliente123`, `vendedor / vendedor123`, `bodega / bodega123`, `admin / admin123`

## Lista de servicios

| N.° | Método | Ruta | Qué hace |
|---|---|---|---|
| 1 | POST | `/registro` | Registra un usuario |
| 2 | POST | `/login` | Inicia sesión |
| 3 | GET | `/productos` | Consulta todos los productos |
| 4 | GET | `/productos/<id>` | Consulta un producto |
| 5 | POST | `/productos` | Crea un producto |
| 6 | PUT | `/productos/<id>` | Actualiza un producto |
| 7 | DELETE | `/productos/<id>` | Elimina un producto |
| 8 | POST | `/pedidos` | Registra un pedido (compra) |
| 9 | GET | `/pedidos` | Consulta todos los pedidos |

---

## 1. Registrar usuario

- **Método:** POST
- **URL:** `http://127.0.0.1:5000/registro`
- **Descripción:** guarda un usuario nuevo con su rol. La contraseña se guarda encriptada.

**Datos que se envían:**
```json
{ "usuario": "sebas", "contrasena": "1234", "rol": "cliente" }
```
Roles permitidos: `cliente`, `vendedor`, `bodega`, `administrador`. Si no se envía el rol, queda como `cliente`.

**Respuestas:**
| Código | Mensaje | Cuándo |
|---|---|---|
| 201 | Usuario registrado correctamente | Todo bien |
| 400 | Usuario y contraseña son obligatorios | Falta algún dato |
| 400 | El rol no es válido | El rol no está en la lista |
| 409 | El usuario ya existe | El usuario ya está registrado |

## 2. Iniciar sesión

- **Método:** POST
- **URL:** `http://127.0.0.1:5000/login`
- **Descripción:** revisa que el usuario exista y que la contraseña sea correcta. Si es correcto, devuelve el rol del usuario.

**Datos que se envían:**
```json
{ "usuario": "sebas", "contrasena": "1234" }
```

**Respuestas:**
| Código | Mensaje | Cuándo |
|---|---|---|
| 200 | Autenticación satisfactoria (y el rol, ej: `"rol": "cliente"`) | Usuario y contraseña correctos |
| 401 | Error en la autenticación | Datos incorrectos |

## 3. Consultar todos los productos

- **Método:** GET
- **URL:** `http://127.0.0.1:5000/productos`
- **Descripción:** devuelve la lista de productos de la tienda.

**Respuesta (200):**
```json
[
  {
    "id": 1,
    "nombre": "Bombillo LED 9W luz blanca",
    "categoria": "Bombillos",
    "precio": 6500,
    "stock": 120,
    "descripcion": "Bombillo LED E27 de 9W, 6500K, ideal para hogar y oficina."
  }
]
```

## 4. Consultar un producto

- **Método:** GET
- **URL:** `http://127.0.0.1:5000/productos/1` (el número es el id del producto)
- **Descripción:** devuelve un solo producto.

**Respuestas:**
| Código | Respuesta | Cuándo |
|---|---|---|
| 200 | Los datos del producto | El producto existe |
| 404 | Producto no encontrado | El id no existe |

## 5. Crear producto

- **Método:** POST
- **URL:** `http://127.0.0.1:5000/productos`
- **Descripción:** agrega un producto nuevo. El id se asigna solo.

**Datos que se envían:**
```json
{
  "nombre": "Lámpara solar 100W",
  "categoria": "Reflectores",
  "precio": 120000,
  "stock": 10,
  "descripcion": "Lámpara con panel solar"
}
```
Obligatorios: nombre, categoria, precio y stock. La descripción es opcional.

**Respuestas:**
| Código | Mensaje | Cuándo |
|---|---|---|
| 201 | Producto creado correctamente | Todo bien (también devuelve el producto creado) |
| 400 | Nombre, categoría, precio y stock son obligatorios | Falta algún dato |
| 400 | El precio y el stock deben ser números enteros | Se escribió texto en vez de número |
| 400 | El precio debe ser mayor que cero | Precio en 0 o negativo |
| 400 | El stock no puede ser negativo | Stock menor que 0 |

## 6. Actualizar producto

- **Método:** PUT
- **URL:** `http://127.0.0.1:5000/productos/1`
- **Descripción:** cambia los datos de un producto. Solo se cambian los campos que se envíen.

**Datos que se envían (ejemplo, cambiar solo el precio):**
```json
{ "precio": 7000 }
```

**Respuestas:**
| Código | Mensaje | Cuándo |
|---|---|---|
| 200 | Producto actualizado correctamente | Todo bien (también devuelve el producto) |
| 400 | El precio y el stock deben ser números enteros (u otro error de precio/stock) | Precio o stock inválidos |
| 404 | Producto no encontrado | El id no existe |

## 7. Eliminar producto

- **Método:** DELETE
- **URL:** `http://127.0.0.1:5000/productos/1`
- **Descripción:** borra un producto. No necesita datos.

**Respuestas:**
| Código | Mensaje | Cuándo |
|---|---|---|
| 200 | Producto eliminado correctamente | Todo bien |
| 404 | Producto no encontrado | El id no existe |

## 8. Registrar pedido

- **Método:** POST
- **URL:** `http://127.0.0.1:5000/pedidos`
- **Descripción:** registra la compra del carrito. Revisa que haya stock, calcula el total y descuenta las unidades vendidas.

**Datos que se envían:**
```json
{
  "usuario": "sebas",
  "productos": [
    { "producto_id": 1, "cantidad": 2 },
    { "producto_id": 3, "cantidad": 1 }
  ]
}
```

**Respuestas:**
| Código | Mensaje | Cuándo |
|---|---|---|
| 201 | Pedido registrado correctamente | Todo bien (también devuelve el pedido con el total) |
| 400 | El usuario y los productos son obligatorios | Falta algún dato |
| 404 | Producto no encontrado | Algún producto no existe |
| 409 | Stock insuficiente para ... | Se pide más de lo que hay |

## 9. Consultar pedidos

- **Método:** GET
- **URL:** `http://127.0.0.1:5000/pedidos`
- **Descripción:** devuelve todos los pedidos registrados.

**Respuesta (200):**
```json
[
  {
    "id": 1,
    "usuario": "sebas",
    "productos": [{ "producto_id": 1, "cantidad": 2 }],
    "total": 13000
  }
]
```

---

## Códigos de respuesta usados

| Código | Significado |
|---|---|
| 200 | Correcto |
| 201 | Creado correctamente |
| 400 | Faltan datos |
| 401 | Usuario o contraseña incorrectos |
| 404 | No se encontró |
| 409 | Conflicto (usuario repetido o sin stock) |

## Cómo usa la página web estos servicios

| Página | Servicio que usa |
|---|---|
| Registro | POST `/registro` |
| Iniciar sesión | POST `/login` |
| Inicio y Catálogo | GET `/productos` |
| Detalle del producto | GET `/productos/<id>` |
| Inventario (vendedor y bodega) | GET `/productos` y PUT `/productos/<id>` (stock) |
| Administrar | GET, POST, PUT y DELETE `/productos` |
| Carrito (Finalizar compra) | POST `/pedidos` |
