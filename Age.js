
let menuToggle = document.getElementById("menuToggle");

let navMenu = document.getElementById("navMenu");


menuToggle.addEventListener("click", function() {

    navMenu.classList.toggle("active");

    let isOpen = navMenu.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close the menu when a link is clicked

let navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navMenu.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


