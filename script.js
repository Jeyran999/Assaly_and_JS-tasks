let lastScrollY = window.scrollY;
const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > lastScrollY) {
    // aşağıya scroll → navbar gizlənir
    navbar.style.top = "-80px";  // öz navbarının hündürlüyünə görə rəqəmi dəyiş
  } else {
    // yuxarıya scroll → navbar çıxır
    navbar.style.top = "0";
  }
  lastScrollY = window.scrollY;
});
