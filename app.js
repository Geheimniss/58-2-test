const accordion = document.getElementById("accordion");
const items = Array.from(accordion.querySelectorAll(".item"));

function closeAll() {
    for (const item of items) {
        item.classList.remove("is-open");
        const btn = item.querySelector(".header");
        const icon = item.querySelector(".icon");
        btn.setAttribute("aria-expanded", "false");
        icon.textContent = "+";
    }
}

for (const item of items) {
    const btn = item.querySelector(".header");

    btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");

        closeAll();

        if (!isOpen) {
            item.classList.add("is-open");
            const icon = item.querySelector(".icon");
            btn.setAttribute("aria-expanded", "true");
            icon.textContent = "-";
        }
    });
}
