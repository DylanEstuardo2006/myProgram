//ARRAYS 
 
let myArray = []; // La primera es mejor 
let myArray2 =   new Array();

console.log(myArray);
console.log(myArray2); 

myArray = [3,2,"Hola Dylan"];
myArray2 = new Array(1,2,3,"Hola Dylan"); 

console.log(myArray);
console.log(myArray2); 

myArray2 = new Array(4);

myArray2[0] = "Dylan"
myArray2[1] = "Estuardo"
myArray2[2] = "Flores"
myArray2[3] = "Sagahón"

console.log(myArray2);

myArray = new Array(4);

myArray[0] = "Dylan"
myArray[1] = "Estuardo"
myArray[2] = "Flores"


console.log(myArray);

//Métodos comunes 

myArray = []

// PUSH Y POP 

myArray.push("Dylan");
myArray.push("Dylan");
myArray.push("Dylan");
myArray.push(18);

console.log(myArray);

myArray.pop();
console.log(myArray.pop()); // Lo elimina y lo devuelve

console.log(myArray);

//SHIFT y UNSHIFT

console.log(myArray.shift());
console.log(myArray);

myArray.unshift("Jason","Stuart");

console.log(myArray);

//length 

console.log(myArray.length);

myArray = [];

console.log(myArray);

//slice 

myArray.push("Dylan", "Estuardo","Flores","Sagahón", 1,2,3)

let myNewArray = myArray.slice(1,3);

console.log(myArray);
console.log(myNewArray);

// splice 

myArray.splice(1,3);
console.log(myArray);

myArray = ["Dylan", "Estuardo","Flores","Sagahón", 1,2,true];