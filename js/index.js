const carousel = document.querySelector('#carouselAnimes');
const prevBtn = carousel.querySelector('.carousel-control-prev');

carousel.addEventListener('slid.bs.carousel', () => {
    const first = carousel.querySelector('.carousel-item:first-child');
    const active = carousel.querySelector('.carousel-item.active');

    prevBtn.style.display = (active === first) ? 'none' : 'block';
});

