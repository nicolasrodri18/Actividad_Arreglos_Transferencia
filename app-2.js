let frutas = ["Manzana", "Pera", "Uva"];

// Agregar "Banano" al inicio del arreglo
frutas.unshift("Banano");

// Retirar el último elemento
frutas.pop();

// Mostrar el arreglo final
console.log(frutas);

// Recorrer el arreglo utilizando for...of
for (let fruta of frutas) {
    console.log(fruta);
}