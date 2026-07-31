const menuButton = document.getElementById("menuButton");
const sideMenu = document.getElementById("sideMenu");

// Toggle menu
menuButton.addEventListener("click", () => {
    sideMenu.classList.toggle("active");
});

// Hide menu after clicking any link
const menuLinks = sideMenu.querySelectorAll("a");

menuLinks.forEach(link => {
    link.addEventListener("click", () => {
        sideMenu.classList.remove("active");
    });
});