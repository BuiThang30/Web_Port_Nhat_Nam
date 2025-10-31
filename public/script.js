window.addEventListener("load", () => {
  const sliders = document.querySelectorAll(".wro-slider");

  sliders.forEach((slider) => {
    const track = slider.querySelector(".wro-slide-track");
    const slides = Array.from(slider.querySelectorAll(".wro-slide"));
    const slideCount = slides.length / 2;

    // Tính vị trí từng ảnh sau khi ảnh đã load
    const slidePositions = [];
    let pos = 0;
    slides.forEach((slide) => {
      slidePositions.push(pos);
      pos += slide.offsetWidth;
    });

    let index = 0;
    let isTransitioning = false;
    let countSinceReset = 0;

    function updateSlide(noTransition = false) {
      track.style.transition = noTransition ? "none" : "transform 0.8s ease-in-out";
      track.style.transform = `translateX(${-slidePositions[index]}px)`;
    }

    track.addEventListener("transitionend", () => {
      isTransitioning = false;
      if (index >= slides.length - 1) {
        index = 0;
        updateSlide(true);
      }
    });

    setInterval(() => {
      if (isTransitioning) return;
      isTransitioning = true;
      index++;
      countSinceReset++;

      updateSlide();

      if (countSinceReset >= slideCount) {
        countSinceReset = 0;
        setTimeout(() => {
          track.style.transition = "none";
          index = 0;
          updateSlide(true);
        }, 850);
      }
    }, 3000);

    updateSlide(true);
  });
});


document.addEventListener("DOMContentLoaded", function() {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  menuToggle.addEventListener("click", function() {
    menuToggle.classList.toggle("active");
    navLinks.classList.toggle("active");
  });
});