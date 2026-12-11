// Members' own words from the club's results group, shared with their consent.
// Lightly trimmed and spell-checked; names left out on purpose.
const QUOTES = [
  { t: ['ekran'], feature: true, who: 'Ikki qizning onasi', ctx: '2 oydan beri klubda',
    q: 'Farzandlarim ilgari televizor yoki telefon talashib janjallashsa, hozir qog‘oz-qalam, o‘quv qurollarini talashyapti 😁 Erta tongdan «Aya, bugun nima dars qilamiz, nima yasaymiz?» deb so‘rashadi. 2 ga to‘lmagan qizim ham kitoblarni ko‘tarib keladi.' },
  { t: ['ona'], who: 'Klub a’zosi', ctx: 'Fevral oyi',
    q: 'Qo‘shilishda ikkilangandim. 3 kun ichida bolajonlarimga qo‘shilib o‘zim ham «ertaga qanaqa vazifa ekan» deb qiziqib turibman. Qizlarimning o‘ziga ishonchi oshdi. Klubga to‘langan pul o‘zini 100 barobar oqladi.' },
  { t: ['his'], who: 'Amaliy psixolog, ona', ctx: '2 yildan beri birga',
    q: 'Qizimning nutqi ravon, so‘z boyligi ko‘p! «Dars qilamiz, aya» deb kelaveradi. Krizisli paytlarni ham maslahatlaringiz bilan nisbatan oson o‘tib ketamiz. Jamoadagi onalarni ko‘rib aybdorlik hissi ham yo‘qoldi.' },
  { t: ['tartib'], who: 'O‘g‘il onasi', ctx: 'Yanvar oyi',
    q: 'Uyimizga jiyanlarim kelgandi, o‘g‘lim bilan birga mashg‘ulot qildirdim. To‘polon o‘ynashni yaxshi ko‘radigan jiyanim 1 soat o‘tirib o‘ynadi va «Ertaga yana nima qilamiz?» deb uxlab qoldi.' },
  { t: ['ekran', 'ona'], who: 'Birinchi farzand onasi', ctx: 'Aprel oyi',
    q: 'Doimiy ekranlar, farzandim bilan faol shug‘ullanolmasligim uni ko‘p ranjitgan ekan. Klubdan so‘ng bir-birimizga ijobiy munosabat bilan bog‘landik, ekranlardan uzoqlashdik, kun tartibimiz shakllandi. Bu men uchun mehrli onalik sari qadam bo‘ldi.' },
  { t: ['tartib'], who: 'Ikki farzand onasi', ctx: 'Aprel oyi',
    q: 'Oldin ham shug‘ullanardim, lekin tizimli va davomiy emas edi. Endi qo‘limda aniq yo‘l xaritasi bor, boradigan yo‘lim belgilangandek. Darslar sodda, ilmiy asoslangan tilda berilgani juda yoqdi.' },
  { t: ['his'], feature: true, who: '1 yosh 8 oylik o‘g‘il onasi', ctx: 'Hissiyotlar oyi',
    q: 'Bolam tantrumlar avjida edi: aytgani bo‘lmasa o‘zini yerga urib yig‘lardi. Birinchi haftadan har kuni hissiyotlar haqida gaplashdik, «qo‘rqdim» degan so‘zni o‘rgandi. Tantrumlar ancha kamaydi, eng asosiysi — boshini urmayapti 🥹' },
  { t: ['his'], who: 'Ikki qizning onasi', ctx: '3 va 1 yoshli qizlar',
    q: 'Opa-singillar orasidagi mehr-muhabbat oshdi. Kattasida kuta olish, sabrlilik paydo bo‘ldi. Eng asosiysi — oddiy uy-ro‘zg‘or buyumlaridan ham ajoyib mashg‘ulotlar tuzilgan.' },
  { t: ['ona'], who: 'Klub a’zosi', ctx: 'Iyul oyi',
    q: 'Bola bilan shug‘ullanish uchun qimmat narsalar yoki umrida eshitmagan asbob-anjomlar shart deb o‘ylardim. Fikrim o‘zgardi: uydagi oddiy narsalar bilan ham bolani qiziqtirib, birga maroqli vaqt o‘tkazsa bo‘lar ekan.' },
  { t: ['tartib', 'his'], who: 'Ishlaydigan ona', ctx: 'Avgust oyi',
    q: 'O‘zim davlat ishida ishlayman, bolam bilan tartibli shug‘ullana olmasdim. Klubda shu maromiylikni yo‘lga qo‘ydik. O‘g‘limning o‘ziga ishonchi ortdi, hislarini aniq tushuntira olyapti. Adminlar har bir topshirig‘imizga e’tibor berib, motivatsiya berib turishdi.' },
  { t: ['his'], who: '3 yoshli o‘g‘il onasi', ctx: 'Sentyabr oyi',
    q: 'Nimadir yasasa, chizsa, ish qilib turgan joyimdan chaqirib, ko‘zlari yonib «Oyi, qarang!» deb ko‘rsatyapti. Tanbeh bersam baqirib yig‘lardi, endi «Oyi, kechiring» deyapti. Balki boshqalarga oddiy ko‘rinar, lekin men uchun bu juda katta o‘zgarish.' },
  { t: ['ona'], feature: true, who: 'Ikki farzand onasi', ctx: 'Kitob o‘qish chellenji',
    q: 'Uyqu oldidan bitta kitob o‘qib berib, o‘zimcha kitobxonmiz deb yurgan ekanman. Chellenjdagi onalarni ko‘rib, farzandlarim imkoniyatini kam baholaganimni angladim. Shu oyning o‘zida bir talay yangi kitob va ensiklopediya oldik.' },
  { t: ['his'], who: 'Klub a’zosi', ctx: '«Hissiy bog‘lanish» darsidan keyin',
    q: 'Farzandim etagimga yopishib yig‘lasa, uyqusi kelgan yoki shunchaki injiqlik deb o‘ylardim. Endi tushunyapman — u «men bilan birga vaqt o‘tkaz» degani ekan. Ishlarimni to‘xtatib yarim soat birga o‘ynadik, kayfiyati ko‘tarilib ketdi.' },
  { t: ['tartib'], who: 'Birinchi marta qatnashgan ona', ctx: 'Oktyabr oyi',
    q: 'O‘zim shug‘ullanaman deb yurardim, keyin tushunib yetdim: tartib, reja, intizom, davomiylik, ijodkorlik zarur ekan. Shularning hammasini Kashfiyotchim klubida topdim. Farzandimni xuddi eng zo‘r onlayn bog‘chaga bergandek bo‘ldim 😊' },
  { t: ['ona'], who: 'Ikki qizning onasi', ctx: 'Onalarga maslahati',
    q: '«Printerim yo‘q, vazifalarni bajara olmayman» deb xavotir olmang — onajonlar klubda yo‘qdan bor qilisharkan. Farzandingiz bilan hissiy bog‘lanishingiz ortadi, kunlaringizga tartib kiradi. Eng zo‘ri — o‘zingizga ham qaraysiz 🤗' },
  { t: ['tartib'], who: 'Talaba ona', ctx: 'Dekabr oyi',
    q: 'Har kuni bog‘chadan kelib «Mommy, bugun qanday activity qilamiz?» deyapti. 24 soatimdan arzimagan 1 soatgina vaqtim unga sevimli bo‘lishim uchun yetarkan. Kun davomida «the best mommysiz» deb yuribdi.' },
  { t: ['tartib'], who: '4 yoshli o‘g‘il onasi', ctx: 'Dekabr oyi',
    q: 'O‘g‘limga tish yuvishga muhabbat qo‘ya olmayotgandim. Endi kuniga 2 mahal yuvyapmiz, o‘zi qiziqib jadvalga belgilab boradi. Gadjetlardan detoks ham ancha foyda berdi.' },
  { t: ['ekran'], who: 'Klub a’zosi', ctx: 'Aprel oyi',
    q: 'Men uchun eng quvonarlisi — shu kurslarga yozilganimdan beri bolalarim telefon o‘ynashmayapti. Aynan shu niyatda yozilgandim, Allohning izni bilan amalga oshyapti.' },
  { t: ['ona', 'tartib'], who: 'Yillik obunachi', ctx: 'Klubda bir yil',
    q: 'Yillik obuna bo‘lish qulay ekan. Har safar «bolam bilan nima qilsam» deb o‘ylab o‘tirmaysiz — tayyor mavzular va topshiriqlar bo‘ladi. Farzand bilan birga onajonlar ham rivojlanadi: o‘zimga vaqt ajratish, sog‘lig‘im, kitob o‘qish odatga aylandi.' },
  { t: ['ona'], who: 'Klub a’zosi', ctx: 'Onalar chellenji',
    q: 'Onalar chellenjida qatnashib o‘zimni qayta seva boshladim. Bir oyda 2 ta kitob tugatish imkonsizdek tuyulardi, aslida harakat qilsak bo‘lar ekan. Bu bir oy judayam barakali va chiroyli o‘tdi.' },
];

const AVATARS = [
  ['🌷', '#FDE9DC'], ['🌙', '#E3EEFC'], ['⭐', '#FDF1D1'], ['🌿', '#DDF1E6'], ['🪐', '#EDE7FB'],
];

const PAGE = 9;
let filter = 'all';
let shown = PAGE;

const list = document.getElementById('quotes');
const more = document.getElementById('more');

function esc(s) {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function render(fromIndex = 0) {
  const items = QUOTES.filter((x) => filter === 'all' || x.t.includes(filter));
  if (fromIndex === 0) list.innerHTML = '';
  const slice = items.slice(fromIndex, shown);
  const html = slice.map((x, i) => {
    const [emoji, bg] = AVATARS[(fromIndex + i) % AVATARS.length];
    return `<figure class="quote${x.feature ? ' quote--feature' : ''}" style="animation-delay:${Math.min(i, 8) * 40}ms">
      <span class="quote__mark" aria-hidden="true">“</span>
      <blockquote>${esc(x.q)}</blockquote>
      <footer><span class="avatar" style="background:${bg}" aria-hidden="true">${emoji}</span>
        <span><span class="quote__who">${esc(x.who)}</span><br><span class="quote__ctx">${esc(x.ctx)}</span></span></footer>
    </figure>`;
  }).join('');
  list.insertAdjacentHTML('beforeend', html);
  more.parentElement.hidden = shown >= items.length;
}

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach((c) => { c.classList.remove('is-on'); c.setAttribute('aria-selected', 'false'); });
    chip.classList.add('is-on');
    chip.setAttribute('aria-selected', 'true');
    filter = chip.dataset.f;
    shown = PAGE;
    render();
  });
});

more.addEventListener('click', () => {
  const from = shown;
  shown += PAGE;
  render(from);
});

render();

// Reveal on scroll, staggered within each group of siblings.
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    io.unobserve(e.target);
  });
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

document.querySelectorAll('.reveal').forEach((el) => {
  const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
  el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 6) * 60}ms`);
  io.observe(el);
});

// Nav border + floating join button once the hero's own button is off screen.
const nav = document.getElementById('nav');
const dock = document.getElementById('dock');
const heroCta = document.querySelector('.hero__cta');
const finalCta = document.querySelector('.final__card');
let heroVisible = true;
let finalVisible = false;

const sync = () => dock.classList.toggle('is-on', !heroVisible && !finalVisible);
new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; sync(); }).observe(heroCta);
new IntersectionObserver(([e]) => { finalVisible = e.isIntersecting; sync(); }).observe(finalCta);

addEventListener('scroll', () => nav.classList.toggle('is-scrolled', scrollY > 8), { passive: true });

// Respect reduced motion for the looping clip.
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const v = document.querySelector('.how__video video');
  v.removeAttribute('autoplay');
  v.pause();
  v.controls = true;
}
