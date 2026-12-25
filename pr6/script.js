// Шапка становится белой, когда страницу прокрутили
const header = document.querySelector('.header');
const updateHeader = () => header.classList.toggle('header_sticky', window.scrollY > 100);
window.addEventListener('scroll', updateHeader);
updateHeader();

// Стрелки и точки каруселей. Само листание сделано в CSS через scroll-snap
for (const carousel of document.querySelectorAll('.carousel')) {
  const track = carousel.querySelector('.track');
  const dots = carousel.querySelector('.dots');
  const pages = () => Math.round(track.scrollWidth / track.clientWidth);
  const current = () => Math.round(track.scrollLeft / track.clientWidth);
  const show = (page) => track.scrollTo({ left: page * track.clientWidth, behavior: 'smooth' });

  for (const arrow of carousel.querySelectorAll('.arrow')) {
    arrow.addEventListener('click', () => show((current() + Number(arrow.dataset.step) + pages()) % pages()));
  }

  if (dots) {
    const mark = () => [...dots.children].forEach((dot, i) => dot.classList.toggle('active', i === current()));
    const build = () => {
      dots.replaceChildren(...Array.from({ length: pages() }, (_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.ariaLabel = `Page ${i + 1}`;
        dot.addEventListener('click', () => show(i));
        return dot;
      }));
      mark();
    };
    track.addEventListener('scroll', mark);
    window.addEventListener('resize', build);
    build();
  }
}
