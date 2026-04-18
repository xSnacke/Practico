/* if simple */
let edad = 20;
if (edad >= 18) {
    console.log("Eres mayor de edad");
}else {
    console.log("Eres menor de edad");
}
/* if... else */
let nota = 5;
if (nota >= 6) {
    console.log("Aprobado");
} else {
    console.log("Desaprobado");
}
/* if anidado */
let usuario = "admin";
let contraseña = "1234";
if (usuario === "admin" && contraseña === "1234") {
    console.log("Acceso concedido");
} else {
    console.log("Acceso denegado");
}
/* //operador ternario */
let numero =7;
if (numero % 2 === 0) {
    console.log("El número es par");
} else {
    console.log("El número es impar");
} 

/* switch case */

let dia = 3;
switch (dia) {   
        case 1: console.log("Lunes"); break; 
          case 2:       console.log("Martes");
        break;   
        case 3:       console.log("Miércoles"  );
        break;
        default:       console.log("Otro dia");
             }


let edadd = 25;
let esMayor = (edad >= 18);
console.log(esMayor); // false

for (let i = 0; i < 5; i++) {
    console.log(i);
}


let n = 5;
while (n >= 1) {
    console.log(n);
    n--;
}

let x = 1;
do {
    console.log(x);
    x++;
} while (x <= 3);

let animales = ["perro", "gato", "conejo"];
for (let animal of animales) {
    console.log(animal);
}

let frutas = ["manzana", "banana", "naranja"];
frutas[1] = "pera";
console.log(frutas); // ["manzana", "pera", "naranja"]

let numeros = [1, 2, 3];
numeros.push(4);
numeros.pop();
console.log(numeros); // [1, 2, 3]

let animales1 = ["perro", "gato"];
let animales2 = ["conejo", "hamster"];
let animaless = animales1.concat(animales2);
console.log(animaless); // ["perro", "gato", "conejo", "hamster"]

let numeross = [1, 2, 3, 4, 5];
numeros.reverse();
console.log(numeross); // [5, 4, 3, 2, 1]

let colores = ["rojo", "verde", "azul", "amarillo", "morado"];
let seleccion = colores.slice(1, 3);
console.log(seleccion); // ["verde", "azul"]

let edades = [15, 10, 35, 40];
let mayores = edades.map(e => e >= 18);
console.log(mayores); // [false, false, true, true]

let number = [2, 4, 6, 8];
number.forEach(function(num) {
    console.log(num * 2);
});


const auto = {
    marca: "Toyota",
    modelo: "SW4",
    año: 2017,
    color: "blanco"
};
console.log(auto.modelo); // "SW4"

let persona = {
    nombre: "Juan",
    edad: 30,
};
persona.edad = 31;
persona.profesion = "Ingeniero";
console.log(persona);

const libro = {
    titulo: "El Quijote",
    autor: "Miguel de Cervantes",
    año: 1605
};
const { titulo, autor } = libro;
console.log(titulo); // "El Quijote"
console.log(autor); // "Miguel de Cervantes"

const alumnos = [
    { nombre: "Ana", nota: 10 },
    { nombre: "Luis", nota: 8 },
    { nombre: "María", nota: 9 }
];
let mejor = alumnos[0];
for (let alumno of alumnos) {
    if (alumno.nota > mejor.nota) {
        mejor = alumno;
    }
}
console.log(mejor); // { nombre: "Ana", nota: 10 }