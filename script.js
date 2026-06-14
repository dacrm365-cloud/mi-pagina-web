"use strict";
// MENÚ HAMBURGUESA

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

// MODAL

const modal = document.getElementById("modal");

const closeBtn = document.getElementById("closeBtn");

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

window.addEventListener("click", (event) => {

    if (event.target === modal) {

        modal.style.display = "none";

    }

});