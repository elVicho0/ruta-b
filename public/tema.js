/* Aplica el tema guardado antes de pintar. Va aparte para que la CSP no permita scripts incrustados. */
(function () {
  try {
    var t = localStorage.getItem('rutab:tema');
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  } catch (e) {}
})();
