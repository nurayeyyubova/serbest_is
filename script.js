const menuBtn = document.querySelector("#menuBtn");
const menu = document.querySelector("#menu");
const menuLinks = document.querySelectorAll("#menu a");

function openMenu() {
    menu.classList.add("open");
    menuBtn.setAttribute("aria-expanded", "true");
}

function closeMenu() {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
}

menuBtn.addEventListener("click", () => {
    const isOpen = menu.classList.contains("open");

    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }
});

menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
        closeMenu();
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeMenu();
    }
});

document.addEventListener("click", (event) => {
    const clickedOutside =
        !menu.contains(event.target) &&
        !menuBtn.contains(event.target);

    if (clickedOutside) {
        closeMenu();
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});
