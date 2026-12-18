const burgerBtn = document.querySelector(".burger-menu");
const mobileNav = document.querySelector(".mobile-nav");
const closeBtn = document.querySelector(".close-btn");

burgerBtn.addEventListener("click", () => {
  mobileNav.classList.add("is-open");
  mobileNav.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
});

closeBtn.addEventListener("click", () => {
  mobileNav.classList.remove("is-open");
  mobileNav.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
});

const carouselSlides = document.querySelectorAll(".carousel-slide");
const allWrappers = document.querySelectorAll(".carousel-image-wrapper");

let current = 0;
let timer;
let isMobile = window.innerWidth < 768;

function getUnits() {
  return isMobile ? Array.from(allWrappers) : Array.from(carouselSlides);
}

function goToSlide(index) {
  const units = getUnits();
  units[current].classList.remove("is-active");
  current = index;
  units[current].classList.add("is-active");
}

function nextSlide() {
  const units = getUnits();
  const next = (current + 1) % units.length;
  goToSlide(next);
}

function startTimer() {
  const delay = isMobile ? 4000 : 5500;
  timer = setInterval(nextSlide, delay);
}

function init() {
  isMobile = window.innerWidth < 768;
  const units = getUnits();

  if (units.length === 0) return;

  carouselSlides.forEach((s) => s.classList.remove("is-active"));
  allWrappers.forEach((w) => w.classList.remove("is-active"));

  current = 0;
  units[0].classList.add("is-active");

  clearInterval(timer);
  startTimer();
}

init();

window.addEventListener("resize", init);

const topBtn = document.querySelector(".back-to-top");

if (topBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      topBtn.classList.add("is-visible");
    } else {
      topBtn.classList.remove("is-visible");
    }
  });

  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

if (typeof Swiper !== "undefined" && document.querySelector(".swiper")) {
  const swiper = new Swiper(".swiper", {
    direction: "horizontal",
    loop: true,
    keyboard: true,
    centeredSlides: true,
    slidesPerView: 1,
    spaceBetween: 12,
    lazyPreloadPrevNext: 1,

    pagination: {
      el: ".swiper-pagination",
      clickable: true,
      dynamicBullets: true,
      hideOnClick: true,
    },

    breakpoints: {
      768: {
        slidesPerView: "auto",
      },
      1024: {
        slidesPerView: "auto",
      },
      1440: {
        slidesPerView: "auto",
      },
    },
  });
}
