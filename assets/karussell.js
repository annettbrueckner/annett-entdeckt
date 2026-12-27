// Reise-Karussell: Wischen und Einrasten übernimmt CSS Scroll-Snap,
// hier kommen nur Knöpfe, Pfeiltasten und Positionsanzeige dazu.
const track = document.querySelector('[data-carousel]');
const controls = document.querySelector('.carousel-controls');
const cards = [...track.querySelectorAll('.trip-card')];
const buttons = [...controls.querySelectorAll('button')];
const position = controls.querySelector('[data-position]');
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
const last = cards.length - 1;
let current = 0;
let moving = false;
let settle;

const offset = card => card.offsetLeft - cards[0].offsetLeft;

function show(index) {
  current = index;
  if (position.textContent !== String(index + 1)) position.textContent = index + 1;
  buttons.forEach(button => {
    const atEnd = button.dataset.step < 0 ? index === 0 : index === last;
    button.setAttribute('aria-disabled', atEnd);
  });
}

function nearest() {
  const x = track.scrollLeft;
  if (x >= track.scrollWidth - track.clientWidth - 2) return last;
  return cards.reduce((best, card, i) =>
    Math.abs(offset(card) - x) < Math.abs(offset(cards[best]) - x) ? i : best, 0);
}

function go(index) {
  const target = Math.min(last, Math.max(0, index));
  if (target === current) return;
  moving = true;
  show(target);
  track.scrollTo({ left: offset(cards[target]), behavior: calm.matches ? 'auto' : 'smooth' });
}

controls.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) go(current + Number(button.dataset.step));
});
track.addEventListener('keydown', event => {
  const target = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: last }[event.key];
  if (target === undefined || event.altKey || event.ctrlKey || event.metaKey) return;
  event.preventDefault();
  go(target);
});
track.addEventListener('scroll', () => {
  if (!moving) show(nearest());
  clearTimeout(settle);
  settle = setTimeout(() => { moving = false; show(nearest()); }, 150);
}, { passive: true });

controls.hidden = false;
show(nearest());
