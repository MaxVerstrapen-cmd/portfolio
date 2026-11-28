// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// Header border on scroll
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Highlight the nav link for the section in view
const navMap = new Map();
links.querySelectorAll('a[href^="#"]').forEach(a => navMap.set(a.getAttribute('href').slice(1), a));
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    navMap.forEach(a => a.classList.remove('active'));
    const link = navMap.get(e.target.id);
    if (link && !link.classList.contains('nav-cta')) link.classList.add('active');
  });
}, { rootMargin: '-45% 0px -50% 0px' });
navMap.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

// Evidence screenshots: show a labelled placeholder until the image file exists
document.querySelectorAll('.shot img').forEach(img => {
  const showPlaceholder = () => {
    const fig = img.closest('.shot');
    fig.classList.add('missing');
    const ph = document.createElement('div');
    ph.className = 'placeholder';
    ph.innerHTML = `Screenshot coming soon<br><span style="opacity:.7">${img.getAttribute('src').split('/').slice(-2).join('/')}</span>`;
    img.replaceWith(ph);
  };
  if (img.complete && img.naturalWidth === 0) showPlaceholder();
  else img.addEventListener('error', showPlaceholder);
});

// Click a screenshot to view it larger
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = '<img alt="">';
document.body.appendChild(lightbox);
document.addEventListener('click', e => {
  const img = e.target.closest('.shot img');
  if (img) {
    lightbox.querySelector('img').src = img.src;
    lightbox.querySelector('img').alt = img.alt;
    lightbox.querySelector('img').classList.toggle('pixel', !!img.closest('#project-gamejam'));
    lightbox.classList.add('open');
  } else if (e.target.closest('.lightbox')) {
    lightbox.classList.remove('open');
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') lightbox.classList.remove('open'); });

// Fade sections in as they scroll into view
const revealTargets = document.querySelectorAll('.skill-card, .soft-card, .tl-item, .project, .mini-card, .contact-card, .about-text, .about-card');
const revealer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealer.unobserve(e.target); } });
}, { threshold: 0.1 });
revealTargets.forEach(el => { el.classList.add('reveal'); revealer.observe(el); });

document.getElementById('year').textContent = new Date().getFullYear();
