/* Spark web prototype v2 — core: icons, assets, state, router, overlays */
const ICONS = __ICONS__;
const FIG = __FIG__; // icons exported from Figma (SF Symbols), px at 144px font size
const ic = (n, cls = '') => { const f = FIG[n]; if (f) return `<i class="ic fi fi-${n} ${cls}" aria-hidden="true" style="width:${(f[0] / 144).toFixed(3)}em;height:${(f[1] / 144).toFixed(3)}em"></i>`; const d = ICONS[n]; if (!d) return ''; return `<svg class="ic ${cls}" viewBox="${d[0]}" aria-hidden="true"><path d="${d[1]}"/></svg>`; };
const IMG = h => h.includes('/') ? h : `img/${h}.jpg`;
const PNG = n => `img/${n}.png`;
/* PM 01/12/2026 (anh Thiện chọn mẫu A · lime nổi khối, pm-docs/figma-sync-20261201-flow-copy/coin-icon): icon coin mới có chữ S, img/coin.png thay img/coin.png ở mọi chỗ hiện coin trong app */
const COIN = `<img class="coin" src="img/coin.png" alt="">`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- data ---------- */
const T = { // templates (video + photo)
  neon: { id: 'neon', name: 'Neon Run', kind: 'video', img: '3188779628', price: 100, cat: 'Cinematic', uses: '12.4K' },
  cosmic: { id: 'cosmic', name: 'Cosmic Night', kind: 'video', img: 'a0c009bf83', price: 100, cat: 'Fantasy', uses: '8.1K', v: '05' },
  billionaire: { id: 'billionaire', name: 'Billionaire Reveal', kind: 'video', img: '30b2d83d18', price: 100, cat: 'Cinematic' },
  street: { id: 'street', name: 'Street Icon', kind: 'video', img: 'cc8862499f', price: 100, cat: 'Action' },
  skyhero: { id: 'skyhero', name: 'Sky Hero', kind: 'video', img: '3b449190bc', price: 100, cat: 'Action' },
  dream: { id: 'dream', name: 'Dreamscape', kind: 'video', img: '3188779628', price: 100, cat: 'Action' },
  pinkhair: { id: 'pinkhair', name: 'Pastel Waves', kind: 'video', img: '89c24bbb5c', price: 100, cat: 'Trending' },
  /* video templates from the previous prototype (clips in v/, posters in p/) */
  granny: { id: 'granny', name: 'Granny Rush', kind: 'video', img: 'p/12.jpg', v: '12', price: 100, cat: 'Funny' },
  giant: { id: 'giant', name: 'Window Giant', kind: 'video', img: 'p/13.jpg', v: '13', price: 100, cat: 'Cinematic' },
  whale: { id: 'whale', name: 'Whale Wake-up', kind: 'video', img: 'p/14.jpg', v: '14', price: 100, cat: 'Funny' },
  gameday: { id: 'gameday', name: 'Game Day Glow', kind: 'video', img: 'p/08.jpg', v: '08', price: 100, cat: 'Trending' },
  rain: { id: 'rain', name: 'Night Pose', kind: 'video', img: 'p/10.jpg', v: '10', price: 100, cat: 'Dance' },
  pool: { id: 'pool', name: 'Sky Pool Duo', kind: 'video', img: 'p/06.jpg', v: '06', price: 100, cat: 'Couple', people: 2 },
  storm: { id: 'storm', name: 'Storm Theater', kind: 'video', img: 'p/02.jpg', v: '02', price: 100, cat: 'Cinematic' },
  space: { id: 'space', name: 'Space Drop', kind: 'video', img: 'p/05.jpg', v: '05', price: 100, cat: 'Action' },
  moon: { id: 'moon', name: 'Moonlit Walk', kind: 'video', img: 'p/11.jpg', v: '11', price: 100, cat: 'Romance', people: 2 },
  nurse: { id: 'nurse', name: 'Glass Nurse', kind: 'video', img: 'p/18.jpg', v: '18', price: 100, cat: 'Funny' },
  moss: { id: 'moss', name: 'Missing Moss', kind: 'video', img: 'p/19.jpg', v: '19', price: 100, cat: 'Cinematic' },
  melon: { id: 'melon', name: 'Melon Panic', kind: 'video', img: 'p/20.jpg', v: '20', price: 100, cat: 'Funny' },
  snack: { id: 'snack', name: 'Blue Snack', kind: 'video', img: 'p/01.jpg', v: '01', price: 100, cat: 'Funny' },
  chefs: { id: 'chefs', name: 'Tiny Chefs', kind: 'video', img: 'p/03.jpg', v: '03', price: 100, cat: 'Trending' },
  lavender: { id: 'lavender', name: 'Lavender Birthday', kind: 'photo', img: '0e4cddc53b', price: 100, cat: 'Birthday' },
  cake: { id: 'cake', name: 'Cake Princess', kind: 'photo', img: 'd4bd65a314', price: 100, cat: 'Birthday' },
  thirty: { id: 'thirty', name: 'Thirty & Thriving', kind: 'photo', img: '4378f76bb3', price: 100, cat: 'Birthday' },
  candle: { id: 'candle', name: 'Candlelight Wish', kind: 'photo', img: '37b2464de8', price: 100, cat: 'Birthday' },
  papercut: { id: 'papercut', name: 'Paper Cut Portrait', kind: 'photo', img: '3bf90c3605', price: 100, cat: 'Art', people: 2 },
  felt: { id: 'felt', name: 'Felt Doll', kind: 'photo', img: '030c9d320f', price: 100, cat: 'Cute' },
  midnight: { id: 'midnight', name: 'Midnight Glow', kind: 'photo', img: '0fcda8a89f', price: 100, cat: 'Portrait' },
  chefs: { id: 'chefs', name: 'Tiny Chefs', kind: 'video', img: 'hero_03', v: '03', price: 100, cat: 'Trending' },
  granny: { id: 'granny', name: 'Granny Rush', kind: 'video', img: 'hero_12', v: '12', price: 100, cat: 'Action' },
  pool: { id: 'pool', name: 'Sky Pool Duo', kind: 'video', img: 'hero_06', v: '06', price: 100, cat: 'Couple', people: 2 },
  whale: { id: 'whale', name: 'Whale Wake-up', kind: 'video', img: 'hero_14', v: '14', price: 100, cat: 'Funny' },
  gameday: { id: 'gameday', name: 'Game Day Glow', kind: 'video', img: 'hero_08', v: '08', price: 100, cat: 'Trending' },
  wolf: { id: 'wolf', name: 'Wolf Cut', kind: 'photo', tool: 'hair', img: '61f1c491d9', res: '93deccbe6a', price: 100, cat: 'Hairstyle' },
  noir: { id: 'noir', name: 'Film Noir', kind: 'photo', img: 'fe31119c36', price: 100, cat: 'Portrait' },
  /* PM 01/12/2026 (anh Thiện: tab Photo ít dữ liệu): mẫu ảnh lấy từ prototype cũ (legacy/src/p4a.js.html PT, ảnh trong img/), dữ liệu mẫu */
  santa: { id: 'santa', name: 'Santa Hat Portrait', kind: 'photo', img: 'santa', price: 100, cat: 'Holiday' },
  snowp: { id: 'snowp', name: 'Snow Angel', kind: 'photo', img: 'snow', price: 100, cat: 'Holiday' },
  retro: { id: 'retro', name: 'Retro Gain', kind: 'photo', img: 'y2k_1', price: 100, cat: '2000s Vibe' },
  flash: { id: 'flash', name: '2000s Flashback', kind: 'photo', img: 'y2k_2', price: 100, cat: '2000s Vibe' },
  film: { id: 'film', name: 'Film Dream', kind: 'photo', img: 'y2k_3', price: 100, cat: '2000s Vibe' },
};
/* PM 25/12 (REQ-17, Thiện chốt 24-25/12): giá đi theo lựa chọn = giá gốc (SD, tắt Sound; video mỗi độ dài một số) + phụ phí HD (video mỗi độ dài một số) + phụ phí Sound (tạm 0).
   Tất cả là số mẫu; Dashboard đặt giá thật theo từng template. Khoá phẳng để DR17c (draft.js) đổi giá và p23reset trả lại được. */
const COIN_PRICE = { photo: 30, hdPhoto: 70, tool: 15, short: 200, hdShort: 110, long: 400, hdLong: 220, sound: 0 };
const TOOL_HD = { filter: 0, relight: 5, sky: 5, lightsky: 5, tryon: 5 }; // công cụ khác: 10; filter 0 = không có lựa chọn đổi giá
const NEW_GIFT = 30, LOW_COINS = 100;
function hdFee(t, dur) { if (t.tool) return TOOL_HD[t.priceTool || t.tool] ?? 10; if (t.kind !== 'video') return COIN_PRICE.hdPhoto; return dur === 'Long' ? COIN_PRICE.hdLong : COIN_PRICE.hdShort; }
/* sel = { dur, sound, res (video), quality (ảnh, công cụ) }; bỏ trống thì SD, Short. Tỉ lệ không đổi giá. */
function priceFor(t, sel = {}) {
  const vid = t.kind === 'video';
  const base = vid ? (sel.dur === 'Long' ? COIN_PRICE.long : COIN_PRICE.short) : t.tool ? COIN_PRICE.tool : COIN_PRICE.photo;
  return base + ((vid ? sel.res : sel.quality) === 'HD' ? hdFee(t, sel.dur) : 0) + (vid && sel.sound ? COIN_PRICE.sound : 0);
}
Object.values(T).forEach(t => { t.price = priceFor(t); });
/* PM 10/12/2026 (PRD REQ-49, REQ-51; PM chốt 10/12): hai gói và ba coin pack */
const PLANS = {
  Weekly: { per: 'week', price: '$7.99', coins: 1000, perWeek: '$7.99', firstPrice: '$2.99', firstCoins: 370 },
  Monthly: { per: 'month', price: '$19.99', coins: 2500, perWeek: '$4.61' },
};
const PACKS = [[400, 0, '4.99'], [750, 50, '9.99', 1], [1500, 150, '19.99']]; // [coin, thưởng, giá, Popular]
/* PM 20/12: bỏ approxOf (hàm quy đổi coin ra số ảnh/video, không dùng) */
const SELFIE = '93c32947a2';           // full-body selfie used in flows
const SELFIE2 = '9f43c6d6b2';          // second photo
const AVATAR = '2a4f3e6bef';

/* ---------- state ---------- */
const S = {
  tab: 'video', galleryTab: 'video', signedIn: false, pro: false, coins: 480,
  purchaseBlocked: false, introUsed: false, plansFail: false, planCancelled: false, sendFail: false, nextBuy: 'ok', payIssue: false, restoreResult: '', planNext: '', plan: 'Weekly', planUsed: 690, planTotal: 1000, planReset: 'Dec 17, 2026', checked: {}, histEmpty: true, feedSound: false,
  bookmarks: new Set(), collections: [
    { id: 'default', name: 'Default collection', items: ['neon', 'cosmic', 'lavender'], def: true },
    { id: 'bday', name: 'Birthday ideas', items: ['cake', 'thirty'] },
    { id: 'halloween', name: 'Halloween', items: [] },
  ],
  guideAgreed: false, profile: { name: 'Su Su', user: 'su.creates', birthday: 'Aug 14, 2000', gender: 'Female' },
};

/* ---------- router ---------- */
const $phone = () => document.getElementById('phone');
const stack = [];            // [{name, args, el}]
const SCREENS = {};          // name -> fn(args) => {html, mount?(el), tab?:bool}
let busy = false;

function build(name, args) {
  const def = SCREENS[name]; if (!def) { console.warn('no screen', name); return null; }
  const r = def(args || {});
  const el = document.createElement('div'); el.className = 'scr'; el.dataset.screen = name;
  el.innerHTML = r.html + statusBar();
  el._r = r; return el;
}
function mountEl(el) { try { el._r.mount && el._r.mount(el); } catch (e) { console.error(e); } }
let pendingGo = null;
function go(name, args, anim = 'push') {
  if (busy) { pendingGo = [name, args, anim]; return; } const el = build(name, args); if (!el) return;
  const prev = stack[stack.length - 1];
  stack.push({ name, args: args || {}, el });
  $phone().appendChild(el); mountEl(el); el.classList.add('fresh'); setTimeout(() => el.classList.remove('fresh'), 700);
  if (prev && anim !== 'none') { busy = true; el.classList.add('enter-' + anim); if (anim === 'push') prev.el.classList.add('leave-push');
    setTimeout(() => { el.classList.remove('enter-' + anim); prev.el.classList.remove('leave-push'); prev.el.style.display = 'none'; busy = false; if (pendingGo) { const p = pendingGo; pendingGo = null; go(...p); } }, anim === 'push' ? 420 : 450); }
  else if (prev) prev.el.style.display = 'none';
  pauseOthers(el); onRoute();
}
function back(n = 1) {
  if (busy || stack.length < 2) return; closeOverlays(true);
  const cur = stack.pop(); for (let i = 1; i < n && stack.length > 1; i++) { const s = stack.pop(); s.el.remove(); }
  const prev = stack[stack.length - 1]; prev.el.style.display = ''; busy = true;
  const up = cur.el.dataset.anim === 'up';
  cur.el.classList.add(up ? 'leave-down' : 'leave-pop'); if (!up) prev.el.classList.add('enter-pop');
  setTimeout(() => { cur.el.remove(); prev.el.classList.remove('enter-pop'); busy = false; }, 420);
  if (prev.el._r.resume) prev.el._r.resume(prev.el);
  pauseOthers(prev.el); onRoute();
}
function replace(name, args, anim = 'fade') {
  closeOverlays(true); const cur = stack.pop(); const el = build(name, args); if (!el) { stack.push(cur); return; }
  stack.push({ name, args, el }); $phone().appendChild(el); mountEl(el);
  el.classList.add('enter-' + anim); setTimeout(() => { el.classList.remove('enter-' + anim); cur.el.remove(); }, 380);
  pauseOthers(el); onRoute();
}
function reset(name, args) { closeOverlays(true); stack.splice(0).forEach(s => s.el.remove()); go(name, args, 'none'); }
function withTransition(fn) { if (document.startViewTransition && !document.hidden) { try { return document.startViewTransition(fn); } catch (e) { } } fn(); }
function rerender(opts = {}) { const cur = stack[stack.length - 1]; if (!cur) return;
  const run = () => { const sc = cur.el.querySelector('.scroll'); const top = sc ? sc.scrollTop : 0; const hs = [...cur.el.querySelectorAll('.hscroll')].map(h => h.scrollLeft);
    const el = build(cur.name, cur.args); cur.el.replaceWith(el); cur.el = el; mountEl(el); const sc2 = el.querySelector('.scroll'); if (sc2) sc2.scrollTop = top; el.querySelectorAll('.hscroll').forEach((h, i) => { if (hs[i]) h.scrollLeft = hs[i]; }); };
  opts.instant ? run() : withTransition(run); }
function pauseOthers(active) { document.querySelectorAll('#phone video').forEach(v => { if (!active.contains(v)) v.pause(); else if (v.dataset.auto !== undefined) v.play().catch(() => { }); }); }
function onRoute() { const cur = stack[stack.length - 1]; document.querySelectorAll('#side .jump button').forEach(b => b.classList.toggle('cur', b.dataset.go === cur.name)); }

/* ---------- overlays ---------- */
function closeOverlays(instant) {
  $phone().querySelectorAll('.dim,.sheet,.alertdim,.spot').forEach(n => { if (instant) n.remove(); else { n.classList.add('out'); setTimeout(() => n.remove(), 340); } });
}
function sheet({ title = '', html, right = 'close', left = '', cls = '', dim = true, onMount }) {
  closeOverlays(true); const p = $phone();
  if (dim) { const d = document.createElement('div'); d.className = 'dim'; d.onclick = () => closeSheet(); p.appendChild(d); }
  const s = document.createElement('div'); s.className = 'sheet ' + cls;
  const r = right === 'close' ? `<button class="circ s glass" data-act="closeSheet">${ic('close')}</button>` : right;
  s.innerHTML = `<div class="grab"></div>${title !== null ? `<div class="stb">${left ? `<div class="l">${left}</div>` : ''}<div class="ttl">${title}</div><div class="r">${r}</div></div>` : ''}<div class="body">${html}</div>`;
  p.appendChild(s); onMount && onMount(s); return s;
}
function closeSheet() { const p = $phone(); p.querySelectorAll('.sheet,.dim').forEach(n => { n.classList.add('out'); setTimeout(() => n.remove(), 340); }); }
function alertBox({ icon = '', title, msg = '', acts, h = false }) {
  const p = $phone(); const d = document.createElement('div'); d.className = 'alertdim';
  d.innerHTML = `<div class="alert glass">${icon}<h3>${title}</h3>${msg ? `<p>${msg}</p>` : ''}<div class="acts ${h ? 'h' : ''}">${acts.map((a, i) => `<button class="ab ${a.cls || ''}" data-i="${i}">${a.t}</button>`).join('')}</div></div>`;
  d.querySelectorAll('.ab').forEach(b => b.onclick = () => { d.remove(); const a = acts[+b.dataset.i]; a.fn && a.fn(); });
  p.appendChild(d);
}
let toastT;
function toast(text, { act = '', fn = null, icon = 'check', ms = 3200, pos = 'top', tall = false } = {}) {
  const p = $phone(); p.querySelectorAll('.toast').forEach(n => n.remove()); clearTimeout(toastT);
  const t = document.createElement('div'); t.className = 'toast glass dark' + (pos === 'bottom' ? ' bottom' : '') + (tall ? ' tall' : '');
  const iconHtml = icon === 'check' ? `<img src="img/lg_check.png" alt="">` : icon === 'bell' ? `<span class="icbox bellring" style="width:20px;height:20px">${ic('bell')}</span>` : icon;
  t.innerHTML = `${iconHtml}<span>${text}</span>${act ? `<button class="act">${act} ${ic('chev')}</button>` : ''}`;
  if (fn) t.querySelector('.act').onclick = () => { t.remove(); fn(); };
  p.appendChild(t); if (pos === 'bottom' && typeof toastAbovePanel === 'function') { const hb = stack.length && stack[stack.length - 1].el.querySelector('[data-act="hairSave"]'); if (hb) toastAbovePanel(hb); } /* PM 23/12: ở màn preset, toast nổi trên panel (Figma S1, S3) */
  toastT = setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 350); }, ms);
}

/* ---------- shared chrome ---------- */
function statusBar() {
  return `<div class="island"></div><div class="status"><span>9:41</span><span class="r">
<svg viewBox="0 0 18 12" width="18"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
<svg viewBox="0 0 16 12" width="16"><path d="M8 2.4c2.3 0 4.4.9 6 2.4l1.2-1.2A10 10 0 0 0 8 .7 10 10 0 0 0 .8 3.6L2 4.8a8.4 8.4 0 0 1 6-2.4Zm0 3.3c1.4 0 2.6.5 3.6 1.4l1.2-1.2A6.8 6.8 0 0 0 8 4a6.8 6.8 0 0 0-4.8 1.9l1.2 1.2c1-.9 2.2-1.4 3.6-1.4Zm0 3.3c.5 0 1 .2 1.3.5L8 11 6.7 9.5c.3-.3.8-.5 1.3-.5Z"/></svg>
<svg viewBox="0 0 27 12" width="27"><rect x=".5" y=".5" width="23" height="11" rx="3.5" fill="none" stroke="#fff" opacity=".4"/><rect x="2" y="2" width="20" height="8" rx="2"/><path d="M25 4v4c.8-.3 1.3-1.1 1.3-2S25.8 4.3 25 4Z" opacity=".4"/></svg></span></div>`;
}
const backBtn = (act = 'back') => `<button class="circ s glass" data-act="${act}" aria-label="Back">${ic('back')}</button>`;
const closeBtn = (act = 'back') => `<button class="circ s glass" data-act="${act}" aria-label="Close">${ic('close')}</button>`;
/* PM 01/12/2026 (anh Thiện): trạng thái đã dùng (có dữ liệu) hiện số coin trên header thay JOIN NOW; JOIN NOW chỉ ở lần đầu dùng (REQ-60, A1) */
function joinNow() { return (S.pro || !S.firstUse) ? `<button class="badge glass dark" data-act="coins">${COIN.replace('class="coin"', '')}<span>${S.coins.toLocaleString()}</span></button>` : `<button class="badge glass pastel" data-act="paywall"><img src="img/crown.png" alt="">JOIN NOW</button>`; }
function tabBar(active) {
  const t = [['video', 'tvideo', 'Video'], ['photo', 'tphoto', 'Photo'], ['tools', 'ttools', 'Tools'], ['gallery', 'tgallery', 'Gallery']];
  return `<div class="tabbar"><div class="tabpill glass">${t.map(([k, i, l]) => `<button class="${k === active ? 'on' : ''}" data-act="tab" data-v="${k}"><span class="tabic">${ic(i)}</span><span>${l}</span></button>`).join('')}</div></div>`;
}
function largeTitle(title, extra = '') { return `<div class="tbL"><div class="lt">${title}</div>${joinNow()}${extra}</div>`; }
function card(t, w = 160, h = 252, act = 'openTpl', title = true) {
  const media = t.v ? `<video src="v/${t.v}.mp4" poster="${IMG(t.img)}" muted loop playsinline preload="metadata" data-auto></video>` : `<img src="${IMG(t.img)}" alt="" loading="lazy">`;
  return `<button class="mcard press" style="width:${w}px;height:${h}px" data-act="${act}" data-v="${t.id}">${media}${title ? `<div class="scrim">${t.name}</div>` : ''}</button>`;
}

/* ---------- actions ---------- */
const ACT = {
  back: () => back(), closeSheet: () => closeSheet(),
  tab: el => { if (S.tab === el.dataset.v && stack.length === 1) { const sc = stack[0].el.querySelector('.scroll'); if (sc) smoothScroll(sc, 'scrollTop', 0, 500, null, easeOutQuint); return; } S.tab = el.dataset.v; withTransition(() => reset('tab_' + S.tab)); },
  search: () => toast('Search is coming soon', { icon: '' }),
  paywall: () => go('paywall', {}, 'up'),
  coins: () => openRefill(),
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el || !document.getElementById('phone').contains(el)) return;
  const f = ACT[el.dataset.act]; if (f) { e.preventDefault(); f(el, e); }
});

/* ---------- motion helpers: smooth paging, mouse drag-to-swipe ---------- */
const easeOutQuint = t => 1 - Math.pow(1 - t, 5);
const easeInOutCubic = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function smoothScroll(el, prop, to, dur = 520, fn, ease = easeInOutCubic) { if (!el) return;
  cancelAnimationFrame(el._raf); const from = el[prop]; if (Math.abs(to - from) < 1) { fn && fn(); return; }
  if (el._snap === undefined) el._snap = el.style.scrollSnapType; el.style.scrollSnapType = 'none'; el._anim = true; const t0 = performance.now();
  const step = now => { const k = Math.min(1, (now - t0) / dur); el[prop] = from + (to - from) * ease(k); if (k < 1) el._raf = requestAnimationFrame(step); else { el.style.scrollSnapType = el._snap; el._snap = undefined; el._anim = false; fn && fn(); } };
  el._raf = requestAnimationFrame(step);
}
const phoneScale = el => { const r = el.getBoundingClientRect(); return el.offsetWidth ? r.width / el.offsetWidth : 1; };
/* Mouse drag on horizontal rows (hero banner, category chips, card rows) — touch keeps native scrolling */
document.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'mouse' || e.button !== 0) return;
  const sc = e.target.closest('.hscroll'); if (!sc || !document.getElementById('phone').contains(sc)) return;
  const k = phoneScale(sc), x0 = e.clientX, s0 = sc.scrollLeft; let moved = false, lastX = x0, lastT = performance.now(), v = 0;
  const paged = sc.classList.contains('herotrack'); cancelAnimationFrame(sc._raf);
  const move = ev => {
    const dx = (ev.clientX - x0) / k; if (!moved && Math.abs(dx) < 5) return;
    if (!moved) { moved = true; sc._drag = true; sc._snap = sc.style.scrollSnapType; sc.style.scrollSnapType = 'none'; sc.style.cursor = 'grabbing'; }
    sc.scrollLeft = s0 - dx; const now = performance.now(); v = ((ev.clientX - lastX) / k) / Math.max(1, now - lastT); lastX = ev.clientX; lastT = now;
  };
  const up = () => {
    window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); sc.style.cursor = '';
    if (!moved) return; sc._drag = false; sc._touched = Date.now(); const snap = sc._snap; sc._snap = undefined;
    window.addEventListener('click', ev => { ev.stopPropagation(); ev.preventDefault(); }, { capture: true, once: true });
    if (paged) { const w = sc.clientWidth, n = Math.round(sc.scrollWidth / w); let i = Math.round(sc.scrollLeft / w); if (Math.abs(v) > .25) i = Math.round((s0 - (v > 0 ? w * .51 : -w * .51)) / w); i = Math.max(0, Math.min(n - 1, i)); sc.style.scrollSnapType = snap; smoothScroll(sc, 'scrollLeft', i * w, 480, null, easeOutQuint); }
    else { const max = sc.scrollWidth - sc.clientWidth; const to = Math.max(0, Math.min(max, sc.scrollLeft - v * 260)); sc.style.scrollSnapType = snap; smoothScroll(sc, 'scrollLeft', to, 520, null, easeOutQuint); }
  };
  window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
});
/* Vertical pager for the full-screen feed: wheel / drag / keys → one page per gesture, eased, with parallax between scenes */
function attachPager(sc) {
  const H = () => sc.clientHeight, pages = () => sc.querySelectorAll(':scope > section');
  const goTo = i => { const n = pages().length; i = Math.max(0, Math.min(n - 1, i)); smoothScroll(sc, 'scrollTop', i * H(), 620, () => { sc._lock = Date.now(); }, easeOutQuint); };
  const cur = () => Math.round(sc.scrollTop / H());
  /* Wheel / trackpad: the feed follows the wheel continuously (you see the next template slide in, as in Figma 02b · scrolled),
     then settles on the nearest template when the wheel stops — a small push past 15% moves to the next one */
  let wStart = null, wTimer = 0, wTarget = null, wRaf = 0;
  sc.addEventListener('wheel', e => {
    e.preventDefault(); if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const h = H(), max = sc.scrollHeight - h; cancelAnimationFrame(sc._raf); sc._anim = false;
    if (wStart === null) { wStart = sc.scrollTop; wTarget = sc.scrollTop; if (sc._snap === undefined) sc._snap = sc.style.scrollSnapType; sc.style.scrollSnapType = 'none'; }
    const dy = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
    wTarget = Math.max(Math.max(0, Math.round(wStart / h) * h - h), Math.min(Math.min(max, Math.round(wStart / h) * h + h), wTarget + dy));
    if (!wRaf) { const step = () => { const d = wTarget - sc.scrollTop; if (Math.abs(d) < .5) { sc.scrollTop = wTarget; wRaf = 0; return; } sc.scrollTop += d * .28; wRaf = requestAnimationFrame(step); }; wRaf = requestAnimationFrame(step); }
    clearTimeout(wTimer);
    wTimer = setTimeout(() => {
      cancelAnimationFrame(wRaf); wRaf = 0; const i0 = Math.round(wStart / h), moved = (wTarget - i0 * h) / h;
      const i = Math.abs(moved) > .15 ? i0 + Math.sign(moved) : i0; wStart = null;
      sc.style.scrollSnapType = sc._snap; sc._snap = undefined; goTo(i);
    }, 140);
  }, { passive: false });
  sc.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('button')) return;
    const k = phoneScale(sc), y0 = e.clientY, s0 = sc.scrollTop, t0 = performance.now(); let moved = false; cancelAnimationFrame(sc._raf);
    const move = ev => { const dy = (ev.clientY - y0) / k; if (!moved && Math.abs(dy) < 5) return; if (!moved) { moved = true; sc._snap = sc.style.scrollSnapType; sc.style.scrollSnapType = 'none'; } sc.scrollTop = s0 - dy; };
    const up = ev => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); if (!moved) return; sc.style.scrollSnapType = sc._snap; sc._snap = undefined; window.addEventListener('click', ce => { ce.stopPropagation(); ce.preventDefault(); }, { capture: true, once: true });
      const dy = (ev.clientY - y0) / k, vel = dy / Math.max(1, performance.now() - t0), i0 = Math.round(s0 / H());
      goTo(Math.abs(dy) > H() * .18 || Math.abs(vel) > .45 ? i0 + (dy < 0 ? 1 : -1) : i0); };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
  });
  const key = e => { if (!document.body.contains(sc)) return document.removeEventListener('keydown', key); if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); goTo(cur() + 1); } if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); goTo(cur() - 1); } };
  document.addEventListener('keydown', key);
  const fx = () => { const h = H(); pages().forEach((p, i) => { const r = (sc.scrollTop - i * h) / h; if (Math.abs(r) > 1.05) return; const m = p.firstElementChild; const a = Math.min(1, Math.abs(r));
    if (m) { m.style.transform = `translateY(${r * h * .3}px) scale(${1 + a * .08})`; m.style.filter = `brightness(${1 - a * .45})`; }
    p.querySelectorAll('.fmeta,.fside,.fuse').forEach(n => { n.style.transform = `translateY(${-r * 40}px)`; }); }); };
  sc.addEventListener('scroll', fx, { passive: true }); fx();
}

/* Smooth mouse-wheel scrolling for vertical pages (trackpads keep native scrolling) */
document.addEventListener('wheel', e => {
  const sc = e.target.closest('.scroll'); if (!sc || sc.classList.contains('feedsc') || !document.getElementById('phone').contains(sc) || e.ctrlKey) return;
  const notched = e.deltaMode === 1 || (Math.abs(e.deltaY) >= 50 && Number.isInteger(e.deltaY) && Math.abs(e.deltaX) < 1); if (!notched) return;
  e.preventDefault(); const max = sc.scrollHeight - sc.clientHeight;
  sc._wt = Math.max(0, Math.min(max, (sc._wa ? sc._wt : sc.scrollTop) + (e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY)));
  if (sc._wa) return; sc._wa = true;
  const step = () => { const d = sc._wt - sc.scrollTop; if (Math.abs(d) < .5) { sc.scrollTop = sc._wt; sc._wa = false; return; } sc.scrollTop += d * .16; requestAnimationFrame(step); };
  requestAnimationFrame(step);
}, { passive: false });

/* ---------- First use (empty states) + tour guide — Figma 1672:17680 ---------- */
S.firstUse = true; S.toured = {};
const HAND = '<svg viewBox="0 0 24 24"><path d="M10 9.5V4a2 2 0 0 0-4 0v10M14 10V9a2 2 0 0 0-4 0v1M18 11v-1a2 2 0 0 0-4 0M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.3l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const TOURS = {
  1: { hole: [10, 554, 384, 49], hand: [239, 575, 'swipeX'], trail: [143, 593, 110, 'x'], tip: 667, t: 'Swipe to browse collections', s: 'Tap one to open it', c: 'Tap anywhere to continue' },
  2: { hole: [10, 623, 224, 40], hand: [74, 639, 'tap'], tip: 519, t: 'Tap a collection name to see all', s: 'Every style in that collection, in one grid', c: 'Tap anywhere to continue' },
  3: { hand: [177, 326, 'swipeUp'], trail: [197, 338, 100, 'y'], tip: 502, t: 'Swipe up to see more styles', s: 'Tap anywhere to start', c: '' },
  4: { hole: [10, 118, 382, 48], ring: [346, 120], hand: [229, 138, 'swipeX'], trail: [133, 156, 110, 'x'], tip: 230, t: 'Swipe to browse categories', s: 'Tap the filter to see them all', c: 'Tap anywhere to continue' },
  5: { hole: [212, 60, 48, 48], hand: [215, 80, 'tap'], tip: 172, t: 'Tap to change category', s: 'All categories open in one list', c: 'Tap anywhere to continue' },
};
/* PM 01/12/2026 (anh Thiện): bỏ coach mark / tour guide, không hiện bước nào (N18, chưa có REQ). */
const PM_NO_TOUR = true;
function tour(n, next, force) {
  if (PM_NO_TOUR) { next && next(); return null; }
  if (!force && (!S.firstUse || S.toured[n])) { next && next(); return; }
  S.toured[n] = 1; const T0 = TOURS[n]; const p = $phone(); p.querySelectorAll('.spot').forEach(x => x.remove());
  const d = document.createElement('div'); d.className = 'spot'; d.dataset.tour = n;
  d.innerHTML = `${T0.hole ? `<div class="spot-hole" style="left:${T0.hole[0]}px;top:${T0.hole[1]}px;width:${T0.hole[2]}px;height:${T0.hole[3]}px"></div>` : '<div class="abs" style="inset:0;background:rgba(0,0,0,.68)"></div>'}
    ${T0.ring ? `<span class="spot-ring" style="left:${T0.ring[0]}px;top:${T0.ring[1]}px"></span>` : ''}
    ${T0.trail ? `<span class="spot-trail ${T0.trail[3]}" style="left:${T0.trail[0]}px;top:${T0.trail[1]}px;${T0.trail[3] === 'x' ? `width:${T0.trail[2]}px;height:8px` : `width:8px;height:${T0.trail[2]}px`}"></span>` : ''}
    <span class="spot-hand ${T0.hand[2]}" style="left:${T0.hand[0]}px;top:${T0.hand[1]}px">${HAND}</span>
    <div class="spot-tip" style="top:${T0.tip}px"><b>${T0.t}</b><span>${T0.s}</span>${T0.c ? `<em>${T0.c}</em>` : ''}</div>`;
  p.appendChild(d); requestAnimationFrame(() => d.classList.add('in'));
  const close = () => { d.classList.remove('in'); setTimeout(() => d.remove(), 280); };
  d._close = close; d.addEventListener('click', e => { e.stopPropagation(); close(); if (next) setTimeout(next, 320); });
  return d;
}
const DEMO = {};
function setFirstUse(on) {
  if (!DEMO.saved) { DEMO.saved = true; DEMO.col = JSON.stringify(S.collections); DEMO.q = JSON.stringify(QUEUE); DEMO.img = [...GAL_IMAGE]; }
  S.firstUse = on; S.toured = {}; S.galSelect = null; S.bookmarks = new Set();
  if (on) { QUEUE = { waiting: [], making: [], failed: [] }; S.galEmpty = true; GAL_IMAGE = []; GAL_UPLOADS = []; S.collections = [{ id: 'default', name: 'Default collection', items: [], def: true }];
    hasCreations = false; hasRecent = false; S.guideAgreed = false; S.signedIn = false; S.pro = false; S.spent = false; S.coins = NEW_GIFT; S.histEmpty = true; S.checked = {}; }
  else { QUEUE = JSON.parse(DEMO.q); S.galEmpty = false; GAL_IMAGE = [...DEMO.img]; GAL_UPLOADS = ['beauty_1', '1b0f2344af', 'beauty_3', '06ccfcec0c', '412b08d966', '6bf99536b9', '84470c5150', 'beauty_2']; S.collections = JSON.parse(DEMO.col); hasCreations = true; hasRecent = true; S.guideAgreed = true; S.histEmpty = false; S.checked = {}; }
}
