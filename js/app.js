
// 1) Dinamik faktlar (xohlaganingizcha tahrir qiling)
const facts = [
  { icon: "🌊", title: "Kislorodning katta qismi okeandan", desc: "Yer kislorodining katta qismi (taxminan 50–70%) okeanlarda yashovchi fitoplanktonlar tomonidan ishlab chiqariladi.", note: "Okeanlar – yer nafasining muhim manbai." },
  { icon: "🌳", title: "Bitta daraxtning hissasi", desc: "1 daraxt yiliga taxminan 22 kg CO₂ ni yutadi va atrofga kislorod chiqaradi.", note: "Daraxt ekish – katta ta'sir ko‘rsatadi." },
  { icon: "🥤", title: "Plastik shishaning umrini o‘ylab ko‘ring", desc: "Bir martalik PET shisha parchalanishi uchun yuzlab yillar kerak bo‘lishi mumkin (taxminan 450 yil).", note: "Qayta ishlash va qayta foydalanish muhim." },
  { icon: "💡", title: "LED energiya tejaydi", desc: "LED lampalar an’anaviy lampalarga nisbatan ~80% kamroq energiya iste'mol qiladi.", note: "Oddiy amaliy o‘zgarishlar ham katta tejash beradi." },
  { icon: "♻️", title: "Alyuminiy qayta ishlash", desc: "Alyuminiy bankani qayta ishlash yangi bankani ishlab chiqarishga qaraganda ~95% energiya tejaydi.", note: "Qayta ishlash muhim ekologik ta'sir ko‘rsatadi." },
  { icon: "🛍️", title: "Mato sumka vs plastik paket", desc: "Mato sumka ishlatish orqali yiliga yuzlab plastik paketlarni tejash mumkin.", note: "Oddiy odat — katta farq." },
  { icon: "📄", title: "Qog'ozni qayta ishlash", desc: "1 tonna qog‘ozni qayta ishlash ko‘plab daraxtlarni asrab qolishga yordam beradi.", note: "Qayta ishlash har doim foydali." },
  { icon: "🚲", title: "Velosipedning izlari kichik", desc: "Qisqa masofalarda velosipeddan foydalanish CO₂ chiqindisini sezilarli kamaytiradi.", note: "Shahar ichida ekologik transportni tanlang." }
];

// 2) Kartalarni render qilamiz
const track = document.getElementById('ecoTrack');
function renderCards(){
  track.innerHTML = facts.map(f => `
    <article class="eco-card" role="article" aria-label="${f.title}">
      <div class="eco-tag">${f.icon}<span>Eko fakt</span></div>
      <h4 class="eco-title-card">${f.title}</h4>
      <p class="eco-desc">${f.desc}</p>
      ${f.note ? `<div class="eco-meta">${f.note}</div>` : ''}
    </article>
  `).join('');
}
renderCards();

// 3) Scroll tugmalari funksionalligi
const prevBtn = document.getElementById('ecoPrev');
const nextBtn = document.getElementById('ecoNext');

function cardWidth(){
  const card = track.querySelector('.eco-card');
  if(!card) return 300;
  const style = getComputedStyle(card);
  const gap = 16; // CSS dagi gap
  return Math.round(card.getBoundingClientRect().width + gap);
}

prevBtn.addEventListener('click', ()=> track.scrollBy({ left: -cardWidth(), behavior: 'smooth' }));
nextBtn.addEventListener('click', ()=> track.scrollBy({ left:  cardWidth(), behavior: 'smooth' }));

// 4) Mousewheel bilan chap/oyga cross-scroll (yaxshi UX)
track.addEventListener('wheel', (e)=>{
  if (e.deltaY === 0) return;
  e.preventDefault();
  track.scrollBy({ left: e.deltaY, behavior: 'auto' });
}, { passive:false });

// 5) Avtomatik slayder (hoverda to'xtaydi)
let auto = setInterval(()=> nextBtn.click(), 6000);
track.addEventListener('mouseenter', ()=> clearInterval(auto));
track.addEventListener('mouseleave', ()=> auto = setInterval(()=> nextBtn.click(), 6000));

// 6) Klaviatura bilan navigatsiya (o'ng/chap)
track.addEventListener('keydown', (e)=>{
  if(e.key === 'ArrowRight') nextBtn.click();
  if(e.key === 'ArrowLeft') prevBtn.click();
});

// 7) Sidebardagi 100 × 22 ni dinamik qilish (misol)
const counterNumber = document.getElementById('counterNumber');
// Agar xohlasangiz, bu qiymatni facts.length yoki boshqa statistikadan olishingiz mumkin:
counterNumber.textContent = facts.length; // misol: faktlar soni bilan almashtiriladi

// Agar siz 100 × 22 ni boshqa manbadan olmoqchi bo'lsangiz, shu yerga fetch qo'shing.
  // --- Slayder funksiyasi ---
const slides = document.querySelector('.slides');
const images = document.querySelectorAll('.slides img');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

let index = 0;
function showSlide(i) {
index = (i + images.length) % images.length;
slides.style.transform = `translateX(${-index * 100}%)`;
}

next.addEventListener('click', () => showSlide(index + 1));
prev.addEventListener('click', () => showSlide(index - 1));
