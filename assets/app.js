// معرض الصور مع دعم لوحة المفاتيح
const items=[...document.querySelectorAll('.g-item img')];let cur=0;
const lb=document.getElementById('lb'),lbImg=document.getElementById('lb-img'),lbCap=document.getElementById('lb-cap');
function showLb(i){cur=(i+items.length)%items.length;lbImg.src=items[cur].src;lbImg.alt=items[cur].alt;lbCap.textContent=items[cur].closest('.g-item').querySelector('figcaption').textContent}
function openLb(i){showLb(i);lb.classList.add('open');document.body.style.overflow='hidden'}
function closeLb(e,force){if(force||e.target===lb){lb.classList.remove('open');document.body.style.overflow=''}}
function stepLb(d,e){e.stopPropagation();showLb(cur+d)}
document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')closeLb(null,true);if(e.key==='ArrowRight')showLb(cur-1);if(e.key==='ArrowLeft')showLb(cur+1)});
const header=document.querySelector('.site-header');
const progress=document.querySelector('.progress-indicator');
function onScroll(){header.classList.toggle('scrolled',scrollY>20);const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';setActiveNav()}
window.addEventListener('scroll',onScroll,{passive:true});
const revealIO=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');revealIO.unobserve(en.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealIO.observe(el));
function showTab(name){const plan=name==='plan';document.getElementById('plan').classList.toggle('hidden',!plan);document.querySelectorAll('.site-part').forEach(s=>s.classList.toggle('hidden',plan));document.querySelectorAll('.tabbtn').forEach(b=>b.classList.toggle('on',b.dataset.tab===name));document.getElementById('nav').classList.remove('open');window.scrollTo({top:document.querySelector('.tabbar').offsetTop-75,behavior:'smooth'})}
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('nav').classList.remove('open')));
document.querySelectorAll('.faq button').forEach(btn=>btn.addEventListener('click',()=>{const item=btn.closest('.faq');const was=item.classList.contains('open');document.querySelectorAll('.faq').forEach(f=>{f.classList.remove('open');f.querySelector('button').setAttribute('aria-expanded','false')});if(!was){item.classList.add('open');btn.setAttribute('aria-expanded','true')}}));
function setActiveNav(){const y=scrollY+150;document.querySelectorAll('.nav a[href^="#"]').forEach(a=>{const target=document.querySelector(a.getAttribute('href'));if(target&&target.offsetTop<=y&&target.offsetTop+target.offsetHeight>y)a.classList.add('active');else a.classList.remove('active')})}
onScroll();

document.querySelectorAll('.gallery-filters button').forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.filter;document.querySelectorAll('.gallery-filters button').forEach(b=>b.classList.toggle('active',b===button));document.querySelectorAll('.g-item').forEach(item=>item.classList.toggle('is-hidden',filter!=='all'&&item.dataset.kind!==filter));}));

function visibleGalleryItems(){return items.filter(img=>!img.closest('.g-item').classList.contains('is-hidden'))}
function showLb(i){const visible=visibleGalleryItems();if(!visible.length)return;cur=(i+visible.length)%visible.length;const img=visible[cur];lbImg.src=img.src;lbImg.alt=img.alt;lbCap.textContent=img.closest('.g-item').querySelector('figcaption').textContent}
function openLb(i){const visible=visibleGalleryItems();const original=items[i];showLb(Math.max(0,visible.indexOf(original)));lb.classList.add('open');document.body.style.overflow='hidden'}
