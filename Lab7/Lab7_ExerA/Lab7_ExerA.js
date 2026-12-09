// Automatic Slideshow Logic
let slideIndex = 0;
let slideshowTimer;

function showSlides() {
    const slides = document.getElementsByClassName("slide");
    if (slides.length === 0) return;

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";
    clearTimeout(slideshowTimer);
    slideshowTimer = setTimeout(showSlides, 3000);
}

showSlides();

// Volunteer Progress Bar & Buttons Logic
let progress = 0;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("resetBtn");
const progressBar = document.getElementById("bar");
const statusMessage = document.getElementById("statusMessage");

function updateProgressUI() {
    progressBar.style.width = progress + "%";
    progressBar.textContent = progress + "%";

    if (progress >= 100) {
        progress = 100;
        progressBar.style.width = "100%";
        progressBar.textContent = "100%";
        statusMessage.textContent = "Registration full!";
        joinBtn.disabled = true;
    } else {
        statusMessage.textContent = "";
        joinBtn.disabled = false;
    }
}

joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        updateProgressUI();
    }
});

resetBtn.addEventListener("click", function () {
    progress = 0;
    updateProgressUI();
});

// Independent Collapsible FAQ Logic
const collapsibleButtons = document.querySelectorAll(".collapsible");

collapsibleButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = this.nextElementSibling;
        if (!panel) return;

        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});