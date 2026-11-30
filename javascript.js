document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");
    const menuButton = document.querySelector(".menu-toggle");

    // Some pages may not have a navbar or menu button
    if (!navbar || !menuButton) return;

    const menuLinks = navbar.querySelectorAll(".list a");

    menuButton.addEventListener("click", () => {
        const isOpen = navbar.classList.toggle("is-open");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    menuLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navbar.classList.remove("is-open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
        });
    });
});