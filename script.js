// Get menu button and navigation links
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

// Open and close mobile menu
menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    // Change menu icon
    if (navLinks.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }

});

// Close menu after clicking a navigation link
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";

    });

});
