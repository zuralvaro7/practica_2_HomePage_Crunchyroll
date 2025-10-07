
/**
 * Carrusel de la zona de "Consigue más con premium"
 */
const track2 = document.querySelector('.contenedor-tarjetas');
const btnPrev2 = document.querySelector('.btn-consigue-prev');
const btnNext2 = document.querySelector('.btn-consigue-next');

function getCardWidth2() {
    const card = document.querySelector('.tarjetas');
    const style = window.getComputedStyle(card);
    const gap = parseFloat(style.marginRight) || 16;
    return card.offsetWidth + gap;
}

function scrollByAmount2(direction) {
    const cardWidth = getCardWidth2();
    track2.scrollBy({ left: direction * cardWidth * 2, behavior: 'smooth' });
}

function actualizarFlechas2() {
    const scrollLeft = track2.scrollLeft;
    const maxScrollLeft = track2.scrollWidth - track2.clientWidth;

    if (scrollLeft <= 0) {
        btnPrev2.style.display = "none";
    } else {
        btnPrev2.style.display = "block";
    }

    if (scrollLeft >= maxScrollLeft - 5) {
        btnNext2.style.display = "none";
    } else {
        btnNext2.style.display = "block";
    }
}

btnNext2.addEventListener('click', () => { scrollByAmount2(1); setTimeout(actualizarFlechas2, 500); });
btnPrev2.addEventListener('click', () => { scrollByAmount2(-1); setTimeout(actualizarFlechas2, 500); });


track2.addEventListener('scroll', actualizarFlechas2);
window.addEventListener('resize', actualizarFlechas2);
actualizarFlechas2();