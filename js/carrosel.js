

const slides = document.querySelectorAll(".slide");

const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let index = 0;

function mostrarSlide(i) {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[i].classList.add("active");
}

nextBtn.addEventListener("click", () => {

    index++;

    if(index >= slides.length) {
        index = 0;
    }

    mostrarSlide(index);
});

prevBtn.addEventListener("click", () => {

    index--;

    if(index < 0) {
        index = slides.length - 1;
    }

    mostrarSlide(index);
});

