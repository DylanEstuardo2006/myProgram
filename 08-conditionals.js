// Conditionals  
let dataString = "Dylan";
let undefined;

// ELSE
undefined = (dataString === "Dylan") ? true : false;

if(undefined)
{
   console.log("Los datos si son iguales");
}
else 
{
   console.log("No son iguales");
}

undefined = 18;

if(undefined >= 18)
 {
   console.log("Es un adulto");
 }
 else
 {
   console.log("No es un adulto");
 }
undefined = "45";
if(33 === undefined || "33" === undefined)
{
   console.log("El string no es un 33");
}
else if( 33 === undefined || "35" === undefined)
{
  console.log("El string es un 35");
}
else 
{
  console.log("No es ni un 33 ni un 35 si no un 45");
}
//Switch 
let day = 4;
switch(day) 
{
  case 1:
  {
   console.log("Es Lunes");
   break;
  }
  case 2:
 {
   console.log("Es Martes");
   break;
 }
 case 3:
 {
 console.log("Es Miercoles");
   break;
 }
  case 4:
 {
 console.log("Es Jueves");
   break;
 }
  case 5:
 {
 console.log("Es Viernes");
   break;
 }
 case 6:
 {
 console.log("Es Sabado");
   break;
 }
 default:
 {
    console.log("Es domingo");
    break;
 }
}
