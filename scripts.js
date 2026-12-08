const header = document.querySelector(".page-header");
const menu = header.querySelector(".menu-toggle");
const nav = document.getElementById(menu.getAttribute("aria-controls"));
const mobileLayout = window.matchMedia("(max-width: 620px)");

function setMenu(open) {
  menu.hidden = !mobileLayout.matches;
  menu.setAttribute("aria-expanded", String(open));
  nav.hidden = mobileLayout.matches && !open;
}

setMenu(false);
mobileLayout.addEventListener("change", () => setMenu(false));

menu.addEventListener("click", () => {
  setMenu(menu.getAttribute("aria-expanded") !== "true");
});

nav.addEventListener("click", (event) => {
  if (mobileLayout.matches && event.target.closest("a")) setMenu(false);
});

header.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
