/*
Clase 30 - Ejercicios: Bucles
Vídeo: https://youtu.be/1glVfFxj8a4?t=12732
*/

// NOTA: Explora diferentes sintaxis de bucles para resolver los ejercicios

// 1. Crea un bucle que imprima los números del 1 al 20
/*
console.log("For");
for(i = 0; i <= 20; i++)
{
   console.log("Número: " + i);
}
i = 0;

console.log("While")
while(i <= 20)
{
  console.log("Número: " + i);
  i++;
}
i = 0;
console.log("Do While")
do
{ 

 console.log("Número: " + i);
   i++;
}while(i < 20);
*/

// 2. Crea un bucle que sume todos los números del 1 al 100 y muestre el resultado

/*
let contador = 0;

for(i = 1; i <= 100; i++)
{
    contador = contador + i;
}
console.log("Súma total: " + contador);
 
i = 0, contador = 0;

while(i <= 100)
{
   contador = contador + i;
   i++;
}
console.log("Súma total: " + contador);
  
 
i = 0, contador = 0;
do
{
   i++;
   contador = contador + i;
 
}while(i < 100);

console.log("Súma total: " + contador);
  
*/

// 3. Crea un bucle que imprima todos los números pares entre 1 y 50

/*
for(i = 1; i <= 50; i++)
{
    if(i % 2 == 0)
    {
      console.log(i);
    }
} 

 i = 0;
 while(i <= 50)
{
     i++;
    if(i % 2 == 0)
    {
      console.log(i);
    } 
}
i = 0;
do 
{
   i++;
    if(i % 2 == 0)
    {
      console.log(i);
    } 
}while( i < 50); 
*/

// 4. Dado un array de nombres, usa un bucle para imprimir cada nombre en la consola
/*
let myArray = [];

myArray = ["Dylan","Esme","Jason","Catalina"];

for(let valor of myArray)
{
  console.log(valor)
}
*/


// 5. Escribe un bucle que cuente el número de vocales en una cadena de texto

/*

myString = "JavaScript";
contadorVocales = 0;

for(let valor of myString)
{
   if(valor == "a" || valor == "e" || valor == "E" || valor == "o" || valor == "u" || valor == "i")
   {
     contadorVocales++;
   }
}
console.log("Número de vocales: " + contadorVocales);

*/ 

// 6. Dado un array de números, usa un bucle para multiplicar todos los números y mostrar el producto

/* 

let numbers = [10,2,5,3];
let multiplicacionTotal = 1;

for(let i = 0; i < numbers.length; i++)
{
   multiplicacionTotal = multiplicacionTotal * numbers[i];
}

console.log("La multiplicación final es: " + multiplicacionTotal);

*/
// 7. Escribe un bucle que imprima la tabla de multiplicar del 5

/*
multiplicacion = 1;

for(let c = 1; c <= 10; c++)
{
   for(let i = 1; i <= 10; i++)
   {
     multiplicacion = i * c;
     console.log(i + " * " + c + "=" + multiplicacion);
   }
}

*/

// 8. Usa un bucle para invertir una cadena de texto

/*

myString = "Hola Dylan Estuardo";
myString2 = "";
 
for(i = myString.length -1; i >= 0;i--)
{
  myString2 += myString[i];
}  
console.log(myString);
console.log(myString2);

*/

// 9. Usa un bucle para generar los primeros 10 números de la secuencia de Fibonacci
let fibonacci = [0,1];

for(let i = 2; i < 10; i++)
{
  fibonacci[i] = fibonacci[i - 1] + fibonacci[i - 2];
}
console.log(fibonacci);

// 10. Dado un array de números, usa un bucle para crear un nuevo array que contenga solo los números mayores a 10

let arrayFirst = [4,22,10,0,30,98,100,11,8,7];
let arrayLast = [];

for(let i = 1;i < arrayFirst.length; i++)
{
   if(arrayFirst[i] > 10)
   {
      arrayLast.push(arrayFirst[i]);
   }
}
console.log(arrayFirst);
console.log(arrayLast); 