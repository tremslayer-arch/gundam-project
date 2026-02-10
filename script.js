document.addEventListener("DOMContentLoaded", () => {

  // Smooth scroll
  window.scrollToSection = function (id) {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Buttons
  window.buy = function () {
    alert("Product added to cart!");
  };

  window.contact = function () {
    alert("Contacting support...");
  };

  // Scroll reveal
  const reveals = document.querySelectorAll(".reveal");

  function revealOnScroll() {
    reveals.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 100) {
        el.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();

  // Series slider
  const seriesCards = document.querySelectorAll(".series-card");
  const seriesTrack = document.querySelector(".series-track");
  const rightArrow = document.querySelector(".series-arrow.right");
  const leftArrow = document.querySelector(".series-arrow.left");

  let seriesIndex = 0;

  function updateSeries() {
    seriesCards.forEach(card => card.classList.remove("active"));
    seriesCards[seriesIndex].classList.add("active");

    const cardWidth = seriesCards[0].offsetWidth + 50;
    seriesTrack.scrollTo({
      left: seriesIndex * cardWidth,
      behavior: "smooth"
    });
  }

  rightArrow?.addEventListener("click", () => {
    seriesIndex = (seriesIndex + 1) % seriesCards.length;
    updateSeries();
  });

  leftArrow?.addEventListener("click", () => {
    seriesIndex = (seriesIndex - 1 + seriesCards.length) % seriesCards.length;
    updateSeries();
  });

  updateSeries();
});