/* ---------- 1. Automatic slideshow ---------- */
let slideIndex = 0;

function showSlides() {
    // Fix: class name is "slide", not "slides"
    const slides = document.getElementsByClassName("slide");

    // Hide every slide
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to next slide, loop back to the first one
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }

    // Fix: arrays start at 0, so use slideIndex - 1
    slides[slideIndex - 1].style.display = "block";

    // Fix: pass the function itself, do not call it
    setTimeout(showSlides, 3000);
}
showSlides();

/* ---------- 2. Progress bar with percentage, reset and full message ---------- */
let progress = 0;
const bar = document.getElementById("bar");
const percent = document.getElementById("percent");
const message = document.getElementById("message");
const joinBtn = document.getElementById("join");     // Fix: id is "join"
const resetBtn = document.getElementById("reset");

// Update bar width, percentage text, message and button state
function updateProgress() {
    bar.style.width = progress + "%";                 // Fix: add the % unit
    percent.textContent = progress + "%";

    if (progress >= 100) {
        message.textContent = "Registration full!";
        joinBtn.disabled = true;
    } else {
        message.textContent = "";
        joinBtn.disabled = false;
    }
}

// Each click adds 10%, never going past 100%
joinBtn.addEventListener("click", function () {
    if (progress < 100) {                             // Fix: was <= 100
        progress += 10;
        updateProgress();
    }
});

// Reset button sets everything back to 0%
resetBtn.addEventListener("click", function () {
    progress = 0;
    updateProgress();
});

/* ---------- 3. FAQ collapsible sections (independent) ---------- */
// Fix: ".collapsible" needs the dot; querySelectorAll gets every button
const buttons = document.querySelectorAll(".collapsible");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        // The answer panel sits right after its own button
        const panel = button.nextElementSibling;
        // Fix: toggle a class instead of using = inside an if
        panel.classList.toggle("open");
    });
});
