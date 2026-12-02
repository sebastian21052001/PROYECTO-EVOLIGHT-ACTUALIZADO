/**
 * Datos iniciales del catálogo (simulados).
 * Se usan la primera vez que se abre la app; después los cambios
 * del administrador se guardan en el localStorage del navegador.
 */

// Lista de categorías disponibles en la tienda
export const CATEGORIAS = ["Bombillos", "Paneles", "Reflectores", "Tiras LED"];

export const PRODUCTOS_INICIALES = [
  {
    id: 1,
    nombre: "Bombillo LED 9W luz blanca",
    categoria: "Bombillos",
    precio: 6500,
    stock: 120,
    descripcion: "Bombillo LED E27 de 9W, 6500K, ideal para hogar y oficina. Ahorra hasta 85% de energía.",
  },
  {
    id: 2,
    nombre: "Bombillo LED 12W luz cálida",
    categoria: "Bombillos",
    precio: 8900,
    stock: 80,
    descripcion: "Bombillo LED E27 de 12W, 3000K, luz cálida para salas y habitaciones.",
  },
  {
    id: 3,
    nombre: "Panel LED 18W sobreponer",
    categoria: "Paneles",
    precio: 32000,
    stock: 40,
    descripcion: "Panel LED redondo de sobreponer 18W, 6500K, cuerpo en aluminio.",
  },
  {
    id: 4,
    nombre: "Panel LED 60x60 48W",
    categoria: "Paneles",
    precio: 89000,
    stock: 25,
    descripcion: "Panel LED cuadrado 60x60 cm de 48W para cielo falso, uso comercial.",
  },
  {
    id: 5,
    nombre: "Reflector LED 50W IP65",
    categoria: "Reflectores",
    precio: 54000,
    stock: 30,
    descripcion: "Reflector LED 50W para exteriores con protección IP65 contra polvo y agua.",
  },
  {
    id: 6,
    nombre: "Tira LED 5 metros RGB",
    categoria: "Tiras LED",
    precio: 45000,
    stock: 60,
    descripcion: "Tira LED RGB de 5 metros con control remoto y adaptador incluido.",
  },
];
