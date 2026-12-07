/*
 * Scroll animations, loaded after the page is visible so they never delay it.
 * Everything is readable without this file.
 */

const REVEAL = [
  '.section > .default-content-wrapper',
  '.cards > ul > li',
  '.specs',
  '.stats li',
  '.section.checklist li',
].join(',');

/** Calls onVisible once for each element when it scrolls into view. */
function whenVisible(elements, onVisible) {
  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
      observer.unobserve(target);
      onVisible(target);
    });
  }, { threshold: 0.15 });
  elements.forEach((el) => observer.observe(el));
}

/** Counts "2,600 kg" or "100 km" up from zero. Values such as "4WD" are left alone. */
function countUp(el) {
  const match = el.textContent.match(/^([\d,]+)(\s.*|%)?$/);
  const target = match ? Number(match[1].replaceAll(',', '')) : 0;
  if (!target) return;
  const suffix = match[2] || '';
  let start;
  const step = (now) => {
    start ??= now;
    const progress = Math.min((now - start) / 1400, 1);
    const value = Math.round(target * (1 - (1 - progress) ** 3));
    el.textContent = `${value.toLocaleString('en-US')}${suffix}`;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export default function animate(main) {
  // header gains a shadow once the page moves
  const onScroll = () => document.body.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // only hide what is still below the screen, so nothing flickers
  const below = [...main.querySelectorAll(REVEAL)]
    .filter((el) => el.getBoundingClientRect().top > window.innerHeight);
  below.forEach((el) => {
    const position = [...el.parentElement.children].indexOf(el);
    el.style.setProperty('--reveal-delay', `${(position % 4) * 110}ms`);
    el.classList.add('reveal');
  });
  whenVisible(below, (el) => {
    el.classList.add('is-visible');
    // remove the classes afterwards so hover effects behave normally again
    setTimeout(() => el.classList.remove('reveal', 'is-visible'), 1200);
  });

  whenVisible([...main.querySelectorAll('.stats strong')], countUp);
}
