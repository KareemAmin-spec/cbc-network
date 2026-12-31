(() => {
  const intro = document.getElementById('cbcIntro');
  if (!intro) return;
  const finish = () => {
    if (intro.classList.contains('is-leaving')) return;
    intro.classList.add('is-leaving');
    window.setTimeout(() => intro.remove(), 850);
  };
  // A short branded reveal on every fresh visit and browser refresh.
  window.setTimeout(finish, 1900);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) finish();
  }, { once: true });
})();
