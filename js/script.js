// script.js | Interactivity and accessibility enhancements

(function () {
  const doc = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const nav = document.getElementById('primary-nav');
  const menuToggle = document.querySelector('.menu-toggle');
  const yearEl = document.getElementById('year');
  const backToTop = document.querySelector('.back-to-top');

  // Current year in footer
  yearEl.textContent = new Date().getFullYear();

  // Theme persistence
  const storedTheme = localStorage.getItem('theme');
  if (storedTheme) doc.setAttribute('data-theme', storedTheme);

  function setTheme(next) {
    doc.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    themeToggle.setAttribute('aria-pressed', String(next === 'dark'));
    themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
  }

  themeToggle?.addEventListener('click', () => {
    const isDark = doc.getAttribute('data-theme') === 'dark';
    setTheme(isDark ? 'light' : 'dark');
  });

  // Initialize toggle state
  setTheme(doc.getAttribute('data-theme') || 'light');

  // Mobile menu toggle
  menuToggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  // Filter projects
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.projects-grid .card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const type = btn.dataset.filter;
      cards.forEach(card => {
        const show = type === 'all' || card.dataset.type === type;
        card.style.display = show ? '' : 'none';
      });
    });
  });

  // Contact form validation (client-side)
  const form = document.getElementById('contact-form');
  const status = document.querySelector('.form-status');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = '';
    let valid = true;

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');

    // Name
    if (!name.value.trim()) { valid = false; nameError.textContent = 'Please enter your name.'; }
    else { nameError.textContent = ''; }

    // Email
    const emailValid = /.+@.+\..+/.test(email.value);
    if (!emailValid) { valid = false; emailError.textContent = 'Please enter a valid email address.'; }
    else { emailError.textContent = ''; }

    // Message
    if (!message.value.trim()) { valid = false; messageError.textContent = 'Please write a message.'; }
    else { messageError.textContent = ''; }

    if (!valid) { status.textContent = 'Please fix the errors above and try again.'; return; }

    // Simulate success (no server)
    status.textContent = 'Thanks! Your message has been prepared.';
    form.reset();
  });

  // Back to top smooth scroll
  backToTop?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
