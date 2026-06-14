// MENÚ HAMBURGUESA

const menuBtn = document.getElementById("menuBtn") as HTMLButtonElement;

const navLinks = document.getElementById("navLinks") as HTMLUListElement;

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

// MODAL

const modal = document.getElementById("modal") as HTMLDivElement;

const closeBtn = document.getElementById("closeBtn") as HTMLSpanElement;

const infoButtons = document.querySelectorAll(".info-btn");

infoButtons.forEach((button) => {

    button.addEventListener("click", () => {

        modal.style.display = "block";

    });

});

// CERRAR MODAL

closeBtn.addEventListener("click", () => {

    modal.style.display = "none";

});

// CERRAR AL HACER CLICK AFUERA

window.addEventListener("click", (event: MouseEvent) => {

    if (event.target === modal) {

        modal.style.display = "none";

    }

});