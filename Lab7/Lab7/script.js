// 1. Automatic Slideshow Logic
let slideIndex = 0;
showSlides();

function showSlides() {
    const slides = document.getElementsByClassName("slide");
    const dots = document.getElementsByClassName("dot");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Reset active dots
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove("active");
    }

    // Show current slide and activate corresponding dot
    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].classList.add("active");

    // Change slide automatically every 3.5 seconds
    setTimeout(showSlides, 3500);
}

// 2. Top Page Scroll Progress Bar Logic
window.onscroll = function () {
    updateScrollProgress();
};

function updateScrollProgress() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("scrollProgressBar").style.width = scrolled + "%";
}

// 3. Interactive Skill Progress Bar Button
const boostBtn = document.getElementById("boostProgressBtn");
const jsSkillBar = document.getElementById("jsSkillBar");
let currentSkill = 65;

boostBtn.addEventListener("click", function () {
    if (currentSkill < 100) {
        currentSkill += 5;
        jsSkillBar.style.width = currentSkill + "%";
        jsSkillBar.textContent = currentSkill + "%";
    } else {
        currentSkill = 70;
        jsSkillBar.style.width = currentSkill + "%";
        jsSkillBar.textContent = currentSkill + "%";
    }
});

// 4. Collapsible Section (FAQ Accordion) Logic
const collapsibles = document.getElementsByClassName("collapsible");

for (let i = 0; i < collapsibles.length; i++) {
    collapsibles[i].addEventListener("click", function () {
        this.classList.toggle("active");
        const content = this.nextElementSibling;

        if (content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
}

// 5. Form Submission Interactive Feedback
const signupForm = document.getElementById("signupForm");
const formMessage = document.getElementById("formMessage");

signupForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent page reload
    const userName = document.getElementById("username").value;
    formMessage.textContent = "Thank you, " + userName + "! Your message has been received.";
    signupForm.reset();
});