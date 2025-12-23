// script.js
const prevButton = document.querySelector('.prev');
const nextButton = document.querySelector('.next');
const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');
let index = 0;

function showSlide(newIndex) {
    index = (newIndex + slides.length) % slides.length;
    const offset = -index * 100;
    slider.style.transform = `translateX(${offset}%)`;
}

prevButton.addEventListener('click', () => showSlide(index - 1));
nextButton.addEventListener('click', () => showSlide(index + 1));

// Optionally, you can set an automatic slide change interval
setInterval(() => showSlide(index + 1), 5000); // Change slide every 5 seconds
