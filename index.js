const hamburger = document.querySelector(".icon-hamburger");
const closeMenu = document.querySelector(".icon-close-menu");
const navMenu = document.querySelector("nav ul");

// Open menu
hamburger.addEventListener("click", () => {
  navMenu.classList.add("active");

  hamburger.style.display = "none";
  closeMenu.style.display = "block";
});

// Close menu
closeMenu.addEventListener("click", () => {
  navMenu.classList.remove("active");

  hamburger.style.display = "block";
  closeMenu.style.display = "none";
});
