const harmburger = document.querySelector(".harmburger");
const navMenu = document.querySelector(".links");
let menuOpen = false;

harmburger.addEventListener("click", () => {
  if (menuOpen == false) {
    navMenu.style.display = "block";
    menuOpen = true;
  } else if (menuOpen == true) {
    navMenu.style.display = "none";
    menuOpen = false;
  }
});
