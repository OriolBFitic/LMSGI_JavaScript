let numeroSecret;
let intentsMaxims;
let intentsFets = 0;

const missatgeLabel = document.querySelector('.zona-missatge');
const intentsRestantsLabel = document.querySelector('.zona-joc p');
const cosPagina = document.querySelector('body');
const inputIntents = document.querySelector('header input');
const inputEndevina = document.querySelector('.guess');

if (!missatgeLabel || !intentsRestantsLabel || !cosPagina || !inputIntents || !inputEndevina) {
    console.error('joc.js: missing one or more required DOM elements. Check your selectors.');
}

function guardarIntents() {
    intentsMaxims = Number(inputIntents.value);

    if (intentsMaxims > 0) {
        numeroSecret = Math.floor(Math.random() * 100) + 1;
        intentsFets = 0;
        
        cosPagina.style.backgroundColor = '#222';
        missatgeLabel.textContent = "Comencem la partida!!";
        intentsRestantsLabel.textContent = `Intents restants: ${intentsMaxims}`;
        inputEndevina.value = ''; 
    } else {
        alert("Introdueix un número d'intents vàlid.");
    }
}

function jugar() {
    const valorUsuari = Number(inputEndevina.value);

    if (!valorUsuari || valorUsuari < 1 || valorUsuari > 100) {
        missatgeLabel.textContent = "Número no vàlid (1-100)";
        return;
    }

    intentsFets++;
    let intentsRestants = intentsMaxims - intentsFets;
    
    if (typeof intentsMaxims !== 'number' || !isFinite(intentsMaxims)) {
        missatgeLabel.textContent = "Cal iniciar la partida abans de jugar.";
        return;
    }

    if (valorUsuari === numeroSecret) {
        missatgeLabel.textContent = "Correcte, Has endevinat el número";
        cosPagina.style.backgroundColor = 'green';
        intentsRestantsLabel.textContent = `Intents restants: ${intentsRestants}`;
    } 
    else if (intentsRestants <= 0) {
        missatgeLabel.textContent = `Has perdut! El número era el ${numeroSecret}`;
        cosPagina.style.backgroundColor = 'red';
        intentsRestantsLabel.textContent = `Intents restants: 0`;
    } 
    else {
        intentsRestantsLabel.textContent = `Intents restants: ${intentsRestants}`;
        if (valorUsuari > numeroSecret) {
            missatgeLabel.textContent = "El número secret és més PETIT";
        } else {
            missatgeLabel.textContent = "El número secret és més GRAN";
        }
    }
}

document.querySelector('header .btn').onclick = guardarIntents;
document.querySelector('.zona-joc .btn').onclick = jugar;
document.querySelectorAll('.btn')[1].onclick = () => {
    location.reload();
};