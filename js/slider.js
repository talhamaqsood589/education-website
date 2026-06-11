// ================= HERO SLIDER =================

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

// Show Slide Function

function showSlide(index) {

    slides.forEach(slide => {

        slide.classList.remove("active");

    });

    slides[index].classList.add("active");

}

// Next Slide Function

function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {

        currentSlide = 0;

    }

    showSlide(currentSlide);

}

// Auto Slide Every 5 Seconds

if (slides.length > 0) {

    setInterval(() => {

        nextSlide();

    }, 5000);

}