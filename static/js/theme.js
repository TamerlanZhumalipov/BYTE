(() => {
  const key = 'byte-theme';
  const root = document.documentElement;
  let saved;
  try { saved = localStorage.getItem(key); } catch (_) { /* Use default theme. */ }
  if (saved === 'light') root.classList.add('light-theme');

  function syncButton() {
    const button = document.getElementById('themeButton');
    if (!button) return;
    const light = root.classList.contains('light-theme');
    button.textContent = light ? '☾' : '☀';
    button.setAttribute('aria-label', light ? 'Включить тёмную тему' : 'Включить светлую тему');
    button.title = light ? 'Тёмная тема' : 'Светлая тема';
  }

  document.addEventListener('DOMContentLoaded', () => {
    syncButton();
    document.getElementById('themeButton')?.addEventListener('click', () => {
      root.classList.toggle('light-theme');
      try { localStorage.setItem(key, root.classList.contains('light-theme') ? 'light' : 'dark'); } catch (_) { /* This page only. */ }
      syncButton();
    });
  });
})();

// Keep the spotlight local to the landing page.
document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let frame;
  function clear() {
    cancelAnimationFrame(frame);
    hero.style.removeProperty('--mx');
    hero.style.removeProperty('--my');
  }
  hero.addEventListener('pointermove', ({ clientX, clientY }) => {
    if (!motion.matches) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const { left, top } = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', clientX - left + 'px');
      hero.style.setProperty('--my', clientY - top + 'px');
    });
  });
  hero.addEventListener('pointerleave', clear);
  motion.addEventListener('change', clear);
});
