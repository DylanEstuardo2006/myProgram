/*
Clase 20 - Ejercicios: Operadores
Vídeo: https://youtu.be/1glVfFxj8a4?t=6458
*/

// 1. Crea una variable para cada operación aritmética
let suma = 5 + 5;
let resta = 5 - 5;
let multiplicacion = 5 * 5;
let division = 5 / 2;
let modulo = 10 % 5;
let exponencial = 2 ** 10;

// 2. Crea una variable para cada tipo de operación de asignación,
suma  += 2;
resta -= 2;
multiplicacion *= 2;
division /= 2;
modulo %= 2;
exponencial **= 2; 

//    que haga uso de las variables utilizadas para las operaciones aritméticas

// 3. Imprime 5 comparaciones verdaderas con diferentes operadores de comparación

let comparacion = "5";
let palabra = "hola";
console.log(5 == 5);
console.log(comparacion >= 5);
console.log(15 > 10);
console.log(palabra.length === 4);
console.log(10 < 15);

// 4. Imprime 5 comparaciones falsas con diferentes operadores de comparación

console.log(5 != 5);
console.log(comparacion > 5);
console.log(10 > 15);
console.log(palabra.length === 5);
console.log(15 < 10); 

// 5. Utiliza el operador lógico and
console.log("\n");

console.log(comparacion >= 5 && palabra.length === 4);
// 6. Utiliza el operador lógico or

console.log(comparacion < 5 || palabra.length === 4);

// 7. Combina ambos operadores lógicos

console.log("hola" == "holO" || comparacion < 5 && palabra.length === 4);
// 8. Añade alguna negación

console.log(!("hola" == "holO" || comparacion < 5 && palabra.length === 4))
// 9. Utiliza el operador ternario

let isDato = "Perro";
let isNumber = "5";

isDato = (isDato.length == isNumber) ? true :false;

if(isDato == true)
{
    console.log("Esto es verdadero");
}
else
{
    console.log("Es bien falso");
}

// 10. Combina operadores aritméticos, de comparáción y lógicas

let isModulo = 10 % 2;

console.log(isModulo === "0" || isModulo === 0);