// Creer el arreglo con seis notas numéricas
let notas = [85, 90, 78, 92, 88, 76];
let suma = 0;

// Recorrer el arreglo usando for y calcular la suma
for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
}

// Calcular el promedio
let promedio = suma / notas.length;
console.log("Promedio:", promedio);