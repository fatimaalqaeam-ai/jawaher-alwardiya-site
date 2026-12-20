// عرض الصور المكبّرة
const items = [...document.querySelectorAll('.g-item img')];
let cur = 0;
const lb = document.getElementById('lb');
const lbImg = document.getElementById('lb-img');
const lbCap = document.getElementById('lb-cap');

function showLb(i) {
  cur = (i + items.length) % items.length;
  lbImg.src = items[cur].src;
  lbImg.alt = items[cur].alt;
  lbCap.textContent = items[cur].closest('.g-item').querySelector('figcaption').textContent;
}
function openLb(i) { showLb(i); lb.classList.add('open'); }
function closeLb(e, force) {
  if (force || e.target === lb) lb.classList.remove('open');
}
function stepLb(d, e) { e.stopPropagation(); showLb(cur + d); }

document.addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') lb.classList.remove('open');
  if (e.key === 'ArrowRight') showLb(cur - 1);
  if (e.key === 'ArrowLeft') showLb(cur + 1);
});

// ظل الهيدر عند التمرير
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
});

// إظهار الأقسام عند الوصول لها
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// تبويب الموقع / خطة النشر
function showTab(name) {
  const isPlan = name === 'plan';
  document.getElementById('plan').classList.toggle('hidden', !isPlan);
  document.querySelectorAll('.site-part').forEach(s => s.classList.toggle('hidden', isPlan));
  document.querySelectorAll('.tabbtn').forEach(b => b.classList.toggle('on', b.dataset.tab === name));
  document.getElementById('nav').classList.remove('open');
  window.scrollTo({ top: document.querySelector('.tabbar').offsetTop - 80, behavior: 'smooth' });
}

// إغلاق قائمة الموبايل عند اختيار رابط
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => {
  document.getElementById('nav').classList.remove('open');
}));
