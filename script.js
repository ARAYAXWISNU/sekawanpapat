// ============================================================
// Portofolio Rhasya | SMK Muhammadiyah 1 Taman
// Interaksi menu mobile, tema gelap/terang, dan modal proyek
// ============================================================

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

function closeMenu(returnFocus = false) {
  navLinks.classList.remove('aktif');
  menuToggle.setAttribute('aria-expanded', 'false');
  if (returnFocus) {
    menuToggle.focus();
  }
}

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('aktif');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => closeMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks.classList.contains('aktif')) {
    closeMenu(true);
  }
});

// ---------- Tema gelap / terang ----------
const themeToggle = document.getElementById('themeToggle');

function applyTheme(isDark) {
  document.body.classList.toggle('dark', isDark);
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute(
    'aria-label',
    isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'
  );
}

applyTheme(localStorage.getItem('tema') === 'gelap');

themeToggle.addEventListener('click', () => {
  const nextDark = !document.body.classList.contains('dark');
  applyTheme(nextDark);
  localStorage.setItem('tema', nextDark ? 'gelap' : 'terang');
});

// ---------- Modal detail proyek ----------
const projectModal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
const modalDesc = document.getElementById('modalDesc');
const modalTech = document.getElementById('modalTech');
const modalStatus = document.getElementById('modalStatus');
let lastTrigger = null;

document.querySelectorAll('.card-action').forEach((button) => {
  button.addEventListener('click', () => {
    lastTrigger = button;
    modalTitle.textContent = button.dataset.title || '';
    modalCategory.textContent = button.dataset.category || '';
    modalDesc.textContent = button.dataset.description || '';
    modalTech.textContent = button.dataset.tech || '';
    modalStatus.textContent = button.dataset.status || '';
    projectModal.showModal();
  });
});

modalClose.addEventListener('click', () => {
  projectModal.close();
});

projectModal.addEventListener('click', (event) => {
  if (event.target === projectModal) {
    projectModal.close();
  }
});

projectModal.addEventListener('close', () => {
  if (lastTrigger) {
    lastTrigger.focus();
    lastTrigger = null;
  }
});

// ---------- Scroll reveal ringan (berhenti jika reduced-motion) ----------
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = document.querySelectorAll('.about-grid, .card, .contact-box');

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  revealTargets.forEach((el) => el.classList.add('reveal'));
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealTargets.forEach((el) => observer.observe(el));
}

// ---------- Tahun otomatis di footer ----------
document.getElementById('tahun').textContent = new Date().getFullYear();
