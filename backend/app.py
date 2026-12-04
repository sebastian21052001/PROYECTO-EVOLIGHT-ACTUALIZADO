# API de la tienda EVOLIGHT
# Evidencia GA7-220501096-AA5-EV03 - Diseño y desarrollo de servicios web (proyecto)

# Importar las librerías necesarias
from flask import Flask, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash

# Crear la aplicación
app = Flask(__name__)
app.json.ensure_ascii = False  # Para que las tildes se vean bien en las respuestas

# ---------------------------------------------------------------
# DATOS (se guardan en memoria mientras el servidor está encendido)
# ---------------------------------------------------------------

# Roles (actores) del sistema, según los casos de uso del proyecto
ROLES = ["cliente", "vendedor", "bodega", "administrador"]

# Usuarios registrados: usuario -> {contraseña encriptada, rol}
# Se crea un usuario de ejemplo por cada actor para poder probar el sistema
usuarios = {
    "cliente": {"contrasena": generate_password_hash("cliente123"), "rol": "cliente"},
    "vendedor": {"contrasena": generate_password_hash("vendedor123"), "rol": "vendedor"},
    "bodega": {"contrasena": generate_password_hash("bodega123"), "rol": "bodega"},
    "admin": {"contrasena": generate_password_hash("admin123"), "rol": "administrador"},
}

# Productos de la tienda
productos = [
    {"id": 1, "nombre": "Bombillo LED 9W luz blanca", "categoria": "Bombillos", "precio": 6500, "stock": 120,
     "descripcion": "Bombillo LED E27 de 9W, 6500K, ideal para hogar y oficina."},
    {"id": 2, "nombre": "Bombillo LED 12W luz cálida", "categoria": "Bombillos", "precio": 8900, "stock": 80,
     "descripcion": "Bombillo LED E27 de 12W, 3000K, luz cálida para salas y habitaciones."},
    {"id": 3, "nombre": "Panel LED 18W sobreponer", "categoria": "Paneles", "precio": 32000, "stock": 40,
     "descripcion": "Panel LED redondo de sobreponer 18W, 6500K."},
    {"id": 4, "nombre": "Panel LED 60x60 48W", "categoria": "Paneles", "precio": 89000, "stock": 25,
     "descripcion": "Panel LED cuadrado 60x60 cm de 48W para cielo falso."},
    {"id": 5, "nombre": "Reflector LED 50W IP65", "categoria": "Reflectores", "precio": 54000, "stock": 30,
     "descripcion": "Reflector LED 50W para exteriores, resistente al agua."},
    {"id": 6, "nombre": "Tira LED 5 metros RGB", "categoria": "Tiras LED", "precio": 45000, "stock": 60,
     "descripcion": "Tira LED RGB de 5 metros con control remoto."},
]

# Pedidos registrados
pedidos = []


# Función de ayuda: busca un producto por su id
def buscar_producto(id_producto):
    for producto in productos:
        if producto["id"] == id_producto:
            return producto
    return None


# Función de ayuda: revisa que el precio y el stock sean números válidos.
# Devuelve un mensaje de error, o None si todo está bien.
def validar_numeros(precio, stock):
    try:
        precio = int(precio)
        stock = int(stock)
    except (TypeError, ValueError):
        return "El precio y el stock deben ser números enteros"
    if precio <= 0:
        return "El precio debe ser mayor que cero"
    if stock < 0:
        return "El stock no puede ser negativo"
    return None


# ---------------------------------------------------------------
# SERVICIOS DE USUARIOS
# ---------------------------------------------------------------

# Servicio de registro
@app.route("/registro", methods=["POST"])
def registro():
    datos = request.get_json(silent=True) or {}
    usuario = datos.get("usuario")
    contrasena = datos.get("contrasena")
    rol = datos.get("rol", "cliente")  # Si no se envía el rol, queda como cliente

    # Validar que se envíen usuario y contraseña
    if not usuario or not contrasena:
        return jsonify({"mensaje": "Usuario y contraseña son obligatorios"}), 400

    # Validar que el rol sea uno de los permitidos
    if rol not in ROLES:
        return jsonify({"mensaje": "El rol no es válido"}), 400

    # Validar que el usuario no exista
    if usuario in usuarios:
        return jsonify({"mensaje": "El usuario ya existe"}), 409

    # Guardar el usuario con la contraseña encriptada y su rol
    usuarios[usuario] = {"contrasena": generate_password_hash(contrasena), "rol": rol}
    return jsonify({"mensaje": "Usuario registrado correctamente"}), 201


# Servicio de inicio de sesión
@app.route("/login", methods=["POST"])
def login():
    datos = request.get_json(silent=True) or {}
    usuario = datos.get("usuario")
    contrasena = datos.get("contrasena")

    # Verificar que el usuario exista y la contraseña coincida
    if usuario in usuarios and check_password_hash(usuarios[usuario]["contrasena"], contrasena or ""):
        # Se devuelve el rol para que la página muestre los módulos de ese actor
        return jsonify({"mensaje": "Autenticación satisfactoria", "rol": usuarios[usuario]["rol"]}), 200

    # Si los datos son incorrectos
    return jsonify({"mensaje": "Error en la autenticación"}), 401


# ---------------------------------------------------------------
# SERVICIOS DE PRODUCTOS (CRUD)
# ---------------------------------------------------------------

# Consultar todos los productos
@app.route("/productos", methods=["GET"])
def listar_productos():
    return jsonify(productos), 200


# Consultar un producto por su id
@app.route("/productos/<int:id_producto>", methods=["GET"])
def consultar_producto(id_producto):
    producto = buscar_producto(id_producto)
    if producto is None:
        return jsonify({"mensaje": "Producto no encontrado"}), 404
    return jsonify(producto), 200


# Crear un producto
@app.route("/productos", methods=["POST"])
def crear_producto():
    datos = request.get_json(silent=True) or {}

    # Validar los campos obligatorios
    if not datos.get("nombre") or not datos.get("categoria") or not datos.get("precio") or datos.get("stock") is None:
        return jsonify({"mensaje": "Nombre, categoría, precio y stock son obligatorios"}), 400

    # Validar que el precio y el stock sean números correctos
    error = validar_numeros(datos["precio"], datos["stock"])
    if error:
        return jsonify({"mensaje": error}), 400

    # El nuevo id es el mayor id + 1
    nuevo_id = max([p["id"] for p in productos], default=0) + 1

    producto = {
        "id": nuevo_id,
        "nombre": datos["nombre"],
        "categoria": datos["categoria"],
        "precio": int(datos["precio"]),
        "stock": int(datos["stock"]),
        "descripcion": datos.get("descripcion", ""),
    }
    productos.append(producto)
    return jsonify({"mensaje": "Producto creado correctamente", "producto": producto}), 201


# Actualizar un producto
@app.route("/productos/<int:id_producto>", methods=["PUT"])
def actualizar_producto(id_producto):
    producto = buscar_producto(id_producto)
    if producto is None:
        return jsonify({"mensaje": "Producto no encontrado"}), 404

    datos = request.get_json(silent=True) or {}

    # Validar el precio y el stock (si no se envían, se dejan los que tenía)
    error = validar_numeros(datos.get("precio", producto["precio"]), datos.get("stock", producto["stock"]))
    if error:
        return jsonify({"mensaje": error}), 400

    # Solo se cambian los campos que se envíen
    producto["nombre"] = datos.get("nombre", producto["nombre"])
    producto["categoria"] = datos.get("categoria", producto["categoria"])
    producto["precio"] = int(datos.get("precio", producto["precio"]))
    producto["stock"] = int(datos.get("stock", producto["stock"]))
    producto["descripcion"] = datos.get("descripcion", producto["descripcion"])

    return jsonify({"mensaje": "Producto actualizado correctamente", "producto": producto}), 200


# Eliminar un producto
@app.route("/productos/<int:id_producto>", methods=["DELETE"])
def eliminar_producto(id_producto):
    producto = buscar_producto(id_producto)
    if producto is None:
        return jsonify({"mensaje": "Producto no encontrado"}), 404

    productos.remove(producto)
    return jsonify({"mensaje": "Producto eliminado correctamente"}), 200


# ---------------------------------------------------------------
# SERVICIOS DE PEDIDOS
# ---------------------------------------------------------------

# Registrar un pedido (finalizar la compra del carrito)
@app.route("/pedidos", methods=["POST"])
def crear_pedido():
    datos = request.get_json(silent=True) or {}
    usuario = datos.get("usuario")
    lista_productos = datos.get("productos")

    # Validar que lleguen el usuario y los productos
    if not usuario or not lista_productos:
        return jsonify({"mensaje": "El usuario y los productos son obligatorios"}), 400

    # Revisar que cada producto exista y que haya stock suficiente
    for item in lista_productos:
        producto = buscar_producto(item["producto_id"])
        if producto is None:
            return jsonify({"mensaje": "Producto no encontrado"}), 404
        if item["cantidad"] > producto["stock"]:
            return jsonify({"mensaje": "Stock insuficiente para " + producto["nombre"]}), 409

    # Calcular el total y descontar el stock
    total = 0
    for item in lista_productos:
        producto = buscar_producto(item["producto_id"])
        total = total + producto["precio"] * item["cantidad"]
        producto["stock"] = producto["stock"] - item["cantidad"]

    # Guardar el pedido
    pedido = {
        "id": len(pedidos) + 1,
        "usuario": usuario,
        "productos": lista_productos,
        "total": total,
    }
    pedidos.append(pedido)
    return jsonify({"mensaje": "Pedido registrado correctamente", "pedido": pedido}), 201


# Consultar todos los pedidos
@app.route("/pedidos", methods=["GET"])
def listar_pedidos():
    return jsonify(pedidos), 200


# Ejecutar el servidor
if __name__ == "__main__":
    app.run(debug=True)
