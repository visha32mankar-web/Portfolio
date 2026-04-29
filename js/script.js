// Init AOS
AOS.init({ duration: 700, once: true, offset: 80 });

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar scroll effect
const nav = document.getElementById('mainNav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll);
onScroll();

// Close mobile nav on link click
document.querySelectorAll('#navMenu .nav-link, #navMenu .btn').forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('navMenu');
    if (menu.classList.contains('show')) {
      new bootstrap.Collapse(menu).hide();
    }
  });
});

// Contact form
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  status.className = 'small mt-3 mb-0 text-success';
  status.textContent = '✓ Thanks! Your message has been sent (demo).';
  form.reset();
});
