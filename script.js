// scroll suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});


// Header
const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

toggle.addEventListener("click", () => {
    menu.classList.toggle("active");
});

document.querySelectorAll(".menu a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
    });
});


// iniciar vídeo em 1 segundo
const video = document.getElementById("videoAPH");
const video1 = document.getElementById("videoOperador1");
const video2 = document.getElementById("videoOperador2");

video.addEventListener("loadeddata", () => {
    video.currentTime = 1;
});
video1.addEventListener("loadeddata", () => {
    video1.currentTime = 1;
});
video2.addEventListener("loadeddata", () => {
    video2.currentTime = 3;
});