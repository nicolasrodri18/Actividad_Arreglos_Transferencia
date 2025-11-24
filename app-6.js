// Definición del objeto personal con sus propiedades
let objetoPersonal = {
    tipo: "Audífonos",
    marca: "Sony",
    modelo: "WH-1000XM4",
    color: "Negro"
};

// Recorrer las claves y valores del objeto usando for...of y Object.entries()
for (let [clave, valor] of Object.entries(objetoPersonal)) {
    console.log(`${clave}: ${valor}`);
}

