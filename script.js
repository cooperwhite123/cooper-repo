const carousel = document.querySelector(".music-carousel");

if (carousel) {
    const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
    const descriptions = Array.from(document.querySelectorAll(".song-description"));
    const status = carousel.querySelector(".carousel-status");
    const previousButton = carousel.querySelector(".carousel-previous");
    const nextButton = carousel.querySelector(".carousel-next");
    let activeSlide = 0;

    const showSlide = (index) => {
        activeSlide = (index + slides.length) % slides.length;
        slides.forEach((slide, slideIndex) => {
            slide.hidden = slideIndex !== activeSlide;
        });
        descriptions.forEach((description, descriptionIndex) => {
            description.hidden = descriptionIndex !== activeSlide;
        });
        status.textContent = `${activeSlide + 1} / ${slides.length}`;
    };

    previousButton.addEventListener("click", () => showSlide(activeSlide - 1));
    nextButton.addEventListener("click", () => showSlide(activeSlide + 1));
}

document.querySelectorAll(".navbar a[href^='#']").forEach((link) => {
    link.addEventListener("click", (event) => {
        const target = document.getElementById(link.hash.slice(1));
        const container = target?.closest(".content");

        if (!container) return;

        event.preventDefault();
        history.pushState(null, "", link.hash);
        container.scrollIntoView({ behavior: "smooth", block: "center" });
    });
});
