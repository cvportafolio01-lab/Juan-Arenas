const carousel = document.getElementById("projectsCarousel");
const prevBtn = document.querySelector(".carousel-btn.prev");
const nextBtn = document.querySelector(".carousel-btn.next");

// Tamaño de cada tarjeta + gap
const cardWidth = carousel.querySelector(".project-card").offsetWidth + 16; // 16px gap

// Función para mover
nextBtn.addEventListener("click", () => {
  carousel.scrollBy({ left: cardWidth, behavior: "smooth" });
});

prevBtn.addEventListener("click", () => {
  carousel.scrollBy({ left: -cardWidth, behavior: "smooth" });
});

// ================= MENU HAMBURGUESA =================
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.classList.toggle("active");
});

// Cerrar menú al hacer clic en un link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    hamburger.classList.remove("active");
  });
});

// AOS
AOS.init({
  duration: 1000,
  once: true,
});

document.addEventListener("DOMContentLoaded", () => {
  const skills = document.querySelectorAll('.skills-list li');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        skills.forEach((skill, index) => {
          setTimeout(() => {
            skill.classList.add('show');
          }, index * 200); // cada tarjeta se anima 0.2s después
        });
        observer.disconnect(); // deja de observar después de la primera vez
      }
    });
  }, { threshold: 0.2 });

  observer.observe(document.querySelector('.skills-list'));
});