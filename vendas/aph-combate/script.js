// FAQ interativo
document.querySelectorAll(".faq .item").forEach(item => {
    item.addEventListener("click", () => {
        let answer = item.querySelector(".a");

        if (answer.style.display === "block") {
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }
    });
});


// Scroll suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});

// CONTADOR REGRESSIVO
const dataEvento = new Date("April 17, 2026 08:00:00").getTime();

const contador = document.getElementById("contador");

setInterval(() => {
    const agora = new Date().getTime();
    const distancia = dataEvento - agora;

    const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

    contador.innerHTML = `⏳ ${dias}d ${horas}h ${minutos}m ${segundos}s`;

}, 1000);


// iniciar vídeo em 1 segundo
const video = document.getElementById("videoAPH");

video.addEventListener("loadeddata", () => {
    video.currentTime = 1;
});