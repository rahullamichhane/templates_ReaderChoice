document.addEventListener("DOMContentLoaded", () => {
    // NAV toggle
    const toggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    if (toggle && navLinks) {
        toggle.addEventListener("click", () => {
            navLinks.classList.toggle("show");
        });
    }

    // THEME toggle
    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            document.body.classList.toggle("light-mode");
            toggleBtn.textContent = document.body.classList.contains("dark-mode") ?
                "☀️" :
                "🌙";
        });
    }

    // CAROUSEL
    const nextBtn = document.querySelector(".carousel-btn.next");
    const prevBtn = document.querySelector(".carousel-btn.prev");
    const carousel = document.querySelector(".carousel");
    if (nextBtn && prevBtn && carousel) {
        nextBtn.addEventListener("click", () => {
            carousel.scrollBy({ left: 220, behavior: "smooth" });
        });
        prevBtn.addEventListener("click", () => {
            carousel.scrollBy({ left: -220, behavior: "smooth" });
        });
    }

    // SLIDER
    const track = document.querySelector(".slider-track");
    const prevSlider = document.querySelector(".slider-btn.prev");
    const nextSlider = document.querySelector(".slider-btn.next");
    if (track && prevSlider && nextSlider) {
        const scrollAmount = 350;
        nextSlider.addEventListener("click", () => {
            track.scrollBy({ left: scrollAmount, behavior: "smooth" });
        });
        prevSlider.addEventListener("click", () => {
            track.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        });
    }
});