// Theme toggle removed per request.

// Toggle panels for "Текст 1/2/3"
document.querySelectorAll('.toggle-btn').forEach(btnEl => {
  btnEl.addEventListener('click', () => {
    const id = btnEl.dataset.target;
    const panel = document.getElementById(id);
    const isHidden = panel.hasAttribute('hidden');
    if (isHidden) {
      panel.removeAttribute('hidden');
      btnEl.setAttribute('aria-expanded', 'true');
    } else {
      panel.setAttribute('hidden', '');
      btnEl.setAttribute('aria-expanded', 'false');
    }
  });
});
