//Strings

let myName = "Dylan";
let greeting = "Hola, " + myName + "!";
console.log(greeting);
console.log(typeof greeting);

//longitud

console.log(greeting.length);

// Acceso a caracteres 

console.log(greeting[0]);
console.log(greeting[12]);

// Mètodos comunes

console.log(greeting.toUpperCase());
console.log(greeting.toLowerCase());
console.log(greeting.indexOf("Hola"));
console.log(greeting.indexOf("Dylan"));
console.log(greeting.indexOf("Estuardo"));
console.log(greeting.includes("Hola"));
console.log(greeting.includes("Dylan"));
console.log(greeting.includes("Estuardo"));

console.log(greeting.slice(0,10)); // Del cero al nueve 
console.log(greeting.replace("Dylan", "Estuardo"));

// Template literals (plantillas literales)

let message =  `Hola, este es mi curso
de JavaScript`;

console.log(message);

let email = "dylan2006122@gmail.com"
console.log (`Hola, ${myName}! Tu email es ${email}.`);

