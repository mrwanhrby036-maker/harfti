/* ==========================================================================
   Herfati | حرفتي — Core App (Vanilla JS)
   الطبقات: أدوات → أيقونات → تخزين (LocalStorage) → جلسة → مكونات UI → صفحات
   للربط بـ Backend لاحقًا: استبدل دوال DB بنداءات fetch() لنفس الدوال.
   ========================================================================== */
'use strict';

/* ============================== Helpers ============================== */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = (n) => Number(n || 0).toLocaleString('en-US') + ' ج.م';
const uid = (p = 'id') => p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const nowISO = () => new Date().toISOString();

/* بنية مسطحة (Flat): كل الملفات في مجلد واحد — المسار يُستخدم كما هو */
function asset(p) { return p; }
function relPath() {
  const p = location.pathname + location.search;
  const m = p.match(/\/(client|provider|admin)-[^/]+\.html/);
  if (m) return p.slice(p.lastIndexOf(m[0]) + 1);
  return p.slice(p.lastIndexOf('/') + 1);
}
const fmtDate = (iso) => { try { return new Date(iso).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' }); } catch (e) { return iso; } };
const fmtDateFull = (iso) => { try { return new Date(iso).toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return iso; } };
const fmtTime = (iso) => { try { return new Date(iso).toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' }); } catch (e) { return ''; } };
function timeAgo(iso) {
  const s = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (s < 60) return 'الآن';
  if (s < 3600) return 'منذ ' + Math.floor(s / 60) + ' د';
  if (s < 86400) return 'منذ ' + Math.floor(s / 3600) + ' س';
  if (s < 86400 * 7) return 'منذ ' + Math.floor(s / 86400) + ' أيام';
  return fmtDate(iso);
}
const greets = ['صباح الخير', 'نهارك سعيد', 'مساء الخير'];
function greeting() { const h = new Date().getHours(); return (h < 12 ? greets[0] : h < 18 ? greets[1] : greets[2]); }
function initials(name) { return String(name || '؟').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join(''); }

/* ============================== Icons ============================== */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21c0-4 3.4-7 7.5-7s7.5 3 7.5 7"/>',
  users: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20c0-3.3 2.9-6 6.5-6s6.5 2.7 6.5 6"/><path d="M16 5.3a3.5 3.5 0 0 1 0 6.4"/><path d="M18.5 14.4c2 .9 3 2.9 3 5.6"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  chat: '<path d="M21 12a8 8 0 0 1-8 8H4l2-3.2A8 8 0 1 1 21 12z"/>',
  star: '<path d="m12 2.8 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.2 1.1-6.5L2.6 9.6l6.5-.9z"/>',
  check: '<path d="m4.5 12.5 5 5L19.5 7"/>',
  'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.3 2.5 2.5 4.8-5.2"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'chevron-left': '<path d="m14.5 6-6 6 6 6"/>',
  'chevron-right': '<path d="m9.5 6 6 6-6 6"/>',
  'arrow-left': '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  filter: '<path d="M3 5h18l-7 8.5V19l-4 2v-7.5z"/>',
  'map-pin': '<path d="M12 21.5s-7-5.8-7-11.5a7 7 0 0 1 14 0c0 5.7-7 11.5-7 11.5z"/><circle cx="12" cy="10" r="2.6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  wallet: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',
  chart: '<path d="M3 3v18h18"/><path d="M8 17v-5M12 17V8M16 17v-6"/>',
  trending: '<path d="m3 17 6-6 4 4 7-7"/><path d="M15 8h5v5"/>',
  shield: '<path d="M12 3l7 3v5.2c0 4.4-2.8 7.6-7 9.8-4.2-2.2-7-5.4-7-9.8V6z"/>',
  'shield-check': '<path d="M12 3l7 3v5.2c0 4.4-2.8 7.6-7 9.8-4.2-2.2-7-5.4-7-9.8V6z"/><path d="m8.7 11.8 2.3 2.3 4.4-4.7"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.6 1.6 0 0 0 1 1.5h.1a1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1h.2a2 2 0 1 1 0 4h-.2a1.6 1.6 0 0 0-1.5 1z"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  wrench: '<path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3z"/>',
  bolt: '<path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z"/>',
  hammer: '<path d="m15 12-8.4 8.4a2.1 2.1 0 0 1-3-3L12 9"/><path d="m17.6 6.6 2.8-2.8a1.5 1.5 0 0 1 2.1 2.1l-2.8 2.8"/><path d="M3 21h11"/>',
  paint: '<rect x="2.5" y="3.5" width="6.5" height="15" rx="1.4"/><path d="M11.5 6h8a2 2 0 0 1 2 2V15a2 2 0 0 1-2 2h-2.5"/><path d="M19 17.5V20"/>',
  snow: '<path d="M12 2v20M4.2 7l15.6 10M19.8 7 4.2 17"/><circle cx="12" cy="12" r="2"/>',
  sparkles: '<path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="m19 3 .7 1.8L21.5 5.5l-1.8.7L19 8l-.7-1.8L16.5 5.5l1.8-.7z"/><path d="m5 15 .6 1.5L7 17.1l-1.4.6L5 19.2l-.6-1.5L3 17.1l1.4-.6z"/>',
  flame: '<path d="M12 3c1.2 3.4-3.5 4.4-3.5 8.2A3.5 3.5 0 0 0 15.5 11c0-.9-.4-1.7-.9-2.5 2 1.1 3.4 2.8 3.4 5.5a6 6 0 0 1-12 0c0-4.6 4.2-6.6 6-11z"/>',
  sofa: '<path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M4 11a2 2 0 0 1 2 2v2h12v-2a2 2 0 0 1 4 0v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13.5 9 5 9-5"/><path d="m3 18 9 5 9-5"/>',
  grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/>',
  plug: '<path d="M9 2v6M15 2v6"/><path d="M6 8h12v3.5a6 6 0 0 1-12 0z"/><path d="M12 17.5V22"/>',
  key: '<circle cx="8" cy="15" r="4.5"/><path d="m11 12 9.5-9.5"/><path d="m16 7 3 3"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.1a16 16 0 0 0 6 6l1.4-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M12 11v5"/>',
  send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="m21 15.5-4.5-4.5L6 21"/>',
  dots: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.3"/><path d="M21 3v6h-6"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  percent: '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14.5-1.5 7.5 5-3 5 3-1.5-7.5"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.7-3 4"/><path d="M12 17.5h.01"/>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/>',
  bank: '<path d="M3 21h18"/><path d="M4 10h16"/><path d="M12 4 3 10h18z"/><path d="M6 13v5M10 13v5M14 13v5M18 13v5"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 21v-4h6v4"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2"/>',
};
function icon(name, cls = '') {
  return `<svg class="icn ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}
function injectIcons(root = document) {
  $$('i[data-icon]', root).forEach(el => {
    const name = el.dataset.icon;
    const size = el.dataset.size ? ' icn-' + el.dataset.size : (el.classList.contains('icn-sm') ? ' icn-sm' : el.classList.contains('icn-lg') ? ' icn-lg' : '');
    const s = icon(name, size);
    el.outerHTML = s;
  });
}
function mount(root, html) { root.innerHTML = html; injectIcons(root); observeReveals(root); return root; }

/* كشف عناصر الأنيميشن عند ظهورها (يُستدعى بعد كل render) */
let _revealIO = null;
function observeReveals(root = document) {
  if (!_revealIO) _revealIO = new IntersectionObserver((ents) => ents.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); _revealIO.unobserve(en.target); }
  }), { threshold: .1 });
  $$('[data-animate]:not(.in)', root).forEach(el => _revealIO.observe(el));
}

/* ============================== Storage (DB) ============================== */
const store = {
  get(k, d) { try { const v = localStorage.getItem('hf_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { localStorage.setItem('hf_' + k, JSON.stringify(v)); },
  del(k) { localStorage.removeItem('hf_' + k); },
};
const DB = {
  seed() {
    if (localStorage.getItem('hf_seed_v2')) return;
    const HF = window.HERFATI;
    store.set('users', [{ id: 'c1', name: HF.demoClient.name, email: HF.demoClient.email, phone: HF.demoClient.phone, role: 'client', pass: '123456' }]);
    store.set('providers', HF.providers);
    store.set('services', HF.services);
    store.set('myServices', []);
    store.set('reviews', HF.reviews);
    store.set('orders', HF.orders);
    store.set('chats', HF.chats);
    store.set('notifs', HF.notifs);
    store.set('txns', HF.txns);
    store.set('clients', HF.clients);
    store.set('plans', HF.plans);
    store.set('invoices', HF.invoices);
    store.set('payouts', HF.payouts);
    store.set('commission', 10);
    store.set('addresses', []);
    store.set('favs', []);
    store.set('profile', {});
    localStorage.setItem('hf_seed_v2', '1');
  },
  providers: () => store.get('providers', []),
  saveProviders: (l) => store.set('providers', l),
  provider: (id) => DB.providers().find(p => p.id === id),
  services: () => store.get('services', []).concat(store.get('myServices', [])),
  myServices: () => store.get('myServices', []),
  saveMyServices: (l) => store.set('myServices', l),
  saveServices: (l) => store.set('services', l),
  service: (id) => DB.services().find(s => s.id === id),
  reviews: () => store.get('reviews', []),
  saveReviews: (l) => store.set('reviews', l),
  orders: () => store.get('orders', []),
  saveOrders: (l) => store.set('orders', l),
  chats: () => store.get('chats', []),
  saveChats: (l) => store.set('chats', l),
  notifs: () => store.get('notifs', []),
  saveNotifs: (l) => store.set('notifs', l),
  txns: () => store.get('txns', []),
  saveTxns: (l) => store.set('txns', l),
  clients: () => store.get('clients', []),
  saveClients: (l) => store.set('clients', l),
  plans: () => store.get('plans', []),
  savePlans: (l) => store.set('plans', l),
  invoices: () => store.get('invoices', []),
  saveInvoices: (l) => store.set('invoices', l),
  payouts: () => store.get('payouts', []),
  savePayouts: (l) => store.set('payouts', l),
  users: () => store.get('users', []),
  saveUsers: (l) => store.set('users', l),
  addresses: () => store.get('addresses', []),
  saveAddresses: (l) => store.set('addresses', l),
  favs: () => store.get('favs', []),
  saveFavs: (l) => store.set('favs', l),
};

/* ============================== Session ============================== */
const Session = {
  get() { return store.get('session', null); },
  set(u) { store.set('session', u); },
  update(patch) { const s = this.get(); if (s) { Object.assign(s, patch); store.set('session', s); } },
  clear() { store.del('session'); },
};
const homeOf = (role) => role === 'client' ? 'client-dashboard.html' : role === 'provider' ? 'provider-dashboard.html' : 'admin-dashboard.html';

/* ============================== UI: Toast / Modal ============================== */
function toast(msg, type = 'success', title) {
  let box = $('#toasts');
  if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
  const titles = { success: 'تم بنجاح', error: 'حدث خطأ', info: 'تنبيه' };
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  t.innerHTML = `<div class="t-ic">${icon(type === 'success' ? 'check' : type === 'error' ? 'alert' : 'info', 'icn-sm')}</div>
    <div><div class="t-title">${esc(title || titles[type])}</div><div class="t-body">${esc(msg)}</div></div>
    <button class="t-close">${icon('x', 'icn-sm')}</button>`;
  box.appendChild(t);
  const kill = () => { if (!t.classList.contains('out')) { t.classList.add('out'); setTimeout(() => t.remove(), 260); } };
  t.querySelector('.t-close').onclick = kill;
  setTimeout(kill, 3800);
}
function openModal(inner, opts = {}) {
  const bd = document.createElement('div');
  bd.className = 'modal-backdrop';
  const modal = document.createElement('div');
  modal.className = 'modal' + (opts.lg ? ' lg' : '') + (opts.sm ? ' sm' : '');
  if (typeof inner === 'string') modal.innerHTML = inner; else modal.appendChild(inner);
  bd.appendChild(modal);
  document.body.appendChild(bd);
  injectIcons(bd);
  const close = () => { bd.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  bd.addEventListener('mousedown', (e) => { if (e.target === bd) close(); });
  bd.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
  modal._close = close;
  return modal;
}
function confirmBox({ title = 'تأكيد العملية', desc = '', okText = 'تأكيد', danger = false }) {
  return new Promise((resolve) => {
    const m = openModal(`
      <div class="m-head"><h3>${esc(title)}</h3><button class="m-close" data-close>${icon('x')}</button></div>
      <div class="m-body"><p style="color:var(--ink-500);font-size:14.5px">${esc(desc)}</p></div>
      <div class="m-foot">
        <button class="btn b-outline b-sm" data-close>إلغاء</button>
        <button class="btn ${danger ? 'b-danger' : 'b-primary'} b-sm" id="cf-ok">${esc(okText)}</button>
      </div>`);
    m.querySelector('#cf-ok').onclick = () => { m._close(); resolve(true); };
    m._close = (() => { const c = m._close.bind(m); return () => { c(); resolve(false); }; })();
  });
}

/* ============================== UI: Shells ============================== */
const LOGO_SVG = `<svg class="mark" viewBox="0 0 64 64" aria-hidden="true">
  <defs><linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0F8A6C"/><stop offset="1" stop-color="#0A5543"/></linearGradient></defs>
  <rect width="64" height="64" rx="15" fill="url(#lg1)"/>
  <g transform="rotate(-45 32 32)"><rect x="19" y="17" width="26" height="13" rx="4" fill="#fff"/><rect x="27.5" y="26" width="9" height="26" rx="4" fill="#fff"/></g>
  <circle cx="47" cy="17" r="5.5" fill="#F0A93C"/></svg>`;
const logoHTML = (href) => `<a class="logo" href="${href}">${LOGO_SVG}<span>حرف<em>تي</em></span></a>`;

function publicNavHTML(active) {
  const s = Session.get();
  const userChip = s
    ? `<div class="drop"><button class="user-chip" data-drop>
         ${avatarHTML(s.name, 'md')}
         <span><span class="uc-name">${esc(s.name)}</span><br><span class="uc-role">${s.role === 'client' ? 'عميل' : 'حرفي'}</span></span>
         ${icon('chevron-down', 'icn-sm')}</button>
       <div class="menu" data-menu>
         <a href="${homeOf(s.role)}">${icon('home', 'icn-sm')} لوحة التحكم</a>
         ${s.role === 'client' ? `<a href="client-profile.html">${icon('user', 'icn-sm')} الملف الشخصي</a>` : ''}
         <hr><button class="danger" id="nav-logout">${icon('logout', 'icn-sm')} تسجيل الخروج</button>
       </div></div>`
    : `<a href="auth.html" class="btn b-ghost b-sm">دخول</a>
       <a href="auth.html?mode=register" class="btn b-primary b-sm">إنشاء حساب</a>`;
  const links = [
    { href: 'index.html', label: 'الرئيسية', key: 'landing' },
    { href: 'browse.html', label: 'تصفح الخدمات', key: 'browse' },
    { href: 'browse.html?mode=providers', label: 'الحرفيون', key: 'providers' },
    { href: 'index.html#how', label: 'كيف تعمل', key: '' },
    { href: 'auth.html?mode=register&role=provider', label: 'كن حرفيًا', key: '' },
  ];
  return `
  <header class="pub-nav" id="pub-nav"><div class="container in">
    <button class="burger icon-btn" data-drawer-open>${icon('menu')}</button>
    ${logoHTML('index.html')}
    <nav class="nav-links">${links.map(l => `<a href="${l.href}" class="${active === l.key ? 'on' : ''}">${l.label}</a>`).join('')}</nav>
    <div class="nav-cta">
      <a href="browse.html" class="top-icon hide-m" title="بحث">${icon('search')}</a>
      ${userChip}
    </div>
  </div></header>
  <div class="drawer-backdrop" data-drawer-backdrop hidden></div>
  <aside class="drawer" data-drawer>
    <div class="drawer-head">${logoHTML('index.html')}<button class="m-close" data-drawer-open>${icon('x')}</button></div>
    <div style="padding:16px;display:flex;flex-direction:column;gap:6px">
      ${links.map(l => `<a class="btn b-ghost" style="justify-content:flex-start" href="${l.href}">${l.label}</a>`).join('')}
      <hr class="divider">
      ${s ? `<a class="btn b-soft" style="justify-content:flex-start" href="${homeOf(s.role)}">${icon('home', 'icn-sm')} لوحة التحكم</a>
             <button class="btn b-ghost" style="justify-content:flex-start" id="drawer-logout">${icon('logout', 'icn-sm')} تسجيل الخروج</button>`
          : `<a class="btn b-primary w-100" href="auth.html">دخول / إنشاء حساب</a>`}
    </div>
  </aside>`;
}
function renderPublicNav() {
  const page = document.body.dataset.page;
  const active = page === 'landing' ? 'landing' : page === 'browse' && !location.search.includes('mode=providers') ? 'browse' : page === 'browse' ? 'providers' : '';
  document.body.insertAdjacentHTML('afterbegin', publicNavHTML(active));
  const logout = (e) => { e.preventDefault(); Session.clear(); toast('تم تسجيل الخروج بنجاح', 'info'); setTimeout(() => location.href = 'index.html', 500); };
  $('#nav-logout') && ($('#nav-logout').onclick = logout);
  $('#drawer-logout') && ($('#drawer-logout').onclick = logout);
}
function footerHTML() {
  const cats = window.HERFATI.categories.slice(0, 6).map(c => `<li><a href="browse.html?cat=${c.id}">${c.name}</a></li>`).join('');
  return `<footer class="footer"><div class="container">
    <div class="f-grid">
      <div>
        <a class="logo" href="index.html" style="color:#fff">${LOGO_SVG}<span>حرف<em style="color:var(--accent-400)">تي</em></span></a>
        <p class="f-about" style="margin-top:14px">حرفتي — المنصة الأولى في مصر لربط العملاء بالحرفيين المحترفين. شغل مضمون، أسعار عادلة، وضمان حقيقي على كل خدمة.</p>
        <div class="f-social">
          <a href="#" aria-label="فيسبوك">${icon('users', 'icn-sm')}</a>
          <a href="#" aria-label="واتساب">${icon('phone', 'icn-sm')}</a>
          <a href="#" aria-label="انستجرام">${icon('image', 'icn-sm')}</a>
        </div>
      </div>
      <div><h5>روابط سريعة</h5><ul>
        <li><a href="index.html">الرئيسية</a></li>
        <li><a href="browse.html">تصفح الخدمات</a></li>
        <li><a href="browse.html?mode=providers">الحرفيون المميزون</a></li>
        <li><a href="auth.html?mode=register&role=provider">انضم كحرفي</a></li>
        <li><a href="auth.html">تسجيل الدخول</a></li>
      </ul></div>
      <div><h5>أشهر التصنيفات</h5><ul>${cats}</ul></div>
      <div>
        <h5>تواصل معنا</h5>
        <ul>
          <li>${icon('map-pin', 'icn-sm')} القاهرة، مصر</li>
          <li>${icon('phone', 'icn-sm')} <span class="num">19600</span> (خط المساعدة)</li>
          <li>${icon('mail', 'icn-sm')} support@herfati.com</li>
        </ul>
        <div class="f-news">
          <input class="input" placeholder="بريدك الإلكتروني" id="news-email">
          <button class="btn b-accent b-sm" id="news-btn">اشترك</button>
        </div>
      </div>
    </div>
    <div class="f-bottom">
      <span>© 2026 حرفتي | Herfati — جميع الحقوق محفوظة.</span>
      <span style="display:flex;gap:18px"><a href="#">الشروط والأحكام</a><a href="#">سياسة الخصوصية</a></span>
    </div>
  </div></footer>`;
}
function renderFooter() {
  document.body.insertAdjacentHTML('beforeend', footerHTML());
  $('#news-btn') && ($('#news-btn').onclick = () => {
    const v = $('#news-email').value.trim();
    if (!/^\S+@\S+\.\S+$/.test(v)) return toast('من فضلك أدخل بريدًا صحيحًا', 'error');
    toast('تم الاشتراك في النشرة البريدية بنجاح 🎉');
    $('#news-email').value = '';
  });
}

/* ============================== Common components ============================== */
const AV_COLORS = [['#0F7B60', '#0A5543'], ['#C97E12', '#E8961F'], ['#3578E5', '#285DB8'], ['#7C5CE0', '#5B3FC4'], ['#C2410C', '#9A3412'], ['#0E7490', '#155E75'], ['#BE185D', '#9D174D'], ['#4D7C0F', '#3F6212']];
function avColor(name) { let n = 0; for (const ch of String(name)) n += ch.charCodeAt(0); return AV_COLORS[n % AV_COLORS.length]; }
function avatarHTML(name, size = 'md', ring = false) {
  const [c1, c2] = avColor(name);
  return `<span class="avatar av-${size} ${ring ? 'av-ring' : ''}" style="background:linear-gradient(135deg,${c1},${c2})">${esc(initials(name))}</span>`;
}
function starsHTML(r, lg = false) {
  const pct = Math.max(0, Math.min(100, (Number(r) / 5) * 100));
  const st = `<svg viewBox="0 0 24 24"><path d="m12 2.8 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.2 1.1-6.5L2.6 9.6l6.5-.9z"/></svg>`.repeat(5);
  return `<span class="stars ${lg ? 'lg' : ''}" title="${Number(r).toFixed(1)}"><span class="row">${st}</span><span class="fill" style="width:${pct}%">${st}</span></span>`;
}
const STATUS_META = {
  pending: { label: 'بانتظار القبول', cls: 'b-warn' },
  accepted: { label: 'تم القبول', cls: 'b-info' },
  in_progress: { label: 'قيد التنفيذ', cls: 'b-accent' },
  completed: { label: 'مكتمل', cls: 'b-success' },
  cancelled: { label: 'ملغي', cls: 'b-danger' },
  declined: { label: 'مرفوض', cls: 'b-neutral' },
};
function statusBadge(st) { const m = STATUS_META[st] || STATUS_META.pending; return `<span class="badge ${m.cls}"><span class="dot"></span>${m.label}</span>`; }
const CAT = (id) => window.HERFATI.categories.find(c => c.id === id);
function categoryLabel(id) { const c = CAT(id); return c ? c.name : ''; }

function catCardHTML(c, count) {
  return `<a href="browse.html?cat=${c.id}" class="cat-card hover-lift">
    <span class="c-arrow">${icon('chevron-left', 'icn-sm')}</span>
    <span class="c-ic">${icon(c.icon)}</span>
    <h3>${c.name}</h3>
    <span class="cnt">${count} خدمة</span>
  </a>`;
}
function serviceCardHTML(s, prov, fav = false) {
  const img = s.img ? asset(s.img) : asset('plumbing.jpg');
  return `<article class="s-card hover-lift">
    <div class="s-img">
      <img src="${img}" alt="${esc(s.title)}" loading="lazy">
      <span class="badge">${categoryLabel(s.cat)}</span>
      <button class="fav ${fav ? 'on' : ''}" data-fav="${s.id}" title="حفظ">${icon('heart', 'icn-sm')}</button>
    </div>
    <div class="s-body">
      <h3 class="s-title"><a href="provider.html?id=${prov.id}&service=${s.id}">${esc(s.title)}</a></h3>
      <div class="s-provider">${avatarHTML(prov.name, 'sm')} ${esc(prov.name)} ${prov.verified ? `<span style="color:var(--accent-500);display:inline-flex">${icon('shield-check', 'icn-sm')}</span>` : ''}</div>
      <div class="s-meta">
        <span>${icon('clock', 'icn-sm')} ${s.dur}</span>
        <span>${icon('briefcase', 'icn-sm')} ${s.orders} طلب</span>
      </div>
      <div class="s-foot">
        <div><div class="s-price">${money(s.price)} <span>/ ${s.unit}</span></div>
        <div class="s-rate">${icon('star')} ${Number(prov.rating).toFixed(1)} <span class="s-orders">(${prov.reviews})</span></div></div>
        <a class="btn b-primary b-sm" href="provider.html?id=${prov.id}&service=${s.id}">اطلب الآن</a>
      </div>
    </div>
  </article>`;
}
function providerCardHTML(p) {
  return `<article class="p-card hover-lift">
    <span class="verified">${p.verified ? `<span style="color:var(--accent-500)">${icon('shield-check', 'icn-lg')}</span>` : ''}</span>
    ${avatarHTML(p.name, 'xl')}
    <h3><a href="provider.html?id=${p.id}">${esc(p.name)}</a></h3>
    <div class="title">${esc(p.title)}</div>
    <div class="p-stats">
      <div class="p-stat"><div class="v">${icon('star')}${Number(p.rating).toFixed(1)}</div><div class="l">${p.reviews} تقييم</div></div>
      <div class="p-stat"><div class="v">${p.jobs.toLocaleString('en-US')}</div><div class="l">مهمة منجزة</div></div>
      <div class="p-stat"><div class="v">${p.years}</div><div class="l">سنوات خبرة</div></div>
    </div>
    <div class="from">يبدأ من ${money(p.price)}</div>
    <a class="btn b-outline b-sm" href="provider.html?id=${p.id}">عرض الملف</a>
  </article>`;
}
function orderStepsHTML(status) {
  const steps = [
    { key: 'pending', title: 'تم إنشاء الطلب' },
    { key: 'accepted', title: 'قبول الحرفي' },
    { key: 'in_progress', title: 'قيد التنفيذ' },
    { key: 'completed', title: 'تم التسليم' },
  ];
  if (status === 'cancelled') return `<div class="badge b-danger" style="font-size:13px;padding:9px 16px">${icon('x', 'icn-sm')} تم إلغاء الطلب</div>`;
  if (status === 'declined') return `<div class="badge b-neutral" style="font-size:13px;padding:9px 16px">${icon('x', 'icn-sm')} اعتذر الحرفي عن الطلب</div>`;
  const order = ['pending', 'accepted', 'in_progress', 'completed'];
  const idx = order.indexOf(status);
  return `<div class="o-progress">${steps.map((s, i) => {
    const st = i <= idx ? (i === idx ? 'now' : 'done') : '';
    return `<span class="op ${st}">${st ? icon('check-circle') : ''}${s.title}${i < steps.length - 1 ? icon('chevron-left', 'icn-sm') : ''}</span>`;
  }).join('')}</div>`;
}
function notifIconHTML(type) {
  const map = {
    order: ['briefcase', 'var(--brand-50)', 'var(--brand-600)'],
    chat: ['chat', 'var(--info-soft)', 'var(--info)'],
    review: ['star', 'var(--accent-50)', 'var(--accent-600)'],
    payment: ['wallet', 'var(--success-soft)', 'var(--success)'],
    system: ['sparkles', 'var(--warn-soft)', 'var(--warn)'],
    user: ['users', 'var(--brand-50)', 'var(--brand-600)'],
  };
  const [ic, bg, cl] = map[type] || map.system;
  return `<span class="n-ic" style="background:${bg};color:${cl}">${icon(ic, 'icn-lg')}</span>`;
}
function emptyHTML(ic, title, desc, actionHTML = '') {
  return `<div class="empty"><div class="e-ic">${icon(ic)}</div><h3>${title}</h3><p>${desc}</p>${actionHTML}</div>`;
}
function skelCards(n, extra = '') {
  return Array.from({ length: n }).map(() => `<div class="skel-card"><div class="skel skel-img"></div><div class="skel skel-line" style="width:70%;margin-top:13px"></div><div class="skel skel-line" style="width:45%;margin-top:9px"></div>${extra}</div>`).join('');
}
function providerRating(p) {
  const revs = DB.reviews().filter(r => r.pid === p.id && r.status === 'approved');
  if (!revs.length) return { avg: p.rating, count: p.reviews };
  return { avg: revs.reduce((a, r) => a + r.rating, 0) / revs.length, count: revs.length };
}

/* ============================== App shells (roles) ============================== */
function userMenuHTML(s, role) {
  return `<div class="drop">
    <button class="user-chip" data-drop>${avatarHTML(s.name, 'sm')}
      <span class="uc-name" style="font-weight:800;font-size:13px">${esc(s.name)}</span>${icon('chevron-down', 'icn-sm')}</button>
    <div class="menu" data-menu>
      <div class="m-head-line">${s.email}</div>
      ${role === 'provider' ? `<a href="provider.html?id=${s.providerId || 'p1'}">${icon('external', 'icn-sm')} ملفي العام</a>` : ''}
      <a href="${role}-profile.html">${icon('user', 'icn-sm')} الملف الشخصي</a>
      <a href="${role}-notifications.html">${icon('bell', 'icn-sm')} الإشعارات</a>
      <hr><button class="danger" data-logout>${icon('logout', 'icn-sm')} تسجيل الخروج</button>
    </div></div>`;
}
function renderClientShell(page) {
  const s = Session.get();
  const unread = DB.notifs().filter(n => n.role === 'client' && !n.read).length;
  const links = [
    { href: 'client-dashboard.html', label: 'الرئيسية', key: 'dashboard' },
    { href: 'client-request.html', label: 'اطلب خدمة', key: 'request' },
    { href: 'client-orders.html', label: 'طلباتي', key: 'orders' },
  ];
  const html = `<header class="app-top"><div class="container in">
      <a href="client-dashboard.html">${LOGO_SVG}</a>
      <nav class="nav-tabs">${links.map(l => `<a href="${l.href}" class="${page === l.key ? 'on' : ''}">${l.label}</a>`).join('')}</nav>
      <div class="spacer"></div>
      <a class="top-icon" href="client-chat.html" title="المحادثات">${icon('chat')}</a>
      <a class="top-icon" href="client-notifications.html" title="الإشعارات">${icon('bell')}${unread ? `<span class="pill-num">${unread}</span>` : ''}</a>
      ${userMenuHTML(s, 'client')}
    </div></header>
    <nav class="bottom-nav">
      <a href="client-dashboard.html" class="${page === 'dashboard' ? 'on' : ''}">${icon('home')}<span>الرئيسية</span></a>
      <a href="client-orders.html" class="${page === 'orders' ? 'on' : ''}">${icon('briefcase')}<span>طلباتي</span></a>
      <a href="client-request.html" class="bn-plus" title="اطلب خدمة">${icon('plus', 'icn-lg')}</a>
      <a href="client-notifications.html" class="${page === 'notifications' ? 'on' : ''}">${icon('bell')}${unread ? `<span class="pill-num">${unread}</span>` : ''}<span>تنبيهات</span></a>
      <a href="client-profile.html" class="${page === 'profile' ? 'on' : ''}">${icon('user')}<span>حسابي</span></a>
    </nav>`;
  document.body.insertAdjacentHTML('afterbegin', html);
  document.body.classList.add('has-bottom-nav');
}
function sideNavHTML(role, page, s) {
  const newOrders = DB.orders().filter(o => o.pid === (s.providerId || 'p1') && o.status === 'pending').length;
  const pendingProviders = DB.providers().filter(p => p.status === 'pending').length;
  const pendingReviews = DB.reviews().filter(r => r.status === 'pending').length;
  const items = role === 'provider'
    ? [
        { href: `${role}-dashboard.html`, key: 'dashboard', ic: 'chart', label: 'لوحة التحكم' },
        { href: `${role}-orders.html`, key: 'orders', ic: 'briefcase', label: 'الطلبات', badge: newOrders },
        { href: `${role}-services.html`, key: 'services', ic: 'grid', label: 'خدماتي' },
        { href: `${role}-chat.html`, key: 'chat', ic: 'chat', label: 'المحادثات' },
        { href: `${role}-reviews.html`, key: 'reviews', ic: 'star', label: 'التقييمات' },
        { href: `${role}-earnings.html`, key: 'earnings', ic: 'wallet', label: 'الأرباح' },
        { href: `${role}-notifications.html`, key: 'notifications', ic: 'bell', label: 'الإشعارات' },
        { href: `${role}-profile.html`, key: 'profile', ic: 'user', label: 'الملف الشخصي' },
      ]
    : [
        { href: `${role}-dashboard.html`, key: 'dashboard', ic: 'chart', label: 'لوحة التحكم' },
        { href: `${role}-clients.html`, key: 'clients', ic: 'users', label: 'العملاء' },
        { href: `${role}-providers.html`, key: 'providers', ic: 'briefcase', label: 'الحرفيون', badge: pendingProviders },
        { href: `${role}-services.html`, key: 'services', ic: 'grid', label: 'الخدمات' },
        { href: `${role}-categories.html`, key: 'categories', ic: 'layers', label: 'التصنيفات' },
        { href: `${role}-orders.html`, key: 'orders', ic: 'file', label: 'الطلبات' },
        { href: `${role}-notifications.html`, key: 'notifications', ic: 'bell', label: 'الإشعارات' },
        { href: `${role}-reviews.html`, key: 'reviews', ic: 'star', label: 'التقييمات', badge: pendingReviews },
        { href: `${role}-stats.html`, key: 'stats', ic: 'trending', label: 'الإحصائيات' },
        { href: `${role}-billing.html`, key: 'billing', ic: 'percent', label: 'الاشتراكات والعمولات' },
      ];
  const title = role === 'provider' ? 'حساب الحرفي' : 'لوحة الإدارة';
  const sub = role === 'provider' ? 'حرفي موثوق' : 'مشرف المنصة';
  return `<aside class="side" data-side>
    <div class="side-logo"><a class="logo" href="${role}-dashboard.html">${LOGO_SVG}<span style="color:#fff">حرف<em style="color:var(--accent-400)">تي</em></span></a>
      <button class="m-close show-m" data-side-close style="background:rgba(255,255,255,.08);color:#fff;border-color:transparent">${icon('x')}</button></div>
    <div class="side-user">${avatarHTML(s.name, 'md')}<div><div class="n">${esc(s.name)}</div><div class="r">${sub}</div></div></div>
    <nav class="side-nav">
      <div class="s-group">${title}</div>
      ${items.map(i => `<a href="${i.href}" class="${page === i.key ? 'on' : ''}">${icon(i.ic)}<span>${i.label}</span>${i.badge ? `<span class="pill-num">${i.badge}</span>` : ''}</a>`).join('')}
    </nav>
    <div class="side-foot">
      ${role === 'provider' ? `<a href="provider.html?id=${s.providerId || 'p1'}">${icon('external')}<span>ملفي العام</span></a>` : ''}
      <a href="#" data-logout>${icon('logout')}<span>تسجيل الخروج</span></a>
    </div>
  </aside>
  <div class="drawer-backdrop" data-side-backdrop hidden></div>`;
}
function renderSideShell(role, page, pageTitle) {
  const s = Session.get();
  const unread = DB.notifs().filter(n => n.role === role && !n.read).length;
  document.body.classList.add('has-side');
  const html = `<header class="app-top"><div class="container in">
      <button class="burger icon-btn" data-side-open>${icon('menu')}</button>
      <h1 style="font-size:17px;margin:0">${pageTitle}</h1>
      <div class="spacer"></div>
      ${role === 'provider' ? `<a class="top-icon" href="${role}-chat.html" title="المحادثات">${icon('chat')}</a>` : ''}
      <a class="top-icon" href="${role}-notifications.html" title="الإشعارات">${icon('bell')}${unread ? `<span class="pill-num">${unread}</span>` : ''}</a>
      ${userMenuHTML(s, role)}
    </div></header>
    ${sideNavHTML(role, page, s)}`;
  document.body.insertAdjacentHTML('afterbegin', html);
  const side = $('[data-side]'), backdrop = $('[data-side-backdrop]');
  const open = () => { side.classList.add('open'); backdrop.hidden = false; };
  const close = () => { side.classList.remove('open'); backdrop.hidden = true; };
  $('[data-side-open]').onclick = open;
  $('[data-side-close]') && ($('[data-side-close]').onclick = close);
  backdrop.onclick = close;
}

/* ============================== Global UI wiring ============================== */
function initCommonUI() {
  /* dropdowns */
  document.addEventListener('click', (e) => {
    $$('.menu.open').forEach(m => { if (!m.parentElement.contains(e.target)) m.classList.remove('open'); });
    const t = e.target.closest('[data-drop]');
    if (t) { const m = t.parentElement.querySelector('[data-menu]'); if (m) m.classList.toggle('open'); }
  });
  /* drawer (public) */
  const drawer = $('[data-drawer]');
  if (drawer) {
    const bd = $('[data-drawer-backdrop]');
    const toggle = () => { const open = drawer.classList.toggle('open'); bd.hidden = !open; };
    $$('[data-drawer-open]').forEach(b => b.addEventListener('click', (e) => { e.stopPropagation(); toggle(); }));
    bd.onclick = toggle;
  }
  /* logout buttons */
  $$('[data-logout]').forEach(b => b.addEventListener('click', (e) => {
    e.preventDefault(); Session.clear(); toast('تم تسجيل الخروج بنجاح', 'info');
    setTimeout(() => location.href = asset('index.html'), 450);
  }));
  /* global star input helpers */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.ratings-input button');
    if (b) {
      const wrap = b.closest('.ratings-input');
      const i = [...wrap.children].indexOf(b);
      wrap.dataset.value = i + 1;
      [...wrap.children].forEach((c, j) => c.classList.toggle('on', j <= i));
    }
  });
  /* global service favs */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-fav]');
    if (b) {
      e.preventDefault();
      const id = b.dataset.fav, favs = DB.favs();
      if (favs.includes(id)) { DB.saveFavs(favs.filter(f => f !== id)); b.classList.remove('on'); toast('تمت الإزالة من المحفوظات', 'info'); }
      else { DB.saveFavs([...favs, id]); b.classList.add('on'); toast('تم حفظ الخدمة في المفضلة ❤️'); }
    }
  });
  /* tabs helper */
  $$('[data-tabs]').forEach(root => initTabs(root));
}
function initTabs(root) {
  const btns = $$('[data-tab]', root), panels = $$('[data-panel]', root);
  btns.forEach(b => b.addEventListener('click', () => {
    btns.forEach(x => x.classList.toggle('on', x === b));
    panels.forEach(p => p.hidden = p.dataset.panel !== b.dataset.tab);
    root.dispatchEvent(new CustomEvent('tabchange', { detail: b.dataset.tab }));
  }));
}

/* ==========================================================================
   PUBLIC PAGES
   ========================================================================== */

/* ---------- الصفحة الرئيسية ---------- */
function initLanding() {
  const HF = window.HERFATI;
  const s = Session.get();
  /* counts */
  const cnt = { services: DB.services().length, providers: DB.providers().length, orders: 45720, rating: 4.8 };
  const counters = {
    '.c-services': cnt.services.toLocaleString('en-US'),
    '.c-providers': cnt.providers.toLocaleString('en-US'),
    '.c-orders': cnt.orders.toLocaleString('en-US'),
    '.c-rating': cnt.rating.toFixed(1),
  };
  Object.entries(counters).forEach(([k, v]) => { const el = $(k); if (el) el.textContent = v; });
  /* categories */
  const catsGrid = $('#cats-grid');
  if (catsGrid) mount(catsGrid, HF.categories.map(c => {
    const n = DB.services().filter(sv => sv.cat === c.id).length;
    return catCardHTML(c, n);
  }).join(''));
  /* featured providers */
  const fp = $('#feat-providers');
  if (fp) mount(fp, DB.providers().filter(p => p.featured).slice(0, 4).map(providerCardHTML).join(''));
  /* top services */
  const ts = $('#top-services');
  if (ts) mount(ts, DB.services().filter(sv => sv.popular).slice(0, 8).map(sv => {
    const p = DB.provider(sv.pid); return p ? serviceCardHTML(sv, p) : '';
  }).join(''));
  /* testimonials */
  const tt = $('#testimonials');
  if (tt) mount(tt, HF.testimonials.map(t => `
    <div class="t-card" data-animate>
      ${starsHTML(t.rating)}
      <p class="quote">"${esc(t.text)}"</p>
      <div class="t-who">${avatarHTML(t.name, 'sm')}<div><div class="n">${t.name}</div><div class="j">${t.job}</div></div></div>
    </div>`).join(''));
  /* hero search + suggestions */
  const hs = $('#hero-q');
  const suggest = $('#hero-suggest');
  if (hs && suggest) {
    hs.addEventListener('input', () => {
      const q = hs.value.trim();
      if (q.length < 2) { suggest.classList.remove('open'); return; }
      const svcs = DB.services().filter(sv => sv.title.includes(q)).slice(0, 4);
      const provs = DB.providers().filter(p => p.name.includes(q) || p.title.includes(q)).slice(0, 2);
      if (!svcs.length && !provs.length) { suggest.innerHTML = `<div style="padding:14px;font-size:13px;color:var(--ink-400)">لا توجد نتائج مطابقة</div>`; suggest.classList.add('open'); return; }
      suggest.innerHTML = svcs.map(sv => `<a href="provider.html?id=${sv.pid}&service=${sv.id}">
          <span class="s-ic">${icon('wrench', 'icn-sm')}</span>
          <span>${esc(sv.title)}<br><span class="s-sub">${categoryLabel(sv.cat)}</span></span>
          <span class="s-pri">${money(sv.price)}</span></a>`).join('') +
        provs.map(p => `<a href="provider.html?id=${p.id}">
          <span class="s-ic">${icon('user', 'icn-sm')}</span>
          <span>${esc(p.name)}<br><span class="s-sub">${esc(p.title)}</span></span>
          <span class="s-pri">${Number(p.rating).toFixed(1)} ★</span></a>`).join('');
      suggest.classList.add('open');
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('.hero-search')) suggest.classList.remove('open'); });
  }
  $('#hero-go') && $('#hero-go').addEventListener('click', (e) => {
    e.preventDefault();
    const q = hs ? hs.value.trim() : '';
    const cat = $('#hero-cat') ? $('#hero-cat').value : '';
    location.href = 'browse.html' + (q ? `?q=${encodeURIComponent(q)}` : '') + (cat ? `${q ? '&' : '?'}cat=${cat}` : '');
  });
  hs && hs.addEventListener('keydown', (e) => { if (e.key === 'Enter') $('#hero-go').click(); });
  /* تعبئة قائمة التصنيفات + شرائح البحث السريع */
  const heroCat = $('#hero-cat');
  if (heroCat) heroCat.innerHTML = heroCat.innerHTML + HF.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  $$('.hero-chips .chip').forEach(c => c.addEventListener('click', () => {
    location.href = 'browse.html?q=' + encodeURIComponent(c.dataset.q);
  }));
  /* announce */
  const ann = $('#announce');
  if (ann) {
    if (localStorage.getItem('hf_announce')) ann.remove();
    else $('#announce-x').onclick = () => { localStorage.setItem('hf_announce', '1'); ann.remove(); };
  }
}

/* ---------- تصفح الخدمات والفلاتر ---------- */
function initBrowse() {
  const params = new URLSearchParams(location.search);
  const mode = params.get('mode') === 'providers' ? 'providers' : 'services';
  const state = {
    q: params.get('q') || '', cat: params.get('cat') || '', mode,
    rating: 0, maxPrice: 0, availableOnly: false, verifiedOnly: false,
    sort: 'popular', city: '', visible: 8,
  };
  /* تعبئة القوائم */
  $('#browse-cat').innerHTML = '<option value="">كل التصنيفات</option>' + window.HERFATI.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  $('#browse-city').innerHTML = '<option value="">كل المدن</option>' + ['القاهرة', 'الجيزة', 'الإسكندرية', 'المنصورة', 'طنطا', 'أسيوط'].map(c => `<option>${c}</option>`).join('');
  $('#browse-q').value = state.q;
  $('#browse-cat').value = state.cat;
  $('#browse-city').value = state.city;
  const tabs = $$('.big-tabs .bt');
  tabs.forEach(t => t.classList.toggle('on', t.dataset.mode === state.mode));
  tabs.forEach(t => t.addEventListener('click', () => {
    state.mode = t.dataset.mode; tabs.forEach(x => x.classList.toggle('on', x === t));
    state.visible = 8; renderResults();
  }));
  const skel = () => mount($('#results'), skelCards(6)) && $('#results').innerHTML;
  function applyFilters() {
    let list = state.mode === 'services' ? DB.services().slice() : [];
    if (state.mode === 'services') {
      if (state.q) list = list.filter(sv => sv.title.includes(state.q) || DB.provider(sv.pid)?.name.includes(state.q));
      if (state.cat) list = list.filter(sv => sv.cat === state.cat);
      if (state.rating) list = list.filter(sv => (DB.provider(sv.pid)?.rating || 0) >= state.rating);
      if (state.maxPrice) list = list.filter(sv => sv.price <= state.maxPrice);
      if (state.availableOnly) list = list.filter(sv => DB.provider(sv.pid)?.available);
      if (state.verifiedOnly) list = list.filter(sv => DB.provider(sv.pid)?.verified);
      if (state.city) list = list.filter(sv => DB.provider(sv.pid)?.city === state.city);
      if (state.sort === 'priceAsc') list.sort((a, b) => a.price - b.price);
      if (state.sort === 'priceDesc') list.sort((a, b) => b.price - a.price);
      if (state.sort === 'rating') list.sort((a, b) => (DB.provider(b.pid)?.rating || 0) - (DB.provider(a.pid)?.rating || 0));
      if (state.sort === 'popular') list.sort((a, b) => b.orders - a.orders);
    } else {
      list = DB.providers().filter(p => {
        if (state.q && !(p.name.includes(state.q) || p.title.includes(state.q))) return false;
        if (state.cat && p.cat !== state.cat) return false;
        if (state.rating && p.rating < state.rating) return false;
        if (state.availableOnly && !p.available) return false;
        if (state.verifiedOnly && !p.verified) return false;
        if (state.city && p.city !== state.city) return false;
        return true;
      });
      if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
      if (state.sort === 'popular') list.sort((a, b) => b.jobs - a.jobs);
    }
    return list;
  }
  let resultsTok = 0;
  async function renderResults() {
    const tok = ++resultsTok;
    const box = $('#results');
    box.innerHTML = skelCards(6);
    await sleep(450);
    if (tok !== resultsTok) return;
    const list = applyFilters();
    $('#r-count').textContent = `${list.length} ${state.mode === 'services' ? 'خدمة' : 'حرفي'} متاحة`;
    const shown = list.slice(0, state.visible);
    if (!shown.length) {
      mount(box, emptyHTML('search', 'لا توجد نتائج', 'جرّب تعديل الفلاتر أو البحث بكلمات مختلفة.', `<button class="btn b-soft b-sm" id="reset-filters">إعادة ضبط الفلاتر</button>`));
      $('#reset-filters').onclick = resetFilters;
      $('#load-more').hidden = true;
      return;
    }
    mount(box, shown.map(item => {
      if (state.mode === 'services') { const p = DB.provider(item.pid); return serviceCardHTML(item, p, DB.favs().includes(item.id)); }
      return providerCardHTML(item);
    }).join(''));
    $('#load-more').hidden = state.visible >= list.length;
    $('#load-more').onclick = () => { state.visible += 8; renderResults(); };
  }
  function updateActiveChips() {
    const chips = [];
    if (state.cat) chips.push({ label: categoryLabel(state.cat), key: 'cat' });
    if (state.rating) chips.push({ label: `تقييم ${state.rating}+`, key: 'rating' });
    if (state.maxPrice) chips.push({ label: `حتى ${money(state.maxPrice)}`, key: 'maxPrice' });
    if (state.availableOnly) chips.push({ label: 'متاح الآن', key: 'availableOnly' });
    if (state.verifiedOnly) chips.push({ label: 'موثق فقط', key: 'verifiedOnly' });
    if (state.city) chips.push({ label: state.city, key: 'city' });
    const box = $('#active-filters');
    if (!chips.length) { box.innerHTML = ''; return; }
    box.innerHTML = chips.map(c => `<button class="chip on" data-rm="${c.key}">${esc(c.label)} ${icon('x', 'icn-sm')}</button>`).join('') +
      `<button class="chip" id="clear-all">مسح الكل</button>`;
    injectIcons(box);
    $$('[data-rm]', box).forEach(b => b.onclick = () => { state[b.dataset.rm] = b.dataset.rm === 'availableOnly' || b.dataset.rm === 'verifiedOnly' ? false : (b.dataset.rm === 'maxPrice' ? 0 : ''); syncInputs(); updateActiveChips(); state.visible = 8; renderResults(); });
    $('#clear-all').onclick = resetFilters;
  }
  function syncInputs() {
    $('#browse-cat').value = state.cat; $('#browse-city').value = state.city;
    $('[data-f-rating]').value = state.rating;
    $('#f-price').value = state.maxPrice; $('#price-out').textContent = state.maxPrice ? money(state.maxPrice) : 'بدون حد';
    $('#f-avail').checked = state.availableOnly; $('#f-avail').closest('.switch').classList.toggle('on', state.availableOnly);
    $('#f-verified').checked = state.verifiedOnly; $('#f-verified').closest('.switch').classList.toggle('on', state.verifiedOnly);
    $('#browse-sort').value = state.sort;
  }
  function resetFilters() {
    state.q = state.cat = state.city = ''; state.rating = 0; state.maxPrice = 0;
    state.availableOnly = state.verifiedOnly = false; state.sort = 'popular'; state.visible = 8;
    $('#browse-q').value = ''; syncInputs(); updateActiveChips(); renderResults();
  }
  /* events */
  let qTimer;
  $('#browse-q').addEventListener('input', () => { clearTimeout(qTimer); qTimer = setTimeout(() => { state.q = $('#browse-q').value.trim(); state.visible = 8; renderResults(); }, 350); });
  $('#browse-cat').addEventListener('change', (e) => { state.cat = e.target.value; state.visible = 8; renderResults(); updateActiveChips(); });
  $('#browse-city').addEventListener('change', (e) => { state.city = e.target.value; state.visible = 8; renderResults(); updateActiveChips(); });
  $('#browse-sort').addEventListener('change', (e) => { state.sort = e.target.value; renderResults(); });
  $('#f-price').addEventListener('input', (e) => { state.maxPrice = +e.target.value; $('#price-out').textContent = state.maxPrice ? money(state.maxPrice) : 'بدون حد'; });
  $('#f-price').addEventListener('change', () => { state.visible = 8; renderResults(); updateActiveChips(); });
  $$('.f-group .switch').forEach(sw => sw.addEventListener('click', () => {
    const inp = $('input', sw); inp.checked = !inp.checked; sw.classList.toggle('on', inp.checked);
    if (inp.id === 'f-avail') state.availableOnly = inp.checked;
    if (inp.id === 'f-verified') state.verifiedOnly = inp.checked;
    state.visible = 8; renderResults(); updateActiveChips();
  }));
  $$('[data-f-rating]').forEach(r => r.addEventListener('change', () => { state.rating = +r.value; state.visible = 8; renderResults(); updateActiveChips(); }));
  $('#filters-reset') && ($('#filters-reset').onclick = resetFilters);
  /* mobile filter toggle */
  const fBox = $('#filters-box');
  $('#filters-toggle') && $('#filters-toggle').addEventListener('click', () => fBox.classList.toggle('open'));
  renderResults();
}

/* ---------- صفحة الحرفي العامة ---------- */
function initProvider() {
  const params = new URLSearchParams(location.search);
  const p = DB.provider(params.get('id'));
  const root = $('#provider-root');
  if (!p) { mount(root, emptyHTML('alert', 'الحرفي غير موجود', 'ربما تم حذف الحساب أو أن الرابط غير صحيح.', `<a class="btn b-primary b-sm" href="browse.html">تصفح الحرفيين</a>`)); return; }
  const rat = providerRating(p);
  const revs = DB.reviews().filter(r => r.pid === p.id && r.status === 'approved');
  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  revs.forEach(r => { if (counts[r.rating] !== undefined) counts[r.rating]++; });
  const maxCnt = Math.max(1, ...Object.values(counts));
  const svcs = DB.services().filter(sv => sv.pid === p.id);
  const isSelf = Session.get()?.providerId === p.id;
  const s = Session.get();
  const chatHref = !s ? 'auth.html?next=' + encodeURIComponent(relPath()) : s.role === 'provider' && s.providerId === p.id ? 'provider-chat.html' : 'client-chat.html?peer=' + p.id;
  mount(root, `
    <div class="prof-cover"></div>
    <div class="container" style="padding-top:0">
      <div class="prof-card">
        <div class="prof-head">
          ${avatarHTML(p.name, 'xl')}
          <div class="prof-info">
            <h1>${esc(p.name)} ${p.verified ? `<span title="حساب موثق" style="color:var(--accent-500);display:inline-flex">${icon('shield-check')}</span>` : ''}</h1>
            <div class="sub">${esc(p.title)} · ${esc(p.city)} — ${esc(p.area)}</div>
            <div class="prof-meta">
              <span>${icon('clock', 'icn-sm')} ${p.resp}</span>
              <span>${icon('map-pin', 'icn-sm')} ${esc(p.area)}</span>
              <span>${icon('calendar', 'icn-sm')} عضو منذ ${p.member}</span>
              ${p.available ? `<span class="badge b-success"><span class="pulse"></span> متاح الآن</span>` : ''}
            </div>
            <div class="skills" style="margin-top:14px">${p.skills.map(sk => `<span class="chip">${esc(sk)}</span>`).join('')}</div>
          </div>
          <div class="prof-actions">
            ${isSelf ? `<a class="btn b-soft" href="provider-profile.html">${icon('edit', 'icn-sm')} تعديل ملفي</a>`
              : `<button class="btn b-primary" id="req-btn">${icon('plus', 'icn-sm')} اطلب خدمة</button>
                 <a class="btn b-outline" href="${chatHref}">${icon('chat', 'icn-sm')} راسل الحرفي</a>`}
          </div>
        </div>
        <div class="prof-stats">
          <div class="ps-item"><div class="v">${icon('star')} ${rat.avg.toFixed(1)}</div><div class="l">من ${rat.count} تقييم</div></div>
          <div class="ps-item"><div class="v">${p.jobs.toLocaleString('en-US')}</div><div class="l">مهمة منجزة</div></div>
          <div class="ps-item"><div class="v">${p.years}</div><div class="l">سنوات خبرة</div></div>
          <div class="ps-item"><div class="v">${p.ontime}%</div><div class="l">الالتزام بالمواعيد</div></div>
        </div>
      </div>
      <div data-tabs style="margin-top:26px">
        <div class="tabs" style="background:var(--surface);border:1px solid var(--line);border-radius:14px 14px 0 0;padding:6px 10px 0;border-bottom:0">
          <button class="tab-btn on" data-tab="services">${icon('grid', 'icn-sm')} الخدمات <span class="cnt">${svcs.length}</span></button>
          <button class="tab-btn" data-tab="reviews">${icon('star', 'icn-sm')} التقييمات <span class="cnt">${rat.count}</span></button>
          <button class="tab-btn" data-tab="about">${icon('user', 'icn-sm')} عن الحرفي</button>
        </div>
        <div class="card" style="border-radius:0 0 14px 14px">
          <div class="card pad" data-panel="services">
            ${svcs.length ? `<div class="grid g-auto">${svcs.map(sv => `
              <div class="card pad" style="display:flex;flex-direction:column;gap:10px">
                <h3 style="font-size:16px">${esc(sv.title)}</h3>
                <p class="small muted" style="min-height:44px">${esc(sv.desc)}</p>
                <div class="small bold" style="display:flex;gap:14px;color:var(--ink-500)"><span>${icon('clock', 'icn-sm')} ${sv.dur}</span><span>${icon('briefcase', 'icn-sm')} ${sv.orders} طلب</span></div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto">
                  <div class="num bold" style="color:var(--brand-700);font-size:18px">${money(sv.price)} <span class="small muted">/ ${sv.unit}</span></div>
                  ${!isSelf ? `<button class="btn b-primary b-sm" data-ask="${sv.id}">اطلب</button>` : ''}
                </div>
              </div>`).join('')}</div>` : emptyHTML('grid', 'لا توجد خدمات بعد', 'لم يقم الحرفي بإضافة خدمات حتى الآن.')}
          </div>
          <div class="card pad" data-panel="reviews" hidden>
            <div class="grid" style="grid-template-columns:1fr;gap:26px">
              <div style="display:flex;gap:22px;align-items:center;flex-wrap:wrap">
                <div style="text-align:center">
                  <div class="num" style="font-size:44px;font-weight:900;color:var(--ink-900);line-height:1">${rat.avg.toFixed(1)}</div>
                  ${starsHTML(rat.avg, true)}
                  <div class="small muted" style="margin-top:6px">${rat.count} تقييم</div>
                </div>
                <div class="rate-break" style="flex:1;min-width:220px">
                  ${[5, 4, 3, 2, 1].map(n => `<div class="rb-row">${n} ${icon('star', 'icn-sm')}
                    <div class="rb-track"><div class="rb-fill" style="width:${(counts[n] / maxCnt) * 100}%"></div></div>
                    <span class="rb-pct">${counts[n]}</span></div>`).join('')}
                </div>
              </div>
              <div id="rev-list">
                ${revs.length ? revs.map(r => reviewItemHTML(r)).join('') : emptyHTML('star', 'لا توجد تقييمات بعد', 'كن أول من يقيّم هذا الحرفي بعد إتمام خدمتك.')}
              </div>
            </div>
          </div>
          <div class="card pad" data-panel="about" hidden>
            <h3 style="margin-bottom:10px">نبذة عن ${esc(p.name.split(' ')[0])}</h3>
            <p style="color:var(--ink-700);max-width:72ch">${esc(p.bio)}</p>
            <hr class="divider">
            <div class="grid g-2" style="gap:12px">
              <div class="addr-card"><span class="a-ic">${icon('map-pin')}</span><div><div class="a-title">منطقة الخدمة</div><div class="a-body">${esc(p.city)} — ${esc(p.area)} والأحياء المجاورة</div></div></div>
              <div class="addr-card"><span class="a-ic">${icon('clock')}</span><div><div class="a-title">مواعيد العمل</div><div class="a-body">السبت — الخميس، من 9 صباحًا حتى 9 مساءً</div></div></div>
              <div class="addr-card"><span class="a-ic">${icon('shield-check')}</span><div><div class="a-title">الضمان</div><div class="a-body">ضمان على جميع الأعمال حسب نوع الخدمة</div></div></div>
              <div class="addr-card"><span class="a-ic">${icon('wallet')}</span><div><div class="a-title">طرق الدفع</div><div class="a-body">كاش عند التسليم أو محفظة حرفتي</div></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>`);
  initTabs($('[data-tabs]'));
  const openWizard = (sid) => {
    if (!Session.get()) { location.href = 'auth.html?next=' + encodeURIComponent(relPath() + (sid ? '&service=' + sid : '')); return; }
    RequestWizard.open({ providerId: p.id, serviceId: sid || params.get('service') || null });
  };
  $('#req-btn') && ($('#req-btn').onclick = () => openWizard());
  $$('[data-ask]', root).forEach(b => b.onclick = () => openWizard(b.dataset.ask));
  if (params.get('service') && Session.get() && !isSelf) setTimeout(() => openWizard(params.get('service')), 500);
}
function reviewItemHTML(r, showStatus = false) {
  const p = DB.provider(r.pid);
  return `<div class="review-item">
    ${avatarHTML(r.name, 'md')}
    <div class="ri-body">
      <div class="ri-head">
        <span class="ri-name">${esc(r.name)}</span>
        ${starsHTML(r.rating)}
        <span class="ri-date">${fmtDate(r.date)}</span>
        ${showStatus ? statusBadge(r.status === 'approved' ? 'completed' : r.status === 'pending' ? 'pending' : 'cancelled') : ''}
        ${p ? `<span class="small muted">على خدمة لدى <a href="provider.html?id=${p.id}" style="color:var(--brand-600);font-weight:700">${esc(p.name)}</a></span>` : ''}
      </div>
      <p class="ri-text">${esc(r.text)}</p>
      <span class="ri-serv">${esc(r.service || 'خدمة عامة')}</span>
      ${r.reply ? `<div class="ri-reply"><b>رد الحرفي:</b> ${esc(r.reply)}</div>` : ''}
    </div>
  </div>`;
}

/* ---------- معالج طلب الخدمة (Modal + صفحة) ---------- */
const RequestWizard = (() => {
  const CITIES = ['القاهرة', 'الجيزة', 'الإسكندرية', 'المنصورة', 'طنطا', 'أسيوط'];
  const SLOTS = [['صباحًا', '9:00 - 12:00'], ['ظهرًا', '12:00 - 3:00'], ['عصرًا', '3:00 - 6:00'], ['مساءً', '6:00 - 9:00']];
  function stepsHTML(step) {
    const labels = ['الخدمة', 'الموعد', 'التأكيد'];
    return `<div class="wiz-steps">${labels.map((l, i) => `
      <div class="ws ${i < step - 1 ? 'done' : ''} ${i === step - 1 ? 'on' : ''}">
        <span class="ws-dot">${i < step - 1 ? icon('check', 'icn-sm') : i + 1}</span>
        <span class="ws-lab">${l}</span>
        ${i < 2 ? '<span class="ws-line"></span>' : ''}
      </div>`).join('')}</div>`;
  }
  function render(state, step) {
    const body = $('#wiz-body'), foot = $('#wiz-foot');
    if (step === 1) {
      const provs = state.providerId ? [DB.provider(state.providerId)] : DB.providers().filter(p => p.cat === state.cat);
      const svcs = DB.services().filter(sv => sv.pid === (state.providerId || '')) ;
      let inner = '';
      if (!state.providerId) {
        inner = `<div class="field"><label>التصنيف</label><select class="select" id="w-cat">${[''].concat(window.HERFATI.categories.map(c => c.id)).map(c => `<option value="${c}" ${c === state.cat ? 'selected' : ''}>${c ? categoryLabel(c) : 'اختر التصنيف...'}</option>`).join('')}</select></div>
          <div class="field"><label>اختر الحرفي</label><div class="grid g-2" id="w-providers">
          ${provs.map(p => `<div class="opt-card ${state.providerId === p.id ? 'on' : ''}" data-pid="${p.id}">
            ${avatarHTML(p.name, 'md')}<div><div class="t">${esc(p.name)}</div><div class="d">${Number(p.rating).toFixed(1)} ★ · ${p.jobs} مهمة</div></div>
            <span class="price">${money(p.price)}+</span><span class="radio"></span></div>`).join('')}
          </div></div>`;
      }
      inner += `<div class="field"><label>اختر الخدمة</label><div id="w-services" class="grid g-2">
        ${svcs.length ? svcs.map(sv => `<div class="opt-card ${state.serviceId === sv.id ? 'on' : ''}" data-sid="${sv.id}">
          <div><div class="t">${esc(sv.title)}</div><div class="d">${sv.dur} · ${sv.orders} طلب</div></div>
          <span class="price">${money(sv.price)}</span><span class="radio"></span></div>`).join('') : `<p class="muted small">اختر حرفيًا أولًا لعرض خدماته</p>`}
      </div></div>`;
      mount(body, inner);
      const catSel = $('#w-cat');
      catSel && (catSel.onchange = () => { state.cat = catSel.value; state.providerId = null; state.serviceId = null; render(state, step); });
      $$('#w-providers .opt-card').forEach(c => c.onclick = () => { state.providerId = c.dataset.pid; state.serviceId = null; render(state, step); });
      $$('#w-services .opt-card').forEach(c => c.onclick = () => { state.serviceId = c.dataset.sid; $$('#w-services .opt-card').forEach(x => x.classList.remove('on')); c.classList.add('on'); });
      foot.innerHTML = `<button class="btn b-ghost" data-wiz-close>إلغاء</button><span class="spacer"></span>
        <button class="btn b-primary" id="w-next" disabled>التالي ${icon('chevron-left', 'icn-sm')}</button>`;
      const nxt = $('#w-next');
      const upd = () => nxt.disabled = !(state.providerId && state.serviceId);
      upd();
      nxt.onclick = () => render(state, 2);
      body.addEventListener('click', upd);
    } else if (step === 2) {
      const minD = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
      mount(body, `
        <div class="form-grid">
          <div class="field"><label>يوم الخدمة</label><input type="date" class="input" id="w-date" min="${minD}" value="${state.date || minD}"></div>
          <div class="field"><label>المدينة</label><select class="select" id="w-city">${CITIES.map(c => `<option ${c === state.city ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
        </div>
        <div class="field"><label>الفترة المناسبة</label><div class="slot-grid" id="w-slots">${SLOTS.map(sl => `<div class="slot ${state.slot === sl[0] ? 'on' : ''}" data-slot="${sl[0]}"><div class="t">${sl[0]}</div><div class="d">${sl[1]}</div></div>`).join('')}</div></div>
        <div class="field"><label>العنوان بالتفصيل</label><textarea class="textarea" id="w-address" placeholder="اسم الشارع، رقم العمارة، الدور والشقة...">${esc(state.address || '')}</textarea></div>
        <div class="field"><label>ملاحظات إضافية (اختياري)</label><textarea class="textarea" id="w-note" placeholder="مثال: العطل بدأ من يومين، أو أي تفاصيل تساعد الحرفي">${esc(state.note || '')}</textarea></div>`);
      $('#w-date').onchange = (e) => state.date = e.target.value;
      $('#w-city').onchange = (e) => state.city = e.target.value;
      $('#w-address').oninput = (e) => state.address = e.target.value;
      $('#w-note').oninput = (e) => state.note = e.target.value;
      $$('#w-slots .slot').forEach(sl => sl.onclick = () => { state.slot = sl.dataset.slot; $$('#w-slots .slot').forEach(x => x.classList.toggle('on', x === sl)); });
      foot.innerHTML = `<button class="btn b-ghost" id="w-back">${icon('chevron-right', 'icn-sm')} السابق</button><span class="spacer"></span>
        <button class="btn b-primary" id="w-next2">مراجعة الطلب ${icon('chevron-left', 'icn-sm')}</button>`;
      $('#w-back').onclick = () => render(state, 1);
      $('#w-next2').onclick = () => {
        if (!state.date) return toast('اختر يوم الخدمة', 'error');
        if (!state.address || state.address.trim().length < 8) return toast('اكتب عنوانًا تفصيليًا واضحًا', 'error');
        render(state, 3);
      };
    } else {
      const sv = DB.service(state.serviceId), p = DB.provider(state.providerId);
      mount(body, `
        <div class="card pad" style="background:var(--bg-soft)">
          <div class="sum-line"><span class="l">الخدمة</span><span class="v">${esc(sv.title)}</span></div>
          <div class="sum-line"><span class="l">الحرفي</span><span class="v">${esc(p.name)}</span></div>
          <div class="sum-line"><span class="l">الموعد</span><span class="v">${fmtDateFull(state.date)} — ${esc(state.slot || 'صباحًا')}</span></div>
          <div class="sum-line"><span class="l">العنوان</span><span class="v" style="max-width:55%;text-align:left">${esc(state.address)}</span></div>
          <div class="sum-total sum-line"><span>الإجمالي</span><span class="v">${money(sv.price)}</span></div>
        </div>
        <div class="field" style="margin-top:16px"><label>طريقة الدفع</label>
          <div class="grid g-2">
            <div class="opt-card on" data-pay="كاش عند التسليم">${icon('wallet')}<div><div class="t">كاش عند التسليم</div><div class="d">ادفع للحرفي بعد إتمام العمل</div></div><span class="radio"></span></div>
            <div class="opt-card" data-pay="محفظة حرفتي">${icon('shield-check')}<div><div class="t">محفظة حرفتي</div><div class="d">دفع آمن ومضمون عبر المنصة</div></div><span class="radio"></span></div>
          </div>
        </div>
        <p class="tiny muted" style="display:flex;gap:6px;align-items:center;margin-top:12px">${icon('shield', 'icn-sm')} طلبك محمي بضمان حرفتي — لا تدفع أي مبلغ قبل إتمام الخدمة.</p>`);
      $$('.opt-card[data-pay]').forEach(c => c.onclick = () => { state.pay = c.dataset.pay; $$('.opt-card[data-pay]').forEach(x => x.classList.toggle('on', x === c)); });
      foot.innerHTML = `<button class="btn b-ghost" id="w-back2">${icon('chevron-right', 'icn-sm')} السابق</button><span class="spacer"></span>
        <button class="btn b-accent" id="w-submit">${icon('check', 'icn-sm')} تأكيد الطلب</button>`;
      $('#w-back2').onclick = () => render(state, 2);
      $('#w-submit').onclick = () => submit(state);
    }
  }
  function submit(state) {
    const sv = DB.service(state.serviceId), p = DB.provider(state.providerId);
    const s = Session.get();
    const orders = DB.orders();
    const order = {
      id: 'HRF-' + (10000 + Math.floor(Math.random() * 9000)),
      cid: s.id || 'c1', clientName: s.name || 'زائر',
      pid: p.id, sid: sv.id, title: sv.title, price: sv.price,
      pay: state.pay || 'كاش عند التسليم', status: 'pending',
      createdAt: nowISO(), date: state.date, slot: (state.slot || 'صباحًا') + (state.slot === 'مساءً' ? ' (6-9)' : state.slot === 'ظهرًا' ? ' (12-3)' : state.slot === 'عصرًا' ? ' (3-6)' : ' (9-12)'),
      city: state.city || p.city, address: state.address, note: state.note || '', reviewed: false,
      events: [{ t: nowISO(), text: 'تم إنشاء الطلب' }],
    };
    orders.unshift(order); DB.saveOrders(orders);
    /* إشعار للحرفي */
    const notifs = DB.notifs();
    notifs.unshift({ id: uid('n'), role: 'provider', type: 'order', title: 'طلب جديد 📥', body: `طلب جديد من "${order.clientName}" — ${sv.title} بقيمة ${money(sv.price)}. رد خلال ساعة للحفاظ على نسبة استجابتك.`, time: nowISO(), read: false, link: 'provider-orders.html' });
    DB.saveNotifs(notifs);
    const box = $('#wiz-box');
    mount(box, `<div class="text-center" style="padding:12px 4px">
      <div class="success-pop">${icon('check')}</div>
      <h2 style="font-size:22px">تم إرسال طلبك بنجاح 🎉</h2>
      <p class="muted" style="margin:8px auto 4px;max-width:44ch">رقم الطلب <b class="num">${order.id}</b><br>سنخطرك فور قبول ${esc(p.name.split(' ')[0])} للطلب.</p>
      <div style="display:flex;gap:10px;justify-content:center;margin-top:18px;flex-wrap:wrap">
        <button class="btn b-primary" data-wiz-close>متابعة الطلب</button>
        <a class="btn b-outline" href="client-chat.html?peer=${p.id}">${icon('chat', 'icn-sm')} راسل الحرفي</a>
      </div></div>`);
    $('#wiz-foot').innerHTML = '';
  }
  function open(opts) {
    const state = { providerId: opts.providerId || null, serviceId: opts.serviceId || null, cat: '', date: new Date(Date.now() + 864e5).toISOString().slice(0, 10), slot: 'صباحًا', city: 'القاهرة', address: '', note: '', pay: 'كاش عند التسليم' };
    const m = openModal(`<div class="m-head"><h3>طلب خدمة جديدة</h3><button class="m-close" data-close>${icon('x')}</button></div>
      <div class="m-body" id="wiz-box">${stepsHTML(1)}<div id="wiz-body"></div></div>
      <div class="m-foot" id="wiz-foot"></div>`, { lg: true });
    render(state, 1);
    return m;
  }
  return { open };
})();

/* ---------- تسجيل الدخول / إنشاء حساب ---------- */
const DEMO_ACCOUNTS = [
  { label: 'عميل تجريبي', role: 'client', email: 'ahmed@demo.com', pass: '123456', ic: 'user' },
  { label: 'حرفي تجريبي', role: 'provider', email: 'provider@demo.com', pass: '123456', ic: 'briefcase' },
  { label: 'أدمن المنصة', role: 'admin', email: 'admin@herfati.com', pass: 'admin123', ic: 'shield-check' },
];
function initAuth() {
  const params = new URLSearchParams(location.search);
  const startMode = params.get('mode') === 'register' ? 'register' : 'login';
  let role = params.get('role') === 'provider' ? 'provider' : 'client';
  const mode = { cur: startMode };
  const tabs = $$('.auth-tabs .at');
  const loginBox = $('#login-box'), regBox = $('#reg-box');
  const roleCards = $$('.role-cards .rc');
  function setMode(m) {
    mode.cur = m;
    tabs.forEach(t => t.classList.toggle('on', t.dataset.mode === m));
    loginBox.hidden = m !== 'login';
    regBox.hidden = m !== 'register';
    roleCards.forEach(rc => rc.classList.toggle('on', rc.dataset.role === role));
  }
  function setRole(r) { role = r; roleCards.forEach(rc => rc.classList.toggle('on', rc.dataset.role === r)); }
  tabs.forEach(t => t.onclick = () => setMode(t.dataset.mode));
  roleCards.forEach(rc => rc.onclick = () => setRole(rc.dataset.role));
  /* toggle passwords */
  $$('.pass-tog').forEach(b => b.onclick = () => {
    const inp = $(b.dataset.for);
    inp.type = inp.type === 'password' ? 'text' : 'password';
    b.innerHTML = icon(inp.type === 'password' ? 'eye' : 'lock', 'icn-sm');
  });
  function afterLogin(u) {
    Session.set(u);
    toast(`أهلًا بعودتك، ${u.name} 👋`);
    setTimeout(() => {
      const next = params.get('next');
      let target = homeOf(u.role);
      if (next) {
        const isRolePage = /^(client|provider|admin)-/.test(next);
        target = isRolePage ? (next.startsWith(u.role + '-') ? next : homeOf(u.role)) : next;
      }
      location.href = target;
    }, 600);
  }
  /* login */
  $('#login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#l-email').value.trim(), pass = $('#l-pass').value;
    const fEmail = $('#l-email').closest('.field'), fPass = $('#l-pass').closest('.field');
    fEmail.classList.remove('invalid'); fPass.classList.remove('invalid');
    let ok = true;
    if (!/^\S+@\S+\.\S+$/.test(email)) { fEmail.classList.add('invalid'); ok = false; }
    if (!pass) { fPass.classList.add('invalid'); ok = false; }
    if (!ok) return;
    const users = DB.users();
    const u = users.find(x => x.email === email && x.pass === pass) || (email === 'provider@demo.com' && pass === '123456' ? { id: 'p1', name: 'أحمد سمير', email, role: 'provider', providerId: 'p1' } : null) || (email === 'admin@herfati.com' && pass === 'admin123' ? { id: 'a1', name: 'مدير المنصة', email, role: 'admin' } : null);
    if (!u) { toast('البريد الإلكتروني أو كلمة المرور غير صحيحة', 'error'); return; }
    const base = DB.providers().find(p => p.id === u.providerId);
    afterLogin({ ...u, name: u.name || base?.name || 'مستخدم' });
  });
  /* register */
  $('#reg-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#r-name').value.trim(), phone = $('#r-phone').value.trim(),
      email = $('#r-email').value.trim(), pass = $('#r-pass').value;
    const fields = { '#r-name': name.length >= 3, '#r-phone': /^01\d{9}$/.test(phone), '#r-email': /^\S+@\S+\.\S+$/.test(email), '#r-pass': pass.length >= 6 };
    let ok = true;
    Object.entries(fields).forEach(([sel, valid]) => { $(sel).closest('.field').classList.toggle('invalid', !valid); if (!valid) ok = false; });
    if (!$('#r-agree').checked) { toast('يجب الموافقة على الشروط والأحكام', 'error'); ok = false; }
    if (!ok) return;
    const users = DB.users();
    if (users.some(x => x.email === email)) { toast('هذا البريد مسجل بالفعل — سجّل الدخول', 'error'); return; }
    const u = { id: uid('u'), name, phone, email, pass, role, joined: new Date().toISOString().slice(0, 10) };
    if (role === 'provider') {
      u.providerId = uid('p');
      const provs = DB.providers();
      provs.push({ id: u.providerId, name, title: 'حرفي جديد', cat: 'plumbing', city: 'القاهرة', area: '', rating: 5, reviews: 0, jobs: 0, years: 0, price: 100, verified: false, featured: false, available: true, resp: 'يرد خلال ~ساعة', ontime: 100, member: new Date().getFullYear(), phone, email, plan: 'free', status: 'pending', bio: '', skills: [] });
      DB.saveProviders(provs);
    }
    users.push(u); DB.saveUsers(users);
    afterLogin(u);
  });
  /* demo quick login */
  const demoBox = $('#demo-box');
  if (demoBox) mount(demoBox, DEMO_ACCOUNTS.map(a => `
    <button class="btn b-outline b-sm" data-demo="${a.role}">${icon(a.ic, 'icn-sm')} ${a.label}</button>`).join(''));
  $$('[data-demo]').forEach(b => b.onclick = () => {
    const a = DEMO_ACCOUNTS.find(x => x.role === b.dataset.demo);
    const u = a.role === 'client' ? DB.users().find(x => x.email === a.email) :
      a.role === 'provider' ? { id: 'p1', name: 'أحمد سمير', email: a.email, role: 'provider', providerId: 'p1' } :
      { id: 'a1', name: 'مدير المنصة', email: a.email, role: 'admin' };
    afterLogin(u);
  });
  /* forgot password */
  $('#forgot-link') && ($('#forgot-link').onclick = (e) => {
    e.preventDefault();
    openModal(`<div class="m-head"><h3>استعادة كلمة المرور</h3><button class="m-close" data-close>${icon('x')}</button></div>
      <div class="m-body">
        <div class="field"><label>البريد الإلكتروني</label><input class="input" id="f-email" type="email" placeholder="name@example.com"></div>
        <p class="tiny muted">سنرسل لك رابط إعادة تعيين كلمة المرور.</p>
      </div>
      <div class="m-foot"><button class="btn b-ghost b-sm" data-close>إلغاء</button><button class="btn b-primary b-sm" id="f-send">إرسال الرابط</button></div>`);
    $('#f-send').onclick = () => {
      const v = $('#f-email').value.trim();
      if (!/^\S+@\S+\.\S+$/.test(v)) return toast('أدخل بريدًا صحيحًا', 'error');
      toast('تم إرسال رابط إعادة التعيين إلى بريدك', 'info');
      $('.modal-backdrop').remove();
    };
  });
  setMode(startMode);
}

/* ==========================================================================
   CLIENT PAGES
   ========================================================================== */

/* ---------- لوحة العميل ---------- */
function initClientDashboard() {
  const s = Session.get();
  const my = DB.orders().filter(o => o.cid === (s.id || 'c1') || o.clientName === s.name);
  const active = my.filter(o => ['pending', 'accepted', 'in_progress'].includes(o.status));
  const done = my.filter(o => o.status === 'completed');
  const root = $('#dash-root');
  mount(root, `
    <div class="welcome-card" data-animate>
      <div>
        <h2>${greeting()}، ${esc(s.name.split(' ')[0])} 👋</h2>
        <p>عندك ${active.length ? `<b>${active.length} طلبات نشطة</b>` : '<b>لا توجد طلبات نشطة</b>'} حاليًا — ${active.length ? 'تابع حالتها لحظة بلحظة.' : 'ابدأ بطلب أول خدمة لك اليوم.'}</p>
        <div class="wc-actions">
          <a class="btn b-accent" href="client-request.html">${icon('plus', 'icn-sm')} اطلب خدمة جديدة</a>
          <a class="btn b-white b-sm" href="client-orders.html">${icon('briefcase', 'icn-sm')} طلباتي</a>
        </div>
      </div>
      <div class="grid g-2" style="min-width:min(340px,100%)">
        <div class="mini-stat" style="background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.15)"><span class="v" style="color:#fff">${active.length}</span><span class="l" style="color:#B7CBC2">${icon('briefcase', 'icn-sm')} طلبات نشطة</span></div>
        <div class="mini-stat" style="background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.15)"><span class="v" style="color:#fff">${done.length}</span><span class="l" style="color:#B7CBC2">${icon('check-circle', 'icn-sm')} مكتملة</span></div>
      </div>
    </div>
    <div style="margin-top:26px" data-animate>
      <div class="section-title">${icon('briefcase')} طلباتك النشطة</div>
      <div id="dash-orders" class="grid" style="gap:14px"></div>
    </div>
    <div style="margin-top:30px">
      <div class="sec-head"><div><span class="kicker">مقترحات لك</span><h2>حرفيون نرشحهم لك</h2></div>
        <a class="link-more" href="browse.html?mode=providers">كل الحرفيين ${icon('chevron-left', 'icn-sm')}</a></div>
      <div class="grid g-auto" id="dash-rec"></div>
    </div>
    <div class="tip-card" style="margin-top:30px" data-animate>
      <span class="t-ic">${icon('sparkles')}</span>
      <div><h4>خصم 20% على طلبك التالي 🎁</h4><p>استخدم كود <b class="kbd">HERFATI20</b> عند تأكيد أي طلب جديد واحصل على خصم فوري.</p></div>
    </div>`);
  const box = $('#dash-orders');
  if (active.length) mount(box, active.slice(0, 3).map(o => clientOrderCardHTML(o)).join(''));
  else mount(box, `<div class="card pad" style="grid-column:1/-1">${emptyHTML('briefcase', 'لا توجد طلبات نشطة', 'ابدأ الآن واطلب خدمتك الأولى من أفضل الحرفيين في منطقتك.', `<a class="btn b-primary b-sm" href="client-request.html">${icon('plus', 'icn-sm')} اطلب خدمة</a>`)}</div>`);
  const rec = DB.providers().filter(p => p.featured || p.verified).slice(0, 4);
  mount($('#dash-rec'), rec.map(providerCardHTML).join(''));
}

function clientOrderCardHTML(o) {
  const p = DB.provider(o.pid);
  return `<div class="order-card">
    <div class="oc-head"><span class="oc-id">#${o.id}</span>${statusBadge(o.status)}</div>
    <div class="oc-body">
      <div class="oc-serv">
        <span style="width:52px;height:52px;border-radius:14px;background:var(--brand-50);display:grid;place-items:center;color:var(--brand-600);flex:none">${icon('wrench')}</span>
        <div>
          <div class="t">${esc(o.title)}</div>
          <div class="d">
            <span>${icon('user', 'icn-sm')} ${p ? esc(p.name) : ''}</span>
            <span>${icon('calendar', 'icn-sm')} ${fmtDate(o.date)}</span>
            <span>${icon('clock', 'icn-sm')} ${esc(o.slot)}</span>
          </div>
        </div>
        <div class="oc-side"><span class="oc-price">${money(o.price)}</span><span class="tiny muted">${esc(o.pay)}</span></div>
      </div>
      ${orderStepsHTML(o.status)}
    </div>
    <div class="oc-foot">
      <a class="btn b-ghost b-sm" href="client-chat.html?peer=${o.pid}">${icon('chat', 'icn-sm')} المحادثة</a>
      <div class="oc-actions">
        ${o.status === 'pending' ? `<button class="btn b-outline b-sm" data-cancel="${o.id}">إلغاء الطلب</button>` : ''}
        ${o.status === 'completed' && !o.reviewed ? `<button class="btn b-accent b-sm" data-rate="${o.id}">${icon('star', 'icn-sm')} قيّم الخدمة</button>` : ''}
        ${o.status === 'completed' ? `<button class="btn b-soft b-sm" data-reorder="${o.id}">${icon('refresh', 'icn-sm')} أعد الطلب</button>` : ''}
        <button class="btn b-outline b-sm" data-details="${o.id}">التفاصيل</button>
      </div>
    </div>
  </div>`;
}
function orderTimelineHTML(o) {
  const p = DB.provider(o.pid);
  const base = [{ t: o.createdAt, title: 'تم إنشاء الطلب', body: `أرسلت طلبك إلى ${p ? esc(p.name) : 'الحرفي'} — ${esc(o.title)}` }];
  const byStatus = {
    pending: [], accepted: [{ t: o.createdAt, title: 'تم قبول الطلب', body: 'وافق الحرفي على تنفيذ الخدمة في الموعد المحدد' }],
    in_progress: [{ t: o.createdAt, title: 'تم قبول الطلب', body: 'وافق الحرفي على تنفيذ الخدمة' }, { t: o.date, title: 'بدأ التنفيذ', body: 'الحرفي بدأ تنفيذ الخدمة الآن' }],
    completed: [{ t: o.createdAt, title: 'تم قبول الطلب', body: 'وافق الحرفي على تنفيذ الخدمة' }, { t: o.date, title: 'بدأ التنفيذ', body: 'الحرفي بدأ تنفيذ الخدمة' }, { t: o.date, title: 'تم التسليم ✅', body: 'اكتملت الخدمة بنجاح — شكرًا لثقتك' }],
    cancelled: [{ t: o.createdAt, title: 'تم الإلغاء', body: 'تم إلغاء الطلب' }],
  };
  const evs = byStatus[o.status] || [];
  const all = [...base, ...evs];
  return `<div class="steps" style="margin-top:14px">${all.map((e, i) => `
    <div class="step ${i < all.length - 1 ? 'done' : 'now'}">
      <span class="s-dot">${icon('check', 'icn-sm')}</span>
      <div><div class="s-title">${e.title}</div><div class="s-time">${fmtDateFull(e.t)} · ${fmtTime(e.t)}</div>
      ${e.body ? `<div class="s-body">${esc(e.body)}</div>` : ''}</div>
    </div>`).join('')}</div>`;
}

/* ---------- طلبات العميل ---------- */
function initClientOrders() {
  const s = Session.get();
  let cur = 'all';
  let renderTok = 0;
  const tabs = $$('[data-tab]');
  function freshList() {
    return DB.orders().filter(o => (o.cid === (s.id || 'c1')) || o.clientName === s.name);
  }
  function render() {
    const tok = ++renderTok;
    const all = freshList();
    const counts = { all: all.length, active: all.filter(o => ['pending', 'accepted', 'in_progress'].includes(o.status)).length, completed: all.filter(o => o.status === 'completed').length, cancelled: all.filter(o => ['cancelled', 'declined'].includes(o.status)).length };
    $('#cnt-all').textContent = counts.all; $('#cnt-active').textContent = counts.active; $('#cnt-completed').textContent = counts.completed; $('#cnt-cancelled').textContent = counts.cancelled;
    const box = $('#orders-list');
    box.innerHTML = `<div class="grid" style="gap:14px">${skelCards(3)}</div>`;
    setTimeout(() => {
      if (tok !== renderTok) return;
      const latest = freshList();
      let list = latest;
      if (cur === 'active') list = latest.filter(o => ['pending', 'accepted', 'in_progress'].includes(o.status));
      if (cur === 'completed') list = latest.filter(o => o.status === 'completed');
      if (cur === 'cancelled') list = latest.filter(o => ['cancelled', 'declined'].includes(o.status));
      if (!list.length) {
        const map = {
          all: ['briefcase', 'لا توجد طلبات بعد', 'اطلب أول خدمة لك من أفضل الحرفيين.'],
          active: ['clock', 'لا توجد طلبات نشطة', 'كل طلباتك الحالية ستظهر هنا مع حالتها لحظة بلحظة.'],
          completed: ['check-circle', 'لا توجد طلبات مكتملة', 'عند اكتمال طلباتك ستجدها هنا مع إمكانية التقييم.'],
          cancelled: ['x', 'لا توجد طلبات ملغاة', 'الطلبات الملغاة ستظهر هنا.'],
        }[cur];
        mount(box, `<div class="card pad">${emptyHTML(map[0], map[1], map[2], cur === 'all' ? `<a class="btn b-primary b-sm" href="client-request.html">${icon('plus', 'icn-sm')} اطلب خدمة</a>` : '')}</div>`);
        return;
      }
      mount(box, `<div class="grid" style="gap:14px">${list.map(clientOrderCardHTML).join('')}</div>`);
      $$('[data-details]', box).forEach(b => b.onclick = () => openOrderDetails(b.dataset.details));
      $$('[data-cancel]', box).forEach(b => b.onclick = async () => {
        const ok = await confirmBox({ title: 'إلغاء الطلب', desc: 'هل أنت متأكد من إلغاء هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء.', okText: 'نعم، إلغاء', danger: true });
        if (!ok) return;
        const orders = DB.orders();
        const o = orders.find(x => x.id === b.dataset.cancel);
        if (o) { o.status = 'cancelled'; DB.saveOrders(orders); toast('تم إلغاء الطلب بنجاح', 'info'); render(); }
      });
      $$('[data-rate]', box).forEach(b => b.onclick = () => openReviewModal(b.dataset.rate, render));
      $$('[data-reorder]', box).forEach(b => b.onclick = () => {
        const o = freshList().find(x => x.id === b.dataset.reorder);
        RequestWizard.open({ providerId: o.pid, serviceId: o.sid });
      });
    }, 450);
  }
  tabs.forEach(t => t.onclick = () => { tabs.forEach(x => x.classList.toggle('on', x === t)); cur = t.dataset.tab; render(); });
  render();
}
function openOrderDetails(id) {
  const o = DB.orders().find(x => x.id === id);
  if (!o) return;
  const p = DB.provider(o.pid);
  openModal(`
    <div class="m-head"><h3>تفاصيل الطلب #${o.id}</h3><button class="m-close" data-close>${icon('x')}</button></div>
    <div class="m-body">
      <div class="card pad" style="background:var(--bg-soft);margin-bottom:14px">
        <div class="sum-line"><span class="l">الخدمة</span><span class="v">${esc(o.title)}</span></div>
        <div class="sum-line"><span class="l">الحرفي</span><span class="v"><a href="provider.html?id=${o.pid}" style="color:var(--brand-600)">${p ? esc(p.name) : ''}</a></span></div>
        <div class="sum-line"><span class="l">الموعد</span><span class="v">${fmtDateFull(o.date)} — ${esc(o.slot)}</span></div>
        <div class="sum-line"><span class="l">العنوان</span><span class="v" style="text-align:left">${esc(o.address)}</span></div>
        ${o.note ? `<div class="sum-line"><span class="l">ملاحظات</span><span class="v">${esc(o.note)}</span></div>` : ''}
        <div class="sum-line"><span class="l">الدفع</span><span class="v">${esc(o.pay)}</span></div>
        <div class="sum-total sum-line"><span>الإجمالي</span><span class="v">${money(o.price)}</span></div>
      </div>
      <div class="section-title" style="font-size:14.5px">${icon('clock', 'icn-sm')} سجل الطلب</div>
      ${orderTimelineHTML(o)}
    </div>
    <div class="m-foot"><span class="spacer"></span><button class="btn b-outline b-sm" data-close>إغلاق</button></div>`);
}
function openReviewModal(orderId, onDone) {
  const o = DB.orders().find(x => x.id === orderId);
  const m = openModal(`
    <div class="m-head"><h3>قيّم خدمتك</h3><button class="m-close" data-close>${icon('x')}</button></div>
    <div class="m-body">
      <p class="small muted text-center">كيف كانت تجربتك مع خدمة «${esc(o.title)}»؟</p>
      <div class="ratings-input" data-value="0">${[1, 2, 3, 4, 5].map(() => `<button type="button">${icon('star')}</button>`).join('')}</div>
      <div class="field"><label>اكتب تقييمك</label><textarea class="textarea" id="rv-text" placeholder="شارك تفاصيل تجربتك لمساعدة الآخرين..."></textarea></div>
      <div class="check" style="margin-top:6px"><input type="checkbox" id="rv-anon" checked><span>نشر التقييم باسمي الأول فقط</span></div>
    </div>
    <div class="m-foot"><button class="btn b-ghost b-sm" data-close>إلغاء</button><button class="btn b-primary b-sm" id="rv-submit">${icon('send', 'icn-sm')} نشر التقييم</button></div>`);
  m.querySelector('#rv-submit').onclick = () => {
    const rating = +($('.ratings-input', m).dataset.value || 0);
    const text = $('#rv-text', m).value.trim();
    if (!rating) return toast('اختر عدد النجوم أولًا', 'error');
    if (text.length < 5) return toast('اكتب تقييمًا قصيرًا على الأقل', 'error');
    const s = Session.get();
    const revs = DB.reviews();
    revs.unshift({ id: uid('r'), pid: o.pid, name: (s.name || 'عميل').split(' ')[0], rating, date: nowISO().slice(0, 10), text, service: o.title, status: 'approved', reply: null });
    DB.saveReviews(revs);
    const orders = DB.orders(); const oo = orders.find(x => x.id === orderId); if (oo) { oo.reviewed = true; DB.saveOrders(orders); }
    m._close(); toast('شكرًا لك! تم نشر تقييمك ⭐');
    onDone && onDone();
  };
}

/* ---------- طلب خدمة جديد (صفحة) ---------- */
function initClientRequest() {
  const s = Session.get();
  /* معالج الطلب داخل الصفحة */
  const state = { providerId: null, serviceId: null, cat: '', date: new Date(Date.now() + 864e5).toISOString().slice(0, 10), slot: 'صباحًا', city: 'القاهرة', address: '', note: '', pay: 'كاش عند التسليم' };
  const labels = ['الخدمة', 'الموعد', 'التأكيد'];
  function stepsHTMLp(step) {
    return `<div class="wiz-steps">${labels.map((l, i) => `
      <div class="ws ${i < step - 1 ? 'done' : ''} ${i === step - 1 ? 'on' : ''}">
        <span class="ws-dot">${i < step - 1 ? icon('check', 'icn-sm') : i + 1}</span>
        <span class="ws-lab">${l}</span>${i < 2 ? '<span class="ws-line"></span>' : ''}
      </div>`).join('')}</div>`;
  }
  function render(step) {
    const box = $('#req-step');
    if (step === 1) {
      mount(box, `
        <div class="field"><label>ما نوع الخدمة التي تحتاجها؟</label><select class="select" id="r-cat">${[''].concat(window.HERFATI.categories.map(c => c.id)).map(c => `<option value="${c}" ${c === state.cat ? 'selected' : ''}>${c ? categoryLabel(c) : 'اختر التصنيف...'}</option>`).join('')}</select></div>
        <div class="field"><label>اختر الحرفي</label><div class="grid g-2" id="r-providers">${state.cat ? DB.providers().filter(p => p.cat === state.cat).map(p => `<div class="opt-card ${state.providerId === p.id ? 'on' : ''}" data-pid="${p.id}">${avatarHTML(p.name, 'md')}<div><div class="t">${esc(p.name)}</div><div class="d">${Number(p.rating).toFixed(1)} ★ · ${p.jobs} مهمة · ${esc(p.area)}</div></div><span class="price">${money(p.price)}+</span><span class="radio"></span></div>`).join('') : `<p class="muted small">اختر التصنيف أولًا</p>`}</div></div>
        <div class="field"><label>اختر الخدمة</label><div class="grid g-2" id="r-services">${state.providerId ? DB.services().filter(sv => sv.pid === state.providerId).map(sv => `<div class="opt-card ${state.serviceId === sv.id ? 'on' : ''}" data-sid="${sv.id}"><div><div class="t">${esc(sv.title)}</div><div class="d">${sv.dur} · ${sv.orders} طلب</div></div><span class="price">${money(sv.price)}</span><span class="radio"></span></div>`).join('') : `<p class="muted small">اختر الحرفي أولًا</p>`}</div></div>
        <button class="btn b-primary w-100" id="r-next" disabled>التالي: الموعد ${icon('chevron-left', 'icn-sm')}</button>`);
      $('#r-cat').onchange = (e) => { state.cat = e.target.value; state.providerId = state.serviceId = null; render(1); };
      $$('#r-providers .opt-card').forEach(c => c.onclick = () => { state.providerId = c.dataset.pid; state.serviceId = null; render(1); });
      $$('#r-services .opt-card').forEach(c => c.onclick = () => { state.serviceId = c.dataset.sid; $$('#r-services .opt-card').forEach(x => x.classList.remove('on')); c.classList.add('on'); $('#r-next').disabled = false; });
      $('#r-next').onclick = () => render(2);
    } else if (step === 2) {
      const minD = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
      mount(box, `
        <div class="form-grid">
          <div class="field"><label>يوم الخدمة</label><input type="date" class="input" id="r-date" min="${minD}" value="${state.date || minD}"></div>
          <div class="field"><label>المدينة</label><select class="select" id="r-city">${['القاهرة', 'الجيزة', 'الإسكندرية', 'المنصورة', 'طنطا', 'أسيوط'].map(c => `<option ${c === state.city ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
        </div>
        <div class="field"><label>الفترة المناسبة</label><div class="slot-grid" id="r-slots">${[['صباحًا', '9:00 - 12:00'], ['ظهرًا', '12:00 - 3:00'], ['عصرًا', '3:00 - 6:00'], ['مساءً', '6:00 - 9:00']].map(sl => `<div class="slot ${state.slot === sl[0] ? 'on' : ''}" data-slot="${sl[0]}"><div class="t">${sl[0]}</div><div class="d">${sl[1]}</div></div>`).join('')}</div></div>
        <div class="field"><label>العنوان بالتفصيل</label><textarea class="textarea" id="r-address" placeholder="اسم الشارع، رقم العمارة، الدور والشقة...">${esc(state.address || '')}</textarea></div>
        <div class="field"><label>ملاحظات إضافية (اختياري)</label><textarea class="textarea" id="r-note" placeholder="أي تفاصيل تساعد الحرفي">${esc(state.note || '')}</textarea></div>
        <div style="display:flex;gap:10px">
          <button class="btn b-ghost" id="r-back">${icon('chevron-right', 'icn-sm')} السابق</button>
          <button class="btn b-primary" style="flex:1" id="r-next2">مراجعة الطلب ${icon('chevron-left', 'icn-sm')}</button>
        </div>`);
      $('#r-date').onchange = (e) => state.date = e.target.value;
      $('#r-city').onchange = (e) => state.city = e.target.value;
      $('#r-address').oninput = (e) => state.address = e.target.value;
      $('#r-note').oninput = (e) => state.note = e.target.value;
      $$('#r-slots .slot').forEach(sl => sl.onclick = () => { state.slot = sl.dataset.slot; $$('#r-slots .slot').forEach(x => x.classList.toggle('on', x === sl)); });
      $('#r-back').onclick = () => render(1);
      $('#r-next2').onclick = () => {
        if (!state.date) return toast('اختر يوم الخدمة', 'error');
        if (!state.address || state.address.trim().length < 8) return toast('اكتب عنوانًا تفصيليًا', 'error');
        render(3);
      };
    } else {
      const sv = DB.service(state.serviceId), p = DB.provider(state.providerId);
      mount(box, `
        <div class="card pad" style="background:var(--bg-soft)">
          <div class="sum-line"><span class="l">الخدمة</span><span class="v">${esc(sv.title)}</span></div>
          <div class="sum-line"><span class="l">الحرفي</span><span class="v">${esc(p.name)}</span></div>
          <div class="sum-line"><span class="l">الموعد</span><span class="v">${fmtDateFull(state.date)} — ${esc(state.slot)}</span></div>
          <div class="sum-line"><span class="l">العنوان</span><span class="v" style="max-width:55%;text-align:left">${esc(state.address)}</span></div>
          <div class="sum-total sum-line"><span>الإجمالي</span><span class="v">${money(sv.price)}</span></div>
        </div>
        <div class="field" style="margin-top:16px"><label>طريقة الدفع</label>
          <div class="grid g-2">
            <div class="opt-card on" data-pay="كاش عند التسليم">${icon('wallet')}<div><div class="t">كاش عند التسليم</div><div class="d">ادفع بعد إتمام العمل</div></div><span class="radio"></span></div>
            <div class="opt-card" data-pay="محفظة حرفتي">${icon('shield-check')}<div><div class="t">محفظة حرفتي</div><div class="d">دفع آمن عبر المنصة</div></div><span class="radio"></span></div>
          </div></div>
        <div style="display:flex;gap:10px;margin-top:16px">
          <button class="btn b-ghost" id="r-back2">${icon('chevron-right', 'icn-sm')} السابق</button>
          <button class="btn b-accent" style="flex:1" id="r-submit">${icon('check', 'icn-sm')} تأكيد الطلب</button>
        </div>`);
      $$('.opt-card[data-pay]').forEach(c => c.onclick = () => { state.pay = c.dataset.pay; $$('.opt-card[data-pay]').forEach(x => x.classList.toggle('on', x === c)); });
      $('#r-back2').onclick = () => render(2);
      $('#r-submit').onclick = () => {
        const orders = DB.orders();
        const order = {
          id: 'HRF-' + (10000 + Math.floor(Math.random() * 9000)),
          cid: s.id || 'c1', clientName: s.name, pid: p.id, sid: sv.id, title: sv.title, price: sv.price,
          pay: state.pay, status: 'pending', createdAt: nowISO(), date: state.date,
          slot: state.slot + (state.slot === 'مساءً' ? ' (6-9)' : state.slot === 'ظهرًا' ? ' (12-3)' : state.slot === 'عصرًا' ? ' (3-6)' : ' (9-12)'),
          city: state.city || p.city, address: state.address, note: state.note || '', reviewed: false,
          events: [{ t: nowISO(), text: 'تم إنشاء الطلب' }],
        };
        orders.unshift(order); DB.saveOrders(orders);
        const notifs = DB.notifs();
        notifs.unshift({ id: uid('n'), role: 'provider', type: 'order', title: 'طلب جديد 📥', body: `طلب جديد من "${s.name}" — ${sv.title} بقيمة ${money(sv.price)}.`, time: nowISO(), read: false, link: 'provider-orders.html' });
        DB.saveNotifs(notifs);
        const rootBox = $('#req-root');
        mount(rootBox, `<div class="card pad text-center" style="padding:52px 24px">
          <div class="success-pop">${icon('check')}</div>
          <h2 style="font-size:24px">تم إرسال طلبك بنجاح 🎉</h2>
          <p class="muted" style="margin:8px auto;max-width:46ch">رقم الطلب <b class="num">${order.id}</b> — سنخطرك فور قبول الحرفي للطلب، ويمكنك متابعته من صفحة الطلبات.</p>
          <div style="display:flex;gap:10px;justify-content:center;margin-top:20px;flex-wrap:wrap">
            <a class="btn b-primary" href="client-orders.html">${icon('briefcase', 'icn-sm')} متابعة الطلب</a>
            <a class="btn b-outline" href="client-chat.html?peer=${p.id}">${icon('chat', 'icn-sm')} راسل الحرفي</a>
            <a class="btn b-ghost" href="client-request.html">${icon('plus', 'icn-sm')} طلب جديد</a>
          </div></div>`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    }
  }
  mount($('#req-step'), '');
  const first = $('#wiz-box');
  first && (first.innerHTML = stepsHTMLp(1));
  render(1);
}

/* ---------- المحادثات (مشترك عميل/حرفي) ---------- */
function initChatPage(role) {
  const s = Session.get();
  const peerParam = new URLSearchParams(location.search).get('peer');
  let activeId = null;
  let threads = role === 'provider' ? DB.chats().filter(c => c.pid === PROVIDER_ID()) : DB.chats();
  if (peerParam && role === 'client') {
    let t = threads.find(c => c.pid === peerParam);
    if (!t) {
      const p = DB.provider(peerParam);
      t = { id: uid('c'), pid: peerParam, clientName: s.name || 'عميل', peerTitle: p ? p.title : '', msgs: [] };
      threads.unshift(t); DB.saveChats(threads);
    }
    activeId = t.id;
  }
  const peerName = (c) => role === 'client' ? DB.provider(c.pid)?.name || 'حرفي' : c.clientName;
  const peerSub = (c) => role === 'client' ? (DB.provider(c.pid)?.title || '') : (c.peerTitle || 'عميل');
  function renderList() {
    const box = $('#conv-list');
    mount(box, threads.map(c => {
      const last = c.msgs[c.msgs.length - 1];
      const unread = role === 'client' ? c.unread : 0;
      return `<button class="conv ${c.id === activeId ? 'on' : ''}" data-conv="${c.id}">
        ${avatarHTML(peerName(c), 'md')}
        <span class="c-body"><span class="c-top"><span class="c-name">${esc(peerName(c))}</span>
        <span class="c-time">${last ? timeAgo(last.time) : ''}</span></span>
        <span class="c-last">${last ? esc(last.text) : 'ابدأ المحادثة الآن...'}</span></span>
        ${c.unread ? `<span class="c-unread">${c.unread}</span>` : ''}
      </button>`;
    }).join('') || emptyHTML('chat', 'لا توجد محادثات', 'ابدأ محادثة مع أي حرفي من صفحة ملفه الشخصي.'));
    $$('[data-conv]', box).forEach(b => b.onclick = () => select(b.dataset.conv, true));
  }
  function renderChat() {
    const c = threads.find(x => x.id === activeId);
    const main = $('#chat-main');
    if (!c) { main.innerHTML = ''; return; }
    mount(main, `
      <div class="cm-head">
        <button class="icon-btn chat-back" id="chat-back" data-back>${icon('chevron-right')}</button>
        ${avatarHTML(peerName(c), 'md')}
        <div style="flex:1"><div class="n">${esc(peerName(c))}</div><div class="s">${esc(peerSub(c))} ${DB.provider(c.pid)?.available && role === 'client' ? '· <span style="color:var(--success);font-weight:800">متاح الآن</span>' : ''}</div></div>
        ${role === 'client' ? `<a class="top-icon" href="provider.html?id=${c.pid}" title="عرض الملف">${icon('external', 'icn-sm')}</a>` : ''}
      </div>
      <div class="chat-body" id="chat-body"></div>
      <div class="chat-input">
        <input class="input" id="chat-text" placeholder="اكتب رسالتك هنا..." autocomplete="off">
        <button class="send" id="chat-send">${icon('send', 'icn-sm')}</button>
      </div>`);
    const body = $('#chat-body');
    const msgs = c.msgs;
    let lastDay = '';
    body.innerHTML = msgs.map(m => {
      const day = fmtDate(m.time);
      const sep = day !== lastDay ? `<div class="date-sep"><span>${day === fmtDate(nowISO()) ? 'اليوم' : day}</span></div>` : '';
      lastDay = day;
      const mine = m.from === role;
      return sep + `<div class="bubble ${mine ? 'me' : 'them'}">${esc(m.text)}<span class="b-time">${fmtTime(m.time)}</span></div>`;
    }).join('');
    body.scrollTop = body.scrollHeight;
    $('#chat-back').onclick = () => $('.chat-wrap').classList.remove('show-chat');
    $('#chat-send').onclick = sendMsg;
    $('#chat-text').addEventListener('keydown', (e) => { if (e.key === 'Enter') sendMsg(); });
  }
  function select(id, isMobile) {
    activeId = id;
    const c = threads.find(x => x.id === id);
    if (c && role === 'client') { c.unread = 0; DB.saveChats(threads); }
    renderList(); renderChat();
    if (isMobile) $('.chat-wrap').classList.add('show-chat');
  }
  function sendMsg() {
    const inp = $('#chat-text');
    const txt = inp.value.trim();
    if (!txt || !activeId) return;
    const c = threads.find(x => x.id === activeId);
    c.msgs.push({ from: role, text: txt, time: nowISO() });
    DB.saveChats(threads);
    renderChat(); renderList();
    inp.value = '';
    /* رد تلقائي تجريبي */
    const body = $('#chat-body');
    body.insertAdjacentHTML('beforeend', `<div class="typing"><i></i><i></i><i></i></div>`);
    body.scrollTop = body.scrollHeight;
    const replies = role === 'client'
      ? ['حاضر يا فندم، هأكدلك المعاد النهائي خلال دقايق 👌', 'تمام، متاح في الفترة دي إن شاء الله', 'أوكيه، هجهز العدة وهكون عندك في المعاد بإذن الله', 'تسلم، لو في أي استفسار تاني أنا موجود 🙏', 'تمام كده، ثبّت الطلب من فضلك وهنبدأ فورًا']
      : ['تمام يا فندم، مستنيك في المعاد إن شاء الله 🙏', 'ينفع نأجل نص ساعة؟ هأكدلك قبل المعاد', 'تمام كده، شكرًا ليك جدًا', 'الطلب اتثبت فعلًا، هتواصل معاك قبل الموعد'];
    setTimeout(() => {
      $('.typing')?.remove();
      c.msgs.push({ from: role === 'client' ? 'provider' : 'client', text: replies[Math.floor(Math.random() * replies.length)], time: nowISO() });
      if (role === 'client') c.unread = 0;
      DB.saveChats(threads);
      renderChat(); renderList();
    }, 1300 + Math.random() * 900);
  }
  renderList();
  if (activeId) { renderChat(); $('.chat-wrap').classList.add('show-chat'); }
  else mount($('#chat-main'), `<div class="cm-head"></div><div class="chat-body" style="display:grid;place-items:center">${emptyHTML('chat', 'اختر محادثة', 'اختر محادثة من القائمة لبدء المراسلة.')}</div><div class="chat-input"></div>`);
  /* فلترة قائمة المحادثات */
  const sInput = $('.cl-search input');
  if (sInput) sInput.addEventListener('input', () => {
    const q = sInput.value.trim();
    $$('#conv-list .conv').forEach(c => { c.hidden = !!(q && !c.textContent.includes(q)); });
  });
}

/* ---------- الإشعارات (مشترك) ---------- */
function initNotifPage(role) {
  let filter = 'all';
  const all = DB.notifs().filter(n => n.role === role);
  const tabs = $$('[data-tab]');
  const unread = all.filter(n => !n.read).length;
  $('#cnt-all').textContent = all.length; $('#cnt-unread').textContent = unread;
  function render() {
    const box = $('#notif-list');
    let list = filter === 'unread' ? all.filter(n => !n.read) : all;
    if (!list.length) {
      mount(box, `<div class="card pad">${emptyHTML('bell', filter === 'unread' ? 'لا توجد إشعارات غير مقروءة' : 'لا توجد إشعارات', 'ستصلك هنا كل التحديثات الخاصة بطلباتك ومحادثاتك.', '')}</div>`);
      return;
    }
    mount(box, list.map(n => `
      <div class="n-item ${n.read ? '' : 'unread'}" data-nid="${n.id}" data-link="${n.link || ''}">
        ${notifIconHTML(n.type)}
        <div class="n-body">
          <div class="n-title">${esc(n.title)}<span class="n-time">${timeAgo(n.time)}</span></div>
          <div class="n-text">${esc(n.body)}</div>
        </div>
        ${n.read ? '' : '<span class="n-dot"></span>'}
      </div>`).join(''));
    $$('[data-nid]', box).forEach(el => el.onclick = () => {
      const id = el.dataset.nid;
      const notifs = DB.notifs();
      const n = notifs.find(x => x.id === id);
      if (n) { n.read = true; DB.saveNotifs(notifs); }
      const link = el.dataset.link;
      if (link) location.href = link;
      else render();
    });
  }
  tabs.forEach(t => t.onclick = () => { tabs.forEach(x => x.classList.toggle('on', x === t)); filter = t.dataset.tab; render(); });
  $('#mark-all').onclick = () => {
    const notifs = DB.notifs();
    notifs.forEach(n => { if (n.role === role) n.read = true; });
    DB.saveNotifs(notifs); render(); toast('تم تحديد الكل كمقروء', 'info');
  };
  render();
}

/* ---------- الملف الشخصي (عميل) ---------- */
function initClientProfile() {
  const s = Session.get();
  const u = DB.users().find(x => x.email === s.email) || {};
  mount($('#profile-head'), `
    ${avatarHTML(s.name, 'xl')}
    <div class="ph-info">
      <h1>${esc(s.name)}</h1>
      <div class="sub"><span>${esc(s.email)}</span><span>${esc(u.phone || s.phone || '')}</span><span>عضو منذ ${u.joined || '2025'}</span></div>
    </div>`);
  /* بياناتي */
  const f = $('#p-form');
  f.querySelector('#p-name').value = s.name;
  f.querySelector('#p-email').value = s.email;
  f.querySelector('#p-phone').value = u.phone || s.phone || '';
  f.querySelector('#p-city').value = u.city || 'القاهرة';
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#p-name').value.trim(), phone = $('#p-phone').value.trim(), email = $('#p-email').value.trim(), city = $('#p-city').value;
    if (name.length < 3) return toast('الاسم قصير جدًا', 'error');
    if (!/^01\d{9}$/.test(phone)) return toast('رقم الهاتف غير صحيح', 'error');
    const users = DB.users(); const i = users.findIndex(x => x.email === s.email);
    if (i > -1) { users[i] = { ...users[i], name, phone, email, city }; DB.saveUsers(users); }
    Session.update({ name, email });
    toast('تم حفظ بياناتك بنجاح ✅');
    setTimeout(() => location.reload(), 700);
  });
  /* العناوين */
  function renderAddrs() {
    const box = $('#addr-list');
    const addrs = DB.addresses();
    mount(box, addrs.length ? `<div class="grid g-2">${addrs.map((a, i) => `
      <div class="addr-card">
        <span class="a-ic">${icon('map-pin')}</span>
        <div><div class="a-title">${esc(a.label)}</div><div class="a-body">${esc(a.address)} — ${esc(a.city)}</div>
        ${i === 0 ? '<span class="badge b-brand a-badge">افتراضي</span>' : ''}</div>
        <div class="a-actions">
          <button class="icon-btn" data-set-default="${a.id}" title="تعيين كافتراضي">${icon('check', 'icn-sm')}</button>
          <button class="icon-btn danger" data-del-addr="${a.id}" title="حذف">${icon('trash', 'icn-sm')}</button>
        </div>
      </div>`).join('')}</div>` : emptyHTML('map-pin', 'لا توجد عناوين محفوظة', 'أضف عنوان منزلك لتسريع عملية الطلب في المرة القادمة.'));
    $$('[data-del-addr]', box).forEach(b => b.onclick = () => {
      DB.saveAddresses(DB.addresses().filter(x => x.id !== b.dataset.delAddr));
      toast('تم حذف العنوان', 'info'); renderAddrs();
    });
    $$('[data-set-default]', box).forEach(b => b.onclick = () => {
      const addrs = DB.addresses(); const i = addrs.findIndex(x => x.id === b.dataset.setDefault);
      if (i > -1) { const [a] = addrs.splice(i, 1); DB.saveAddresses([a, ...addrs]); }
      toast('تم تعيين العنوان كافتراضي'); renderAddrs();
    });
  }
  renderAddrs();
  $('#add-addr').onclick = () => {
    const m = openModal(`<div class="m-head"><h3>إضافة عنوان جديد</h3><button class="m-close" data-close>${icon('x')}</button></div>
      <div class="m-body">
        <div class="field"><label>اسم العنوان</label><input class="input" id="a-label" placeholder="مثال: المنزل"></div>
        <div class="field"><label>العنوان بالتفصيل</label><input class="input" id="a-addr" placeholder="الشارع، العمارة، الشقة"></div>
        <div class="field"><label>المدينة</label><select class="select" id="a-city">${['القاهرة', 'الجيزة', 'الإسكندرية', 'المنصورة', 'طنطا', 'أسيوط'].map(c => `<option>${c}</option>`).join('')}</select></div>
      </div>
      <div class="m-foot"><button class="btn b-ghost b-sm" data-close>إلغاء</button><button class="btn b-primary b-sm" id="a-save">حفظ العنوان</button></div>`);
    $('#a-save').onclick = () => {
      const label = $('#a-label').value.trim(), addr = $('#a-addr').value.trim();
      if (label.length < 2 || addr.length < 8) return toast('أكمل بيانات العنوان', 'error');
      const addrs = DB.addresses();
      addrs.push({ id: uid('a'), label, address: addr, city: $('#a-city').value });
      DB.saveAddresses(addrs);
      m._close(); toast('تمت إضافة العنوان ✅'); renderAddrs();
    };
  };
  /* الأمان */
  $('#sec-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if ($('#s-old').value.length < 4) return toast('كلمة المرور الحالية غير صحيحة', 'error');
    if ($('#s-new').value.length < 6) return toast('كلمة المرور الجديدة قصيرة (6 أحرف على الأقل)', 'error');
    if ($('#s-new').value !== $('#s-conf').value) return toast('تأكيد كلمة المرور غير متطابق', 'error');
    const users = DB.users(); const i = users.findIndex(x => x.email === s.email);
    if (i > -1) { users[i].pass = $('#s-new').value; DB.saveUsers(users); }
    toast('تم تغيير كلمة المرور بنجاح 🔒');
    e.target.reset();
  });
  /* التفضيلات */
  const prefs = store.get('prefs', { orders: true, chat: true, offers: false });
  const setSwitch = (id, val) => { const sw = $('#' + id); sw.checked = val; sw.closest('.switch').classList.toggle('on', val); };
  setSwitch('pf-orders', prefs.orders); setSwitch('pf-chat', prefs.chat); setSwitch('pf-offers', prefs.offers);
  $$('#prefs .switch').forEach(sw => sw.addEventListener('click', () => {
    const inp = $('input', sw); inp.checked = !inp.checked; sw.classList.toggle('on', inp.checked);
    prefs[inp.id.replace('pf-', '')] = inp.checked;
    store.set('prefs', prefs);
    toast('تم تحديث تفضيلات الإشعارات', 'info');
  }));
}

/* ==========================================================================
   PROVIDER PAGES
   ========================================================================== */
const PROVIDER_ID = () => Session.get()?.providerId || 'p1';

/* ---------- لوحة الحرفي ---------- */
function initProviderDashboard() {
  const s = Session.get();
  const pid = PROVIDER_ID();
  const my = DB.orders().filter(o => o.pid === pid);
  const mine = DB.provider(pid);
  const earned = DB.txns().filter(t => t.type === 'earning').reduce((a, t) => a + t.amount, 0);
  const withdrawn = DB.txns().filter(t => t.type === 'withdraw').reduce((a, t) => a + t.amount, 0);
  const newOrders = my.filter(o => o.status === 'pending').length;
  const active = my.filter(o => ['accepted', 'in_progress'].includes(o.status)).length;
  const week = [520, 780, 640, 920, 850, 1150, 980];
  const root = $('#dash-root');
  mount(root, `
    <div class="welcome-card" data-animate>
      <div>
        <h2>${greeting()}، ${esc(s.name.split(' ')[0])} 👋</h2>
        <p>${newOrders ? `عندك <b>${newOrders} طلبات جديدة</b> بانتظار ردك — سرعة الرد ترفع ترتيبك في البحث.` : 'لا توجد طلبات جديدة حاليًا — استعرض أداءك وأرباحك.'}</p>
        <div class="wc-actions">
          <a class="btn b-accent" href="provider-orders.html">${icon('briefcase', 'icn-sm')} الطلبات الجديدة</a>
          <a class="btn b-white b-sm" href="provider-services.html">${icon('plus', 'icn-sm')} إضافة خدمة</a>
        </div>
      </div>
      ${!mine?.verified ? `<div style="max-width:300px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.16);border-radius:14px;padding:15px">
        <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:800;color:#CBE2D8;margin-bottom:8px"><span>اكتمال الملف</span><span>85%</span></div>
        <div class="progress" style="background:rgba(255,255,255,.15)"><div class="p-fill" style="width:85%;background:var(--grad-accent)"></div></div>
        <p class="tiny" style="color:#9DB8AC;margin-top:8px">أكمل ملفك واحصل على شارة الحرفي الموثوق 🛡️</p>
        <a class="btn b-white b-sm" style="margin-top:6px" href="provider-profile.html">أكمل الملف</a></div>` : ''}
    </div>
    <div class="kpi-grid" style="margin-top:22px">
      <div class="stat-card" data-animate><span class="st-ic" style="background:var(--accent-50);color:var(--accent-600)">${icon('briefcase', 'icn-lg')}</span><div><div class="st-val">${newOrders}</div><div class="st-lab">طلبات جديدة</div></div></div>
      <div class="stat-card" data-animate><span class="st-ic" style="background:var(--info-soft);color:var(--info)">${icon('clock', 'icn-lg')}</span><div><div class="st-val">${active}</div><div class="st-lab">طلبات نشطة</div></div></div>
      <div class="stat-card" data-animate><span class="st-ic" style="background:var(--brand-50);color:var(--brand-600)">${icon('star', 'icn-lg')}</span><div><div class="st-val">${(mine?.rating || 5).toFixed(1)}</div><div class="st-lab">تقييمك العام <span class="st-delta up">+0.1 هذا الشهر</span></div></div></div>
      <div class="stat-card" data-animate><span class="st-ic" style="background:var(--success-soft);color:var(--success)">${icon('wallet', 'icn-lg')}</span><div><div class="st-val">${money(earned - withdrawn)}</div><div class="st-lab">الرصيد المتاح <span class="st-delta up">+12%</span></div></div></div>
    </div>
    <div class="grid" style="grid-template-columns:1fr;gap:18px;margin-top:22px">
      <div class="panel" data-animate>
        <div class="p-head"><h3>${icon('chart', 'icn-sm')} أرباح آخر 7 أيام</h3><a class="link-more" href="provider-earnings.html">كل المعاملات ${icon('chevron-left', 'icn-sm')}</a></div>
        <div class="p-body"><div class="bars" id="week-chart"></div></div>
      </div>
      <div class="panel" data-animate>
        <div class="p-head"><h3>${icon('briefcase', 'icn-sm')} أحدث الطلبات</h3><a class="link-more" href="provider-orders.html">كل الطلبات ${icon('chevron-left', 'icn-sm')}</a></div>
        <div class="p-body no-pad" id="recent-orders"></div>
      </div>
    </div>
    <div class="tip-card" style="margin-top:22px" data-animate>
      <span class="t-ic">${icon('sparkles')}</span>
      <div><h4>نصيحة لزيادة طلباتك 💡</h4><p>الحرفيون الذين يردون على الطلبات خلال أقل من 30 دقيقة يحصلون على ضعف الظهور في نتائج البحث. حاول الرد سريعًا!</p></div>
    </div>`);
  const days = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
  const max = Math.max(...week);
  mount($('#week-chart'), week.map((v, i) => `<div class="bar-col"><div class="bar ${i === 5 ? 'alt' : ''}" style="height:${(v / max) * 100}%" title="${money(v)}"><span class="val">${v}</span></div><span class="lab">${days[i]}</span></div>`).join(''));
  mount($('#recent-orders'), `<div style="overflow:auto">${my.slice(0, 5).map(o => {
    const cl = o.clientName;
    return `<div style="display:flex;align-items:center;gap:12px;padding:13px 18px;border-bottom:1px solid var(--line-2);font-size:13.5px">
      ${avatarHTML(cl, 'sm')}
      <div style="flex:1;min-width:0"><div class="bold" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(o.title)}</div>
      <div class="tiny muted">${esc(cl)} · ${fmtDate(o.date)} · ${esc(o.slot)}</div></div>
      <span class="num bold" style="color:var(--brand-700)">${money(o.price)}</span>
      ${statusBadge(o.status)}
    </div>`;
  }).join('')}</div>`);
}

/* ---------- طلبات الحرفي ---------- */
function initProviderOrders() {
  const pid = PROVIDER_ID();
  let cur = 'new';
  let renderTok = 0;
  function fresh() { return DB.orders().filter(o => o.pid === pid); }
  function render() {
    const tok = ++renderTok;
    const all = fresh();
    const newOnes = all.filter(o => o.status === 'pending');
    $('#cnt-new').textContent = newOnes.length;
    $('#cnt-active').textContent = all.filter(o => ['accepted', 'in_progress'].includes(o.status)).length;
    $('#cnt-past').textContent = all.filter(o => ['completed', 'cancelled', 'declined'].includes(o.status)).length;
    const box = $('#orders-list');
    box.innerHTML = `<div class="grid" style="gap:14px">${skelCards(2)}</div>`;
    setTimeout(() => {
      if (tok !== renderTok) return;
      const latest = fresh();
      const latestNew = latest.filter(o => o.status === 'pending');
      let list;
      if (cur === 'new') list = latestNew;
      else if (cur === 'active') list = latest.filter(o => ['accepted', 'in_progress'].includes(o.status));
      else list = latest.filter(o => ['completed', 'cancelled', 'declined'].includes(o.status));
      if (!list.length) {
        const map = {
          new: ['inbox', 'لا توجد طلبات جديدة', 'عند وصول طلب جديد سيظهر هنا فورًا — تأكد من تفعيل الإشعارات.'],
          active: ['clock', 'لا توجد طلبات نشطة', 'الطلبات التي قبلتها وبدأت تنفيذها ستظهر هنا.'],
          past: ['check-circle', 'لا توجد طلبات سابقة', 'سجل الطلبات المكتملة والملغاة يظهر هنا.'],
        }[cur];
        mount(box, `<div class="card pad">${emptyHTML(map[0], map[1], map[2], '')}</div>`);
        return;
      }
      mount(box, `<div class="grid" style="gap:14px">${list.map(o => providerOrderCardHTML(o)).join('')}</div>`);
      $$('[data-accept]', box).forEach(b => b.onclick = () => acceptOrder(b.dataset.accept));
      $$('[data-decline]', box).forEach(b => b.onclick = () => declineOrder(b.dataset.decline));
      $$('[data-start]', box).forEach(b => b.onclick = () => setStatus(b.dataset.start, 'in_progress', 'بدأت تنفيذ الطلب — بالتوفيق! 🔧'));
      $$('[data-finish]', box).forEach(b => b.onclick = () => setStatus(b.dataset.finish, 'completed', 'تم تسليم الطلب وإضافة الأرباح لحسابك 🎉'));
      $$('[data-details]', box).forEach(b => b.onclick = () => openOrderDetails(b.dataset.details));
    }, 450);
  }
  function setStatus(id, status, msg) {
    const orders = DB.orders();
    const o = orders.find(x => x.id === id);
    if (!o) return;
    o.status = status;
    if (status === 'completed') {
      const txns = DB.txns();
      txns.unshift({ id: uid('t'), date: nowISO().slice(0, 10), title: `أرباح مهمة #${o.id} — ${o.title}`, type: 'earning', amount: o.price, status: 'done' });
      txns.unshift({ id: uid('t'), date: nowISO().slice(0, 10), title: `عمولة المنصة (10%) على المهمة #${o.id}`, type: 'commission', amount: Math.round(o.price * 0.1), status: 'done' });
      DB.saveTxns(txns);
      const notifs = DB.notifs();
      notifs.unshift({ id: uid('n'), role: 'client', type: 'order', title: 'اكتمل طلبك 🎊', body: `اكتمل طلب "${o.title}" بنجاح. قيّم الخدمة من فضلك!`, time: nowISO(), read: false, link: 'client-orders.html' });
      DB.saveNotifs(notifs);
    }
    DB.saveOrders(orders);
    toast(msg);
    render(); refreshSideCounts();
  }
  function acceptOrder(id) {
    const o = DB.orders().find(x => x.id === id);
    const m = openModal(`
      <div class="m-head"><h3>قبول الطلب</h3><button class="m-close" data-close>${icon('x')}</button></div>
      <div class="m-body">
        <div class="card pad" style="background:var(--bg-soft);margin-bottom:14px">
          <div class="sum-line"><span class="l">العميل</span><span class="v">${esc(o.clientName)}</span></div>
          <div class="sum-line"><span class="l">الخدمة</span><span class="v">${esc(o.title)}</span></div>
          <div class="sum-line"><span class="l">الموعد المطلوب</span><span class="v">${fmtDate(o.date)} — ${esc(o.slot)}</span></div>
          <div class="sum-line"><span class="l">العنوان</span><span class="v" style="text-align:left">${esc(o.address)}</span></div>
          ${o.note ? `<div class="sum-line"><span class="l">ملاحظات</span><span class="v">${esc(o.note)}</span></div>` : ''}
        </div>
        <div class="field"><label>السعر النهائي</label><input class="input num" id="acc-price" type="number" value="${o.price}"></div>
        <div class="field"><label>رسالة للعميل (اختياري)</label><textarea class="textarea" id="acc-msg" placeholder="مثال: سأكون عندك في الموعد المحدد إن شاء الله">سأكون عندك في الموعد المحدد إن شاء الله 🙏</textarea></div>
      </div>
      <div class="m-foot"><button class="btn b-ghost b-sm" data-close>تراجع</button><button class="btn b-primary b-sm" id="acc-ok">${icon('check', 'icn-sm')} قبول الطلب</button></div>`);
    $('#acc-ok').onclick = () => {
      const price = +$('#acc-price').value;
      if (!price || price <= 0) return toast('أدخل سعرًا صحيحًا', 'error');
      const orders = DB.orders(); const oo = orders.find(x => x.id === id);
      if (oo) { oo.price = price; oo.status = 'accepted'; DB.saveOrders(orders); }
      const notifs = DB.notifs();
      notifs.unshift({ id: uid('n'), role: 'client', type: 'order', title: 'تم قبول طلبك 🎉', body: `قبل ${s_name()} طلب "${o.title}" وسيبدأ التنفيذ في الموعد المحدد.`, time: nowISO(), read: false, link: 'client-orders.html' });
      DB.saveNotifs(notifs);
      m._close(); toast('تم قبول الطلب وإشعار العميل ✅'); render(); refreshSideCounts();
    };
  }
  function s_name() { const p = DB.provider(PROVIDER_ID()); return p ? p.name : 'الحرفي'; }
  function declineOrder(id) {
    const m = openModal(`<div class="m-head"><h3>الاعتذار عن الطلب</h3><button class="m-close" data-close>${icon('x')}</button></div>
      <div class="m-body">
        <p class="small muted" style="margin-bottom:14px">لماذا تعتذر عن هذا الطلب؟ (اختياري — يساعدنا في تحسين المنصة)</p>
        <div class="grid g-2">
          ${['الموعد غير مناسب', 'خارج منطقة خدمتي', 'الخدمة غير متاحة حاليًا', 'سبب آخر'].map((r, i) => `<div class="opt-card ${i === 0 ? 'on' : ''}" data-r="${r}"><div class="t">${r}</div><span class="radio"></span></div>`).join('')}
        </div>
      </div>
      <div class="m-foot"><button class="btn b-ghost b-sm" data-close>تراجع</button><button class="btn b-danger b-sm" id="dec-ok">تأكيد الاعتذار</button></div>`);
    $$('.opt-card[data-r]').forEach(c => c.onclick = () => $$('.opt-card[data-r]').forEach(x => x.classList.toggle('on', x === c)));
    $('#dec-ok').onclick = () => {
      const orders = DB.orders(); const oo = orders.find(x => x.id === id);
      if (oo) { oo.status = 'declined'; DB.saveOrders(orders); }
      m._close(); toast('تم الاعتذار عن الطلب', 'info'); render(); refreshSideCounts();
    };
  }
  $$('[data-tab]').forEach(t => t.onclick = () => { $$('[data-tab]').forEach(x => x.classList.toggle('on', x === t)); cur = t.dataset.tab; render(); });
  render();
}
function providerOrderCardHTML(o) {
  return `<div class="order-card">
    <div class="oc-head"><span class="oc-id">#${o.id} · ${fmtDate(o.createdAt)}</span>${statusBadge(o.status)}</div>
    <div class="oc-body">
      <div class="oc-serv">
        ${avatarHTML(o.clientName, 'md')}
        <div>
          <div class="t">${esc(o.title)}</div>
          <div class="d">
            <span>${icon('user', 'icn-sm')} ${esc(o.clientName)}</span>
            <span>${icon('calendar', 'icn-sm')} ${fmtDate(o.date)} — ${esc(o.slot)}</span>
          </div>
          <div class="d" style="margin-top:5px">${icon('map-pin', 'icn-sm')} ${esc(o.city)} — ${esc(o.address)}</div>
          ${o.note ? `<div class="d" style="margin-top:5px;color:var(--accent-600)">${icon('alert', 'icn-sm')} ${esc(o.note)}</div>` : ''}
        </div>
        <div class="oc-side"><span class="oc-price">${money(o.price)}</span><span class="tiny muted">${esc(o.pay)}</span></div>
      </div>
    </div>
    <div class="oc-foot">
      <a class="btn b-ghost b-sm" href="provider-chat.html">${icon('chat', 'icn-sm')} المحادثة</a>
      <div class="oc-actions">
        ${o.status === 'pending' ? `<button class="btn b-outline b-sm" data-decline="${o.id}">اعتذار</button><button class="btn b-primary b-sm" data-accept="${o.id}">${icon('check', 'icn-sm')} قبول</button>` : ''}
        ${o.status === 'accepted' ? `<button class="btn b-primary b-sm" data-start="${o.id}">${icon('clock', 'icn-sm')} بدء التنفيذ</button>` : ''}
        ${o.status === 'in_progress' ? `<button class="btn b-accent b-sm" data-finish="${o.id}">${icon('check-circle', 'icn-sm')} إنهاء وتسليم</button>` : ''}
        <button class="btn b-outline b-sm" data-details="${o.id}">التفاصيل</button>
      </div>
    </div>
  </div>`;
}
function refreshSideCounts() {
  const s = Session.get();
  const pid = PROVIDER_ID();
  const cnt = DB.orders().filter(o => o.pid === pid && o.status === 'pending').length;
  const badge = $('.side-nav a[href="provider-orders.html"] .pill-num');
  if (badge) { badge.textContent = cnt; badge.hidden = !cnt; }
}

/* ---------- خدمات الحرفي ---------- */
function initProviderServices() {
  const pid = PROVIDER_ID();
  const svcs = DB.services().filter(sv => sv.pid === pid);
  const disabled = store.get('svcDisabled', []);
  const root = $('#svc-root');
  function render() {
    const list = DB.services().filter(sv => sv.pid === pid);
    mount(root, `
      <div class="grid g-2" style="margin-bottom:16px">
        <div class="mini-stat"><span class="v">${list.length}</span><span class="l">${icon('grid', 'icn-sm')} إجمالي الخدمات</span></div>
        <div class="mini-stat"><span class="v">${list.filter(sv => !disabled.includes(sv.id)).length}</span><span class="l">${icon('check-circle', 'icn-sm')} خدمات مفعلة</span></div>
      </div>
      ${list.length ? `<div class="grid g-auto">${list.map(sv => {
        const off = disabled.includes(sv.id);
        return `<div class="svc-card hover-lift" style="${off ? 'opacity:.62' : ''}">
          <div class="s-img"><img src="${asset(sv.img || 'plumbing.jpg')}" alt="${esc(sv.title)}" loading="lazy">
            <span class="badge" style="position:absolute;top:12px;right:12px">${categoryLabel(sv.cat)}</span></div>
          <div class="s-body">
            <h3 class="s-title">${esc(sv.title)}</h3>
            <div class="s-price">${money(sv.price)} <span class="tiny muted">/ ${sv.unit}</span></div>
            <div class="s-stats"><span>${icon('briefcase', 'icn-sm')} ${sv.orders} طلب</span><span>${icon('star', 'icn-sm')} ${Number(sv.rating || 5).toFixed(1)}</span><span>${icon('clock', 'icn-sm')} ${sv.dur}</span></div>
            <div class="inc-tags">${(sv.inc || []).slice(0, 2).map(i => `<span class="it">${esc(i)}</span>`).join('')}</div>
            <div class="s-foot">
              <div class="switch-row" style="padding:0;border:0">
                <span class="tiny bold muted">${off ? 'معطلة' : 'مفعلة'}</span>
                <span class="switch ${off ? '' : 'on'}" data-toggle="${sv.id}" role="button"></span>
              </div>
              <div style="display:flex;gap:6px">
                <button class="icon-btn" data-edit="${sv.id}" title="تعديل">${icon('edit', 'icn-sm')}</button>
                <button class="icon-btn danger" data-del="${sv.id}" title="حذف">${icon('trash', 'icn-sm')}</button>
              </div>
            </div>
          </div>
        </div>`;
      }).join('')}</div>` : `<div class="card pad">${emptyHTML('grid', 'لم تضف أي خدمات بعد', 'أضف خدماتك الأولى لبدء استقبال الطلبات من العملاء.', `<button class="btn b-primary" id="add-first">${icon('plus', 'icn-sm')} إضافة خدمة</button>`)}</div>`}`);
    $$('[data-toggle]', root).forEach(t => t.onclick = () => {
      const off = !disabled.includes(t.dataset.toggle);
      DB.saveFavs([]);
      const d = disabled.filter(x => x !== t.dataset.toggle);
      if (off) d.push(t.dataset.toggle);
      store.set('svcDisabled', d);
      toast(off ? 'تم تعطيل الخدمة مؤقتًا' : 'تم تفعيل الخدمة', 'info');
      render();
    });
    $$('[data-edit]', root).forEach(b => b.onclick = () => serviceModal(b.dataset.edit));
    $$('[data-del]', root).forEach(b => b.onclick = async () => {
      const ok = await confirmBox({ title: 'حذف الخدمة', desc: 'سيتم حذف الخدمة نهائيًا ولا يمكن التراجع.', okText: 'حذف', danger: true });
      if (!ok) return;
      const mySvcs = DB.myServices();
      DB.saveMyServices(mySvcs.filter(x => x.id !== b.dataset.del));
      const base = store.get('services', []);
      DB.saveServices(base.filter(x => x.id !== b.dataset.del));
      toast('تم حذف الخدمة', 'info'); render();
    });
    $('#add-first') && ($('#add-first').onclick = () => serviceModal());
  }
  function serviceModal(id) {
    const sv = id ? DB.services().find(x => x.id === id) : null;
    const m = openModal(`<div class="m-head"><h3>${sv ? 'تعديل الخدمة' : 'إضافة خدمة جديدة'}</h3><button class="m-close" data-close>${icon('x')}</button></div>
      <div class="m-body">
        <div class="form-grid">
          <div class="field"><label>اسم الخدمة</label><input class="input" id="sv-title" value="${sv ? esc(sv.title) : ''}" placeholder="مثال: تركيب سخان كهرباء"></div>
          <div class="field"><label>التصنيف</label><select class="select" id="sv-cat">${window.HERFATI.categories.map(c => `<option value="${c.id}" ${sv && sv.cat === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}</select></div>
          <div class="field"><label>السعر (ج.م)</label><input class="input num" id="sv-price" type="number" value="${sv ? sv.price : ''}" placeholder="200"></div>
          <div class="field"><label>وحدة التسعير</label><select class="select" id="sv-unit">${['للمهمة', 'للساعة', 'لليوم', 'للمتر', 'للقطعة', 'للمشروع'].map(u => `<option ${sv && sv.unit === u ? 'selected' : ''}>${u}</option>`).join('')}</select></div>
          <div class="field"><label>مدة التنفيذ</label><input class="input" id="sv-dur" value="${sv ? esc(sv.dur) : ''}" placeholder="مثال: 1-2 ساعة"></div>
          <div class="field"><label>صورة الخدمة</label><select class="select" id="sv-img">${[['plumbing', 'سباكة'], ['electrical', 'كهرباء'], ['painting', 'دهانات'], ['carpentry', 'نجارة'], ['ac', 'تكييف'], ['cleaning', 'نظافة'], ['tiling', 'رخام وسيراميك'], ['upholstery', 'تنجيد']].map(x => `<option value="${x[0]}.jpg" ${sv && sv.img === `${x[0]}.jpg` ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></div>
        </div>
        <div class="field"><label>وصف الخدمة</label><textarea class="textarea" id="sv-desc" placeholder="اشرح ما تتضمنه الخدمة بالتفصيل...">${sv ? esc(sv.desc) : ''}</textarea></div>
        <div class="field"><label>ماذا تشمل الخدمة؟ (افصل بينها بفاصلة)</label><input class="input" id="sv-inc" value="${sv ? esc((sv.inc || []).join('، ')) : ''}" placeholder="معاينة مجانية، ضمان سنة، قطع أصلية"></div>
      </div>
      <div class="m-foot"><button class="btn b-ghost b-sm" data-close>إلغاء</button><button class="btn b-primary b-sm" id="sv-save">${icon('check', 'icn-sm')} حفظ الخدمة</button></div>`);
    $('#sv-save').onclick = () => {
      const title = $('#sv-title').value.trim(), price = +$('#sv-price').value, desc = $('#sv-desc').value.trim();
      if (title.length < 3) return toast('اكتب اسم الخدمة', 'error');
      if (!price || price <= 0) return toast('أدخل سعرًا صحيحًا', 'error');
      if (desc.length < 10) return toast('اكتب وصفًا مختصرًا للخدمة', 'error');
      const data = {
        id: sv ? sv.id : uid('s'), pid, cat: $('#sv-cat').value, title, desc,
        price, unit: $('#sv-unit').value, dur: $('#sv-dur').value.trim() || '1 ساعة',
        rating: sv ? sv.rating : 5, orders: sv ? sv.orders : 0, img: $('#sv-img').value,
        inc: $('#sv-inc').value.split(/[،,]/).map(x => x.trim()).filter(Boolean),
        popular: sv ? sv.popular : false,
      };
      const mySvcs = DB.myServices();
      if (sv && mySvcs.some(x => x.id === sv.id)) DB.saveMyServices(mySvcs.map(x => x.id === sv.id ? data : x));
      else if (sv) DB.saveServices(store.get('services', []).map(x => x.id === sv.id ? data : x));
      else DB.saveMyServices([data, ...mySvcs]);
      m._close(); toast(sv ? 'تم تحديث الخدمة ✅' : 'تمت إضافة الخدمة ✅'); render();
    };
  }
  $('#add-svc').onclick = () => serviceModal();
  render();
}

/* ---------- تقييمات الحرفي ---------- */
function initProviderReviews() {
  const pid = PROVIDER_ID();
  const p = DB.provider(pid);
  const revs = DB.reviews().filter(r => r.pid === pid && r.status === 'approved');
  let sort = 'newest';
  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  revs.forEach(r => { if (counts[r.rating] !== undefined) counts[r.rating]++; });
  const maxCnt = Math.max(1, ...Object.values(counts));
  const root = $('#rev-root');
  function render() {
    let list = [...revs];
    if (sort === 'highest') list.sort((a, b) => b.rating - a.rating);
    else if (sort === 'lowest') list.sort((a, b) => a.rating - b.rating);
    mount(root, `
      <div class="card pad" style="margin-bottom:16px">
        <div style="display:flex;gap:26px;align-items:center;flex-wrap:wrap">
          <div style="text-align:center">
            <div class="num" style="font-size:46px;font-weight:900;line-height:1">${(p?.rating || 5).toFixed(1)}</div>
            ${starsHTML(p?.rating || 5, true)}
            <div class="small muted" style="margin-top:6px">${revs.length} تقييم منشور</div>
          </div>
          <div class="rate-break" style="flex:1;min-width:230px">
            ${[5, 4, 3, 2, 1].map(n => `<div class="rb-row">${n} ${icon('star', 'icn-sm')}<div class="rb-track"><div class="rb-fill" style="width:${(counts[n] / maxCnt) * 100}%"></div></div><span class="rb-pct">${counts[n]}</span></div>`).join('')}
          </div>
          <div class="tip-card" style="max-width:280px;background:var(--brand-50);border-color:var(--brand-100)">
            <span class="t-ic" style="background:var(--brand-600);color:#fff">${icon('sparkles')}</span>
            <div><h4>نصيحة</h4><p>الرد على التقييمات (خاصة السلبية) يرفع ثقة العملاء بنسبة 34%.</p></div>
          </div>
        </div>
      </div>
      <div class="result-bar">
        <span class="r-count bold">${list.length} تقييم</span>
        <select class="select" id="rev-sort" style="width:auto"><option value="newest">الأحدث أولًا</option><option value="highest">الأعلى تقييمًا</option><option value="lowest">الأقل تقييمًا</option></select>
      </div>
      <div class="card pad" id="rev-list"></div>`);
    $('#rev-sort').value = sort;
    $('#rev-sort').onchange = (e) => { sort = e.target.value; render(); };
    mount($('#rev-list'), list.length ? list.map(r => {
      return `<div class="review-item">
        ${avatarHTML(r.name, 'md')}
        <div class="ri-body">
          <div class="ri-head"><span class="ri-name">${esc(r.name)}</span>${starsHTML(r.rating)}<span class="ri-date">${fmtDate(r.date)}</span></div>
          <p class="ri-text">${esc(r.text)}</p>
          <span class="ri-serv">${esc(r.service || '')}</span>
          ${r.reply ? `<div class="ri-reply"><b>ردك:</b> ${esc(r.reply)}</div>` : `<button class="btn b-soft b-sm" style="margin-top:10px" data-reply="${r.id}">${icon('chat', 'icn-sm')} رد على التقييم</button>`}
        </div>
      </div>`;
    }).join('') : emptyHTML('star', 'لا توجد تقييمات بعد', 'بمجرد إتمام أول مهمة لك سيتمكن العملاء من تقييمك.'));
    $$('[data-reply]', root).forEach(b => b.onclick = () => {
      const m = openModal(`<div class="m-head"><h3>الرد على التقييم</h3><button class="m-close" data-close>${icon('x')}</button></div>
        <div class="m-body"><div class="field"><label>ردك</label><textarea class="textarea" id="rp-text" placeholder="اشكر العميل أو وضح وجهة نظرك..."></textarea></div></div>
        <div class="m-foot"><button class="btn b-ghost b-sm" data-close>إلغاء</button><button class="btn b-primary b-sm" id="rp-save">${icon('send', 'icn-sm')} نشر الرد</button></div>`);
      $('#rp-save').onclick = () => {
        const txt = $('#rp-text').value.trim();
        if (txt.length < 3) return toast('اكتب ردًا أولًا', 'error');
        const allR = DB.reviews(); const rr = allR.find(x => x.id === b.dataset.reply);
        if (rr) { rr.reply = txt; DB.saveReviews(allR); }
        m._close(); toast('تم نشر ردك ✅'); render();
      };
    });
  }
  render();
}

/* ---------- أرباح الحرفي ---------- */
function initProviderEarnings() {
  const txns = DB.txns();
  const earned = txns.filter(t => t.type === 'earning').reduce((a, t) => a + t.amount, 0);
  const comm = txns.filter(t => t.type === 'commission').reduce((a, t) => a + t.amount, 0);
  const withdrawn = txns.filter(t => t.type === 'withdraw').reduce((a, t) => a + t.amount, 0);
  const balance = earned - comm - withdrawn;
  let filter = 'all';
  const root = $('#earn-root');
  function render() {
    const list = txns.filter(t => filter === 'all' || t.type === filter);
    mount(root, `
      <div class="balance-card" data-animate>
        <div class="b-label">${icon('wallet', 'icn-sm')} الرصيد المتاح للسحب</div>
        <div class="b-value">${money(balance)} <span>ج.م</span></div>
        <div class="b-actions">
          <button class="btn b-accent" id="withdraw-btn">${icon('download', 'icn-sm')} طلب سحب</button>
          <span class="badge" style="background:rgba(255,255,255,.1);color:#CFE0D9">${icon('shield-check', 'icn-sm')} الأرباح محمية بضمان حرفتي</span>
        </div>
      </div>
      <div class="kpi-grid" style="margin-top:16px">
        <div class="stat-card"><span class="st-ic" style="background:var(--success-soft);color:var(--success)">${icon('trending', 'icn-lg')}</span><div><div class="st-val">${money(earned)}</div><div class="st-lab">إجمالي الأرباح</div></div></div>
        <div class="stat-card"><span class="st-ic" style="background:var(--accent-50);color:var(--accent-600)">${icon('percent', 'icn-lg')}</span><div><div class="st-val">${money(comm)}</div><div class="st-lab">عمولات المنصة (10%)</div></div></div>
        <div class="stat-card"><span class="st-ic" style="background:var(--info-soft);color:var(--info)">${icon('download', 'icn-lg')}</span><div><div class="st-val">${money(withdrawn)}</div><div class="st-lab">إجمالي المسحوب</div></div></div>
        <div class="stat-card"><span class="st-ic" style="background:var(--brand-50);color:var(--brand-600)">${icon('calendar', 'icn-lg')}</span><div><div class="st-val">${txns.filter(t => t.type === 'earning' && new Date(t.date) > Date.now() - 30 * 864e5).length}</div><div class="st-lab">مهام هذا الشهر</div></div></div>
      </div>
      <div class="panel" style="margin-top:18px">
        <div class="p-head"><h3>${icon('chart', 'icn-sm')} أداء آخر 6 أشهر</h3></div>
        <div class="p-body"><div class="bars" id="earn-chart"></div></div>
      </div>
      <div class="panel" style="margin-top:18px">
        <div class="p-head"><h3>${icon('file', 'icn-sm')} سجل المعاملات</h3>
          <div style="display:flex;gap:6px" id="txn-filters">
            <button class="chip ${filter === 'all' ? 'on' : ''}" data-f="all">الكل</button>
            <button class="chip ${filter === 'earning' ? 'on' : ''}" data-f="earning">أرباح</button>
            <button class="chip ${filter === 'commission' ? 'on' : ''}" data-f="commission">عمولات</button>
            <button class="chip ${filter === 'withdraw' ? 'on' : ''}" data-f="withdraw">سحوبات</button>
          </div>
        </div>
        <div class="p-body no-pad" id="txn-list"></div>
      </div>`);
    const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'];
    const vals = [2100, 2600, 2350, 3100, 2900, 3680];
    mount($('#earn-chart'), vals.map((v, i) => `<div class="bar-col"><div class="bar ${i === 5 ? 'alt' : ''}" style="height:${(v / Math.max(...vals)) * 100}%" title="${money(v)}"><span class="val">${(v / 1000).toFixed(1)}k</span></div><span class="lab">${months[i]}</span></div>`).join(''));
    $$('#txn-filters .chip').forEach(c => c.onclick = () => { filter = c.dataset.f; render(); });
    const tMap = { earning: ['success', 'أرباح'], commission: ['warn', 'عمولة'], withdraw: ['info', 'سحب'] };
    mount($('#txn-list'), `<div style="overflow:auto"><table class="tbl"><tbody>
      ${list.map(t => {
        const [cls, lab] = tMap[t.type] || ['neutral', ''];
        return `<tr><td><div style="display:flex;align-items:center;gap:10px;font-size:13.5px">${icon(t.type === 'earning' ? 'trending' : t.type === 'commission' ? 'percent' : 'download', 'icn-sm')}<span class="bold">${esc(t.title)}</span></div></td>
        <td class="tiny muted">${fmtDate(t.date)}</td>
        <td><span class="badge b-${cls}">${lab}</span></td>
        <td class="num bold" style="${t.type === 'commission' || t.type === 'withdraw' ? 'color:var(--danger)' : 'color:var(--success)'}">${t.type === 'earning' ? '+' : '-'}${money(t.amount)}</td></tr>`;
      }).join('')}</tbody></table></div>`);
    $('#withdraw-btn').onclick = () => {
      const m = openModal(`<div class="m-head"><h3>طلب سحب أرباح</h3><button class="m-close" data-close>${icon('x')}</button></div>
        <div class="m-body">
          <div class="card pad" style="background:var(--bg-soft);margin-bottom:14px;display:flex;justify-content:space-between;align-items:center">
            <span class="muted small">الرصيد المتاح</span><span class="num bold" style="font-size:20px;color:var(--brand-700)">${money(balance)}</span></div>
          <div class="field"><label>المبلغ المطلوب (ج.م)</label><input class="input num" id="wd-amount" type="number" value="${balance}" max="${balance}"></div>
          <div class="field"><label>طريقة الاستلام</label>
            <div class="grid g-2">
              <div class="opt-card on" data-m="تحويل بنكي">${icon('bank')}<div><div class="t">تحويل بنكي</div><div class="d">خلال 1-3 أيام عمل</div></div><span class="radio"></span></div>
              <div class="opt-card" data-m="فودافون كاش">${icon('phone')}<div><div class="t">فودافون كاش</div><div class="d">فوري تقريبًا</div></div><span class="radio"></span></div>
            </div></div>
          <div class="field"><label>رقم الحساب / المحفظة</label><input class="input num" id="wd-acc" placeholder="مثال: 01012345678"></div>
          <p class="tiny muted" style="display:flex;gap:6px;align-items:center">${icon('info', 'icn-sm')} الحد الأدنى للسحب 100 ج.م — لا توجد رسوم سحب.</p>
        </div>
        <div class="m-foot"><button class="btn b-ghost b-sm" data-close>إلغاء</button><button class="btn b-primary b-sm" id="wd-ok">${icon('check', 'icn-sm')} تأكيد طلب السحب</button></div>`);
      let method = 'تحويل بنكي';
      $$('.opt-card[data-m]').forEach(c => c.onclick = () => { method = c.dataset.m; $$('.opt-card[data-m]').forEach(x => x.classList.toggle('on', x === c)); });
      $('#wd-ok').onclick = () => {
        const amt = +$('#wd-amount').value, acc = $('#wd-acc').value.trim();
        if (!amt || amt < 100) return toast('الحد الأدنى للسحب 100 ج.م', 'error');
        if (amt > balance) return toast('المبلغ أكبر من رصيدك المتاح', 'error');
        if (acc.length < 8) return toast('أدخل رقم حساب صحيح', 'error');
        const t = DB.txns();
        t.unshift({ id: uid('t'), date: nowISO().slice(0, 10), title: `طلب سحب — ${method} (قيد المراجعة)`, type: 'withdraw', amount: amt, status: 'pending' });
        DB.saveTxns(t);
        const notifs = DB.notifs();
        notifs.unshift({ id: uid('n'), role: 'admin', type: 'payment', title: 'طلب سحب جديد', body: `طلب ${s_name()} سحب ${money(amt)} عبر ${method}.`, time: nowISO(), read: false, link: 'admin-billing.html' });
        DB.saveNotifs(notifs);
        m._close(); toast('تم إرسال طلب السحب — ستتم المراجعة خلال 48 ساعة 💰'); render();
      };
    };
  }
  function s_name() { const p = DB.provider(PROVIDER_ID()); return p ? p.name : 'حرفي'; }
  render();
}

/* ---------- ملف الحرفي ---------- */
function initProviderProfile() {
  const pid = PROVIDER_ID();
  let p = DB.provider(pid);
  const root = $('#prof-root');
  function completeness() {
    let pct = 40;
    if (p.name && p.name.length > 3) pct += 10;
    if (p.phone) pct += 10;
    if (p.bio && p.bio.length > 20) pct += 15;
    if (p.area) pct += 10;
    if (p.skills && p.skills.length >= 3) pct += 10;
    if (p.verified) pct += 5;
    return Math.min(100, pct);
  }
  function render() {
    p = DB.provider(pid) || p;
    const c = completeness();
    mount(root, `
      <div class="card pad" style="margin-bottom:18px;display:flex;gap:18px;align-items:center;flex-wrap:wrap">
        ${avatarHTML(p.name, 'xl')}
        <div style="flex:1;min-width:220px">
          <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:800;margin-bottom:7px"><span>اكتمال الملف</span><span class="num" style="color:var(--brand-600)">${c}%</span></div>
          <div class="progress"><div class="p-fill" style="width:${c}%"></div></div>
          <p class="tiny muted" style="margin-top:8px">${c >= 100 ? 'ملفك مكتمل — ممتاز! 🎉' : c >= 70 ? 'خطوة صغيرة تفصلك عن شارة الحرفي الموثوق.' : 'أكمل بياناتك لزيادة فرص قبول طلباتك.'}</p>
        </div>
        <a class="btn b-outline b-sm" href="provider.html?id=${pid}" target="_blank">${icon('external', 'icn-sm')} معاينة ملفي العام</a>
      </div>
      <div class="card pad">
        <h3 style="margin-bottom:16px">${icon('user', 'icn-sm')} البيانات الأساسية</h3>
        <div class="form-grid">
          <div class="field"><label>الاسم الكامل</label><input class="input" id="pf-name" value="${esc(p.name)}"></div>
          <div class="field"><label>المسمى المهني</label><input class="input" id="pf-title" value="${esc(p.title)}" placeholder="مثال: سباك محترف"></div>
          <div class="field"><label>التصنيف الرئيسي</label><select class="select" id="pf-cat">${window.HERFATI.categories.map(c => `<option value="${c.id}" ${p.cat === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}</select></div>
          <div class="field"><label>سنوات الخبرة</label><input class="input num" id="pf-years" type="number" value="${p.years}"></div>
          <div class="field"><label>رقم الهاتف</label><input class="input num" id="pf-phone" value="${esc(p.phone)}"></div>
          <div class="field"><label>سعر يبدأ من (ج.م)</label><input class="input num" id="pf-price" type="number" value="${p.price}"></div>
          <div class="field"><label>المدينة</label><select class="select" id="pf-city">${['القاهرة', 'الجيزة', 'الإسكندرية', 'المنصورة', 'طنطا', 'أسيوط'].map(c => `<option ${p.city === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
          <div class="field"><label>الحي / المنطقة</label><input class="input" id="pf-area" value="${esc(p.area)}" placeholder="مثال: مدينة نصر"></div>
        </div>
        <div class="field"><label>نبذة عنك وعن خبرتك</label><textarea class="textarea" id="pf-bio" style="min-height:110px">${esc(p.bio)}</textarea></div>
        <div class="field"><label>مهاراتك (افصل بينها بفاصلة)</label><input class="input" id="pf-skills" value="${esc(p.skills.join('، '))}"></div>
        <hr class="divider">
        <h3 style="margin-bottom:14px">${icon('settings', 'icn-sm')} إعدادات التوفر والعمل</h3>
        <div class="switch-row"><div><div class="bold" style="font-size:14px">متاح لاستقبال الطلبات الآن</div><div class="tiny muted">عند التعطيل لن يظهر ملفك في نتائج البحث</div></div><span class="switch ${p.available ? 'on' : ''}" id="pf-avail" role="button"></span></div>
        <div class="switch-row"><div><div class="bold" style="font-size:14px">أيام العمل</div><div class="tiny muted">السبت — الخميس (ثابت)</div></div><span class="switch on" id="pf-days" role="button"></span></div>
        <div class="form-grid" style="margin-top:10px">
          <div class="field"><label>بداية العمل</label><select class="select" id="pf-from">${['8:00 ص', '9:00 ص', '10:00 ص', '11:00 ص'].map(t => `<option ${t === '9:00 ص' ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
          <div class="field"><label>نهاية العمل</label><select class="select" id="pf-to">${['6:00 م', '7:00 م', '8:00 م', '9:00 م', '10:00 م'].map(t => `<option ${t === '9:00 م' ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
        </div>
        <button class="btn b-primary b-lg w-100" id="pf-save" style="margin-top:10px">${icon('check', 'icn-sm')} حفظ التغييرات</button>
      </div>`);
    $('#pf-avail').onclick = () => $('#pf-avail').classList.toggle('on');
    $('#pf-save').onclick = () => {
      const provs = DB.providers();
      const i = provs.findIndex(x => x.id === pid);
      const data = {
        ...provs[i],
        name: $('#pf-name').value.trim() || provs[i].name,
        title: $('#pf-title').value.trim() || provs[i].title,
        cat: $('#pf-cat').value, years: +$('#pf-years').value || 0,
        phone: $('#pf-phone').value.trim(), price: +$('#pf-price').value || 0,
        city: $('#pf-city').value, area: $('#pf-area').value.trim(),
        bio: $('#pf-bio').value.trim(), available: $('#pf-avail').classList.contains('on'),
        skills: $('#pf-skills').value.split(/[،,]/).map(x => x.trim()).filter(Boolean),
      };
      provs[i] = data; DB.saveProviders(provs);
      if (Session.get().providerId === pid) Session.update({ name: data.name });
      toast('تم حفظ ملفك بنجاح ✅');
      render();
    };
  }
  render();
}

/* ==========================================================================
   ADMIN PAGES
   ========================================================================== */
function barChartHTML(vals, labels, { money: isMoney = false } = {}) {
  const max = Math.max(...vals, 1);
  return `<div class="bars">${vals.map((v, i) => `
    <div class="bar-col"><div class="bar ${i === vals.length - 1 ? 'alt' : ''}" style="height:${(v / max) * 100}%" title="${isMoney ? money(v) : v}">
      <span class="val">${v >= 1000 && isMoney ? (v / 1000).toFixed(0) + 'k' : v}</span></div>
      <span class="lab">${labels[i]}</span></div>`).join('')}</div>`;
}
function paginate(arr, page, per = 8) {
  const pages = Math.max(1, Math.ceil(arr.length / per));
  const p = Math.min(Math.max(1, page), pages);
  return { rows: arr.slice((p - 1) * per, p * per), p, pages };
}
function pagerHTML(p, pages, onPage) {
  if (pages <= 1) return '';
  const nums = [];
  for (let i = 1; i <= pages; i++) if (i === 1 || i === pages || Math.abs(i - p) <= 1) nums.push(i); else if (nums[nums.length - 1] !== '…') nums.push('…');
  return `<div class="pagination">${nums.map(n => n === '…' ? `<span class="muted" style="align-self:center">…</span>` : `<button class="${n === p ? 'on' : ''}" data-pg="${n}">${n}</button>`).join('')}</div>`;
}

/* ---------- لوحة الأدمن ---------- */
function initAdminDashboard() {
  const st = window.HERFATI.stats;
  const provs = DB.providers();
  const root = $('#dash-root');
  mount(root, `
    <div class="kpi-grid" data-animate>
      <div class="stat-card"><span class="st-ic" style="background:var(--brand-50);color:var(--brand-600)">${icon('users', 'icn-lg')}</span><div><div class="st-val">${st.clients.toLocaleString('en-US')}</div><div class="st-lab">إجمالي العملاء <span class="st-delta up">+${st.clientsDelta}%</span></div></div></div>
      <div class="stat-card"><span class="st-ic" style="background:var(--accent-50);color:var(--accent-600)">${icon('briefcase', 'icn-lg')}</span><div><div class="st-val">${st.providers.toLocaleString('en-US')}</div><div class="st-lab">الحرفيون المسجلون <span class="st-delta up">+${st.providersDelta}%</span></div></div></div>
      <div class="stat-card"><span class="st-ic" style="background:var(--info-soft);color:var(--info)">${icon('file', 'icn-lg')}</span><div><div class="st-val">${st.ordersToday}</div><div class="st-lab">طلبات اليوم <span class="st-delta up">+8.4%</span></div></div></div>
      <div class="stat-card"><span class="st-ic" style="background:var(--success-soft);color:var(--success)">${icon('wallet', 'icn-lg')}</span><div><div class="st-val">${money(st.gmv)}</div><div class="st-lab">قيمة الطلبات (الشهر) <span class="st-delta up">+14%</span></div></div></div>
    </div>
    <div class="grid" style="grid-template-columns:1fr;gap:18px;margin-top:20px">
      <div class="panel" data-animate>
        <div class="p-head"><h3>${icon('trending', 'icn-sm')} الطلبات — آخر 30 يومًا</h3><span class="badge b-success">نمو مستمر</span></div>
        <div class="p-body"><div class="bars" id="ad-orders-chart"></div></div>
      </div>
      <div class="panel" data-animate>
        <div class="p-head"><h3>${icon('wallet', 'icn-sm')} الإيرادات — آخر 12 شهرًا</h3><span class="badge b-accent">${money(st.gmv)} هذا الشهر</span></div>
        <div class="p-body"><div class="bars" id="ad-rev-chart"></div></div>
      </div>
    </div>
    <div class="grid" style="grid-template-columns:1fr;gap:18px;margin-top:20px">
      <div class="panel" data-animate>
        <div class="p-head"><h3>${icon('layers', 'icn-sm')} توزيع الطلبات حسب التصنيف</h3></div>
        <div class="p-body"><div class="hbars" id="ad-cats"></div></div>
      </div>
      <div class="panel" data-animate>
        <div class="p-head"><h3>${icon('briefcase', 'icn-sm')} أحدث الطلبات</h3><a class="link-more" href="admin-orders.html">كل الطلبات ${icon('chevron-left', 'icn-sm')}</a></div>
        <div class="p-body no-pad" id="ad-recent-orders"></div>
      </div>
    </div>
    <div class="grid" style="grid-template-columns:1fr;gap:18px;margin-top:20px">
      <div class="panel" data-animate>
        <div class="p-head"><h3>${icon('users', 'icn-sm')} حرفيون بانتظار التوثيق</h3><a class="link-more" href="admin-providers.html">الإدارة ${icon('chevron-left', 'icn-sm')}</a></div>
        <div class="p-body no-pad" id="ad-pending-providers"></div>
      </div>
      <div class="panel" data-animate>
        <div class="p-head"><h3>${icon('alert', 'icn-sm')} تحتاج انتباهك</h3></div>
        <div class="p-body" id="ad-alerts"></div>
      </div>
    </div>`);
  const days = st.orders30.map((_, i) => String(i + 1));
  mount($('#ad-orders-chart'), barChartHTML(st.orders30.slice(-14), days.slice(-14)));
  const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'].slice(-6);
  mount($('#ad-rev-chart'), barChartHTML(st.revenue12.slice(-6), months, { money: true }));
  mount($('#ad-cats'), st.catsDist.map(c => `
    <div class="hbar ${c.cat === 'plumbing' ? 'alt' : ''}">
      <div class="h-row"><span>${c.cat === 'other' ? 'أخرى' : categoryLabel(c.cat)}</span><span class="num">${c.pct}%</span></div>
      <div class="h-track"><div class="h-fill" style="width:${c.pct}%"></div></div>
    </div>`).join(''));
  const recent = DB.orders().slice(0, 5);
  mount($('#ad-recent-orders'), `<div style="overflow:auto"><table class="tbl"><tbody>${recent.map(o => `
    <tr><td><div class="cell-user">${avatarHTML(o.clientName, 'sm')}<span>${esc(o.clientName)}<br><span class="sub">#${o.id}</span></span></div></td>
    <td>${esc(o.title)}</td><td class="num bold">${money(o.price)}</td><td>${statusBadge(o.status)}</td></tr>`).join('')}</tbody></table></div>`);
  const pending = provs.filter(p => p.status === 'pending');
  mount($('#ad-pending-providers'), pending.length ? pending.map(p => `
    <div style="display:flex;align-items:center;gap:12px;padding:13px 18px;border-bottom:1px solid var(--line-2)">
      ${avatarHTML(p.name, 'md')}
      <div style="flex:1"><div class="bold">${esc(p.name)}</div><div class="tiny muted">${esc(p.title)} · ${esc(p.city)}</div></div>
      <button class="btn b-success b-sm" data-verify="${p.id}">${icon('check', 'icn-sm')} توثيق</button>
      <button class="btn b-danger b-sm" data-suspend="${p.id}">رفض</button>
    </div>`).join('') : emptyHTML('check-circle', 'لا توجد طلبات توثيق', 'كل الحرفيين المسجلين موثقون حاليًا.'));
  $$('[data-verify]', root).forEach(b => b.onclick = () => {
    const ps = DB.providers(); const p = ps.find(x => x.id === b.dataset.verify);
    if (p) { p.status = 'active'; p.verified = true; DB.saveProviders(ps); }
    toast(`تم توثيق ${p?.name || 'الحرفي'} ✅`); initAdminDashboard();
  });
  $$('[data-suspend]', root).forEach(b => b.onclick = () => {
    const ps = DB.providers(); const p = ps.find(x => x.id === b.dataset.suspend);
    if (p) { p.status = 'suspended'; DB.saveProviders(ps); }
    toast('تم رفض طلب التوثيق', 'info'); initAdminDashboard();
  });
  const pendingReviews = DB.reviews().filter(r => r.status === 'pending').length;
  const pendingPayouts = DB.payouts().filter(p => p.status === 'pending').length;
  mount($('#ad-alerts'), `
    <a class="addr-card" style="margin-bottom:10px" href="admin-reviews.html"><span class="a-ic" style="background:var(--accent-50);color:var(--accent-600)">${icon('star')}</span><div><div class="a-title">${pendingReviews} تقييم بانتظار المراجعة</div><div class="a-body">راجع التقييمات قبل نشرها</div></div>${icon('chevron-left', 'icn-sm')}</a>
    <a class="addr-card" style="margin-bottom:10px" href="admin-billing.html"><span class="a-ic" style="background:var(--success-soft);color:var(--success)">${icon('wallet')}</span><div><div class="a-title">${pendingPayouts} طلب سحب أرباح</div><div class="a-body">بانتظار الموافقة والتحويل</div></div>${icon('chevron-left', 'icn-sm')}</a>
    <a class="addr-card" style="margin-bottom:10px" href="admin-billing.html"><span class="a-ic" style="background:var(--danger-soft);color:var(--danger)">${icon('percent')}</span><div><div class="a-title">6 اشتراكات مستحقة</div><div class="a-body">فواتير لم تُسدد بعد</div></div>${icon('chevron-left', 'icn-sm')}</a>
    <a class="addr-card" href="admin-providers.html"><span class="a-ic" style="background:var(--info-soft);color:var(--info)">${icon('users')}</span><div><div class="a-title">${provs.filter(p => p.status === 'pending').length} حساب حرفي جديد</div><div class="a-body">بانتظار المراجعة والتوثيق</div></div>${icon('chevron-left', 'icn-sm')}</a>`);
}

/* ---------- إدارة العملاء ---------- */
function initAdminClients() {
  const root = $('#table-root');
  let q = '', status = 'all', page = 1;
  function render() {
    let list = DB.clients();
    if (q) list = list.filter(c => c.name.includes(q) || c.email.includes(q) || c.phone.includes(q));
    if (status !== 'all') list = list.filter(c => c.status === status);
    const { rows, p, pages } = paginate(list, page);
    mount(root, `
      <div class="table-wrap"><table class="tbl">
        <thead><tr><th>العميل</th><th>الهاتف</th><th>المدينة</th><th>الطلبات</th><th>تاريخ الانضمام</th><th>الحالة</th><th style="text-align:left">إجراءات</th></tr></thead>
        <tbody>${rows.map(c => `
          <tr>
            <td><div class="cell-user">${avatarHTML(c.name, 'sm')}<span>${esc(c.name)}<br><span class="sub">${esc(c.email)}</span></span></div></td>
            <td class="num">${esc(c.phone)}</td><td>${esc(c.city)}</td>
            <td><span class="badge b-brand">${c.orders} طلب</span></td>
            <td class="tiny muted">${fmtDate(c.joined)}</td>
            <td>${c.status === 'active' ? '<span class="badge b-success"><span class="dot"></span>نشط</span>' : '<span class="badge b-danger"><span class="dot"></span>محظور</span>'}</td>
            <td><div class="row-actions">
              <button class="icon-btn" data-view="${c.id}" title="عرض">${icon('eye', 'icn-sm')}</button>
              <button class="icon-btn ${c.status === 'active' ? 'danger' : ''}" data-block="${c.id}" title="${c.status === 'active' ? 'حظر' : 'إلغاء الحظر'}">${c.status === 'active' ? icon('lock', 'icn-sm') : icon('check-circle', 'icn-sm')}</button>
              <button class="icon-btn danger" data-del="${c.id}" title="حذف">${icon('trash', 'icn-sm')}</button>
            </div></td>
          </tr>`).join('') || `<tr><td colspan="7">${emptyHTML('users', 'لا توجد نتائج', 'جرّب تغيير البحث أو الفلاتر.')}</td></tr>`}</tbody>
      </table></div>
      ${pagerHTML(p, pages, n => { page = n; render(); })}`);
    $$('.pagination [data-pg]', root).forEach(b => b.onclick = () => { page = +b.dataset.pg; render(); });
    $$('[data-view]', root).forEach(b => b.onclick = () => {
      const c = DB.clients().find(x => x.id === b.dataset.view);
      openModal(`<div class="m-head"><h3>ملف العميل</h3><button class="m-close" data-close>${icon('x')}</button></div>
        <div class="m-body">
          <div style="display:flex;gap:14px;align-items:center;margin-bottom:16px">${avatarHTML(c.name, 'lg')}<div><div class="bold" style="font-size:17px">${esc(c.name)}</div><div class="tiny muted">${esc(c.email)} · ${esc(c.phone)}</div></div></div>
          <div class="grid g-2">
            <div class="mini-stat"><span class="v">${c.orders}</span><span class="l">إجمالي الطلبات</span></div>
            <div class="mini-stat"><span class="v">${esc(c.city)}</span><span class="l">المدينة</span></div>
          </div>
          <div class="sum-line" style="margin-top:14px"><span class="l">تاريخ الانضمام</span><span class="v">${fmtDate(c.joined)}</span></div>
          <div class="sum-line"><span class="l">الحالة</span><span class="v">${c.status === 'active' ? 'نشط ✅' : 'محظور ⛔'}</span></div>
        </div>
        <div class="m-foot"><span class="spacer"></span><button class="btn b-outline b-sm" data-close>إغلاق</button></div>`);
    });
    $$('[data-block]', root).forEach(b => b.onclick = async () => {
      const cs = DB.clients(); const c = cs.find(x => x.id === b.dataset.block);
      const blocking = c.status === 'active';
      const ok = await confirmBox({ title: blocking ? 'حظر العميل' : 'إلغاء الحظر', desc: blocking ? `سيتم حظر ${c.name} ومنعه من طلب الخدمات.` : `سيتم إعادة تفعيل حساب ${c.name}.`, okText: blocking ? 'حظر' : 'تفعيل', danger: blocking });
      if (!ok) return;
      c.status = blocking ? 'blocked' : 'active'; DB.saveClients(cs);
      toast(blocking ? 'تم حظر العميل' : 'تم إلغاء الحظر', 'info'); render();
    });
    $$('[data-del]', root).forEach(b => b.onclick = async () => {
      const ok = await confirmBox({ title: 'حذف العميل', desc: 'سيتم حذف الحساب نهائيًا مع كل بياناته.', okText: 'حذف نهائي', danger: true });
      if (!ok) return;
      DB.saveClients(DB.clients().filter(x => x.id !== b.dataset.del));
      toast('تم حذف العميل', 'info'); render();
    });
  }
  $('#search-input').addEventListener('input', (e) => { q = e.target.value.trim(); page = 1; render(); });
  $$('#status-filters .chip').forEach(c => c.onclick = () => { $$('#status-filters .chip').forEach(x => x.classList.toggle('on', x === c)); status = c.dataset.s; page = 1; render(); });
  render();
}

/* ---------- إدارة الحرفيين ---------- */
function initAdminProviders() {
  const root = $('#table-root');
  let q = '', status = 'all', page = 1;
  function render() {
    let list = DB.providers();
    if (q) list = list.filter(p => p.name.includes(q) || p.title.includes(q) || p.city.includes(q));
    if (status !== 'all') list = list.filter(p => p.status === status);
    const { rows, p, pages } = paginate(list, page);
    mount(root, `
      <div class="table-wrap"><table class="tbl">
        <thead><tr><th>الحرفي</th><th>التخصص</th><th>التقييم</th><th>المهام</th><th>الخطة</th><th>الحالة</th><th>موثق</th><th style="text-align:left">إجراءات</th></tr></thead>
        <tbody>${rows.map(pv => `
          <tr>
            <td><div class="cell-user">${avatarHTML(pv.name, 'sm')}<span>${esc(pv.name)}<br><span class="sub">${esc(pv.city)} — ${esc(pv.area)}</span></span></div></td>
            <td><span class="badge b-brand">${categoryLabel(pv.cat)}</span><div class="tiny muted">${esc(pv.title)}</div></td>
            <td><span class="num bold">${Number(pv.rating).toFixed(1)} ★</span> <span class="tiny muted">(${pv.reviews})</span></td>
            <td class="num">${pv.jobs.toLocaleString('en-US')}</td>
            <td><span class="badge ${pv.plan === 'business' ? 'b-accent' : pv.plan === 'pro' ? 'b-brand' : 'b-neutral'}">${pv.plan === 'business' ? 'أعمال' : pv.plan === 'pro' ? 'محترفة' : 'مجانية'}</span></td>
            <td>${pv.status === 'active' ? '<span class="badge b-success"><span class="dot"></span>نشط</span>' : pv.status === 'pending' ? '<span class="badge b-warn"><span class="dot"></span>قيد المراجعة</span>' : '<span class="badge b-danger"><span class="dot"></span>موقوف</span>'}</td>
            <td><span class="switch ${pv.verified ? 'on' : ''}" data-verify="${pv.id}" role="button"></span></td>
            <td><div class="row-actions">
              <button class="icon-btn" data-view="${pv.id}" title="عرض">${icon('eye', 'icn-sm')}</button>
              ${pv.status === 'pending' ? `<button class="icon-btn" data-approve="${pv.id}" title="قبول">${icon('check', 'icn-sm')}</button>` : ''}
              <button class="icon-btn ${pv.status === 'active' ? 'danger' : ''}" data-toggle="${pv.id}" title="${pv.status === 'active' ? 'إيقاف' : 'تفعيل'}">${pv.status === 'active' ? icon('lock', 'icn-sm') : icon('check-circle', 'icn-sm')}</button>
            </div></td>
          </tr>`).join('') || `<tr><td colspan="8">${emptyHTML('briefcase', 'لا توجد نتائج', 'جرّب تغيير البحث أو الفلاتر.')}</td></tr>`}</tbody>
      </table></div>
      ${pagerHTML(p, pages, n => { page = n; render(); })}`);
    $$('.pagination [data-pg]', root).forEach(b => b.onclick = () => { page = +b.dataset.pg; render(); });
    $$('[data-verify]', root).forEach(sw => sw.onclick = () => {
      const ps = DB.providers(); const pv = ps.find(x => x.id === sw.dataset.verify);
      if (pv) { pv.verified = !pv.verified; DB.saveProviders(ps); }
      toast(pv.verified ? `تم توثيق ${pv.name} ✅` : `تم إلغاء توثيق ${pv.name}`, 'info');
    });
    $$('[data-view]', root).forEach(b => b.onclick = () => {
      const pv = DB.providers().find(x => x.id === b.dataset.view);
      const svcs = DB.services().filter(x => x.pid === pv.id).length;
      openModal(`<div class="m-head"><h3>ملف الحرفي</h3><button class="m-close" data-close>${icon('x')}</button></div>
        <div class="m-body">
          <div style="display:flex;gap:14px;align-items:center;margin-bottom:16px">${avatarHTML(pv.name, 'lg')}<div><div class="bold" style="font-size:17px">${esc(pv.name)} ${pv.verified ? '🛡️' : ''}</div><div class="tiny muted">${esc(pv.title)} · ${esc(pv.city)} — ${esc(pv.area)}</div></div></div>
          <div class="grid g-2">
            <div class="mini-stat"><span class="v">${Number(pv.rating).toFixed(1)} ★</span><span class="l">التقييم (${pv.reviews})</span></div>
            <div class="mini-stat"><span class="v">${pv.jobs.toLocaleString('en-US')}</span><span class="l">مهمة منجزة</span></div>
            <div class="mini-stat"><span class="v">${svcs}</span><span class="l">خدمات مفعلة</span></div>
            <div class="mini-stat"><span class="v">${pv.ontime}%</span><span class="l">الالتزام بالمواعيد</span></div>
          </div>
          <div class="sum-line" style="margin-top:14px"><span class="l">الهاتف</span><span class="v num">${esc(pv.phone)}</span></div>
          <div class="sum-line"><span class="l">البريد</span><span class="v">${esc(pv.email)}</span></div>
          <div class="sum-line"><span class="l">الخطة</span><span class="v">${pv.plan === 'business' ? 'أعمال (349 ج.م/شهر)' : pv.plan === 'pro' ? 'محترفة (149 ج.م/شهر)' : 'مجانية'}</span></div>
          <div class="sum-line"><span class="l">عضو منذ</span><span class="v">${pv.member}</span></div>
        </div>
        <div class="m-foot"><span class="spacer"></span><button class="btn b-outline b-sm" data-close>إغلاق</button></div>`);
    });
    $$('[data-approve]', root).forEach(b => b.onclick = () => {
      const ps = DB.providers(); const pv = ps.find(x => x.id === b.dataset.approve);
      if (pv) { pv.status = 'active'; DB.saveProviders(ps); }
      toast(`تم قبول ${pv?.name} في المنصة 🎉`); render();
    });
    $$('[data-toggle]', root).forEach(b => b.onclick = () => {
      const ps = DB.providers(); const pv = ps.find(x => x.id === b.dataset.toggle);
      if (pv) { pv.status = pv.status === 'active' ? 'suspended' : 'active'; DB.saveProviders(ps); }
      toast(pv.status === 'active' ? `تم تفعيل حساب ${pv.name}` : `تم إيقاف حساب ${pv.name}`, 'info'); render();
    });
  }
  $('#search-input').addEventListener('input', (e) => { q = e.target.value.trim(); page = 1; render(); });
  $$('#status-filters .chip').forEach(c => c.onclick = () => { $$('#status-filters .chip').forEach(x => x.classList.toggle('on', x === c)); status = c.dataset.s; page = 1; render(); });
  render();
}

/* ---------- إدارة الخدمات ---------- */
function initAdminServices() {
  const root = $('#table-root');
  let q = '', cat = 'all', page = 1;
  $('#cat-select').innerHTML = '<option value="all">كل التصنيفات</option>' + window.HERFATI.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  function render() {
    let list = DB.services();
    if (q) list = list.filter(s => s.title.includes(q) || DB.provider(s.pid)?.name.includes(q));
    if (cat !== 'all') list = list.filter(s => s.cat === cat);
    const { rows, p, pages } = paginate(list, page);
    mount(root, `
      <div class="table-wrap"><table class="tbl">
        <thead><tr><th>الخدمة</th><th>الحرفي</th><th>التصنيف</th><th>السعر</th><th>الطلبات</th><th>الحالة</th><th style="text-align:left">إجراءات</th></tr></thead>
        <tbody>${rows.map(sv => {
          const pv = DB.provider(sv.pid);
          const off = store.get('svcDisabled', []).includes(sv.id);
          return `<tr>
            <td><div class="cell-user"><span style="width:40px;height:40px;border-radius:10px;overflow:hidden;flex:none"><img src="${asset(sv.img || 'plumbing.jpg')}" style="width:100%;height:100%;object-fit:cover" alt=""></span><span>${esc(sv.title)}<br><span class="sub">${sv.dur}</span></span></div></td>
            <td class="bold">${pv ? esc(pv.name) : ''}</td>
            <td><span class="badge b-brand">${categoryLabel(sv.cat)}</span></td>
            <td class="num bold" style="color:var(--brand-700)">${money(sv.price)}</td>
            <td class="num">${sv.orders}</td>
            <td>${off ? '<span class="badge b-danger"><span class="dot"></span>معطلة</span>' : '<span class="badge b-success"><span class="dot"></span>نشطة</span>'}</td>
            <td><div class="row-actions">
              <button class="icon-btn" data-toggle="${sv.id}" title="${off ? 'تفعيل' : 'تعطيل'}">${off ? icon('check-circle', 'icn-sm') : icon('lock', 'icn-sm')}</button>
              <button class="icon-btn danger" data-del="${sv.id}" title="حذف">${icon('trash', 'icn-sm')}</button>
            </div></td>
          </tr>`;
        }).join('') || `<tr><td colspan="7">${emptyHTML('grid', 'لا توجد نتائج', 'جرّب تغيير البحث أو التصنيف.')}</td></tr>`}</tbody>
      </table></div>
      ${pagerHTML(p, pages, n => { page = n; render(); })}`);
    $$('.pagination [data-pg]', root).forEach(b => b.onclick = () => { page = +b.dataset.pg; render(); });
    $$('[data-toggle]', root).forEach(b => b.onclick = () => {
      const d = store.get('svcDisabled', []);
      const off = d.includes(b.dataset.toggle);
      store.set('svcDisabled', off ? d.filter(x => x !== b.dataset.toggle) : [...d, b.dataset.toggle]);
      toast(off ? 'تم تفعيل الخدمة' : 'تم تعطيل الخدمة', 'info'); render();
    });
    $$('[data-del]', root).forEach(b => b.onclick = async () => {
      const ok = await confirmBox({ title: 'حذف الخدمة', desc: 'سيتم حذف الخدمة من المنصة نهائيًا.', okText: 'حذف', danger: true });
      if (!ok) return;
      DB.saveServices(store.get('services', []).filter(x => x.id !== b.dataset.del));
      DB.saveMyServices(DB.myServices().filter(x => x.id !== b.dataset.del));
      toast('تم حذف الخدمة', 'info'); render();
    });
  }
  $('#search-input').addEventListener('input', (e) => { q = e.target.value.trim(); page = 1; render(); });
  $('#cat-select').addEventListener('change', (e) => { cat = e.target.value; page = 1; render(); });
  render();
}

/* ---------- إدارة التصنيفات ---------- */
function initAdminCategories() {
  const HF = window.HERFATI;
  const root = $('#cat-root');
  function render() {
    mount(root, HF.categories.map(c => {
      const n = DB.services().filter(s => s.cat === c.id).length;
      const np = DB.providers().filter(p => p.cat === c.id).length;
      return `<div class="cat-card" style="text-align:right;align-items:flex-start">
        <div style="display:flex;align-items:center;gap:12px;width:100%">
          <span class="c-ic">${icon(c.icon)}</span>
          <div style="flex:1"><h3>${c.name}</h3><div class="cnt">${np} حرفي · ${n} خدمة</div></div>
          <div style="display:flex;gap:6px">
            <button class="icon-btn" data-edit="${c.id}">${icon('edit', 'icn-sm')}</button>
            <button class="icon-btn danger" data-del="${c.id}">${icon('trash', 'icn-sm')}</button>
          </div>
        </div>
        <p class="tiny muted" style="text-align:right">${esc(c.desc)}</p>
      </div>`;
    }).join(''));
    $$('[data-del]', root).forEach(b => b.onclick = async () => {
      const ok = await confirmBox({ title: 'حذف التصنيف', desc: 'سيتم حذف التصنيف مع بقاء الخدمات المرتبطة به بدون تصنيف.', okText: 'حذف', danger: true });
      if (!ok) return;
      toast('التصنيفات ثابتة في هذه النسخة التجريبية — سيتم تفعيل الحذف عند ربط الـ Backend', 'info');
    });
    $$('[data-edit]', root).forEach(b => b.onclick = () => catModal(b.dataset.edit));
  }
  function catModal() {
    const m = openModal(`<div class="m-head"><h3>إضافة تصنيف جديد</h3><button class="m-close" data-close>${icon('x')}</button></div>
      <div class="m-body">
        <div class="field"><label>اسم التصنيف</label><input class="input" id="c-name" placeholder="مثال: صيانة سيارات"></div>
        <div class="field"><label>وصف مختصر</label><input class="input" id="c-desc" placeholder="وصف قصير يظهر للعملاء"></div>
        <div class="field"><label>الأيقونة</label>
          <div class="grid g-4" id="c-icons">${['wrench', 'bolt', 'hammer', 'paint', 'snow', 'sparkles', 'flame', 'sofa', 'layers', 'grid', 'plug', 'key'].map(i => `<div class="opt-card" style="padding:10px;justify-content:center" data-ic="${i}">${icon(i)}<span class="radio"></span></div>`).join('')}</div>
        </div>
      </div>
      <div class="m-foot"><button class="btn b-ghost b-sm" data-close>إلغاء</button><button class="btn b-primary b-sm" id="c-save">${icon('check', 'icn-sm')} حفظ التصنيف</button></div>`);
    let ic = 'wrench';
    $$('#c-icons .opt-card').forEach(c => c.onclick = () => { ic = c.dataset.ic; $$('#c-icons .opt-card').forEach(x => x.classList.toggle('on', x === c)); });
    $('#c-save').onclick = () => {
      const name = $('#c-name').value.trim();
      if (name.length < 3) return toast('اكتب اسم التصنيف', 'error');
      toast('التصنيفات ثابتة في هذه النسخة التجريبية — سيتم تفعيل الإضافة عند ربط الـ Backend', 'info');
      m._close();
    };
  }
  $('#add-cat').onclick = () => catModal();
  render();
}

/* ---------- إدارة الطلبات ---------- */
function initAdminOrders() {
  const root = $('#table-root');
  let status = 'all', q = '', page = 1;
  function render() {
    let list = DB.orders();
    if (status !== 'all') list = list.filter(o => o.status === status);
    if (q) list = list.filter(o => o.id.includes(q.toUpperCase()) || o.clientName.includes(q) || o.title.includes(q));
    const { rows, p, pages } = paginate(list, page);
    mount(root, `
      <div class="table-wrap"><table class="tbl">
        <thead><tr><th>رقم الطلب</th><th>العميل</th><th>الحرفي</th><th>الخدمة</th><th>السعر</th><th>التاريخ</th><th>الحالة</th><th style="text-align:left">إجراءات</th></tr></thead>
        <tbody>${rows.map(o => `
          <tr>
            <td class="num bold" style="color:var(--brand-600)">#${o.id}</td>
            <td>${esc(o.clientName)}</td>
            <td>${esc(DB.provider(o.pid)?.name || '')}</td>
            <td>${esc(o.title)}</td>
            <td class="num bold">${money(o.price)}</td>
            <td class="tiny muted">${fmtDate(o.date)}</td>
            <td><select class="select" style="padding:6px 30px 6px 12px;font-size:12.5px;width:auto" data-status="${o.id}">
              ${Object.entries(STATUS_META).map(([k, v]) => `<option value="${k}" ${o.status === k ? 'selected' : ''}>${v.label}</option>`).join('')}
            </select></td>
            <td><div class="row-actions"><button class="icon-btn" data-view="${o.id}" title="عرض">${icon('eye', 'icn-sm')}</button></div></td>
          </tr>`).join('') || `<tr><td colspan="8">${emptyHTML('file', 'لا توجد طلبات', 'جرّب تغيير الفلاتر.')}</td></tr>`}</tbody>
      </table></div>
      ${pagerHTML(p, pages, n => { page = n; render(); })}`);
    $$('.pagination [data-pg]', root).forEach(b => b.onclick = () => { page = +b.dataset.pg; render(); });
    $$('[data-status]', root).forEach(sel => sel.onchange = () => {
      const orders = DB.orders(); const o = orders.find(x => x.id === sel.dataset.status);
      if (o) { o.status = sel.value; DB.saveOrders(orders); }
      toast(`تم تحديث حالة الطلب ${o.id} إلى «${STATUS_META[sel.value].label}» ✅`);
    });
    $$('[data-view]', root).forEach(b => b.onclick = () => {
      const o = DB.orders().find(x => x.id === b.dataset.view);
      openModal(`<div class="m-head"><h3>الطلب #${o.id}</h3><button class="m-close" data-close>${icon('x')}</button></div>
        <div class="m-body">
          <div class="sum-line"><span class="l">العميل</span><span class="v">${esc(o.clientName)}</span></div>
          <div class="sum-line"><span class="l">الحرفي</span><span class="v">${esc(DB.provider(o.pid)?.name || '')}</span></div>
          <div class="sum-line"><span class="l">الخدمة</span><span class="v">${esc(o.title)}</span></div>
          <div class="sum-line"><span class="l">الموعد</span><span class="v">${fmtDateFull(o.date)} — ${esc(o.slot)}</span></div>
          <div class="sum-line"><span class="l">العنوان</span><span class="v" style="text-align:left">${esc(o.address)}</span></div>
          <div class="sum-line"><span class="l">طريقة الدفع</span><span class="v">${esc(o.pay)}</span></div>
          <div class="sum-line"><span class="l">عمولة المنصة (10%)</span><span class="v num" style="color:var(--brand-700)">${money(Math.round(o.price * 0.1))}</span></div>
          <div class="sum-total sum-line"><span>قيمة الطلب</span><span class="v">${money(o.price)}</span></div>
        </div>
        <div class="m-foot"><span class="spacer"></span><button class="btn b-outline b-sm" data-close>إغلاق</button></div>`);
    });
  }
  $$('#status-filters .chip').forEach(c => c.onclick = () => { $$('#status-filters .chip').forEach(x => x.classList.toggle('on', x === c)); status = c.dataset.s; page = 1; render(); });
  $('#search-input').addEventListener('input', (e) => { q = e.target.value.trim(); page = 1; render(); });
  render();
}

/* ---------- إدارة التقييمات ---------- */
function initAdminReviews() {
  const root = $('#table-root');
  let status = 'pending', page = 1;
  function render() {
    let list = DB.reviews();
    if (status !== 'all') list = list.filter(r => r.status === status);
    const { rows, p, pages } = paginate(list, page);
    mount(root, `
      <div class="grid" style="gap:14px;grid-template-columns:1fr">${rows.map(r => `
        <div class="card pad">
          <div class="review-item" style="padding:0;border:0">
            ${avatarHTML(r.name, 'md')}
            <div class="ri-body">
              <div class="ri-head">
                <span class="ri-name">${esc(r.name)}</span>${starsHTML(r.rating)}
                <span class="ri-date">${fmtDate(r.date)}</span>
                ${r.status === 'approved' ? '<span class="badge b-success"><span class="dot"></span>منشور</span>' : r.status === 'pending' ? '<span class="badge b-warn"><span class="dot"></span>قيد المراجعة</span>' : '<span class="badge b-danger"><span class="dot"></span>مخفي</span>'}
              </div>
              <p class="ri-text">${esc(r.text)}</p>
              <span class="ri-serv">${esc(r.service || '')} · لدى ${esc(DB.provider(r.pid)?.name || '')}</span>
            </div>
          </div>
          <div style="display:flex;gap:8px;margin-top:12px;justify-content:flex-start">
            ${r.status !== 'approved' ? `<button class="btn b-success b-sm" data-approve="${r.id}">${icon('check', 'icn-sm')} اعتماد ونشر</button>` : ''}
            ${r.status !== 'hidden' ? `<button class="btn b-outline b-sm" data-hide="${r.id}">${icon('eye', 'icn-sm')} إخفاء</button>` : ''}
            <button class="btn b-danger b-sm" data-del="${r.id}">${icon('trash', 'icn-sm')} حذف</button>
          </div>
        </div>`).join('') || emptyHTML('star', 'لا توجد تقييمات بهذه الحالة', 'كل التقييمات تمت مراجعتها.')}</div>
      ${pagerHTML(p, pages, n => { page = n; render(); })}`);
    $$('.pagination [data-pg]', root).forEach(b => b.onclick = () => { page = +b.dataset.pg; render(); });
    $$('[data-approve]', root).forEach(b => b.onclick = () => {
      const rs = DB.reviews(); const r = rs.find(x => x.id === b.dataset.approve);
      if (r) { r.status = 'approved'; DB.saveReviews(rs); }
      toast('تم اعتماد التقييم ونشره ✅'); render();
    });
    $$('[data-hide]', root).forEach(b => b.onclick = () => {
      const rs = DB.reviews(); const r = rs.find(x => x.id === b.dataset.hide);
      if (r) { r.status = 'hidden'; DB.saveReviews(rs); }
      toast('تم إخفاء التقييم', 'info'); render();
    });
    $$('[data-del]', root).forEach(b => b.onclick = async () => {
      const ok = await confirmBox({ title: 'حذف التقييم', desc: 'سيتم حذف التقييم نهائيًا.', okText: 'حذف', danger: true });
      if (!ok) return;
      DB.saveReviews(DB.reviews().filter(x => x.id !== b.dataset.del));
      toast('تم حذف التقييم', 'info'); render();
    });
  }
  $$('#status-filters .chip').forEach(c => c.onclick = () => { $$('#status-filters .chip').forEach(x => x.classList.toggle('on', x === c)); status = c.dataset.s; page = 1; render(); });
  render();
}

/* ---------- الإحصائيات ---------- */
function initAdminStats() {
  const st = window.HERFATI.stats;
  const root = $('#stats-root');
  let period = 30;
  function render() {
    const f = period === 7 ? 0.35 : period === 30 ? 1 : 3.1;
    const avgOrders = Math.round(st.orders30.slice(-14).reduce((a, b) => a + b, 0) / 14 * f);
    const gmv = Math.round(st.gmv * f);
    const comm = Math.round(gmv * 0.1);
    mount(root, `
      <div class="result-bar">
        <span class="r-count bold">${icon('calendar', 'icn-sm')} الفترة:</span>
        <div style="display:flex;gap:6px" id="period-chips">
          ${[[7, '7 أيام'], [30, '30 يومًا'], [90, '90 يومًا']].map(([v, l]) => `<button class="chip ${period === v ? 'on' : ''}" data-p="${v}">${l}</button>`).join('')}
        </div>
      </div>
      <div class="kpi-grid">
        <div class="stat-card"><span class="st-ic" style="background:var(--brand-50);color:var(--brand-600)">${icon('file', 'icn-lg')}</span><div><div class="st-val">${avgOrders.toLocaleString('en-US')}</div><div class="st-lab">متوسط طلبات اليوم</div></div></div>
        <div class="stat-card"><span class="st-ic" style="background:var(--success-soft);color:var(--success)">${icon('wallet', 'icn-lg')}</span><div><div class="st-val">${money(gmv)}</div><div class="st-lab">قيمة الطلبات</div></div></div>
        <div class="stat-card"><span class="st-ic" style="background:var(--accent-50);color:var(--accent-600)">${icon('percent', 'icn-lg')}</span><div><div class="st-val">${money(comm)}</div><div class="st-lab">إيرادات العمولات</div></div></div>
        <div class="stat-card"><span class="st-ic" style="background:var(--info-soft);color:var(--info)">${icon('users', 'icn-lg')}</span><div><div class="st-val">${Math.round(1260 * f / 10)}</div><div class="st-lab">مستخدم جديد / يوم</div></div></div>
      </div>
      <div class="grid" style="grid-template-columns:1fr;gap:18px;margin-top:20px">
        <div class="panel"><div class="p-head"><h3>${icon('trending', 'icn-sm')} حركة الطلبات</h3></div><div class="p-body"><div class="bars" id="st-orders"></div></div></div>
        <div class="panel"><div class="p-head"><h3>${icon('users', 'icn-sm')} تسجيلات الأسبوع</h3></div><div class="p-body"><div class="bars" id="st-signups"></div></div></div>
      </div>
      <div class="grid" style="grid-template-columns:1fr;gap:18px;margin-top:20px">
        <div class="panel"><div class="p-head"><h3>${icon('layers', 'icn-sm')} توزيع التصنيفات</h3></div>
          <div class="p-body" style="display:flex;gap:30px;align-items:center;flex-wrap:wrap">
            <div class="donut" style="background:conic-gradient(#0F7B60 0 22%, #E8961F 22% 39%, #3578E5 39% 53%, #7C5CE0 53% 65%, #C2410C 65% 75%, #0E7490 75% 84%, #BE185D 84% 91%, #4D7C0F 91% 96%, #C8D4CE 96% 100%)">
              <div class="hole"><div><div class="v">${st.services.toLocaleString('en-US')}</div><div class="l">خدمة</div></div></div>
            </div>
            <div class="legend" style="flex:1;min-width:200px">${st.catsDist.map((c, i) => {
              const cols = ['#0F7B60', '#E8961F', '#3578E5', '#7C5CE0', '#C2410C', '#0E7490', '#BE185D', '#4D7C0F', '#C8D4CE'];
              return `<div class="li"><span class="sw" style="background:${cols[i]}"></span><span style="flex:1">${c.cat === 'other' ? 'أخرى' : categoryLabel(c.cat)}</span><span class="num bold">${c.pct}%</span></div>`;
            }).join('')}</div>
          </div>
        </div>
        <div class="panel"><div class="p-head"><h3>${icon('award', 'icn-sm')} أفضل الحرفيين</h3></div>
          <div class="p-body no-pad">${st.topProviders.map((t, i) => {
            const p = DB.provider(t.pid);
            return `<div style="display:flex;align-items:center;gap:12px;padding:13px 18px;border-bottom:1px solid var(--line-2)">
              <span class="num bold" style="width:26px;height:26px;border-radius:8px;background:${i === 0 ? 'var(--accent-500)' : 'var(--brand-50)'};color:${i === 0 ? '#3D2A05' : 'var(--brand-700)'};display:grid;place-items:center;font-size:13px">${i + 1}</span>
              ${avatarHTML(p?.name || '', 'sm')}
              <div style="flex:1"><div class="bold">${p?.name || ''}</div><div class="tiny muted">${t.orders.toLocaleString('en-US')} مهمة</div></div>
              <span class="num bold" style="color:var(--brand-700)">${money(t.revenue)}</span>
            </div>`;
          }).join('')}</div>
        </div>
      </div>`);
    $$('#period-chips .chip').forEach(c => c.onclick = () => { period = +c.dataset.p; render(); });
    const days = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
    mount($('#st-orders'), barChartHTML(st.orders30.slice(-7), days));
    mount($('#st-signups'), barChartHTML(st.signups7, days));
  }
  render();
}

/* ---------- الاشتراكات والعمولات ---------- */
function initAdminBilling() {
  const root = $('#bill-root');
  function render() {
    const comm = store.get('commission', 10);
    const plans = DB.plans();
    const invs = DB.invoices();
    const pays = DB.payouts();
    mount(root, `
      <div class="grid" style="grid-template-columns:1fr;gap:18px">
        <div class="panel">
          <div class="p-head"><h3>${icon('layers', 'icn-sm')} خطط الاشتراك</h3><span class="badge b-brand">${plans.reduce((a, p) => a + p.users, 0)} مشترك</span></div>
          <div class="p-body"><div class="grid g-3" style="gap:16px">${plans.map(p => `
            <div class="plan-card ${p.pop ? 'pop' : ''}">
              ${p.pop ? '<span class="pop-badge">الأكثر شيوعًا</span>' : ''}
              <div class="p-name">${p.name}</div>
              <div class="p-price">${p.price === 0 ? 'مجانًا' : money(p.price)} <span>/${p.per}</span></div>
              <ul>${p.features.map(f => `<li>${icon('check', 'icn-sm')} ${f}</li>`).join('')}</ul>
              <div class="p-users">${p.users} حرفي مشترك</div>
              <button class="btn b-outline b-sm" data-plan-edit="${p.id}">${icon('edit', 'icn-sm')} تعديل السعر</button>
            </div>`).join('')}</div></div>
        </div>
      </div>
      <div class="grid" style="grid-template-columns:1fr;gap:18px;margin-top:18px">
        <div class="comm-box">
          <h3 style="display:flex;align-items:center;gap:8px;margin-bottom:6px">${icon('percent')} إعدادات العمولة</h3>
          <p class="tiny muted" style="margin-bottom:18px">نسبة العمولة المقتطعة من كل مهمة منجزة عبر المنصة.</p>
          <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
            <input type="range" class="range" id="comm-range" min="5" max="25" value="${comm}" style="flex:1;min-width:180px">
            <span class="range-val num">${comm}%</span>
          </div>
          <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">
            ${[5, 8, 10, 12, 15, 20].map(v => `<button class="chip ${v === comm ? 'on' : ''}" data-comm="${v}">${v}%</button>`).join('')}
          </div>
          <p class="tiny muted" style="margin-top:14px;display:flex;gap:6px;align-items:center">${icon('info', 'icn-sm')} العائد المتوقع هذا الشهر: <b class="num" style="color:var(--brand-600)">${money(512400 * comm / 100)}</b></p>
        </div>
        <div class="panel">
          <div class="p-head"><h3>${icon('download', 'icn-sm')} طلبات السحب</h3><span class="badge b-warn">${pays.filter(p => p.status === 'pending').length} معلقة</span></div>
          <div class="p-body no-pad" id="payout-list"></div>
        </div>
      </div>
      <div class="panel" style="margin-top:18px">
        <div class="p-head"><h3>${icon('file', 'icn-sm')} فواتير الاشتراكات</h3>
          <select class="select" id="inv-filter" style="width:auto"><option value="all">كل الفواتير</option><option value="paid">مدفوعة</option><option value="due">مستحقة</option></select>
        </div>
        <div class="p-body no-pad" id="inv-list"></div>
      </div>`);
    /* العمولة */
    $('#comm-range').addEventListener('input', (e) => { $('.range-val').textContent = e.target.value + '%'; });
    $('#comm-range').addEventListener('change', (e) => {
      store.set('commission', +e.target.value);
      toast(`تم تحديث نسبة العمولة إلى ${e.target.value}%`);
      render();
    });
    $$('[data-comm]', root).forEach(c => c.onclick = () => {
      store.set('commission', +c.dataset.comm);
      toast(`تم تحديث العمولة إلى ${c.dataset.comm}%`); render();
    });
    /* خطط */
    $$('[data-plan-edit]', root).forEach(b => b.onclick = () => {
      const p = plans.find(x => x.id === b.dataset.planEdit);
      const m = openModal(`<div class="m-head"><h3>تعديل خطة «${p.name}»</h3><button class="m-close" data-close>${icon('x')}</button></div>
        <div class="m-body">
          <div class="field"><label>السعر الشهري (ج.م)</label><input class="input num" type="number" id="pl-price" value="${p.price}"></div>
          <p class="tiny muted">${icon('info', 'icn-sm')} سيتم تطبيق السعر الجديد على التجديدات القادمة فقط.</p>
        </div>
        <div class="m-foot"><button class="btn b-ghost b-sm" data-close>إلغاء</button><button class="btn b-primary b-sm" id="pl-save">${icon('check', 'icn-sm')} حفظ</button></div>`);
      $('#pl-save').onclick = () => {
        const price = +$('#pl-price').value;
        if (!price && p.id !== 'free') return toast('أدخل سعرًا صحيحًا', 'error');
        const ps = DB.plans(); const pp = ps.find(x => x.id === p.id);
        if (pp) { pp.price = price; DB.savePlans(ps); }
        m._close(); toast('تم تحديث سعر الخطة ✅'); render();
      };
    });
    /* السحوبات */
    function renderPayouts(filter = 'all') {
      const list = pays.filter(p => filter === 'all' || p.status === filter);
      mount($('#payout-list'), `<div style="overflow:auto"><table class="tbl"><tbody>${list.map(p => `
        <tr>
          <td><div class="cell-user">${avatarHTML(p.name, 'sm')}<span>${esc(p.name)}<br><span class="sub">${p.id}</span></span></div></td>
          <td>${esc(p.method)}</td><td class="tiny muted">${fmtDate(p.date)}</td>
          <td class="num bold" style="color:var(--brand-700)">${money(p.amount)}</td>
          <td>${p.status === 'done' ? '<span class="badge b-success">تم التحويل</span>' : p.status === 'rejected' ? '<span class="badge b-danger">مرفوض</span>' : '<span class="badge b-warn">معلق</span>'}</td>
          <td><div class="row-actions">${p.status === 'pending' ? `<button class="icon-btn" data-pay-ok="${p.id}" title="موافقة">${icon('check', 'icn-sm')}</button><button class="icon-btn danger" data-pay-no="${p.id}" title="رفض">${icon('x', 'icn-sm')}</button>` : ''}</div></td>
        </tr>`).join('') || `<tr><td colspan="6">${emptyHTML('wallet', 'لا توجد طلبات سحب', '')}</td></tr>`}</tbody></table></div>`);
      $$('[data-pay-ok]', root).forEach(b => b.onclick = () => {
        const ps = DB.payouts(); const p = ps.find(x => x.id === b.dataset.payOk);
        if (p) { p.status = 'done'; DB.savePayouts(ps); }
        toast(`تم تحويل ${money(p?.amount || 0)} إلى ${p?.name} ✅`); render();
      });
      $$('[data-pay-no]', root).forEach(b => b.onclick = () => {
        const ps = DB.payouts(); const p = ps.find(x => x.id === b.dataset.payNo);
        if (p) { p.status = 'rejected'; DB.savePayouts(ps); }
        toast('تم رفض طلب السحب', 'info'); render();
      });
    }
    renderPayouts();
    function renderInvoices(filter = 'all') {
      const list = invs.filter(i => filter === 'all' || i.status === filter);
      mount($('#inv-list'), `<div style="overflow:auto"><table class="tbl"><tbody>${list.map(i => `
        <tr>
          <td class="num bold" style="color:var(--brand-600)">${i.id}</td>
          <td><div class="cell-user">${avatarHTML(i.name, 'sm')}<span>${esc(i.name)}</span></div></td>
          <td><span class="badge b-brand">${i.plan}</span></td>
          <td class="num bold">${money(i.amount)}</td>
          <td class="tiny muted">${fmtDate(i.date)}</td>
          <td>${i.status === 'paid' ? '<span class="badge b-success">مدفوعة</span>' : '<span class="badge b-warn">مستحقة</span>'}</td>
          <td><div class="row-actions">${i.status === 'due' ? `<button class="btn b-soft b-sm" data-inv-pay="${i.id}">تسجيل كمدفوعة</button>` : `<button class="btn b-ghost b-sm" data-inv-view="${i.id}">${icon('download', 'icn-sm')} الفاتورة</button>`}</div></td>
        </tr>`).join('')}</tbody></table></div>`);
      $$('[data-inv-pay]', root).forEach(b => b.onclick = () => {
        const is = DB.invoices(); const i = is.find(x => x.id === b.dataset.invPay);
        if (i) { i.status = 'paid'; DB.saveInvoices(is); }
        toast(`تم تسجيل الفاتورة ${i?.id} كمدفوعة ✅`); render();
      });
      $$('[data-inv-view]', root).forEach(b => b.onclick = () => toast('الفاتورة ستتوفر كملف PDF عند ربط الـ Backend', 'info'));
    }
    renderInvoices();
    $('#inv-filter').onchange = (e) => renderInvoices(e.target.value);
  }
  render();
}


/* ---------- حساب المدير ---------- */
function initAdminProfile() {
  const s = Session.get();
  const root = $('#admin-profile-root');
  mount(root, `
    <div class="profile-head">
      ${avatarHTML(s.name, 'xl')}
      <div class="ph-info">
        <h1>${esc(s.name)}</h1>
        <div class="sub"><span>${esc(s.email)}</span><span>${icon('shield-check', 'icn-sm')} مدير المنصة</span></div>
      </div>
    </div>
    <div class="grid" style="grid-template-columns:1fr;gap:18px;margin-top:18px">
      <div class="card pad">
        <h3 style="margin-bottom:16px">${icon('user', 'icn-sm')} بيانات الحساب</h3>
        <form id="ap-form" novalidate>
          <div class="form-grid">
            <div class="field"><label>الاسم</label><input class="input" id="ap-name" value="${esc(s.name)}"></div>
            <div class="field"><label>البريد الإلكتروني</label><input class="input" id="ap-email" type="email" value="${esc(s.email)}"></div>
          </div>
          <button class="btn b-primary" type="submit">${icon('check', 'icn-sm')} حفظ التغييرات</button>
        </form>
      </div>
      <div class="card pad">
        <h3 style="margin-bottom:16px">${icon('lock', 'icn-sm')} تغيير كلمة المرور</h3>
        <form id="ap-pass" novalidate>
          <div class="form-grid">
            <div class="field"><label>كلمة المرور الحالية</label><input class="input" type="password" id="ap-old"></div>
            <div class="field"><label>كلمة المرور الجديدة</label><input class="input" type="password" id="ap-new"></div>
          </div>
          <button class="btn b-primary" type="submit">${icon('lock', 'icn-sm')} تغيير كلمة المرور</button>
        </form>
      </div>
      <div class="tip-card">
        <span class="t-ic">${icon('shield-check')}</span>
        <div><h4>صلاحيات المدير</h4><p>حساب المدير يملك صلاحيات كاملة على المنصة: إدارة المستخدمين والطلبات والتقييمات والاشتراكات والعمولات.</p></div>
      </div>
    </div>`);
  $('#ap-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#ap-name').value.trim(), email = $('#ap-email').value.trim();
    if (name.length < 3) return toast('الاسم قصير جدًا', 'error');
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast('بريد غير صحيح', 'error');
    Session.update({ name, email });
    toast('تم حفظ بيانات الحساب ✅');
  });
  $('#ap-pass').addEventListener('submit', (e) => {
    e.preventDefault();
    if ($('#ap-old').value.length < 4) return toast('كلمة المرور الحالية غير صحيحة', 'error');
    if ($('#ap-new').value.length < 6) return toast('كلمة المرور الجديدة قصيرة (6 أحرف على الأقل)', 'error');
    toast('تم تغيير كلمة المرور 🔒');
    e.target.reset();
  });
}

/* ==========================================================================
   BOOT
   ========================================================================== */
const PAGE_TITLES = {
  dashboard: 'لوحة التحكم', orders: 'الطلبات', services: 'خدماتي', reviews: 'التقييمات',
  earnings: 'الأرباح', notifications: 'الإشعارات', chat: 'المحادثات', profile: 'الملف الشخصي',
  request: 'طلب خدمة', clients: 'إدارة العملاء', providers: 'إدارة الحرفيين',
  categories: 'إدارة التصنيفات', stats: 'الإحصائيات', billing: 'الاشتراكات والعمولات',
};
const PAGES = {
  landing: initLanding, browse: initBrowse, provider: initProvider, auth: initAuth,
  /* client */
  dashboard: initClientDashboard, orders: initClientOrders, request: initClientRequest,
  chat: () => initChatPage('client'), notifications: () => initNotifPage('client'), profile: initClientProfile,
};
const PROVIDER_PAGES = { dashboard: initProviderDashboard, orders: initProviderOrders, services: initProviderServices, reviews: initProviderReviews, earnings: initProviderEarnings, profile: initProviderProfile, chat: () => initChatPage('provider'), notifications: () => initNotifPage('provider') };
const ADMIN_PAGES = { dashboard: initAdminDashboard, clients: initAdminClients, providers: initAdminProviders, services: initAdminServices, categories: initAdminCategories, orders: initAdminOrders, reviews: initAdminReviews, stats: initAdminStats, billing: initAdminBilling, profile: initAdminProfile, notifications: () => initNotifPage('admin') };

document.addEventListener('DOMContentLoaded', () => {
  DB.seed();
  const body = document.body;
  const role = body.dataset.role, page = body.dataset.page;
  /* حماية الصفحات حسب الدور */
  if (role && role !== 'public') {
    const s = Session.get();
    if (!s || s.role !== role) {
      location.href = asset('auth.html') + '?next=' + encodeURIComponent(relPath());
      return;
    }
  }
  /* الهياكل */
  if (role === 'public' && page !== 'auth') { renderPublicNav(); renderFooter(); }
  document.documentElement.classList.add('js');
  if (role === 'client') renderClientShell(page);
  if (role === 'provider') renderSideShell('provider', page, PAGE_TITLES[page] || '');
  if (role === 'admin') renderSideShell('admin', page, PAGE_TITLES[page] || '');
  injectIcons(document);
  initCommonUI();
  /* تهيئة الصفحة — حسب الدور أولًا لتجنب تعارض أسماء الصفحات */
  const init = role === 'provider' ? (PROVIDER_PAGES[page] || PAGES[page])
    : role === 'admin' ? (ADMIN_PAGES[page] || PAGES[page])
    : PAGES[page];
  if (init) init();
  observeReveals(document);
  /* إبراز الـ navbar عند التمرير */
  const nav = $('#pub-nav');
  if (nav) window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 8), { passive: true });
});
