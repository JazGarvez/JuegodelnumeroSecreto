let numeroSecreto = 0 ;
let intentos = 0;
let numerosSorteados = [];

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
     elementoHTML.innerHTML = texto;
     return;
    

}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    
    if (numeroDeUsuario == numeroSecreto){
        asignarTextoElemento('p', `Felicidades, Lo encontraste en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //Usuario no acierta
        if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p', 'El numero secreto es menor');
        } else{
            asignarTextoElemento ('p','El numero secreto es mayor');
        }
        intentos ++;
        console.log(intentos);
        limpiar();
    }

    return;
}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del Numero Secreto');
    asignarTextoElemento('p', 'Coloca un numero de 1 a 10');
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    console.log(numeroSecreto);
}

function juegoNuevo(){
    //Limpiar caja
    limpiar();
    //condiciones iniciales del juego
    condicionesIniciales();
    //desabilitar el botón de Juego nuevo
    document.querySelector('#reiniciar').setAttribute('disabled','true');
    
}

function limpiar(){
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*10)+1;
    console.log(numeroGenerado);
    console.log(numerosSorteados);
    //Si numero esta en array 
    if(numerosSorteados.includes(numeroGenerado)){
        return generarNumeroSecreto();
    } else {
        numerosSorteados.push(numeroGenerado);
    }
    
}

condicionesIniciales();

