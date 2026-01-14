// Set

let mySet = new Set();


console.log(mySet);


mySet = new Set(["Dylan", "Estuardo","Flores","Sagahón", 1,2,true]);
console.log(mySet);


//Métodos comunes 

// add y delete

mySet.add("Artic Monkeys");

console.log(mySet);

mySet.delete("Artic Monkeys");

console.log(mySet);
console.log(mySet.delete("Dylan")); //DELETE REGRESA UN VALOR BOOLEAN 
console.log(mySet);

 //has

console.log(mySet.has("Estuardo"));
console.log(mySet.has("Dylan"));

// size 

console.log(mySet.size);

//Convertir un set a array

let myArray = Array.from(mySet);
console.log(myArray);

//Convertir un array a set 

mySet = new Set(myArray);
console.log(mySet);

// 
mySet.add("Dylan");
console.log(mySet);

let arrayTest = [];
arrayTest = ["Dylan","Dylan","Estuardo",true];
setTest = new Set(arrayTest);
console.log(setTest);

