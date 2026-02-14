document.addEventListener("DOMContentLoaded", function () {
    const menuIcon = document.querySelector(".hamburg");
    const closeIcon = document.querySelector(".cancel");
    const dropdown = document.querySelector(".dropdown");
    const links = document.querySelectorAll(".dropdown .links a");

    if (menuIcon) {
        menuIcon.addEventListener("click", function () {
            dropdown.classList.add("active");
        });
    }

    if (closeIcon) {
        closeIcon.addEventListener("click", function () {
            dropdown.classList.remove("active");
        });
    }

    // Close menu when a link is clicked
    links.forEach(link => {
        link.addEventListener("click", () => {
            dropdown.classList.remove("active");
        });
    });
});
