/**
 * estructuras de control simples
 */
const edad = 20;

if (edad >= 18 ) {
  document.getElementById("test").innerHTML = "eres mayor de edad";
}

/**
 * estructuras de control doble
 */
if (edad >= 18 ) {
  document.getElementById("test").innerHTML = "eres mayor de edad";
} else{
  document.getElementById("test").innerHTML = "eres menor de edad";
}
/**
 * estructuras de control doble
 * ejemplo #2
 */
const hora = new Date().getHours();
let saludo;

if (hora < 18){
    saludo = "buenos tardes";
} else{
    saludo = "buenas noches";
}
document.getElementById("test2").innerHTML = `${saludo}`;

/**
 * estructuras de control multiple
 */
const dia = new Date().getDay();
let diaSemana;
switch (dia) {
    case 0:
        diaSemana = "domingo";
        break;
    case 1:
        diaSemana = "lunes";
        break;
    case 2:
        diaSemana = "martes";
        break;
    case 3:
        diaSemana = "miercoles";
        break;
    case 4:
        diaSemana = "jueves";
        break;
    case 5:
        diaSemana = "viernes";
        break;
    case 6:
        diaSemana = "sabado";
        break;
   default:
    diaSemana = "dia no valido";
}
document.getElementById("test3").innerHTML = `hoy es ${diaSemana}`;