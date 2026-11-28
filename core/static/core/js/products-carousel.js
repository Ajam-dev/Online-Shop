document.addEventListener("DOMContentLoaded", function() {
        const carousels = document.querySelectorAll(".products-carousel");

        carousels.forEach(function (carousel) {

        const track = carousel.querySelector(".products-carousel-track");
        const prevButton = carousel.querySelector(".carousel-prev");
        const nextButton = carousel.querySelector(".carousel-next");

        if (!track || !prevButton || !nextButton) {
            return;
        }

        function getScrollAmount() {
            const item = track.querySelector(".product-carousel-item");

            if (!item) {
                return 0;
            }

            const gap = parseFloat(getComputedStyle(track).gap) || 0;

            return item.offsetWidth + gap;
        }

        prevButton.addEventListener("click", function () {
            track.scrollBy({
                left: getScrollAmount(),
                behavior: "smooth"
            });
        });

        nextButton.addEventListener("click", function() {
            track.scrollBy({
                left: -getScrollAmount(),
                behavior: "smooth"
            });

        });
    });
});