// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// CHALLENGE DEL AMIGO SECRETO
let nombresParticipantes = [];

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function inicializarJuego() {
    asignarTextoElemento('.main-title', 'Juego del Amigo Secreto');
    asignarTextoElemento('.section-title', 'Escriba los nombres de los participantes');
    document.getElementById('resultado').innerHTML = '';
}

function agregarAmigo() {
    let nombre = document.getElementById('amigo').value.trim();
    if (nombre.length === 0) {
        alert("El campo no puede estar vacío.");
        return;
    }
    
    const regex = /\d/;
    if (regex.test(nombre)) {
        alert("El nombre no puede contener números.");
        return;
    }
    
    const yaExiste = nombresParticipantes.some(participante => participante.toLowerCase() === nombre.toLowerCase());

    if (!yaExiste) {
        nombresParticipantes.push(nombre);
        limpiarCaja();
        mostrarNombresEnLista();
    } else {
        alert("Este nombre ya ha sido agregado.");
    }
}

function sortearAmigo() {
    if (nombresParticipantes.length < 2) {
        asignarTextoElemento('#resultado', 'Debes agregar al menos 2 participantes para sortear.');
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * nombresParticipantes.length);
    let nombreSorteado = nombresParticipantes[indiceAleatorio];

    asignarTextoElemento('#resultado', `¡El amigo secreto es: ${nombreSorteado}! 🎉`);
    
    // Hacemos visible el botón de "Nuevo Sorteo"
    document.getElementById('boton-nuevo-sorteo').style.display = 'block';
}

function mostrarNombresEnLista() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';

    for (let i = 0; i < nombresParticipantes.length; i++) {
        let nombreActual = nombresParticipantes[i];
        lista.innerHTML += `
            <li>
                ${nombreActual} 
                <button onclick="eliminarAmigo('${nombreActual}')" title="Eliminar ${nombreActual}" class="delete-button">🗑️</button>
            </li>
        `;
    }
}

function eliminarAmigo(nombreParaEliminar) {
    nombresParticipantes = nombresParticipantes.filter(
        participante => participante !== nombreParaEliminar
    );
    mostrarNombresEnLista();
}

function limpiarCaja() {
    document.getElementById('amigo').value = '';
}

function reiniciarJuego() {
    limpiarCaja();
    nombresParticipantes = [];
    document.getElementById('listaAmigos').innerHTML = '';
    document.getElementById('resultado').innerHTML = '';
    inicializarJuego();
    
    // Ocultamos de nuevo el botón "Nuevo Sorteo" para empezar de cero
    document.getElementById('boton-nuevo-sorteo').style.display = 'none';
}

// Inicializa el juego cuando la página carga
inicializarJuego();