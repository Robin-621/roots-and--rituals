const toggle = document.querySelector('.nav__toggle');
const list = document.getElementById('navMenu');
if (toggle && list) {
  toggle.addEventListener('click', () => {
    const open = list.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';});
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      list.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';}
  });}

$(function () {
  const $slider = $('.textiles-slider');
  if ($slider.length) {
    $slider.slick({
      slidesToShow: 3,
      slidesToScroll: 2,
      dots: true,
      arrows: true,

    prevArrow:
        '<button type="button" class="rr-arrow rr-prev" aria-label="Previous">' +
          '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">' +
            '<path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
          '</svg>' +
        '</button>',
      nextArrow:
        '<button type="button" class="rr-arrow rr-next" aria-label="Next">' +
          '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">' +
            '<path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
          '</svg>' +
        '</button>',
 
      responsive: [
        { breakpoint: 1280, settings: { slidesToShow: 2 } }, 
        { breakpoint: 768,  settings: { slidesToShow: 1 } }  
      ]
    });}
});