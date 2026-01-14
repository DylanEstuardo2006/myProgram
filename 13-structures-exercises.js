/*
Clase 28 - Ejercicios: Estructuras
Vídeo: https://youtu.be/1glVfFxj8a4?t=11451
*/

// 1. Crea un array que almacene cinco animales
let arrayAnimales = [5];

arrayAnimales = ["Serpiente","Caballo","Caiman","Vaca","Tiburon"];

console.log(arrayAnimales);


// 2. Añade dos más. Uno al principio y otro al final

arrayAnimales.push("Perro","Gato");

console.log(arrayAnimales);

// 3. Elimina el que se encuentra en tercera posición

arrayAnimales.splice(3,1);
console.log(arrayAnimales);

// 4. Crea un set que almacene cinco libros

let setLibros = new Set();

setLibros = new Set(["Harry Poter","Donde Habitan los Angeles","Culpa Mia","Culpa Tuya","IT"])

console.log(setLibros);

// 5. Añade dos más. Uno de ellos repetido

setLibros.add("Naruto");
setLibros.add("Harry Poter");

console.log(setLibros);

// 6. Elimina uno concreto a tu elección

if(setLibros.delete("Culpa Mia"))
{
    console.log("Se elimino correctamente");
}
else 
{
    console.log("Algo aqui esta mal");
}

// 7. Crea un mapa que asocie el número del mes a su nombre
let myMap = new Map();

myMap = new Map([
    [1,"Enero"],
    [2,"Febrero"],
    [3,"Marzo"],
    [4,"Abril"],
    [5,"Mayo"],
    [6,"Junio"],
    [7,"Julio"],
    [8,"Agosto"],
    [9,"Septiembre"],
    [10,"Octubre"],
    [11,"Noviembre"],
    [12,"Diciembre"],
])

console.log(myMap);



// 8. Comprueba si el mes número 5 existe en el map e imprime su valor

if(myMap.has(5))
{
    console.log("Si existe");
}
else
{
    console.log("No Existe");
}

// 9. Añade al mapa una clave con un array que almacene los meses de verano
let mesesVerano = [];

mesesVerano = ["Mayo","Junio","Julio"];
myMap.set("Meses de Verano", mesesVerano);
console.log(myMap)
// 10. Crea un Array, transfórmalo a un Set y almacénalo en un Map

//Convertir un set a array
let guitarras = ["Takamine","Taylor","Bamboo"];

//Convertir un array a set 

setGuitarras = new Set(guitarras);

let mapGuitarras = new Map();

mapGuitarras = new Map([
    ["Marcas Guitarra",setGuitarras] 
])

console.log(mapGuitarras);

