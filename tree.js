/* Капитал Без Суеты — страница «Дерево капитала»: тексты, счётчики, калькулятор. */
{
/* ================= i18n ================= */
const T={
ru:{loading:"3D-дерево загружается",brand:"Капитал Без Суеты",hdrLink:"Основной сайт",
heroEb:"Сложный процент — наглядно",heroT:"Десять лет за одну прокрутку",heroS:"Листайте — и смотрите, как 300 000 сум в месяц превращаются в капитал, если не торопиться.",cue:"Листайте вниз",
c1e:"01 · Старт",c1t:"Всё начинается с одной монеты",c1s:"300 000 сум в месяц. Не героизм, а привычка: отложить в день стипендии или зарплаты.",
c2e:"02 · Корни",c2t:"Первые годы рост почти не виден",c2s:"Зато крепнут корни: подушка, дисциплина, понимание. Большинство бросает именно здесь.",
c3e:"03 · Ствол",c3t:"Процент начинает работать на процент",c3s:"Доход начисляется уже не только на ваши взносы, но и на прошлый доход. Кривая выгибается вверх.",
c4e:"04 · Крона",c4t:"Самый быстрый рост — в последние годы",c4s:"За последние три года капитал прибавляет больше, чем за первые пять. Поэтому так важно начать рано.",
c5e:"05 · Плоды",c5t:"Год 10: дерево плодоносит само",c5s:"Вложено 36 млн сум, капитал — 61,5 млн. Ещё 25,5 млн вырастил процент.",
mY:"Год",mIn:"Вложено",mCap:"Капитал",lgIn:"Ваши взносы",lgPct:"Доход от процентов",
note:"Пример: 300 000 сум в месяц, условно 10% годовых, без инфляции и налогов. Не инвестиционная рекомендация.",
hbEb:"Как вырастить своё",hbT:"Три привычки, на которых держится дерево",hbS:"Не нужно много денег. Нужна система, которая работает без силы воли.",
h1t:"Сначала заплатите себе",h1s:"Откладывайте в день стипендии или зарплаты — а не то, что останется в конце месяца.",
h2t:"Подушка безопасности",h2s:"3–6 месяцев обязательных расходов на отдельном счёте. Тогда неприятность не заставит забирать вложения.",
h3t:"Регулярность важнее суммы",h3s:"Небольшой взнос каждый месяц обгоняет крупную сумму «когда-нибудь потом».",
cmEb:"Цена ожидания",cmT:"Время — самый дорогой ресурс в этой формуле",cmS:"Тот же взнос, та же доходность. Разница только в том, когда вы начали и сколько лет дерево успело расти.",
cmA:"Начать сейчас · 10 лет",cmB:"Через 3 года · 7 лет",cmC:"Через 5 лет · 5 лет",cmLoss:"Отложить старт на 3 года стоит",cmNote:"300 000 сум в месяц, 10% годовых, капитализация раз в месяц.",
clEb:"Калькулятор",clT:"Посчитайте своё дерево",clS:"Подставьте свои цифры: двигайте ползунки или впишите точное число.",
fS:"Стартовая сумма",fM:"Взнос в месяц",fY:"Срок",fR:"Доходность в год",rTot:"Итого",rIn:"Ваши вложения",rPct:"Доход от процентов",
clNote:"Проценты начисляются раз в месяц, инфляция и налоги не учтены. Это учебный пример, а не обещание дохода.",
fqEb:"Вопросы",fqT:"Частые вопросы",
q1:"Сколько нужно, чтобы начать?",a1:"Хоть 50 000 сум в месяц. Важна регулярность, а не размер первого взноса: привычка вырастает раньше капитала.",
q2:"Откуда 10% годовых?",a2:"Это условная цифра для наглядности. Реальная доходность зависит от инструмента и может быть выше или ниже.",
q3:"Где получить такую доходность?",a3:"Вклады, облигации, фонды — у каждого свой риск и своя ставка. Сравнивайте условия и помните: реальная доходность — это ставка минус инфляция.",
q4:"Это инвестиционный совет?",a4:"Нет. Это учебный материал о том, как работает сложный процент. Решения принимайте сами и проверяйте условия банка или брокера.",
ctT:"Посадите первую монету сегодня",ctS:"Калькуляторы, уроки и квиз о деньгах — на основном сайте «Капитал Без Суеты».",ctB:"Перейти на сайт",
foot:"Материалы созданы для обучения и не являются инвестиционной рекомендацией.",
cur:"сум",yrs:"лет",M:"млн",loc:"ru-RU",title:"Капитал Без Суеты — дерево капитала"},
uz:{loading:"3D daraxt yuklanmoqda",brand:"Shoshmasdan Kapital",hdrLink:"Asosiy sayt",
heroEb:"Murakkab foiz — ko‘rgazmali",heroT:"O‘n yil — bitta aylantirishda",heroS:"Aylantiring va oyiga 300 000 so‘m shoshilmasdan qanday kapitalga aylanishini ko‘ring.",cue:"Pastga aylantiring",
c1e:"01 · Boshlanish",c1t:"Hammasi bitta tangadan boshlanadi",c1s:"Oyiga 300 000 so‘m. Qahramonlik emas, odat: stipendiya yoki maosh kunida chetga qo‘yish.",
c2e:"02 · Ildizlar",c2t:"Dastlabki yillarda o‘sish deyarli sezilmaydi",c2s:"Lekin ildizlar mustahkamlanadi: zaxira, intizom, tushunish. Ko‘pchilik aynan shu yerda to‘xtaydi.",
c3e:"03 · Tana",c3t:"Foiz foiz uchun ishlay boshlaydi",c3s:"Daromad endi faqat badallaringizga emas, oldingi daromadga ham hisoblanadi. Egri chiziq yuqoriga egiladi.",
c4e:"04 · Shox-shabba",c4t:"Eng tez o‘sish — so‘nggi yillarda",c4s:"So‘nggi uch yilda kapital dastlabki besh yildagidan ko‘proq o‘sadi. Shuning uchun erta boshlash muhim.",
c5e:"05 · Mevalar",c5t:"10-yil: daraxt o‘zi meva beradi",c5s:"36 mln so‘m qo‘yildi, kapital — 61,5 mln. Yana 25,5 mln ni foiz o‘stirdi.",
mY:"Yil",mIn:"Qo‘yildi",mCap:"Kapital",lgIn:"Badallaringiz",lgPct:"Foizdan daromad",
note:"Misol: oyiga 300 000 so‘m, shartli yillik 10%, inflyatsiya va soliqlarsiz. Investitsiya tavsiyasi emas.",
hbEb:"O‘zingiznikini qanday o‘stirish",hbT:"Daraxt tayanadigan uchta odat",hbS:"Ko‘p pul kerak emas. Iroda kuchisiz ishlaydigan tizim kerak.",
h1t:"Avval o‘zingizga to‘lang",h1s:"Stipendiya yoki maosh kunida chetga qo‘ying — oy oxirida qolganini emas.",
h2t:"Xavfsizlik yostig‘i",h2s:"Alohida hisobda 3–6 oylik majburiy xarajat. Shunda kutilmagan holat sarmoyani olishga majbur qilmaydi.",
h3t:"Muntazamlik summadan muhimroq",h3s:"Har oy kichik badal «keyinroq»gi katta summadan o‘zib ketadi.",
cmEb:"Kutishning narxi",cmT:"Vaqt — bu formuladagi eng qimmat resurs",cmS:"Badal bir xil, daromadlilik bir xil. Farq faqat qachon boshlaganingiz va daraxt necha yil o‘sganida.",
cmA:"Hozir boshlash · 10 yil",cmB:"3 yildan keyin · 7 yil",cmC:"5 yildan keyin · 5 yil",cmLoss:"Boshlashni 3 yilga kechiktirish narxi",cmNote:"Oyiga 300 000 so‘m, yillik 10%, oylik kapitallashuv.",
clEb:"Kalkulyator",clT:"O‘z daraxtingizni hisoblang",clS:"O‘z raqamlaringizni kiriting: slayderlarni suring yoki aniq sonni yozing.",
fS:"Boshlang‘ich summa",fM:"Oylik badal",fY:"Muddat",fR:"Yillik daromadlilik",rTot:"Jami",rIn:"Sizning badallaringiz",rPct:"Foizdan daromad",
clNote:"Foiz oyiga bir marta hisoblanadi, inflyatsiya va soliqlar hisobga olinmagan. Bu o‘quv misoli, daromad va’dasi emas.",
fqEb:"Savollar",fqT:"Ko‘p beriladigan savollar",
q1:"Boshlash uchun qancha kerak?",a1:"Oyiga 50 000 so‘m ham yetadi. Muhimi — muntazamlik: odat kapitaldan oldin o‘sadi.",
q2:"Yillik 10% qayerdan?",a2:"Bu ko‘rgazmalilik uchun shartli raqam. Haqiqiy daromad vositaga bog‘liq, yuqori yoki past bo‘lishi mumkin.",
q3:"Bunday daromadni qayerdan olish mumkin?",a3:"Omonatlar, obligatsiyalar, fondlar — har birining o‘z xavfi va stavkasi bor. Shartlarni solishtiring: real daromad — stavka minus inflyatsiya.",
q4:"Bu investitsiya maslahatimi?",a4:"Yo‘q. Bu murakkab foiz haqidagi o‘quv materiali. Qarorlarni o‘zingiz qabul qiling va bank yoki broker shartlarini tekshiring.",
ctT:"Birinchi tangani bugun eking",ctS:"Pul haqida kalkulyatorlar, darslar va kviz — «Shoshmasdan Kapital» asosiy saytida.",ctB:"Saytga o‘tish",
foot:"Materiallar o‘quv maqsadida yaratilgan va investitsiya tavsiyasi emas.",
cur:"so‘m",yrs:"yil",M:"mln",loc:"uz-UZ",title:"Shoshmasdan Kapital — kapital daraxti"},
en:{loading:"Loading the 3D tree",brand:"Calm Capital",hdrLink:"Main site",
heroEb:"Compound interest, visualised",heroT:"Ten years in a single scroll",heroS:"Scroll and watch 300,000 UZS a month grow into capital when you don’t rush it.",cue:"Scroll down",
c1e:"01 · Start",c1t:"It all starts with a single coin",c1s:"300,000 UZS a month. Not heroics, a habit: set it aside on payday.",
c2e:"02 · Roots",c2t:"In the first years growth is barely visible",c2s:"But the roots get stronger: a safety net, discipline, understanding. Most people quit right here.",
c3e:"03 · Trunk",c3t:"Interest starts earning interest",c3s:"Returns now accrue not only on your deposits but on past returns too. The curve bends upward.",
c4e:"04 · Crown",c4t:"The fastest growth comes last",c4s:"In the final three years capital adds more than in the first five. That’s why starting early matters.",
c5e:"05 · Fruit",c5t:"Year 10: the tree bears fruit on its own",c5s:"36M UZS put in, 61.5M in capital. Interest grew the other 25.5M.",
mY:"Year",mIn:"Put in",mCap:"Capital",lgIn:"Your deposits",lgPct:"Interest earned",
note:"Example: 300,000 UZS a month at an assumed 10% a year, before inflation and taxes. Not investment advice.",
hbEb:"Grow your own",hbT:"Three habits the tree stands on",hbS:"You don’t need much money. You need a system that works without willpower.",
h1t:"Pay yourself first",h1s:"Save on payday, not whatever is left at the end of the month.",
h2t:"Emergency fund",h2s:"3–6 months of essential expenses in a separate account, so a bad surprise never forces you to cash out.",
h3t:"Consistency beats size",h3s:"A small deposit every month beats a big sum “someday”.",
cmEb:"The cost of waiting",cmT:"Time is the most expensive input in this formula",cmS:"Same deposit, same return. The only difference is when you start and how long the tree gets to grow.",
cmA:"Start now · 10 years",cmB:"In 3 years · 7 years",cmC:"In 5 years · 5 years",cmLoss:"Starting 3 years later costs",cmNote:"300,000 UZS a month, 10% a year, compounded monthly.",
clEb:"Calculator",clT:"Calculate your tree",clS:"Plug in your numbers: drag the sliders or type an exact value.",
fS:"Starting amount",fM:"Monthly deposit",fY:"Term",fR:"Return per year",rTot:"Total",rIn:"Your deposits",rPct:"Interest earned",
clNote:"Compounded monthly; inflation and taxes not included. A learning example, not a promise of returns.",
fqEb:"Questions",fqT:"FAQ",
q1:"How much do I need to start?",a1:"Even 50,000 UZS a month. Consistency matters more than the first deposit: the habit grows before the capital does.",
q2:"Why 10% a year?",a2:"It’s an assumed figure for illustration. Real returns depend on the instrument and can be higher or lower.",
q3:"Where can I get such a return?",a3:"Deposits, bonds, funds — each has its own risk and rate. Compare terms and remember: real return is the rate minus inflation.",
q4:"Is this investment advice?",a4:"No. It’s learning material about how compound interest works. Make your own decisions and check your bank’s or broker’s terms.",
ctT:"Plant your first coin today",ctS:"Money calculators, lessons and a quiz on the Calm Capital main site.",ctB:"Go to the site",
foot:"Educational material, not investment advice.",
cur:"UZS",yrs:"yrs",M:"M",loc:"en-US",title:"Calm Capital — the capital tree"}};

const $=id=>document.getElementById(id);
let lang='ru';
const readStore=()=>{try{return JSON.parse(localStorage.getItem('kbs')||'{}')||{}}catch(e){return {}}};
const writeStore=(k,v)=>{try{const s=readStore();s[k]=v;localStorage.setItem('kbs',JSON.stringify(s))}catch(e){}};
{const s=readStore().lang;if(T[s])lang=s}

function splitWords(el){
  const words=el.textContent.trim().split(/\s+/);
  el.innerHTML=words.map((w,i)=>`<span class="wm"><span class="w" style="--i:${i}">${w.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</span></span>`).join(' ');
}
function applyLang(l){
  lang=l;const d=T[l];
  document.documentElement.lang=l;document.title=d.title;
  document.querySelectorAll('[data-i18n]').forEach(el=>{const v=d[el.dataset.i18n];if(v!=null)el.textContent=v});
  document.querySelectorAll('[data-split]').forEach(splitWords);
  document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
  writeStore('lang',l);
  last=-1;kick();calc();buildCmp();
}
document.querySelectorAll('[data-l]').forEach(b=>b.addEventListener('click',()=>applyLang(b.dataset.l)));

/* ================= тема ================= */
function setTheme(t){
  if(t==='auto')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=t;
  document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));
  writeStore('theme',t);
  drawChart();if(typeof layout==='function'){layout();kick()}
}
document.querySelectorAll('[data-t]').forEach(b=>b.addEventListener('click',()=>setTheme(b.dataset.t)));
document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===(document.documentElement.dataset.theme||'auto')));

/* ================= деньги ================= */
const fv=(S,P,annual,months)=>{const r=annual/12,g=(1+r)**months;return S*g+(r===0?P*months:P*(g-1)/r)};
const mln=v=>{const d=T[lang];return (v/1e6).toLocaleString(d.loc,{minimumFractionDigits:1,maximumFractionDigits:1})+' '+d.M};
const f1=n=>n.toFixed(1);
const full=v=>Math.round(v).toLocaleString(T[lang].loc)+' '+T[lang].cur;

/* ================= размеры мини-графика ================= */
const sceneBox=$('sceneBox');
let spW=300,spH=58;
function layout(){
  const sp=$('spark'),b=sp.getBoundingClientRect();
  if(b.width){sp.setAttribute('viewBox',`0 0 ${b.width.toFixed(0)} ${b.height.toFixed(0)}`);spW=b.width;spH=b.height}
  last=-1;
}

/* ================= покадровое обновление ================= */
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const seg=(p,a,b)=>clamp((p-a)/(b-a));
const caps=[...document.querySelectorAll('.cap')],steps=[...document.querySelectorAll('.steps i')];
const meter=$('meter'),story=$('story');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let target=0,cur=0,last=-1,running=false;
const VMAX=66e6;

function render(p){
  window.treeProgress=p;
  const yrs=seg(p,.08,.92)*10,m=yrs*12,inv=300000*m,cap=fv(0,300000,.1,m);
  $('mY').textContent=yrs.toLocaleString(T[lang].loc,{minimumFractionDigits:1,maximumFractionDigits:1});
  $('mIn').textContent=mln(inv);$('mCap').textContent=mln(cap);
  const share=cap>0?(cap-inv)/cap*100:0;$('sI').style.width=(100-share).toFixed(1)+'%';$('sP').style.width=share.toFixed(1)+'%';
  // мини-график
  const X=y=>4+(spW-8)*y/10,Y=v=>spH-3-(spH-8)*v/VMAX;
  let c='',iv='',back='';const N=Math.max(1,Math.ceil(m));
  for(let k=0;k<=N;k++){const mm=Math.min(k,m),x=X(mm/12).toFixed(1),yv=Y(fv(0,300000,.1,mm)).toFixed(1),yi=Y(300000*mm).toFixed(1);
    c+=(k?'L':'M')+x+' '+yv;iv+=(k?'L':'M')+x+' '+yi;back='L'+x+' '+yi+back}
  const sh=m>.01;
  $('spC').setAttribute('d',sh?c:'');$('spI').setAttribute('d',sh?iv:'');$('spA').setAttribute('d',sh?c+back+'Z':'');
  const bl=$('spB');bl.setAttribute('x1',4);bl.setAttribute('x2',spW-4);bl.setAttribute('y1',spH-3);bl.setAttribute('y2',spH-3);
  const d=$('spD');d.setAttribute('cx',X(yrs).toFixed(1));d.setAttribute('cy',Y(cap).toFixed(1));d.setAttribute('opacity',sh?1:0);
  for(const el of caps)el.classList.toggle('on',p>=+el.dataset.from&&p<+el.dataset.to);
  meter.classList.toggle('off',p<.06);
  steps.forEach((s,i)=>s.style.setProperty('--f',seg(p,[.075,.2,.38,.56,.78][i],[.2,.38,.56,.78,.97][i]).toFixed(3)));
}
function measure(){const r=story.getBoundingClientRect();target=clamp(-r.top/Math.max(1,r.height-innerHeight))}
function tick(){
  cur=reduce?target:cur+(target-cur)*.14;
  if(Math.abs(target-cur)<.0003)cur=target;
  if(cur!==last){render(cur);last=cur}
  if(cur!==target)requestAnimationFrame(tick);else running=false;
}
function kick(){measure();if(!running){running=true;requestAnimationFrame(tick)}}
const prog=$('prog');
function onScroll(){kick();const h=document.documentElement.scrollHeight-innerHeight;prog.style.transform=`scaleX(${h>0?(scrollY/h).toFixed(4):0})`}
addEventListener('scroll',onScroll,{passive:true});
const ro=new ResizeObserver(()=>{layout();kick();drawChart()});ro.observe($('meter'));

/* ================= «цена ожидания» ================= */
function buildCmp(){
  const d=T[lang],rows=[[d.cmA,120],[d.cmB,84],[d.cmC,60]],max=fv(0,300000,.1,120);
  $('cmpRows').innerHTML=rows.map(([l,n])=>{const tot=fv(0,300000,.1,n),inv=300000*n;
    return `<div><div class="row-h"><span>${l}</span><b>${mln(tot)}</b></div><div class="track"><i class="ti" data-w="${(inv/max*100).toFixed(1)}" style="width:0"></i><i class="tp" data-w="${((tot-inv)/max*100).toFixed(1)}" style="width:0"></i></div></div>`}).join('');
  $('lossV').textContent='−'+mln(max-fv(0,300000,.1,84));
  if(cmpSeen)fillCmp();
}
let cmpSeen=false;
function fillCmp(){cmpSeen=true;requestAnimationFrame(()=>document.querySelectorAll('#cmpRows i').forEach(i=>i.style.width=i.dataset.w+'%'))}

/* ================= калькулятор ================= */
const pairs=[['nS','rS',0,1e10],['nM','rM',0,1e9],['nY','rY',1,50],['nR','rR',0,100]];
const parse=s=>Number(String(s).replace(/\s| /g,'').replace(',','.'));
const fmtIn=(v,id)=>id==='nR'?String(v).replace('.',T[lang].loc==='en-US'?'.':','):Math.round(v).toLocaleString('ru-RU');
function paintRange(r){const p=(r.value-r.min)/(r.max-r.min)*100;r.style.setProperty('--p',clamp(p,0,100)+'%')}
let vals={nS:0,nM:300000,nY:10,nR:10};
pairs.forEach(([n,r,min,max])=>{
  const ni=$(n),ri=$(r);
  ri.addEventListener('input',()=>{vals[n]=+ri.value;ni.value=fmtIn(vals[n],n);paintRange(ri);calc()});
  ni.addEventListener('input',()=>{const v=parse(ni.value);if(Number.isFinite(v)){vals[n]=clamp(v,min,max);ri.value=vals[n];paintRange(ri);calc()}});
  ni.addEventListener('blur',()=>{ni.value=fmtIn(vals[n],n)});
  paintRange(ri);
});
$('cf').addEventListener('submit',e=>e.preventDefault());
let calcRes=null;
function calc(){
  const S=vals.nS,P=vals.nM,Yr=Math.round(vals.nY),A=vals.nR/100,n=Yr*12;
  const tot=fv(S,P,A,n),inv=S+P*n;
  $('oT').textContent=full(tot);$('oI').textContent=full(inv);$('oP').textContent=full(tot-inv);
  calcRes={S,P,A,Yr};drawChart();
}
function nice(v){if(v<=0)return 1;const e=10**Math.floor(Math.log10(v)),f=v/e;return (f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*e}
function drawChart(){
  const s=$('cs');if(!calcRes||!s)return;const W=s.clientWidth,H=s.clientHeight;if(!W)return;
  const {S,P,A,Yr}=calcRes,pad={l:52,r:6,t:10,b:24},iw=W-pad.l-pad.r,ih=H-pad.t-pad.b;
  const data=[];for(let y=1;y<=Yr;y++){const t=fv(S,P,A,y*12),i=S+P*y*12;data.push([y,i,t-i])}
  const top=Math.max(1,...data.map(d=>d[1]+d[2])),stp=nice(top/3),gN=Math.max(1,Math.ceil(top/stp)),mxV=stp*gN;
  const bw=iw/data.length,gap=Math.min(6,bw*.25),k=v=>ih*v/mxV;
  let h='';
  for(let g=0;g<=gN;g++){const v=stp*g,y=pad.t+ih-k(v);h+=`<line class="gr" x1="${pad.l}" x2="${W-pad.r}" y1="${f1(y)}" y2="${f1(y)}"/><text class="ax" x="${pad.l-8}" y="${f1(y+4)}" text-anchor="end">${v===0?'0':mln(v)}</text>`}
  const step=Math.ceil(data.length/(W<520?6:12));
  data.forEach(([y,i,pc],j)=>{const x=pad.l+j*bw+gap/2,w=Math.max(1,bw-gap),hi=k(i),hp=k(pc),b=pad.t+ih;
    h+=`<rect x="${f1(x)}" y="${f1(b-hi)}" width="${f1(w)}" height="${f1(hi)}" rx="${Math.min(3,w/3).toFixed(1)}" fill="var(--em)"/>`;
    if(hp>.5)h+=`<rect x="${f1(x)}" y="${f1(b-hi-hp)}" width="${f1(w)}" height="${f1(hp)}" rx="${Math.min(3,w/3).toFixed(1)}" fill="var(--am)"/>`;
    if((j+1)%step===0||j===0)h+=`<text class="ax" x="${f1(x+w/2)}" y="${H-6}" text-anchor="middle">${y}</text>`});
  s.innerHTML=h;
}
new ResizeObserver(drawChart).observe($('fig'));

/* ================= появление при прокрутке, подсветка карточек ================= */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');if(e.target.querySelector&&e.target.querySelector('#cmpRows'))fillCmp();io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
document.querySelectorAll('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));

layout();applyLang(lang);onScroll();
}
