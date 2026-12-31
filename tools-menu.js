(() => {
  const menu = document.querySelector('header .pp-tools');
  if (!menu) return;
  const trigger = menu.querySelector('summary');
  const links = [...menu.querySelectorAll('a')];
  for (const link of links) {
    if (link.pathname === location.pathname.replace(/index\.html$/, '')) {
      link.setAttribute('aria-current','page');
      menu.classList.add('is-current');
    }
    link.addEventListener('click', () => { menu.open = false; });
  }
  function dismiss(event) {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  }
  document.addEventListener('click',dismiss);
  document.addEventListener('focusin',dismiss);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      trigger.focus();
    } else if (menu.contains(event.target) && ['ArrowDown','ArrowUp'].includes(event.key)) {
      event.preventDefault();
      menu.open = true;
      const pos = links.indexOf(event.target);
      const down = event.key === 'ArrowDown';
      const next = pos === -1 ? (down ? 0 : links.length - 1) : (pos + (down ? 1 : -1) + links.length) % links.length;
      links[next].focus();
    }
  });
  window.addEventListener('pageshow', () => { menu.open = false; });
})();
