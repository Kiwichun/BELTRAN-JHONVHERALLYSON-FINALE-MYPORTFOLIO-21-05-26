const navItems = document.querySelectorAll(".nav-item");
const activeLine = document.querySelector(".active-line");

function moveActiveLine(el) {
    activeLine.style.width = `${el.offsetWidth}px`;
    activeLine.style.left = `${el.offsetLeft}px`;
}

navItems.forEach((item) => {
    item.addEventListener("click", function () {

        navItems.forEach(nav => nav.classList.remove("active"));

        this.classList.add("active");
        moveActiveLine(this);

    });
});

window.addEventListener("load", () => {
    const activeItem = document.querySelector(".nav-item.active");
    if (activeItem) moveActiveLine(activeItem);
});