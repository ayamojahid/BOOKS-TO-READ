console.log("JS works");

function openBook() {
    window.open("book1.html", "_blank");
}

const menuBtn = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');

menuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});

const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('show');
  });
});
