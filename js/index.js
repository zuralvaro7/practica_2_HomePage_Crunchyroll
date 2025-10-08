const track = document.querySelector('.slider-track');
const btnPrev = document.querySelector('.btn-prev');
const btnNext = document.querySelector('.btn-next');

function getCardsPerView() {
    if (window.innerWidth <= 576) return 2; // móvil
    if (window.innerWidth <= 992) return 4; // tablet
    return 6; // PC
}

function getCardWidth() {
    const card = document.querySelector('.card-anime');
    const style = window.getComputedStyle(card);
    const gap = parseFloat(style.marginRight) || 16;
    return card.offsetWidth + gap;
}

function scrollByAmount(direction) {
    const cardWidth = getCardWidth();
    const numCards = getCardsPerView();
    track.scrollBy({ left: direction * cardWidth * numCards, behavior: 'smooth' });
}

function actualizarFlechas() {
    const scrollLeft = track.scrollLeft;
    const maxScrollLeft = track.scrollWidth - track.clientWidth;

    if (scrollLeft <= 0) {
        btnPrev.style.display = "none";
    } else {
        btnPrev.style.display = "block";
    }

    if (scrollLeft >= maxScrollLeft - 5) {
        btnNext.style.display = "none";
    } else {
        btnNext.style.display = "block";
    }
}


btnNext.addEventListener('click', () => { scrollByAmount(1); setTimeout(actualizarFlechas, 500); });
btnPrev.addEventListener('click', () => { scrollByAmount(-1); setTimeout(actualizarFlechas, 500); });


track.addEventListener('scroll', actualizarFlechas);
window.addEventListener('resize', actualizarFlechas);
actualizarFlechas();