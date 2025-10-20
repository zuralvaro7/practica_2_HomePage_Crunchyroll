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

btnNext.addEventListener('click', () => { scrollByAmount(1); setTimeout(actualizarFlechas, 500); });
btnPrev.addEventListener('click', () => { scrollByAmount(-1); setTimeout(actualizarFlechas, 500); });

btnNext2.addEventListener('click', () => { scrollByAmount2(1); setTimeout(actualizarFlechas2, 500); });
btnPrev2.addEventListener('click', () => { scrollByAmount2(-1); setTimeout(actualizarFlechas2, 500); });

track.addEventListener('scroll', actualizarFlechas);
window.addEventListener('resize', actualizarFlechas);

track2.addEventListener('scroll', actualizarFlechas2);
window.addEventListener('resize', actualizarFlechas2);

actualizarFlechas();

actualizarFlechas2();

// footer

 document.addEventListener("DOMContentLoaded", () => {
      const texto = document.querySelector(".texto-expandible");
      const boton = document.getElementById("toggleTexto");
      let colapsado = true;

      boton.addEventListener("click", () => {
        colapsado = !colapsado;
        texto.classList.toggle("colapsado", colapsado);
        boton.textContent = colapsado ? "MÁS DETALLES" : "MENOS DETALLES";
      });
    });
