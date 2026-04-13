// Apartado 1

let puntuacion = 0;
let puntuacionActual = "";

function muestraPuntuacion () {
    puntuacionActual = document.getElementById("divPuntuacion");
    puntuacionActual.innerHTML = puntuacion.toString();
}



document.addEventListener("DOMContentLoaded", muestraPuntuacion());

// Apartado 2

function dameCarta () {
    let numAleatorio = Math.floor((Math.random() * 10) + 1);
    if (numAleatorio > 7) {
        numAleatorio = numAleatorio + 2;
    }
    return numAleatorio;
}

const btn_carta = document.getElementById("btn-dameCarta");
btn_carta.addEventListener("click", () => mostrarCarta((dameCarta())));

// Apartado 3

function mostrarCarta(carta) {
    // Apartado 3.1
    puntuacion += carta;
    muestraPuntuacion();
    // Fin de apartado 3.1

    // Mostrar la carta SIEMPRE
    let contenedorImagen = document.getElementById("imagenCarta");
    switch (carta) {
        case 1:
            contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/1_as-copas.jpg";
            break;
        case 2:
            contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/2_dos-copas.jpg";
            break;
        case 3:
            contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/3_tres-copas.jpg";
            break;
        case 4:
            contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/4_cuatro-copas.jpg";
            break;
        case 5:
            contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/5_cinco-copas.jpg";
            break;
        case 6:
            contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/6_seis-copas.jpg";
            break;
        case 7:
            contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/7_siete-copas.jpg";
            break;
        case 10:
            contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/10_sota-copas.jpg";
            break;
        case 11:
            contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/11_caballo-copas.jpg";
            break;
        case 12:
            contenedorImagen.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/12_rey-copas.jpg";
            break;
    }
    // Apartado 4
    if (puntuacion > 7.5) {
        muestraGameOver();
        btn_carta.disabled = true;
        btnPlantarse.disabled = true;
    // Fin de apartado 4
    }
}
    
// Apartado 4
function muestraGameOver() {
    let gameOver = document.getElementById("divGameOver");
    gameOver.innerHTML = "Game Over";
    mostrarNuevaPartida();
} 

// Apartado 5
function plantarse(numero) {
    let divPlantarse = document.getElementById("divPlantarse");

    if (numero < 4) {
        divPlantarse.innerHTML = "Has sido muy conservador";
    } else if (numero === 5) {
        divPlantarse.innerHTML = "Te ha entrado el canguelo eh?";
    } else if (numero === 6 || numero === 7) {
        divPlantarse.innerHTML = "Casi casi...";
    } else if (numero === 7.5) {
        divPlantarse.innerHTML = "¡Lo has clavado! ¡Enhorabuena!";
    }

    mostrarNuevaPartida();
    mostrarLoPosible();
}       

const btnPlantarse = document.getElementById("btn-plantarse");
btnPlantarse.addEventListener("click", ()=> plantarse(puntuacion));

// Apartado 6
const btnNuevaPartida = document.getElementById("btn-nuevaPartida");
btnNuevaPartida.addEventListener("click", ()=> nuevaPartida())

function mostrarNuevaPartida(){
    btnNuevaPartida.style.display = "block";
    btn_carta.disabled = true;
    btnPlantarse.disabled = true;
}

function nuevaPartida() {
    puntuacion = 0;
    muestraPuntuacion();

    document.getElementById("imagenCarta").src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/back.jpg";
    document.getElementById("divGameOver").innerHTML = "";
    document.getElementById("divPlantarse").innerHTML = "";

    btn_carta.disabled = false;
    btnPlantarse.disabled = false;
    btnNuevaPartida.style.display = "none";
}

// Apartado opcional

const loQueHubiesePasado = document.getElementById("btn-loQuePudoHaberPasado");
loQueHubiesePasado.addEventListener("click", ()=> verFuturoPosible());

function mostrarLoPosible () {
    loQueHubiesePasado.style.display = "block";

}

function verFuturoPosible () {
    mostrarCarta(dameCarta());
    loQueHubiesePasado.style.display = "none";
}