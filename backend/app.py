# Importar las librerías necesarias
from flask import Flask, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash

# Crear la aplicación
app = Flask(__name__)

# Aquí se guardan los usuarios registrados (usuario: contraseña encriptada)
usuarios = {}


# Servicio de registro
@app.route("/registro", methods=["POST"])
def registro():
    datos = request.get_json(silent=True) or {}
    usuario = datos.get("usuario")
    contrasena = datos.get("contrasena")

    # Validar que se envíen usuario y contraseña
    if not usuario or not contrasena:
        return jsonify({"mensaje": "Usuario y contraseña son obligatorios"}), 400

    # Validar que el usuario no exista
    if usuario in usuarios:
        return jsonify({"mensaje": "El usuario ya existe"}), 409

    # Guardar el usuario con la contraseña encriptada
    usuarios[usuario] = generate_password_hash(contrasena)
    return jsonify({"mensaje": "Usuario registrado correctamente"}), 201


# Servicio de inicio de sesión
@app.route("/login", methods=["POST"])
def login():
    datos = request.get_json(silent=True) or {}
    usuario = datos.get("usuario")
    contrasena = datos.get("contrasena")

    # Verificar que el usuario exista y la contraseña coincida
    if usuario in usuarios and check_password_hash(usuarios[usuario], contrasena or ""):
        return jsonify({"mensaje": "Autenticación satisfactoria"}), 200

    # Si los datos son incorrectos
    return jsonify({"mensaje": "Error en la autenticación"}), 401


# Ejecutar el servidor
if __name__ == "__main__":
    app.run(debug=True)