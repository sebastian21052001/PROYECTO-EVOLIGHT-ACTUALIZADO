# Script para probar el servicio web de registro y login
import json
import urllib.request
import urllib.error

# Ignorar el proxy del sistema para conectarse directo al servidor local
urllib.request.install_opener(urllib.request.build_opener(urllib.request.ProxyHandler({})))

URL = "http://127.0.0.1:5000"


def enviar(ruta, usuario, contrasena):
    # Enviar una petición POST con los datos en formato JSON
    datos = json.dumps({"usuario": usuario, "contrasena": contrasena}).encode()
    peticion = urllib.request.Request(
        URL + ruta, data=datos, headers={"Content-Type": "application/json"}
    )
    try:
        with urllib.request.urlopen(peticion, timeout=10) as r:
            print(ruta, "->", r.status, r.read().decode())
    except urllib.error.HTTPError as e:
        print(ruta, "->", e.code, e.read().decode())


# Prueba 1: registro
enviar("/registro", "sebas", "1234")
# Prueba 2: login correcto
enviar("/login", "sebas", "1234")
# Prueba 3: login incorrecto
enviar("/login", "sebas", "9999")