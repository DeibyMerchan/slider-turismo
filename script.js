const swiper = new Swiper(".swiper", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    initialSlide: 1,
    loop: false,
    touchReleaseOnEdges: true,
    followFinger: true,
    autoplay: {
        delay: 2000,
        disableOnInteraction: false, // No se detiene con scroll/rueda
    },
    keyboard: {
        enabled: true,
    },
    mousewheel: {
        thresholdDelta: 70,
    },
    coverflowEffect: {
        rotate: 10,
        stretch: 70,
        depth: 120,
        modifier: 3,
        slideShadows: true,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
        dynamicBullets: true,
    },
    breakpoints: {
        640: { slidesPerView: 2 },
        768: { slidesPerView: 1 },
        1024: { slidesPerView: 2 },
        1560: { slidesPerView: 3 },
    },
});

// 👉 Click en slide para cambiar
document.querySelectorAll('.swiper-slide').forEach((slide, index) => {
    slide.addEventListener('click', () => {
        if (!slide.classList.contains('swiper-slide-active')) {
            swiper.slideTo(index);
        }
    });
});

// 👉 Activar animaciones en slides visibles
const slideObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animada');
            entry.target.classList.remove('oculto');
        } else {
            entry.target.classList.remove('animada');
            entry.target.classList.add('oculto');
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.swiper-slide').forEach(slide => slideObserver.observe(slide));

// 👉 Pausar autoplay cuando el carrusel no está visible
const swiperContainer = document.querySelector('.swiper');
const swiperObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            swiper.autoplay.start(); // Reanudar autoplay
        } else {
            swiper.autoplay.stop();  // Pausar autoplay
        }
    });
}, { threshold: 0.5 });

swiperObserver.observe(swiperContainer);
document.addEventListener("DOMContentLoaded", function () {
    const decorElements = document.querySelectorAll('.descubre .decor');
    const targetSection = document.querySelector('.descubre');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Quitar salida y activar entrada
                    decorElements.forEach(el => {
                        el.classList.remove('salida');
                        el.classList.add('animada');
                        el.classList.remove('oculto');
                    });
                    document.querySelector('.overlay-decor').style.opacity = '1';
                } else {
                    // Quitar entrada y activar salida
                    decorElements.forEach(el => {
                        el.classList.remove('animada');
                        el.classList.add('salida');
                    });
                    document.querySelector('.overlay-decor').style.opacity = '0';
                }
            });
        },
        { threshold: 0.5 }
    );

    if (targetSection) {
        observer.observe(targetSection);
    }
});