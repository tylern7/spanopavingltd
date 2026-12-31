document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const btn = document.getElementById('menuBtn');
  const links = document.getElementById('navLinks');
  if (btn && header) {
    btn.addEventListener('click', () => {
      const open = header.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  }
  if (links && header && btn) {
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      header.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }));
  }
});
