/* =========================================================
   Капитал Без Суеты — 3D-дерево на первом экране.
   С заставкой (init.js добавил класс .intro): дерево растёт на весь экран,
   потом плавно «садится» на своё место в первом экране и остаётся там.
   Без заставки (ссылка на раздел, уменьшение движения): готовое дерево
   подгружается, когда первый экран виден.
   ========================================================= */
const root = document.documentElement;
const ui = document.getElementById('intro');
const stage = document.getElementById('stage');
const scene = document.getElementById('sceneBox');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const stacked = () => matchMedia('(max-width: 760px)').matches;
const heroFrame = () => (stacked() ? 1.2 : 1.38);   // насколько далеко камера в первом экране

const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const seg = (p, a, b) => clamp((p - a) / (b - a));
const eio = t => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

let loading = null;
function load3D() {
  if (!loading) loading = import('./tree3d.js?v=8').then(() => new Promise(res => {
    const wait = () => (window.tree3dReady ? res() : setTimeout(wait, 40));
    wait();
  }));
  return loading;
}

if (scene && root.classList.contains('intro') && ui) intro();
else hero();

/* ---------- без заставки: готовое дерево ---------- */
function hero() {
  ui?.remove();
  if (!scene) return;
  window.treeProgress = 1;
  window.treeFrame = heroFrame();
  const go = () => load3D().catch(() => scene.classList.add('nogl'));
  if (!('IntersectionObserver' in window)) return go();
  const io = new IntersectionObserver(es => {
    if (!es[0].isIntersecting) return;
    io.disconnect();
    if (document.readyState === 'complete') setTimeout(go, 120);
    else addEventListener('load', () => setTimeout(go, 120), { once: true });
  });
  io.observe(scene);
}

/* ---------- заставка ---------- */
function intro() {
  try { history.scrollRestoration = 'manual'; } catch (e) {}
  scrollTo(0, 0);
  scene.classList.add('fs');

  const TXT = {
    ru: { brand: 'Капитал Без Суеты', skip: 'Пропустить', yr: 'Год', cap: 'Капитал', M: 'млн сум', loc: 'ru-RU',
      caps: ['Всё начинается с одной монеты', 'Первые годы рост почти не виден', 'Процент начинает работать на процент', 'Самый быстрый рост — в последние годы', 'Капитал растёт, когда не торопишься'] },
    en: { brand: 'Calm Capital', skip: 'Skip', yr: 'Year', cap: 'Capital', M: 'M UZS', loc: 'en-US',
      caps: ['It all starts with one coin', 'Early on, growth is barely visible', 'Interest starts earning interest', 'The fastest growth comes last', 'Capital grows when you don’t rush'] },
    uz: { brand: 'Shoshmasdan Kapital', skip: 'O‘tkazib yuborish', yr: 'Yil', cap: 'Kapital', M: 'mln so‘m', loc: 'uz-UZ',
      caps: ['Hammasi bitta tangadan boshlanadi', 'Dastlabki yillarda o‘sish deyarli sezilmaydi', 'Foiz foizga ishlay boshlaydi', 'Eng tez o‘sish — oxirgi yillarda', 'Shoshilmasangiz, kapital o‘sadi'] },
  };
  const L = TXT[TXT[root.lang] ? root.lang : 'ru'];
  ui.querySelectorAll('[data-ii]').forEach(el => { const v = L[el.dataset.ii]; if (typeof v === 'string') el.textContent = v; });
  ui.setAttribute('aria-label', L.brand);

  const $ = id => document.getElementById(id);
  const cap = $('introCap'), yEl = $('inY'), cEl = $('inC'), bar = $('introBar');
  const fv = (P, annual, months) => { const r = annual / 12; return P * ((1 + r) ** months - 1) / r; };
  const num = (v, d = 1) => v.toLocaleString(L.loc, { minimumFractionDigits: d, maximumFractionDigits: d });

  // сайт под заставкой недоступен для фокуса
  const behind = ['hdr', 'main', 'finale', 'floatCta'].map(id => document.getElementById(id)).filter(Boolean);
  behind.forEach(el => el.setAttribute('inert', ''));
  document.querySelector('a.skip')?.setAttribute('tabindex', '-1');
  $('introSkip').focus({ preventScroll: true });

  const introFrame = innerWidth > innerHeight ? 1.1 : 1.28;
  window.treeFrame = introFrame;
  window.treeProgress = 0;

  const DUR = 10500;
  let t = 0, last = 0, started = false, done = false, capIdx = -1, holdT = 0;

  function setCap(i) {
    if (i === capIdx) return;
    capIdx = i;
    cap.classList.remove('on');
    setTimeout(() => { if (capIdx === i) { cap.textContent = i >= 0 ? L.caps[i] : ''; cap.classList.toggle('on', i >= 0); } }, 260);
  }

  function step(now) {
    if (done) return;
    const dt = last ? Math.min(250, now - last) : 16;
    last = now;
    if (!document.hidden) t += dt;
    const k = clamp(t / DUR), p = 1 - (1 - k) ** 1.3;
    window.treeProgress = p;
    const yrs = seg(p, 0.08, 0.92) * 10;
    yEl.textContent = num(yrs);
    cEl.textContent = num(fv(300000, 0.1, yrs * 12) / 1e6) + ' ' + L.M;
    bar.style.transform = `scaleX(${k.toFixed(4)})`;
    setCap(p < 0.2 ? 0 : p < 0.4 ? 1 : p < 0.6 ? 2 : p < 0.88 ? 3 : 4);
    if (k >= 1 && !holdT) holdT = setTimeout(() => handoff(false), 1500);
    requestAnimationFrame(step);
  }
  function start() {
    if (started || done) return;
    started = true;
    ui.classList.add('go');
    requestAnimationFrame(step);
  }

  /* дерево «садится» с полноэкранной сцены на своё место в первом экране */
  function handoff(fast) {
    if (done) return;
    done = true;
    clearTimeout(holdT); clearTimeout(fail);
    removeEventListener('wheel', onWheel); removeEventListener('keydown', onKey);
    root.classList.add('handoff');
    const p0 = window.treeProgress || 0;

    // откуда (полный экран) и куда (место в первом экране) — замер без перерисовки, в координатах сцены
    const rel = r => { const s = stage.getBoundingClientRect(); return { left: r.left - s.left, top: r.top - s.top, width: r.width, height: r.height }; };
    const from = rel(scene.getBoundingClientRect());
    scene.classList.remove('fs');
    const to = rel(scene.getBoundingClientRect());
    const pin = r => Object.assign(scene.style, { position: 'absolute', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', right: 'auto', bottom: 'auto' });
    pin(from);

    const D = fast ? 900 : 1300, f0 = window.treeFrame, f1 = heroFrame(), t0 = performance.now();
    const lerp = (a, b, k) => a + (b - a) * k;
    const tick = now => {
      const k = clamp((now - t0) / D), e = eio(k);
      pin({ left: lerp(from.left, to.left, e), top: lerp(from.top, to.top, e), width: lerp(from.width, to.width, e), height: lerp(from.height, to.height, e) });
      window.treeFrame = lerp(f0, f1, e);
      if (p0 < 1) window.treeProgress = lerp(p0, 1, clamp(k * 1.25));   // при пропуске дерево «дорастает» по пути
      if (k < 1) return requestAnimationFrame(tick);
      scene.removeAttribute('style');
      window.treeProgress = 1; window.treeFrame = f1;
      root.classList.remove('intro', 'handoff');
      behind.forEach(el => el.removeAttribute('inert'));
      document.querySelector('a.skip')?.removeAttribute('tabindex');
      ui.remove();
      window.dispatchEvent(new Event('kbs:intro-done'));
      addEventListener('resize', () => { window.treeFrame = heroFrame(); }, { passive: true });
    };
    requestAnimationFrame(tick);
  }

  const onWheel = e => { if (Math.abs(e.deltaY) > 4) handoff(true); };
  const onKey = e => { if (e.key === 'Escape' || ((e.key === 'Enter' || e.key === ' ') && e.target === document.body)) { e.preventDefault(); handoff(true); } };
  let ty = null;
  ui.addEventListener('touchstart', e => { ty = e.touches[0].clientY; }, { passive: true });
  ui.addEventListener('touchmove', e => { if (ty !== null && ty - e.touches[0].clientY > 50) { ty = null; handoff(true); } }, { passive: true });
  addEventListener('wheel', onWheel, { passive: true });
  addEventListener('keydown', onKey);
  $('introSkip').addEventListener('click', () => handoff(true));

  setCap(0);
  // если 3D не успело за 9 секунд — открываем сайт; дерево догрузится и появится само
  const fail = setTimeout(() => handoff(true), 9000);
  load3D().then(() => { clearTimeout(fail); start(); }).catch(() => { scene.classList.add('nogl'); handoff(true); });
}
