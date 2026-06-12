let hambre = 50;
let sueno = 50;
let salud = 50;
let felicidad = 50;
let higiene = 50;

let estado = "normal";

// INICIA EL DRAG
function dragstartHandler(ev){
    ev.dataTransfer.setData("text", ev.target.id);
}

// PERMITE SOLTAR
function dragoverHandler(ev){
    ev.preventDefault();
}

// CUANDO SE SUELTA
function dropHandler(ev){

    ev.preventDefault();

    const data = ev.dataTransfer.getData("text");

    // COMER
    if(data == "comida"){

        hambre = hambre + 5;

        document.getElementById("zonaMascota").style.backgroundImage =
        "url('img/capi_comiendo.png')";
    }

    // DORMIR
    if(data == "luna"){

        sueno = sueno + 5;

        document.getElementById("zonaMascota").style.backgroundImage =
        "url('img/capi_durmiendo.png')";
    }

    // JUGAR
    if(data == "jugar"){

        felicidad = felicidad + 5;

        document.getElementById("zonaMascota").style.backgroundImage =
        "url('img/capi_jugando.png')";
    }

    // BAÑAR
    if(data == "banar"){

        higiene = higiene + 5;

        document.getElementById("zonaMascota").style.backgroundImage =
        "url('img/capi_bañandose.png')";
    }

    // CURAR
    if(data == "curar"){

        salud = salud + 5;

        document.getElementById("zonaMascota").style.backgroundImage =
        "url('img/capi_feliz.png')";
    }

    // COMPORTAMIENTO ESPECIAL
    if(data == "especial"){

        felicidad = felicidad + 10;

        document.getElementById("zonaMascota").style.backgroundImage =
        "url('img/capi_comportamiento.png')";
    }

    // LÍMITES
    if(hambre > 100) hambre = 100;
    if(sueno > 100) sueno = 100;
    if(salud > 100) salud = 100;
    if(felicidad > 100) felicidad = 100;
    if(higiene > 100) higiene = 100;

    actualizarLabels();
}

// actualiza los porcentajes
function actualizarLabels(){

    document.getElementById("lblPorcentajeHambre").innerHTML =
    hambre + "%";

    document.getElementById("lblPorcentajeSueno").innerHTML =
    sueno + "%";

    document.getElementById("lblPorcentajeSalud").innerHTML =
    salud + "%";

    document.getElementById("lblPorcentajeFelicidad").innerHTML =
    felicidad + "%";

    document.getElementById("lblPorcentajeHigiene").innerHTML =
    higiene + "%";
}

// genera un problema aleatorio para la mascota
function generarProblema(){

    let numero = Math.floor(Math.random() * 4);

    // TRISTE
    if(numero == 0){

        felicidad = felicidad - 15;

        document.getElementById("zonaMascota").style.backgroundImage =
        "url('img/capi_triste.png')";
    }

    // CANSADO
    if(numero == 1){

        sueno = sueno - 15;

        document.getElementById("zonaMascota").style.backgroundImage =
        "url('img/capi_cansado.png')";
    }

    // ENFERMA
    if(numero == 2){

        salud = salud - 15;

        document.getElementById("zonaMascota").style.backgroundImage =
        "url('img/capi_enferma.png')";
    }

    // ENOJADO
    if(numero == 3){

        felicidad = felicidad - 10;

        document.getElementById("zonaMascota").style.backgroundImage =
        "url('img/capi_enojado.png')";
    }

    // para evitar números negativos
    if(hambre < 0) hambre = 0;
    if(sueno < 0) sueno = 0;
    if(salud < 0) salud = 0;
    if(felicidad < 0) felicidad = 0;
    if(higiene < 0) higiene = 0;

    actualizarLabels();
}

// aparecer problema
setInterval(generarProblema, 15000);