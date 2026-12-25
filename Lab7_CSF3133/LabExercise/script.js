document.addEventListener("DOMContentLoaded", function () {

    // 4. AUTOMATIC SLIDESHOW
    const slides = document.querySelectorAll(".slide");
    const dotsContainer = document.getElementById("dots");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const slideshow = document.querySelector(".slideshow");
    const SLIDE_DELAY = 4000;      // change slide every 4 seconds
    let slideIndex = 0;
    let slideTimer = null;

    // Create one dot for each slide
    slides.forEach(function (slide, i) {
        const dot = document.createElement("span");
        dot.className = "dot" + (i === 0 ? " active" : "");
        dot.addEventListener("click", function () {
            showSlide(i);
            restartSlideTimer();
        });
        dotsContainer.appendChild(dot);
    });
    const dots = document.querySelectorAll(".dot");

    // Show one slide and hide the others
    function showSlide(n) {
        slideIndex = (n + slides.length) % slides.length;   // loops around at both ends
        slides.forEach(function (s) { s.classList.remove("active"); });
        dots.forEach(function (d) { d.classList.remove("active"); });
        slides[slideIndex].classList.add("active");
        dots[slideIndex].classList.add("active");
    }

    function startSlideTimer() {
        slideTimer = setInterval(function () { showSlide(slideIndex + 1); }, SLIDE_DELAY);
    }

    function restartSlideTimer() {
        clearInterval(slideTimer);
        startSlideTimer();
    }

    prevBtn.addEventListener("click", function () { showSlide(slideIndex - 1); restartSlideTimer(); });
    nextBtn.addEventListener("click", function () { showSlide(slideIndex + 1); restartSlideTimer(); });

    // Pause automatic sliding while the mouse is over the slideshow
    slideshow.addEventListener("mouseenter", function () { clearInterval(slideTimer); });
    slideshow.addEventListener("mouseleave", startSlideTimer);

    startSlideTimer();

    // 6. PROGRESS BARS: animate to the skill percentage when scrolled into view
    const bars = document.querySelectorAll(".bar");
    const skillsSection = document.getElementById("skills");
    let barsFilled = false;

    function fillBars() {
        if (barsFilled) return;
        bars.forEach(function (bar) {
            bar.style.width = bar.getAttribute("data-value") + "%";
        });
        barsFilled = true;
    }

    // IntersectionObserver tells us when the skills section becomes visible
    new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) fillBars();
    }, { threshold: 0.3 }).observe(skillsSection);

    // 7. COLLAPSIBLE SECTIONS (FAQ): click a question to show / hide its answer
    const collapsibles = document.querySelectorAll(".collapsible");

    collapsibles.forEach(function (button) {
        button.addEventListener("click", function () {
            const content = button.nextElementSibling;
            const isOpen = button.classList.toggle("open");
            button.setAttribute("aria-expanded", isOpen);

            // Open: grow to the content height. Closed: shrink back to 0.
            content.style.maxHeight = isOpen ? content.scrollHeight + "px" : "0";
        });
    });

    // 3. SIDE NAVIGATION: highlight the link of the section currently on screen
    const navLinks = document.querySelectorAll("#sidenav a");
    const sections = document.querySelectorAll("main section");

    function updateActiveLink() {
        let current = sections[0].id;
        sections.forEach(function (section) {
            // A section is "current" once its top passes the middle of the screen
            if (section.getBoundingClientRect().top <= window.innerHeight / 2) {
                current = section.id;
            }
        });
        navLinks.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + current);
        });
    }

    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink();

    // =========================================================
    // 2. SIGN-UP FORM: simple validation with feedback message
    // =========================================================
    const form = document.getElementById("signupForm");
    const message = document.getElementById("formMessage");

    form.addEventListener("submit", function (event) {
        event.preventDefault();    // stop the page from reloading

        const name = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirm = document.getElementById("confirm").value;

        message.className = "error";

        if (name === "" || email === "" || password === "" || confirm === "") {
            message.textContent = "Please fill in all the fields.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            message.textContent = "Please enter a valid email address.";
        } else if (password.length < 6) {
            message.textContent = "Password must be at least 6 characters.";
        } else if (password !== confirm) {
            message.textContent = "Passwords do not match.";
        } else {
            message.className = "success";
            message.textContent = "Welcome aboard, " + name + "! Your traveller account has been created.";
            form.reset();
        }
    });

});
