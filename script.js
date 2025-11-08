// Sélection du bouton et du body
const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

// Bascule thème clair/sombre
toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
});

// Animation des cartes au chargement
window.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("show");
    }, index * 200); // délai pour effet en cascade
  });
});
