const button = document.querySelector('.menu-toggle');

// Keep navigation visible when JavaScript is unavailable.
button.hidden = false;

function closeMenu() {
  button.setAttribute('aria-expanded', 'false');
}

button.addEventListener('click', () => {
  const isOpen = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!isOpen));
});

document.querySelector('.site-header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    button.focus();
  }
});

matchMedia('(min-width: 57rem)').addEventListener('change', closeMenu);
