// Definición del arreglo de objetos productos
let productos = [
    { nombre: "Laptop", precio: 1200, disponibilidad: true },
    { nombre: "Smartphone", precio: 800, disponibilidad: false },
    { nombre: "Tablet", precio: 500, disponibilidad: true }
];

// Recorrer el arreglo y mostrar solo el nombre de cada producto
for (let producto of productos) {
    console.log(producto.nombre);
}