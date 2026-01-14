 // Map

let myMap = new Map();

console.log(myMap);

myMap = new Map([
    ["Nombre","Dylan"],
    ["Email","dylan2006122@gmail.com"],
    ["age", 19]
])

console.log(myMap);


//Métodos y propiedades

//Set

myMap.set("Nickname","didi");

console.log(myMap);

// Set actualiza si la referencia es igual

//get -> Obtiene el valor de su referenciado

console.log(myMap.get("Nombre"));

//has -> Verifica que si exista en el map 

console.log(myMap.has("Nombre"));

console.log(myMap.has("email"));

// Keys muestra los indices en el map y values los valores de sus indices
console.log(myMap.keys());
console.log(myMap.values());
console.log(myMap.entries());

// Size
console.log(myMap.size);

//delete elimina el indice y el valor

myMap.delete("Email");
console.log(myMap);

// clear 
myMap.clear();
console.log(myMap);

