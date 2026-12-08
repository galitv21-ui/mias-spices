// Mobile menu
const toggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('menu');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  menu.classList.toggle('is-open', !open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', 'false');
  menu.classList.remove('is-open');
}));

// Border under nav once scrolled
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Recipe filter (by blend)
const recipeChips = document.querySelectorAll('#recipe-filters .chip');
const recipes = document.querySelectorAll('#recipe-grid .recipe');
recipeChips.forEach(chip => chip.addEventListener('click', () => {
  recipeChips.forEach(c => { c.classList.remove('is-active'); c.setAttribute('aria-selected', 'false'); });
  chip.classList.add('is-active');
  chip.setAttribute('aria-selected', 'true');
  const f = chip.dataset.filter;
  recipes.forEach(r => r.classList.toggle('is-hidden', f !== 'all' && r.dataset.blend !== f));
}));

// Spice filter
const chips = document.querySelectorAll('#blends .chip');
const cards = document.querySelectorAll('#spice-grid .card');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => { c.classList.remove('is-active'); c.setAttribute('aria-selected', 'false'); });
  chip.classList.add('is-active');
  chip.setAttribute('aria-selected', 'true');
  const f = chip.dataset.filter;
  cards.forEach(card => {
    if (!card.dataset.tags) return; // the "Try a few" card always stays visible
    const tags = card.dataset.tags.split(' ');
    card.classList.toggle('is-hidden', f !== 'all' && !tags.includes(f));
  });
}));

// Links to a blend card (from "What to cook" and recipes) show all blends first,
// so the card is never hidden by a filter
document.querySelectorAll('a[href^="#blend-"]').forEach(a => a.addEventListener('click', () => {
  const all = document.querySelector('#blends .chip[data-filter="all"]');
  if (all && !all.classList.contains('is-active')) all.click();
}));

// Fade sections in as they scroll into view
const revealTargets = document.querySelectorAll('.section__head, .card, .promise, .pair, .recipe, .story__art, .story__copy, .shop__panel');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

// Repeat the marquee items so the strip loops smoothly
const track = document.querySelector('.marquee__track');
if (track) track.innerHTML += track.innerHTML;

document.getElementById('year').textContent = new Date().getFullYear();
