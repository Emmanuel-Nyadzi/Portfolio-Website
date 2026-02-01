document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-Toggle");
  const nav = document.querySelector(".nav-list");

  navToggle.addEventListener("click", () => {
    nav.classList.toggle("nav-open");
  });
});



//const navToggle = document.querySelector(".nav-Toggle")
//const nav = document.querySelector(".nav-list")

//navToggle.addEventListener("click", () => {
    //nav.classList.toggle('nav-open')
//})


//document.addEventListener("DOMContentLoaded", () => {
  //const navToggle = document.querySelector(".nav-Toggle");
  //const nav = document.querySelector(".nav-list");
  //const menuIcon = document.getElementById("menu-icon");
  //const navLinks = document.querySelectorAll(".nav-link a");

  //navToggle.addEventListener("click", () => {
   // nav.classList.toggle("nav-open");

    //if (nav.classList.contains("nav-open")) {
   //   menuIcon.setAttribute("data-feather", "x");
   // } else {
   //   menuIcon.setAttribute("data-feather", "menu");
   // }

  //  feather.replace();
 // });

  //navLinks.forEach(link => {
  //  link.addEventListener("click", () => {
  //    nav.classList.remove("nav-open");
   //   menuIcon.setAttribute("data-feather", "menu");
    //  feather.replace();
   // });
  //});
//});
