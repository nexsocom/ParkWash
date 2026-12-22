const menu = document.getElementById("menu");
const menuButton = document.querySelector(".menu-button");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.textContent = open ? "Close" : "Menu";
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));

document.addEventListener("click", (event) => {
  if (!event.target.closest(".menu-button")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !menu.classList.contains("open")) return;
  setMenu(false);
  menuButton.focus();
});
