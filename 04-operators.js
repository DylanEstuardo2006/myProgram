// Operadores  

//Operadores Aritméticos

let a = 5;
let b = 10;

console.log(a + b); //Suma
console.log(a - b); //Resta 
console.log(a * b); //Multiplicación
console.log(a / b); //División

console.log(a % b); //Modulo
console.log(a ** b); //Exponencial

//Incremento
a++
console.log(a);
//Decremento
b--
console.log(b);

//Operadores de asignación

let myVariable = 2;
console.log(myVariable);
myVariable +=2;
console.log(myVariable);

myVariable -= 2;
myVariable *= 2;
myVariable /= 2;
myVariable %= 2;
myVariable **= 2;

// Operadores de comparación

console.log(a > b); //  Mayor que 
console.log(a < b); // Es menor que 
console.log(10 >= 10); // Es mayor o igual que
console.log(10 <= 10); // Es menor o igual que
console.log(a == b);
console.log(a == 6); // Igualdad por valor
console.log(a == "6");
console.log(a == a);
console.log(a === a); // Igualdad por identidad(por tipo y valor)
console.log(a === 6);
console.log(a === "6");
console.log(a != 6);
console.log(a !== "6");
console.log(0 === false);
console.log(1 == false);
console.log(2 == false);
console.log(0 == "");
console.log(0 == " ");
console.log(0 == "hola")
console.log(0 === "");
console.log(undefined == null);
console.log(undefined === null);

// Truthy values (valores verdaderos)
// Todos los numeros positivos y negativos menos el cero
// Todas las cadenas de texto menos las vac
// El boolean true

// Falsy values (Valores Falsos)

// 0
// 0n
// null
// undefined
// NaN
// El boolean false
// Cadenas de texto vacias

// Operadores lógicos

// and (&&)
console.log( 5 > 10 && 15 > 20);
console.log( 5 < 10 && 15 < 20);
console.log( 5 < 10 && 15 > 20);
console.log( 5 < 10 && 15 > 20 && 30 > 40);

// Operador or (||)
console.log( 5 > 10 || 15 > 20);
console.log( 5 < 10 || 15 < 20);
console.log( 5 < 10 || 15 > 20);
console.log( 5 < 10 || 15 > 20 || 30 > 40);

console.log( 5 > 10 && 15 > 20 || 30 < 40);

// not(!)
console.log(!true);
console.log(!false);
console.log(!(5 > 10 && 15 > 20));
console.log(!( 5 > 10 || 15 > 20));

//Operadores ternarios;

const  isRaining= true;

isRaining ? console.log("Esta lloviendo"): console.log("No esta lloviendo");
let esMayor= (5 > 10 ) ? false:true;

console.log(esMayor)
