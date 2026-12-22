document.querySelector('#lang').onclick = () => {
  const gl = document.documentElement.lang === 'es';
  document.documentElement.lang = gl ? 'gl' : 'es';
  document.querySelectorAll('[data-gl]').forEach(el => {
    el.dataset.es ??= el.textContent;
    el.textContent = gl ? el.dataset.gl : el.dataset.es;
  });
};
