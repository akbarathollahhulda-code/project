// ===== Typing Effect Hero =====
const typedText = document.getElementById("typed-text");
const phrases = [
  "Selamat Datang di Website Saya!",
  "Jelajahi karya, pengalaman, dan inspirasi saya.",
  "Kebebasan, kreativitas, dan petualangan hidup."
];

let currentPhrase = 0;
let currentLetter = 0;
let typingSpeed = 100;
let erasingSpeed = 50;
let delayBetweenPhrases = 2000;

function type() {
  if(currentLetter < phrases[currentPhrase].length) {
    typedText.textContent += phrases[currentPhrase].charAt(currentLetter);
    currentLetter++;
    setTimeout(type, typingSpeed);
  } else {
    setTimeout(erase, delayBetweenPhrases);
  }
}

function erase() {
  if(currentLetter > 0) {
    typedText.textContent = phrases[currentPhrase].substring(0, currentLetter - 1);
    currentLetter--;
    setTimeout(erase, erasingSpeed);
  } else {
    currentPhrase = (currentPhrase + 1) % phrases.length;
    setTimeout(type, typingSpeed);
  }
}

document.addEventListener("DOMContentLoaded", function() {
  if(phrases.length) setTimeout(type, 1000);
});

// ===== Portfolio Lightbox =====
const cards = document.querySelectorAll(".card");
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector(".lightbox-img");
const lightboxTitle = lightbox.querySelector(".lightbox-title");
const lightboxDesc = lightbox.querySelector(".lightbox-desc");
const closeBtn = lightbox.querySelector(".close");

cards.forEach(card => {
  card.addEventListener("click", () => {
    const img = card.getAttribute("data-img");
    const title = card.getAttribute("data-title");
    const desc = card.getAttribute("data-desc");

    lightboxImg.src = img;
    lightboxTitle.textContent = title;
    lightboxDesc.textContent = desc;

    lightbox.style.display = "flex";
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Close lightbox when clicking outside the image
lightbox.addEventListener("click", (e) => {
  if(e.target === lightbox) {
    lightbox.style.display = "none";
  }
});

// ===== Dark Mode Toggle =====
const toggleDarkBtn = document.getElementById("toggle-dark");

toggleDarkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if(document.body.classList.contains("dark-mode")) {
    toggleDarkBtn.textContent = "☀️";
  } else {
    toggleDarkBtn.textContent = "🌙";
  }
});
// Zoom gambar logo "bare.jpg"
document.addEventListener("DOMContentLoaded", function() {
  const logoImg = document.querySelector(".logo img");
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImage");

  if (logoImg) {
    logoImg.addEventListener("click", (e) => {
      e.preventDefault();
      modal.style.display = "flex";
      modalImg.src = logoImg.src;
    });
  }

  modal.addEventListener("click", () => {
    modal.style.display = "none";
  });
});
