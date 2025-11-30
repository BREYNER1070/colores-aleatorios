const boton = document.querySelector('button');
const color = document.getElementById('color');
const primero = document.getElementById("primero")
const segundo = document.getElementById("segundo")

let fondoAbajo = "white";
let fondoArriba = "white";
function generarColorHex() {
    const letras = "0123456789ABCDEF";
    let hex = "#";

    for (let i = 0; i < 6; i++) {
        hex += letras[Math.floor(Math.random() * 16)];
    }

    return hex;
}

boton.addEventListener('click', () => {
    fondoArriba = fondoAbajo;
    fondoAbajo = generarColorHex();
    color.textContent = fondoAbajo;
    primero.style.backgroundColor = fondoArriba;
    segundo.style.backgroundColor = fondoAbajo;
      
}); 
