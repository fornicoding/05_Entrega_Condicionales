import "./style.css";


// Apartado 1
let puntuacion : number = 0;

const puntuacionElement = document.getElementById("mostrar-puntuacion");

function mostrarpuntuacion() : void {
    if (puntuacionElement !== undefined && puntuacionElement !== null) {
    puntuacionElement.innerHTML = puntuacion.toString();
}
}

document.addEventListener("DOMContentLoaded", mostrarpuntuacion);

// Apartado 2
function dameCarta () : number {
    let numAleatorio =  Math.floor((Math.random() * 10) + 1);
        if (numAleatorio > 7) {
            numAleatorio = numAleatorio + 2;
        }
        return numAleatorio;
}

const btncarta = document.getElementById("btn-carta");
if (btncarta !== null && btncarta !== undefined) {
    btncarta.addEventListener("click", () => console.log(dameCarta()));
}


// Apartado 3

function mostrarCarta (carta : number) : void {
    let contenedorImagen = document.getElementById("carta");
    if(carta !== null && carta!==undefined && contenedorImagen !==null && contenedorImagen !== undefined && contenedorImagen instanceof HTMLImageElement){
        //Apartado 4
        sumarPuntuacion(carta);
        // Fin de apartado 4
        switch (carta) {
            case 1 :
                contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/1_as-copas.jpg";
                break;

            case 2 :
                contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/2_dos-copas.jpg";
                break;

            case 3 :
                contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/3_tres-copas.jpg";
                break;

            case 4 :
                contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/4_cuatro-copas.jpg";
                break;

            case 5 :
                contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/5_cinco-copas.jpg";
                break;

            case 6 :
                contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/6_seis-copas.jpg";
                break;

            case 7 :
                contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/7_siete-copas.jpg";
                break;

            case 10 :
                contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/10_sota-copas.jpg";
                break;

            case 11 :
                contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/11_caballo-copas.jpg";
                break;

            case 12 :
                contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/12_rey-copas.jpg";
                break;
            default :
                contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/11_cabaaaaallo-copas.jpg";
                break;
        }
    }
}

const pideCarta = document.getElementById("btn-pide");
if (pideCarta !== null && pideCarta !== undefined) {
    pideCarta.addEventListener("click", () => mostrarCarta(dameCarta()))
}

// Apartado 4

function sumarPuntuacion (carta : number) : void {
    puntuacion = puntuacion + carta;
    mostrarpuntuacion();
}
