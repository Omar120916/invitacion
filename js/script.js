function scrollToDetails(){

    document
    .getElementById("detalles")
    .scrollIntoView({
        behavior:"smooth"
    });

}

/* =========================
   CUENTA REGRESIVA
========================= */

const fechaEvento =
new Date("June 30, 2026 10:00:00").getTime();

function actualizarContador(){

    const ahora = new Date().getTime();

    const diferencia =
    fechaEvento - ahora;

    const dias =
    Math.floor(
        diferencia /
        (1000*60*60*24)
    );

    const horas =
    Math.floor(
        (diferencia %
        (1000*60*60*24))
        /
        (1000*60*60)
    );

    const minutos =
    Math.floor(
        (diferencia %
        (1000*60*60))
        /
        (1000*60)
    );

    const segundos =
    Math.floor(
        (diferencia %
        (1000*60))
        /
        1000
    );

    document.getElementById("dias").innerHTML = dias;
    document.getElementById("horas").innerHTML = horas;
    document.getElementById("minutos").innerHTML = minutos;
    document.getElementById("segundos").innerHTML = segundos;

}

setInterval(
    actualizarContador,
    1000
);

actualizarContador();

/* =========================
   REVEAL ON SCROLL
========================= */

const reveals =
document.querySelectorAll(".reveal");

window.addEventListener("scroll",()=>{

    reveals.forEach(section=>{

        const top =
        section.getBoundingClientRect().top;

        const visible = 150;

        if(top < window.innerHeight - visible){

            section.classList.add("active");

        }

    });

});