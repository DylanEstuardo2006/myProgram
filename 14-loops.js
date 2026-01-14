// Loops o Bucles 

// For 

for(let i = 1; i < 5; i++)
{
    console.log("Hola " + i );
}

const numbers = [1,2,3,4,5];

for(let i = 0; i < numbers.length; i++)
{
    console.log("Número: " + numbers[i]);
}

let increment = 0;
// 
while(10 > increment)
{
 
  console.log("Vuelta: " + increment)
   increment++;
  
}
let band = false;
let contador = 0;

do 
{
  contador++;
  console.log("Vuelta número " + contador);

}while(contador < 5);

//Declaración 
myArray = [3,2,"Hola Dylan"];
mySet = new Set(["Dylan", "Estuardo","Flores","Sagahón", 1,2,true]);
myMap = new Map([
    ["nombre","Dylan"],
    ["email","dylan2006122@gmail.com"],
    ["age", 19]
])


myString = "Hola JavaScript"
// For of 

for(let valor of myArray)
{
  console.log(valor)
}

for(let valor of mySet)
{
  console.log(valor)
}

for(let valor of myMap)
{
  console.log(valor)
}
for(let valor of myString)
{
  console.log(valor)
}

//Buenaas prácticas 

//Break y continue 

for(let i = 0; i <10; i++)
{
  if(i == 5)
  {
    continue;
  }
  else if(i == 7)
  {
    break;
  }
  console.log("Hola " + i);
}