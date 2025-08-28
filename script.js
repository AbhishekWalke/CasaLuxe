// SCROLLED NAVBAR 
window.addEventListener('scroll', ()=>{
  const navbar = document.querySelector('.navbar');
  const heroHeight = document.querySelector('.hero').offsetHeight;

  if (window.scrollY > heroHeight - 70){
    navbar.classList.add('scrolled');
  } else{
    navbar.classList.remove('scrolled');
  }
});

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.lightbox .close');

document.querySelectorAll('.gallery-column img').forEach(img => {
    img.addEventListener('click', () => {
      lightbox.style.display = 'flex';
      lightboxImg.src = img.src;
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = 'none';
    }
});

// CLIENT STORIES SLIDER SECTION
let currentSlide = 0;
const slides = document.querySelectorAll('.client-slide');
const totalSlides = slides.length;

// Function to show the correct slide
function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
}

// Next / Prev
document.querySelector('.next-slide').addEventListener('click', () => {
  currentSlide = (currentSlide + 1) % totalSlides;
  showSlide(currentSlide);
});

document.querySelector('.prev-slide').addEventListener('click', () => {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  showSlide(currentSlide);
});

// Autoplay
setInterval(() => {
  currentSlide = (currentSlide + 1) % totalSlides;
  showSlide(currentSlide);
}, 6000); // change every 6 seconds

// Start on first slide
showSlide(currentSlide);

// Floating Chat Icon
function toggleChat() {
  const chat = document.getElementById("chatBox");
  chat.style.display = chat.style.display === "flex" ? "none" : "flex";
}

function sendChat() {
  const message = document.getElementById("chatInput").value;
  alert("Message sent: " + message); // Or replace with backend/API later
  document.getElementById("chatInput").value = "Hi! I’m interested in interior design services.";
  toggleChat(); // Hide after send
}