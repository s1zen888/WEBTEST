/* До первой отрисовки: тема и язык из общего хранилища сайта (ключ kbs). */
(function () {
  var d = document.documentElement;
  d.className = d.className.replace('no-js', 'js');
  try {
    var s = JSON.parse(localStorage.getItem('kbs') || '{}') || {};
    if (s.theme === 'light' || s.theme === 'dark') d.setAttribute('data-theme', s.theme);
    if (s.lang === 'ru' || s.lang === 'en' || s.lang === 'uz') d.lang = s.lang;
  } catch (e) {}
})();
