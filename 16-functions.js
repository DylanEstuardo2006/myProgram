//Funciones 
// Qué es una función ? 
// Una función es un bocle de código 

function myFunc()
{
    console.log("Buenos Días");
}

for(let i = 0; i < 10; i++)
{
    myFunc();
}

function myFuncWithParams(name)
{
    console.log(`¡Hola, ${name}!`);
}

myFuncWithParams("Dylan");
myFuncWithParams("Esme");

//Funciones anónimas, que no tienen un nombre definido 

const myFunc2 = function(name)
{
  console.log(`¡Hola, ${name}!`)
}

myFunc2("Dylan Estuardo");

// Arrow Functions 

const myFunc3 = (name) => console.log(`¡Hola, ${name}!`);

myFunc3("Dylan Estuardo");

//Parámetros 

function suma(a,b)
{
    console.log(a+b);
}

app.get('/',(req,res) =>{res.send("Hello World!")});