// ── DARK MODE ──
function toggleDark() {
  document.body.classList.toggle('light');
  localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');
}

// ── ERROR SCREEN ──
function recover() {
  const err = document.getElementById('error-screen');
  const site = document.getElementById('main-site');
  if (!err || !site) return;

  err.style.transition = 'opacity 0.6s';
  err.style.opacity = '0';
  setTimeout(() => {
    err.style.display = 'none';
    site.style.display = 'block';
    localStorage.setItem('recovered', '1');
  }, 600);
}

// ── CHATBOT ──
const respuestas = {
  'hola':       '¡Hola! Bienvenido a VillaTech 👋 ¿En qué te ayudo?',
  'ram':        'Tenemos RAM DDR4 y DDR5 desde RD$3,500.',
  'cpu':        'Vendemos Intel y AMD. El Ryzen 5 7600X está en RD$12,000.',
  'ssd':        'SSD NVMe desde RD$4,200 (500GB) hasta RD$8,500 (1TB).',
  'precio':     'Los precios van desde RD$3,000 hasta RD$95,000 en PCs ensambladas.',
  'pc':         'Nuestro VillaTech Pro (Ryzen 5 + 16GB DDR5) está en RD$55,000.',
  'gaming':     'El VillaTech Phantom: i7-14700K + RTX 4060 por RD$95,000.',
  'ubicacion':  'Estamos en Av. 27 de Febrero #42, Santo Domingo.',
  'horario':    'Abrimos Lun–Vie 9am–7pm, Sábado 10am–5pm.',
  'contacto':   'Llámanos al (809) 555-7890 o escríbenos a info@villatech.do',
  'misterio':   'Prefiero no hablar de eso... fue difícil. Pero volvimos más fuertes 💪',
  'gracias':    '¡Con gusto! Si necesitas algo más, aquí estoy.',
};

function toggleChat() {
  document.getElementById('chat-window').classList.toggle('open');
}

function sendMsg() {
  const input = document.getElementById('chat-input');
  const msgs = document.getElementById('chat-msgs');
  const text = input.value.trim();
  if (!text) return;

  msgs.innerHTML += `<div class="msg user">${text}</div>`;
  input.value = '';

  setTimeout(() => {
    const lower = text.toLowerCase();
    let reply = 'Puedo ayudarte con: RAM, CPU, SSD, precios, ubicación, horario. ¿Qué necesitas?';
    for (const key in respuestas) {
      if (lower.includes(key)) { reply = respuestas[key]; break; }
    }
    msgs.innerHTML += `<div class="msg bot">${reply}</div>`;
    msgs.scrollTop = msgs.scrollHeight;
  }, 500);

  msgs.scrollTop = msgs.scrollHeight;
}

// ── EASTER EGG (Konami code) ──
const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight'];
let konamiIdx = 0;

document.addEventListener('keydown', (e) => {
  if (e.key === KONAMI[konamiIdx]) {
    konamiIdx++;
    if (konamiIdx === KONAMI.length) {
      konamiIdx = 0;
      document.getElementById('easter').classList.add('show');
    }
  } else {
    konamiIdx = 0;
  }
});

function closeEaster() {
  document.getElementById('easter').classList.remove('show');
}

// ── PRODUCTOS (servicios.html) ──
const productos = [
  { icon:'🧠', img:'https://m.media-amazon.com/images/I/518UUvBjZdL._AC_SL1080_.jpg', name:'Intel Core i5-13600K', cat:'cpu', desc:'10 núcleos, 3.5GHz', price:'RD$ 14,500' },
  { icon:'🧠', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0-Qb3ihUtDyD_66Xxip700iazeumLbrNFlQ&s', name:'AMD Ryzen 5 7600X', cat:'cpu', desc:'6 núcleos AM5, DDR5', price:'RD$ 12,000' },
  { icon:'🧠', img:'https://m.media-amazon.com/images/I/41mf+FfowUL._SS400_.jpg', name:'Intel Core i9-13900K', cat:'cpu', desc:'24 núcleos, 5.8GHz boost', price:'RD$ 32,000' },
  { icon:'💾', img:'https://i5.walmartimages.com/seo/CORSAIR-Vengeance-RGB-32GB-2-x-16GB-288-Pin-PC-RAM-DDR5-5200-PC5-41600-Desktop-Memory-Model-CMH32GX5M2B5200C40_84f0df7c-7f09-45de-8d66-ef73f171324a.2cf471e988074be91fbc49305dc2cbfa.jpeg', name:'Corsair 16GB DDR5', cat:'ram', desc:'5200MHz, RGB', price:'RD$ 7,500' },
  { icon:'💾', img:'https://nexcomtienda.com.do/wp-content/uploads/2025/11/memoria-ram-kingston-8gb-ddr4-2666mhz.webp', name:'Kingston 8GB DDR4', cat:'ram', desc:'3200MHz, básica', price:'RD$ 3,500' },
  { icon:'💿', img:'https://m.media-amazon.com/images/I/71XHEQZZW+L.jpg', name:'Samsung 990 Pro 1TB', cat:'ssd', desc:'7,450 MB/s, PCIe 4.0', price:'RD$ 8,500' },
  { icon:'💿', img:'https://i5.walmartimages.com/seo/WD-Blue-500GB-SN570-NVMe-SSD-WDBB9E5000ANC-WRWN_9b9fbad9-66b7-4756-be6b-8193e431c4d9.073ddecc9fe09139b278e36d93ec45fc.jpeg', name:'WD Blue SN570 500GB', cat:'ssd', desc:'3,500 MB/s NVMe', price:'RD$ 4,200' },
  { icon:'🖥️', img:'https://m.media-amazon.com/images/I/51eJ4R9DqNS.jpg', name:'NZXT H510 ATX', cat:'case', desc:'Vidrio templado, 2 fans', price:'RD$ 6,500' },
  { icon:'🖥️', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdr-AikTeDgIe2Ui4J9BITSAgV0AMyN9empg&s', name:'Lian Li Lancool III', cat:'case', desc:'Full tower RGB', price:'RD$ 11,000' },
];

function renderProductos(filtro) {
  const grid = document.getElementById('prod-grid');
  if (!grid) return;

  const lista = filtro === 'all' ? productos : productos.filter(p => p.cat === filtro);
  grid.innerHTML = lista.map((p, i) => `
    <div class="card">
      ${p.img
        ? `<img src="${p.img}" alt="${p.name}" class="prod-img" />`
        : `<div class="icon">${p.icon}</div>`
      }
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="price">${p.price}</div>
    </div>
  `).join('');
}

function filtrar(btn, cat) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  btn.dataset.cat = cat;
  renderProductos(cat);
}

// ── FORMULARIO ──
function enviar() {
  const nombre = document.getElementById('nombre')?.value.trim();
  const email = document.getElementById('email')?.value.trim();
  const msg = document.getElementById('mensaje')?.value.trim();
  const feedback = document.getElementById('form-msg');
  if (!feedback) return;

  if (!nombre || !email || !msg) {
    feedback.style.color = '#ff4444';
    feedback.textContent = '⚠ Completa todos los campos.';
    return;
  }

  feedback.style.color = '#00e676';
  feedback.textContent = '✅ Mensaje enviado. Te contactaremos pronto.';
  setTimeout(() => feedback.textContent = '', 3000);
}

// ── INIT ──
window.addEventListener('DOMContentLoaded', () => {
  // Restaurar tema
  if (localStorage.getItem('theme') === 'light') document.body.classList.add('light');

  // Si ya recuperó, saltar error screen
  const err = document.getElementById('error-screen');
  const site = document.getElementById('main-site');
  if (err && site && localStorage.getItem('recovered') === '1') {
    err.style.display = 'none';
    site.style.display = 'block';
  }

  // Iniciar productos si existe el grid
  renderProductos('all');
});