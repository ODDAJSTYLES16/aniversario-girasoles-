// --- CONFIGURACIÓN ---
// Fecha: 19 de mayo de 2022 (Para que coincida con tu petición de tiempo)
const fechaInicio = new Date("2022-05-19T00:00:00"); 
const miNombre = "Tu Programador Favorito"; 
const mensajeAmor = "Eres como un girasol, siempre buscando la luz. Gracias por iluminar mis días durante estos 3 años. Te amo Mugrosa.";

document.getElementById("myName").innerText = miNombre;

// 2. Función del Contador (Igual que antes, funciona perfecto)
function actualizarContador() {
    const ahora = new Date();
    
    let anos = ahora.getFullYear() - fechaInicio.getFullYear();
    let meses = ahora.getMonth() - fechaInicio.getMonth();
    let dias = ahora.getDate() - fechaInicio.getDate();

    if (dias < 0) {
        meses--;
        const mesAnterior = new Date(ahora.getFullYear(), ahora.getMonth(), 0);
        dias += mesAnterior.getDate();
    }

    if (meses < 0) {
        anos--;
        meses += 12;
    }

    const diferencia = ahora - fechaInicio;
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    document.getElementById("counter").innerHTML = 
        `${anos} Años, ${meses} Meses, ${dias} Días<br>
        <span style="font-size: 0.8em">${horas}h : ${minutos}m : ${segundos}s</span>`;
}
setInterval(actualizarContador, 1000);

// 3. Máquina de Escribir
let i = 0;
const elementoTexto = document.getElementById("typewriter");
const velocidadEscritura = 50; 

function escribirTexto() {
    if (i < mensajeAmor.length) {
        if(mensajeAmor.charAt(i) === '\n') {
             elementoTexto.innerHTML += '<br>';
        } else {
             elementoTexto.innerHTML += mensajeAmor.charAt(i);
        }
        i++;
        setTimeout(escribirTexto, velocidadEscritura);
    }
}
window.onload = escribirTexto;

// 4. Lluvia de GIRASOLES (Modificado)
function crearGirasol() {
    const sunflower = document.createElement("div");
    sunflower.classList.add("sunflower");
    
    // Aquí ponemos el emoji en lugar de formas CSS
    sunflower.innerText = "🌻"; 
    
    // Posición aleatoria
    sunflower.style.left = Math.random() * 100 + "vw";
    
    // Tamaño aleatorio (entre 1.5rem y 3rem) para dar profundidad
    sunflower.style.fontSize = (Math.random() * 1.5 + 1.5) + "rem";
    
    // Duración aleatoria
    sunflower.style.animationDuration = Math.random() * 2 + 3 + "s"; 
    
    document.querySelector(".background-hearts").appendChild(sunflower);
    
    setTimeout(() => { sunflower.remove(); }, 5000);
}

// Generar girasoles un poco más seguido
setInterval(crearGirasol, 400);