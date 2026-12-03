# Ver la página EVOLIGHT completa usando solo Python (sin instalar Node.js).
#
# Usa la API de backend/app.py (sin modificarla) y además muestra la versión
# compilada del front-end React que está en la carpeta "vista_previa".
#
# Ejecutar:  python ver_sin_node.py
# Abrir:     http://127.0.0.1:5000

import os
import sys

from flask import send_from_directory

# Permitir importar backend/app.py
CARPETA_PROYECTO = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(CARPETA_PROYECTO, "backend"))

from app import app, registro, login  # noqa: E402

CARPETA_VISTA = os.path.join(CARPETA_PROYECTO, "vista_previa")

# El front-end llama a /api/registro y /api/login: se conectan con los servicios de la API
app.add_url_rule("/api/registro", "api_registro", registro, methods=["POST"])
app.add_url_rule("/api/login", "api_login", login, methods=["POST"])


# Mostrar las páginas del front-end (inicio, catálogo, carrito, etc.)
@app.route("/", defaults={"ruta": ""}, methods=["GET"])
@app.route("/<path:ruta>", methods=["GET"])
def pagina(ruta):
    archivo = os.path.join(CARPETA_VISTA, ruta)
    if ruta and os.path.isfile(archivo):
        return send_from_directory(CARPETA_VISTA, ruta)
    # Las rutas de React (/catalogo, /carrito...) siempre cargan index.html
    return send_from_directory(CARPETA_VISTA, "index.html")


if __name__ == "__main__":
    print("Abra en el navegador: http://127.0.0.1:5000")
    app.run(debug=False)
