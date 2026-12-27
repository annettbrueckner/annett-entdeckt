const menu = document.querySelector('header details');
const trigger = menu.querySelector('summary');
document.addEventListener('click', event => {
  if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    trigger.focus();
  }
});
menu.addEventListener('focusout', event => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
});

// Switch after one header height, without changing the document height.
const header = menu.closest('header');
const desktop = window.matchMedia('(min-width: 720px)');
let threshold = header.offsetHeight;
function syncHeader() {
  const compact = window.scrollY >= threshold;
  header.classList.toggle('compact', compact);
  if (!compact && desktop.matches) menu.open = false;
}
function measureHeader() {
  threshold = header.offsetHeight;
  syncHeader();
}
window.addEventListener('scroll', syncHeader, { passive: true });
window.addEventListener('resize', measureHeader);
window.addEventListener('pageshow', measureHeader);
syncHeader();
