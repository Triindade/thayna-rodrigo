const capa = document.getElementById("capa");
const convite = document.getElementById("convite");
const manual = document.getElementById("manual");
const dress = document.getElementById("dress");
const musica = document.getElementById("musica");

document.getElementById("abrirConvite").onclick = () => {
    capa.style.display = "none";
    convite.style.display = "block";
    musica.play();
};

document.getElementById("abrirManual").onclick = (e) => {
    e.preventDefault();
    convite.style.display = "none";
    manual.style.display = "block";
};

document.getElementById("voltarManual").onclick = (e) => {
    e.preventDefault();
    manual.style.display = "none";
    convite.style.display = "block";
};

document.getElementById("abrirDress").onclick = (e) => {
    e.preventDefault();
    convite.style.display = "none";
    dress.style.display = "block";
};

document.getElementById("voltarDress").onclick = (e) => {
    e.preventDefault();
    dress.style.display = "none";
    convite.style.display = "block";
};