/* Запускается до отрисовки: применяет сохранённую тему без «мигания» и включает анимации. */
(function () {
  var d = document.documentElement;
  d.className += " js";
  try {
    var s = JSON.parse(localStorage.getItem("kbs") || "{}") || {};
    // по умолчанию — фирменная тёмная тема; «auto» следует системе
    var th = s.theme === "light" || s.theme === "auto" ? s.theme : "dark";
    if (th !== "auto") d.setAttribute("data-theme", th);
    if (s.lang === "ru" || s.lang === "en" || s.lang === "uz") d.lang = s.lang;
    // страницу прячем до запуска скрипта только если выбран не русский язык — чтобы не мелькал русский текст
    if (s.lang === "en" || s.lang === "uz") d.className += " lang-wait";
    // Заставка с 3D-деревом: при каждой загрузке, если страница открыта без ссылки на раздел или расчёт
    var rm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!rm && !location.hash && !location.search && s.intro !== false) {
      d.className += " intro";
      // 3D для заставки начинаем качать сразу, параллельно со стилями и основным скриптом
      ["intro.js?v=13", "tree3d.js?v=13", "vendor/three.module.min.js", "vendor/addons/environments/RoomEnvironment.js"].forEach(function (u) {
        var l = document.createElement("link"); l.rel = "modulepreload"; l.href = u; document.head.appendChild(l);
      });
    }
  } catch (e) {}
  // Событие «можно установить приложение» иногда приходит раньше основного скрипта — сохраняем его
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); window.__bip = e; });
})();
