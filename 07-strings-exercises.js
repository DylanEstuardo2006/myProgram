// 1. Concatena dos cadenas de texto
 let myName = "Dylan Estuardo";
 let mylastNames = "Flores Sagahón"
 let myfullName = "Hola me llamo " + myName + " " + mylastNames; 
 console.log(myfullName);
// 2. Muestra la longitud de una cadena de texto
console.log("La variable myfullName tiene " + myfullName.length + "caracteres");
// 3. Muestra el primer y último carácter de un string
console.log(myfullName[0] + " y " + myfullName[42]);
// 4. Convierte a mayúsculas y minúsculas un string
console.log(myfullName.toUpperCase());
console.log(myfullName.toLowerCase());

// 5. Crea una cadena de texto en varias líneas
console.log(`La neta
me encanta programar 
pero aveces si 
es muy estresante :v`);
// 6. Interpola el valor de una variable en un string

console.log(myfullName.replace("Dylan", "Estuardo"));
// 7. Reemplaza todos los espacios en blanco de un string por guiones

myfullName = myfullName.replace(" ","-");
myfullName = myfullName.replace(" ","-");
myfullName = myfullName.replace(" ","-");
myfullName = myfullName.replace(" ","-")
myfullName = myfullName.replace(" ","-")
myfullName = myfullName.replace(" ","-")
console.log(myfullName);

// 8. Comprueba si una cadena de texto contiene una palabra concreta

console.log(myfullName.indexOf("Dylan"));
// 9. Comprueba si dos strings son iguales
console.log("DataSure" === "DataSure");

// 10. Comprueba si dos strings tienen la misma longitud
let stringPrueba = "Dylan";
let stringPrueba2 = "Jason";
console.log(stringPrueba.length === stringPrueba2.length);