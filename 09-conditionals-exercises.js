/*
Clase 24 - Ejercicios: Condicionales
Vídeo: https://youtu.be/1glVfFxj8a4?t=8652
*/

// if/else/else if/ternaria

// 1. Imprime por consola tu nombre si una variable toma su valor

const myName = "Dylan";

if(myName == "Dylan")
{
    console.log("Mi nombre es Dylan Estuardo Flores Sagahón");
}
else 
{
    console.log("Nel");
}

// 2. Imprime por consola un mensaje si el usuario y contraseña concide con unos establecidos

let username = "dylan2006";
let password = "S4GUNDACUENTAXD";

if(username == "dylan2006" && password == "je")
{
   console.log("Acceso Correcto");
}
else
{
  console.log("Acceso Denegado");
}
// 3. Verifica si un número es positivo, negativo o cero e imprime un mensaje

let num1 = 10;
if(num1 == 0 )
{
    console.log("El número es cero");
}
else if(num1 > 0)
{
    console.log("El número es positivo");
}
else 
{
    console.log("El número es negativo");
}
// 4. Verifica si una persona puede votar o no (mayor o igual a 18) e indica cuántos años le faltan

let ageUser = 10;
const edadVotar = 18;
if(ageUser >= edadVotar)
{
    console.log(`Usted es mayor de edad
    si puede votar`)
}
else 
{ 
    ageUser = edadVotar - ageUser;
   console.log("A tí te faltan " + ageUser + " años para poder votar ");
}
// 5. Usa el operador ternario para asignar el valor "adulto" o "menor" a una variable
//    dependiendo de la edad 

let dataEdad = (ageUser >= 18) ? "Usted es un adulto": "Usted es un menor de edad";

console.log(dataEdad);

// 6. Muestra en que estación del año nos encontramos dependiendo del valor de una variable "mes"

let mesAnio = 12;

if(mesAnio == 1 || mesAnio == 2 || mesAnio == 12)
{
  console.log("Estamos en Invierno");
}
else if(mesAnio >= 3 && mesAnio <= 5)
{
    console.log("Estamos en Primavera");
}
else if(mesAnio >= 6 && mesAnio <= 8)
{
   console.log("Estamos en Verano")
}
else if(mesAnio >= 9 && mesAnio <= 11)
{
  console.log("Estamos en Otoño") 
}
else
{
   console.log("Ni siquiera esta en el rango");
}
   

// 7. Muestra el número de días que tiene un mes dependiendo de la variable del ejercicio anterior

// switch

// 8. Usa un switch para imprimir un mensaje de saludo diferente dependiendo del idioma

// 9. Usa un switch para hacer de nuevo el ejercicio 6

// 10. Usa un switch para hacer de nuevo el ejercicio 7