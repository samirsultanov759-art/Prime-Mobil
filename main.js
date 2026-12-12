const KEY = 'prime_mobil_v1';
const fmt = (n) => `${Math.round(n).toLocaleString('uz-UZ')} so‘m`;
const $ = (id) => document.getElementById(id);

const RAW = [
  ['p1', 'Titan Pro 16 Max', 'Flagman', 16400000, 4685, 96, 94, '6.9" LTPO OLED 120Hz', 'A18 Pro 3nm', '48MP Uchlik Pro', '45W', './images/phone_titan_pro_1796954528223.jpg', [['#8B9999', 'Titan'], ['#0D565C', 'Akva'], ['#1B2426', 'Qora']]],
  ['p2', 'Galaxy Ultra S25', 'Kamera', 15200000, 5000, 94, 98, '6.8" Dynamic AMOLED', 'Snapdragon 8 Elite', '200MP Periskop + Stylus', '45W', './images/phone_ultra_stylus_1796954528666.jpg', [['#062529', 'Zumrad'], ['#4F5D60', 'Grafit'], ['#89FFF8', 'Muz']]],
  ['p3', 'Fold Studio Z6', 'Bukiladigan', 19800000, 4400, 92, 89, '7.6" Bukiluvchi AMOLED', 'Snapdragon 8 Gen 3', '50MP OIS + Ultra Keng', '45W', './images/phone_fold_studio_1796954528098.jpg', [['#1C2526', 'Obsidian'], ['#15F4E6', 'Neon'], ['#EFFFFE', 'Oq']]],
  ['p4', 'Terra Optic 15 Pro', 'Kamera', 13900000, 5300, 91, 99, '6.73" 2K AMOLED', 'Dimensity 9400', '50MP 1-dyuymli Sensor', '90W', './images/phone_camera_leica_1796954528232.jpg', [['#232B2B', 'Keramika'], ['#0D565C', 'Yashil'], ['#B2BEB5', 'Kumush']]],
  ['p5', 'Aero Glyph (3)', 'Minimalist', 8900000, 5100, 86, 84, '6.7" Flat OLED 120Hz', 'Snapdragon 8s Gen 3', '50MP Dual Studio', '65W', './images/phone_minimal_glass_1796954528711.jpg', [['#2F3638', 'Tutun'], ['#15F4E6', 'Akva'], ['#EFFFFE', 'Oq']]],
  ['p6', 'Prime Dual Edition', 'Flagman', 14600000, 4900, 95, 92, '6.6" Ceramic OLED', 'A18 Bionic', '48MP + Ikki SIM eSIM', '40W', './images/phone_hero_showcase_1796954528161.jpg', [['#062529', 'Koinot'], ['#707B7C', 'Kulrang'], ['#EFFFFE', 'Muz']]],
  ['p7', 'Vision Pixel 9 Ultra', 'Kamera', 12400000, 5060, 89, 96, '6.8" Super Actua OLED', 'Tensor G4 AI', '50MP + 48MP Telefoto', '37W', './images/phone_camera_leica_1796954528232.jpg', [['#1C2526', 'Obsidian'], ['#89FFF8', 'Muz'], ['#4F5D60', 'Titan']]],
  ['p8', 'Apex Fold Air', 'Bukiladigan', 17500000, 4800, 93, 90, '7.8" LTPO Fold Display', 'Snapdragon 8 Elite', '50MP Hasselblad Triple', '67W', './images/phone_fold_studio_1796954528098.jpg', [['#0D565C', 'Akva'], ['#1B2426', 'Qora'], ['#EFFFFE', 'Oq']]],
  ['p9', 'Lumen Pure 16', 'Minimalist', 11200000, 4550, 90, 88, '6.3" Compact OLED 120Hz', 'A18 Chip', '48MP Fusion + Ultra', '35W', './images/phone_titan_pro_1796954528223.jpg', [['#8B9999', 'Titan'], ['#15F4E6', 'Akva'], ['#EFFFFE', 'Muz']]],
  ['a1', 'Prime MagCharge Duo 65W', 'Aksessuar', 680000, 0, 0, 0, '', '', '', '', './images/phone_minimal_glass_1796954528711.jpg', [['#1B2426', 'Qora']], 1],
  ['a2', 'AeroShell MagSafe G‘ilof', 'Aksessuar', 420000, 0, 0, 0, '', '', '', '', './images/phone_titan_pro_1796954528223.jpg', [['#8B9999', 'Titan']], 1],
  ['a3', 'Prime Pods Studio Pro', 'Aksessuar', 1850000, 0, 0, 0, '', '', '', '', './images/phone_hero_showcase_1796954528161.jpg', [['#0D565C', 'Akva']], 1],
  ['a4', 'Safir Ekran va Linza To‘plami', 'Aksessuar', 290000, 0, 0, 0, '', '', '', '', './images/phone_camera_leica_1796954528232.jpg', [['#EFFFFE', 'Shaffof']], 1]
];
const ALL = RAW.map(([id, title, cat, base, bat, cpuScore, camScore, screen, cpu, cam, charge, img, colors, acc]) => ({ id, title, cat, base, bat, cpuScore, camScore, screen, cpu, cam, charge, img, colors, acc }));
const PHONES = ALL.filter((x) => !x.acc);
const HERO_SLIDES = [
  ['p1', 'Flagman Seriyasi · A18 Pro', 'Titan Pro 16 Max', './images/phone_hero_showcase_1796954528161.jpg'],
  ['p3', 'Bukiladigan Ekran · 7.6" AMOLED', 'Fold Studio Z6', './images/phone_fold_studio_1796954528098.jpg'],
  ['p4', '1-Dyuymli Optika · 90W Quvvat', 'Terra Optic 15 Pro', './images/phone_camera_leica_1796954528232.jpg']
];
const CAPS = [['256GB', 0], ['512GB', 1400000], ['1TB', 2900000]];
const priceOf = (p, cap) => p.acc ? p.base : p.base + (CAPS.find((c) => c[0] === cap)?.[1] || 0);

let state = (() => {
  try {
    const r = localStorage.getItem(KEY);
    return r ? { cart: [], promo: false, del: 'Kuryer', orders: { 'PM-1024': 'Kuryer yo‘lda (25 daq)' }, ...JSON.parse(r) } : { cart: [], promo: false, del: 'Kuryer', orders: { 'PM-1024': 'Kuryer yo‘lda (25 daq)' } };
  } catch { return { cart: [], promo: false, del: 'Kuryer', orders: { 'PM-1024': 'Kuryer yo‘lda (25 daq)' } }; }
})();

let ui = {
  cat: 'Barchasi', sort: 'default', q: '', maxP: 23000000, slide: 0, cmpA: 'p1', cmpB: 'p2', tier: 'all',
  cap: Object.fromEntries(PHONES.map((p) => [p.id, '256GB'])),
  color: Object.fromEntries(PHONES.map((p) => [p.id, p.colors[0][1]]))
};
let toastTimer;

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };
const notify = (m) => { const el = $('toastMsg'); el.textContent = m; el.classList.remove('hidden'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.add('hidden'), 3200); };

const finishLoader = () => {
  const l = $('loader');
  if (!l || l.classList.contains('is-done')) return;
  l.classList.add('is-done');
  document.body.style.overflow = '';
  setTimeout(() => l.classList.add('hidden'), 650);
};

const runLoader = () => {
  const msgs = ['Qurilmalar vitrinasi yuklanmoqda...', 'Rasmiy UzIMEI katalogi sinxronizatsiyasi...', 'Rang va xotira konfiguratori tayyor...', 'Tezkor savat va kuryer tizimi yoqilmoqda...', 'PRIME MOBIL xizmatga tayyor!'];
  const start = performance.now(), dur = 5000;
  const frame = (now) => {
    const l = $('loader');
    if (!l || l.classList.contains('is-done')) return;
    const ratio = Math.min(1, (now - start) / dur), pct = Math.round(ratio * 100);
    if ($('loaderBar')) $('loaderBar').style.width = `${pct}%`;
    if ($('loaderPct')) $('loaderPct').textContent = `${pct}%`;
    if ($('loaderSec')) $('loaderSec').textContent = `${Math.max(0, (dur - (now - start)) / 1000).toFixed(1)}s`;
    if ($('loaderStage')) $('loaderStage').textContent = msgs[Math.min(4, Math.floor(ratio * 4.9))];
    if (ratio < 1) requestAnimationFrame(frame); else finishLoader();
  };
  requestAnimationFrame(frame);
};

const renderHero = () => {
  const [pid, sub, name, img] = HERO_SLIDES[ui.slide], p = PHONES.find((x) => x.id === pid);
  $('heroImg').src = img; $('heroSub').textContent = sub; $('heroName').textContent = name; $('heroPrice').textContent = fmt(p.base);
  $('heroQuickBtn').dataset.heroPid = pid;
  $('heroTabs').querySelectorAll('.hm-tab').forEach((b) => b.classList.toggle('active', Number(b.dataset.slide) === ui.slide));
};

const renderCatalog = () => {
  $('catTabs').innerHTML = ['Barchasi', ...new Set(PHONES.map((p) => p.cat))].map((c) => `<button type="button" class="tab-btn ${ui.cat === c ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('');
  $('priceCapText').textContent = ui.maxP >= 23000000 ? 'Barcha narxlar' : `${(ui.maxP / 1e6).toFixed(1)} mln gacha`;
  let list = PHONES.filter((p) => (ui.cat === 'Barchasi' || p.cat === ui.cat) && priceOf(p, ui.cap[p.id]) <= ui.maxP && (!ui.q || `${p.title} ${p.cat} ${p.cpu} ${p.cam}`.toLowerCase().includes(ui.q)));
  if (ui.sort === 'price-asc') list.sort((a, b) => a.base - b.base);
  if (ui.sort === 'price-desc') list.sort((a, b) => b.base - a.base);
  if (ui.sort === 'battery') list.sort((a, b) => b.bat - a.bat);

  $('phoneGrid').innerHTML = list.length ? list.map((p) => {
    const cap = ui.cap[p.id], col = ui.color[p.id], key = `${p.id}:${cap}:${col}`, ic = state.cart.find((c) => c.key === key);
    const ctl = ic ? `<div class="qty-ctrl"><button type="button" class="qty-btn" data-qty="${key}:-1">-</button><span class="font-mono">${ic.qty}</span><button type="button" class="qty-btn" data-qty="${key}:1">+</button></div>` : `<button type="button" class="btn-aqua small-btn" data-add="${key}">+ Savatga</button>`;
    const sw = p.colors.map(([hex, nm]) => `<button type="button" class="swatch-dot ${col === nm ? 'active' : ''}" style="background:${hex}" title="${nm}" data-col="${p.id}:${nm}"></button>`).join('');
    const cps = CAPS.map(([c]) => `<button type="button" class="cap-btn ${cap === c ? 'active' : ''}" data-cap="${p.id}:${c}">${c}</button>`).join('');
    return `<article class="phone-card"><div class="phone-photo"><img src="${p.img}" alt="${p.title}" loading="lazy" referrerpolicy="no-referrer" /></div><div class="phone-body"><div class="phone-meta"><span>${p.cat} · ${col}</span><span class="font-mono">${p.bat} mAh</span></div><h3 class="phone-title">${p.title}</h3><p class="phone-specs">${p.screen} · ${p.cam}</p><div class="variant-row"><div class="swatch-row">${sw}</div><div class="cap-row">${cps}</div></div><div class="phone-foot"><span class="phone-price font-mono">${fmt(priceOf(p, cap))}</span><div class="card-btns"><button type="button" class="btn-outline small-btn" data-view="${p.id}">Batafsil</button>${ctl}</div></div></div></article>`;
  }).join('') : '<div class="cart-empty">Tanlangan mezon bo‘yicha smartfon topilmadi.</div>';
};

const renderCompare = () => {
  const opts = (s) => PHONES.map((p) => `<option value="${p.id}" ${p.id === s ? 'selected' : ''}>${p.title}</option>`).join('');
  $('cmpA').innerHTML = opts(ui.cmpA); $('cmpB').innerHTML = opts(ui.cmpB);
  const a = PHONES.find((p) => p.id === ui.cmpA), b = PHONES.find((p) => p.id === ui.cmpB);
  const meter = (lbl, v1, v2, max) => `<div><div class="meter-lbl"><span>${lbl}</span><span class="font-mono">${v1} / ${v2}</span></div><div class="meter-bars"><div class="m-track"><div class="m-a" style="width:${Math.round((v1 / max) * 100)}%"></div></div><div class="m-track"><div class="m-b" style="width:${Math.round((v2 / max) * 100)}%"></div></div></div></div>`;
  const mini = (p) => `<div class="cmp-mini"><img src="${p.img}" alt="${p.title}" referrerpolicy="no-referrer" /><strong>${p.title}</strong><span class="font-mono" style="font-size:12px;color:#89FFF8">${fmt(p.base)}</span><button type="button" class="btn-aqua small-btn" data-add="${p.id}:256GB:${p.colors[0][1]}">+ Savatga</button></div>`;
  $('cmpBox').innerHTML = `<div class="cmp-cards">${mini(a)}${mini(b)}</div><div class="meter-list">${meter('Protsessor unumdorligi (%)', a.cpuScore, b.cpuScore, 100)}${meter('Kamera imkoniyati (%)', a.camScore, b.camScore, 100)}${meter('Batareya sig‘imi (mAh)', a.bat, b.bat, 5600)}${meter('Quvvatlash tezligi (W)', parseInt(a.charge), parseInt(b.charge), 100)}</div>`;
};

const renderMatrix = () => {
  $('tierTabs').querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tier === ui.tier));
  const rows = PHONES.filter((p) => ui.tier === 'all' || p.cat === ui.tier);
  $('specTableBody').innerHTML = rows.map((p) => `<tr><td><strong>${p.title}</strong></td><td>${p.screen}</td><td>${p.cpu}</td><td>${p.cam}</td><td class="font-mono">${p.bat} mAh · ${p.charge}</td><td class="font-mono">${fmt(p.base)}</td><td><button type="button" class="btn-aqua small-btn" data-add="${p.id}:256GB:${p.colors[0][1]}">+ Savatga</button></td></tr>`).join('');
};

const renderCalc = () => {
  if (!$('calcModel').options.length) $('calcModel').innerHTML = PHONES.map((p) => `<option value="${p.id}">${p.title} (${fmt(p.base)})</option>`).join('');
  const p = PHONES.find((x) => x.id === ($('calcModel').value || 'p1')), m = Number($('monthSelect').value || 12), tr = Number($('tradeSelect').value || 0);
  const final = Math.max(1200000, Math.round((p.base - tr) * (m === 24 ? 1.12 : 1)));
  $('monthOut').textContent = fmt(final / m); $('totalOut').textContent = fmt(final);
};

const renderCart = () => {
  $('cartBadge').textContent = String(state.cart.reduce((s, x) => s + x.qty, 0));
  $('deliveryTabs').querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.del === state.del));
  const sub = state.cart.reduce((s, x) => { const [pid, cap] = x.key.split(':'), p = ALL.find((d) => d.id === pid); return s + (p ? priceOf(p, cap) * x.qty : 0); }, 0);
  const disc = state.promo ? Math.round(sub * 0.1) : 0;
  $('subTotal').textContent = fmt(sub); $('discTotal').textContent = disc ? `-${fmt(disc)}` : '0 so‘m'; $('grandTotal').textContent = fmt(sub - disc);
  $('cartItems').innerHTML = state.cart.length ? state.cart.map((c) => {
    const [pid, cap, col] = c.key.split(':'), p = ALL.find((x) => x.id === pid);
    return p ? `<div class="cart-item"><div><div><strong>${p.title}</strong></div><div class="font-mono" style="font-size:12px;color:#89FFF8">${cap} · ${col} · ${fmt(priceOf(p, cap) * c.qty)}</div></div><div class="qty-ctrl"><button type="button" class="qty-btn" data-qty="${c.key}:-1">-</button><span class="font-mono">${c.qty}</span><button type="button" class="qty-btn" data-qty="${c.key}:1">+</button></div></div>` : '';
  }).join('') : '<div class="cart-empty">Savat hozircha bo‘sh. Katalogdan smartfon tanlang.</div>';
};

const changeQty = (key, d) => {
  const it = state.cart.find((c) => c.key === key);
  if (it) it.qty += d; else if (d > 0) state.cart.push({ key, qty: 1 });
  state.cart = state.cart.filter((c) => c.qty > 0);
  save(); renderCatalog(); renderCart();
};
const toggleOverlay = (id, open) => { $(id).classList.toggle('hidden', !open); $(id).setAttribute('aria-hidden', String(!open)); };

const openDetail = (pid) => {
  const p = PHONES.find((x) => x.id === pid), cap = ui.cap[pid], col = ui.color[pid];
  $('detailBody').innerHTML = `<div class="detail-grid"><img src="${p.img}" alt="${p.title}" class="detail-img" referrerpolicy="no-referrer" /><div><span class="hero-kicker">${p.cat} · ${col}</span><h3 class="font-display sec-title">${p.title}</h3><ul class="detail-specs"><li>Displey: ${p.screen}</li><li>Protsessor: ${p.cpu}</li><li>Kamera: ${p.cam}</li><li>Batareya: ${p.bat} mAh (${p.charge})</li><li>Xotira: ${cap}</li></ul><div class="phone-foot"><span class="phone-price font-mono">${fmt(priceOf(p, cap))}</span><button type="button" class="btn-aqua small-btn" data-add="${p.id}:${cap}:${col}">+ Savatga</button></div></div></div>`;
  toggleOverlay('detailModal', true);
};

document.addEventListener('click', (e) => {
  const sb = e.target.closest('[data-slide]'), cb = e.target.closest('[data-cat]'), cp = e.target.closest('[data-cap]'), cl = e.target.closest('[data-col]');
  const ab = e.target.closest('[data-add]'), qb = e.target.closest('[data-qty]'), vb = e.target.closest('[data-view]'), db = e.target.closest('[data-del]');
  const tb = e.target.closest('[data-tier]'), fq = e.target.closest('[data-faq]');
  if (sb) { ui.slide = Number(sb.dataset.slide); renderHero(); }
  if (cb) { ui.cat = cb.dataset.cat; renderCatalog(); }
  if (cp) { const [id, c] = cp.dataset.cap.split(':'); ui.cap[id] = c; renderCatalog(); }
  if (cl) { const [id, c] = cl.dataset.col.split(':'); ui.color[id] = c; renderCatalog(); }
  if (ab) { changeQty(ab.dataset.add, 1); notify('Mahsulot savatga qo‘shildi.'); }
  if (qb) { const ps = qb.dataset.qty.split(':'), d = Number(ps.pop()); changeQty(ps.join(':'), d); }
  if (vb) openDetail(vb.dataset.view);
  if (db) { state.del = db.dataset.del; save(); renderCart(); }
  if (tb) { ui.tier = tb.dataset.tier; renderMatrix(); }
  if (fq) fq.parentElement.classList.toggle('open');
  if (e.target.closest('.nav-link')) document.querySelector('.nav-links').classList.remove('open');
});

const tracked = [...document.querySelectorAll('[data-track]')];
window.addEventListener('scroll', () => {
  const y = window.scrollY + 150;
  let cur = tracked[0];
  for (const s of tracked) if (s.offsetTop <= y) cur = s;
  if (cur) document.querySelectorAll('.nav-link').forEach((n) => n.classList.toggle('active', n.dataset.sec === cur.dataset.track));
}, { passive: true });

$('heroQuickBtn').addEventListener('click', () => { const id = $('heroQuickBtn').dataset.heroPid || 'p1'; changeQty(`${id}:${ui.cap[id]}:${ui.color[id]}`, 1); toggleOverlay('cartDrawer', true); });
$('searchInput').addEventListener('input', (e) => { ui.q = e.target.value.trim().toLowerCase(); renderCatalog(); });
$('priceRange').addEventListener('input', (e) => { ui.maxP = Number(e.target.value); renderCatalog(); });
$('sortSelect').addEventListener('change', (e) => { ui.sort = e.target.value; renderCatalog(); });
$('cmpA').addEventListener('change', (e) => { ui.cmpA = e.target.value; renderCompare(); });
$('cmpB').addEventListener('change', (e) => { ui.cmpB = e.target.value; renderCompare(); });
['calcModel', 'tradeSelect', 'monthSelect'].forEach((id) => $(id).addEventListener('input', renderCalc));
$('calcAddBtn').addEventListener('click', () => { const id = $('calcModel').value || 'p1'; changeQty(`${id}:${ui.cap[id]}:${ui.color[id]}`, 1); toggleOverlay('cartDrawer', true); });
$('menuBtn').addEventListener('click', () => document.querySelector('.nav-links').classList.toggle('open'));
$('openCartBtn').addEventListener('click', () => toggleOverlay('cartDrawer', true));
$('closeCartBtn').addEventListener('click', () => toggleOverlay('cartDrawer', false));
$('closeDetailBtn').addEventListener('click', () => toggleOverlay('detailModal', false));
$('cartDrawer').addEventListener('click', (e) => { if (e.target === $('cartDrawer')) toggleOverlay('cartDrawer', false); });
$('detailModal').addEventListener('click', (e) => { if (e.target === $('detailModal')) toggleOverlay('detailModal', false); });
$('applyPromoBtn').addEventListener('click', () => { state.promo = $('promoInput').value.trim().toUpperCase() === 'PRIME10'; notify(state.promo ? 'PRIME10 (-10%) chegirma faollashdi!' : 'Promo kod noto‘g‘ri. PRIME10 ni sinang.'); save(); renderCart(); });
$('trackForm').addEventListener('submit', (e) => { e.preventDefault(); const code = $('trackCode').value.trim().toUpperCase() || 'PM-1024'; $('trackResult').textContent = `Holat (${code}): ${state.orders[code] || 'Kuryer buyurtmani tayyorlamoqda (40 daq)'}`; });
$('cbForm').addEventListener('submit', (e) => { e.preventDefault(); notify(`${$('cbPhone').value.trim()} raqamiga bog‘lanamiz!`); e.target.reset(); });
$('orderForm').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!state.cart.length) return notify('Avval katalogdan smartfon tanlang.');
  const num = `PM-${Math.floor(1100 + Math.random() * 8800)}`;
  state.orders[num] = `${state.del} orqali jo‘natishga tayyor`;
  state.cart = []; state.promo = false; e.target.reset(); $('promoInput').value = '';
  $('trackCode').value = num; $('trackResult').textContent = `Holat (${num}): ${state.orders[num]}`;
  save(); renderCatalog(); renderCart(); toggleOverlay('cartDrawer', false);
  notify(`#${num} buyurtma tasdiqlandi! Kuzatuv kodi saqlandi.`);
});

renderHero(); renderCatalog(); renderCompare(); renderMatrix(); renderCalc(); renderCart(); runLoader();
