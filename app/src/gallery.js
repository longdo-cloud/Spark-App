/* Flow · Gallery tab → Queue & Library — Figma 1030:48420 */
const GAL_VIDEO = [
  ['Today', [['cc8862499f', '0:08', 'Neon Corridor', 'street'], ['dd0d6a9b85', '0:10', 'Snow Angel'], ['3188779628', '0:08', 'AI Video 06']]],
  ['Nov 16, 2026', [['0006932189', '0:10', 'Black Cat 01'], ['84861eff55', '0:06', 'AI Video 16'], ['7852d2c76e', '0:12', 'AI Video 02'], ['27c4cd7892', '0:08', 'Black Cat 04'], ['a0c009bf83', '0:10', 'AI Video 08']]],
];
let GAL_UPLOADS = [];
let GAL_IMAGE = ['beauty_1', '1b0f2344af', 'beauty_3', '06ccfcec0c', '412b08d966', '6bf99536b9', '84470c5150', 'beauty_2'];
let QUEUE = {
  waiting: [{ img: 'aivid02', name: 'Mountain Ride' }],
  making: [{ img: 'witchcat', name: 'Moonlight Witch Cat', p: 62, eta: '~1 min' }, { img: '588cb40b6d', name: 'Neon Corridor', p: 20, eta: '~2 min' }],
  failed: [{ img: 'aivid02', name: 'Mountain Ride' }],
};
S.galEmpty = false; S.galSelect = null; S.galSelKind = null;
function galleryChips(cur) {
  if (S.galSelect) return '<div style="height:37px;flex:none"></div>';
  const dim = '';
  return `<div class="hscroll" style="gap:8px;padding:0 16px;${dim}">${[['queue', 'Queue'], ['video', 'Video'], ['image', 'Image'], ['uploads', 'Uploads'], ['bookmarks', 'Bookmarks']].map(([k, l]) => `<button class="chip ${k === cur ? 'on' : 'a1'}" style="font-weight:${k === cur ? 600 : 400}" data-act="galTab" data-v="${k}">${l}</button>`).join('')}</div>`;
}
const galHead = t => `<div style="font-size:20px;line-height:25px;font-weight:600;letter-spacing:-.45px;padding:0 16px">${t}</div>`;
function galEmpty(title, msg, cta, act) {
  return `<div style="display:flex;flex-direction:column;align-items:center;gap:24px;padding:114px 48px 0">
    <div style="display:flex;flex-direction:column;align-items:center;gap:0"><img src="${IMG('778a081517')}" alt="" style="width:172px;height:172px;object-fit:cover">
    <div style="font-size:22px;line-height:28px;font-weight:700;margin-top:-16px">${title}</div><div style="font-size:15px;line-height:20px;color:rgba(255,255,255,.7);margin-top:4px;text-align:center">${msg}</div></div>
    <button class="btn glass prom" style="height:46px;width:auto;padding:0 28px;font-weight:600" data-act="${act}">${cta}</button></div>`;
}
/* PM 2026-11-30 (REQ-17, REQ-74): no video length in seconds on any screen; the badge on cards and the "0:03 / 0:08" label in the viewer are removed */
function galVideoBody() {
  if (S.galEmpty) return galEmpty('No videos yet', 'Videos you create will show up here.', 'Start creating', 'galCreateVideo');
  const sel = S.galSelKind === 'video' ? S.galSelect : null;
  return GAL_VIDEO.map(([h, items], gi) => `<section style="display:flex;flex-direction:column;gap:16px">${galDayHead(h, gi === 0, 'video', gi)}
  <div class="hscroll" style="gap:12px;padding:0 16px">${items.map(([img, d], i) => `<button class="mcard press glp ${sel && sel.has(gi + '-' + i) ? 'issel' : ''}" style="width:148px;height:264px;border-radius:12px" data-act="galPlay" data-k="video" data-v="${gi}-${i}" data-g="${gi}" data-i="${i}"><img src="${IMG(img)}" alt="" loading="lazy">${sel ? selMark() : ''}</button>`).join('')}</div></section>`).join('');
}
const selMark = () => '<i class="selbox"></i><i class="selchk"></i>'; // Figma 03e/04e: #30d158 2px inside, r16, check 24 at 8/8 top-right
/* PM 01/12/2026 (anh Thiện): bỏ nút Select; vào Select mode bằng nhấn giữ lên ảnh (cơ chế của Long) */
/* PM 20/12 (Figma B3-5, Thiện chốt 20/12, REQ-109): chạm tiêu đề ngày mở trang riêng của ngày (SCREENS.galDay) */
const galDayHead = (h, first, kind, g) => `<div style="display:flex;align-items:center;justify-content:space-between;padding-right:16px"><button class="press" data-act="galDay" data-k="${kind}" data-g="${g}" style="text-align:left">${galHead(`${h} <span class="n5" style="font-size:17px">${ic('chev')}</span>`)}</button></div>`;
/* PM 01/12/2026 (anh Thiện): Image và Uploads nhóm theo ngày như Video (tiêu đề ngày + lưới 3 cột trong từng nhóm); chỉ số mục giữ theo danh sách phẳng để chọn nhiều / xoá vẫn đúng. Ngày là dữ liệu mẫu, lấy theo nhóm của Video. */
function galGrid(list, kind, add) {
  const heads = GAL_VIDEO.map(([h]) => h); const cut = Math.min(add ? 2 : 3, list.length); /* Uploads: ô Add Photo + 2 ảnh cho đủ hàng đầu */ const groups = [[heads[0] || 'Today', 0, cut]]; if (list.length > cut) groups.push([heads[1] || 'Earlier', cut, list.length]);
  return groups.map(([h, a, b], gi) => `<section style="display:flex;flex-direction:column;gap:16px">${galDayHead(h, gi === 0, kind, gi)}${galGridPart(list, kind, a, b, add && gi === 0)}</section>`).join('');
}
function galGridPart(list, kind, a, b, add) {
  const sel = S.galSelKind === kind ? S.galSelect : null;
  return `<div style="display:grid;grid-template-columns:repeat(3,118px);gap:8px;padding:0 16px;margin-top:1px"><!-- PM 01/12/2026 (anh Thiện): ô Add Photo luôn là ô đầu tiên của Uploads -->${add ? `<button class="press" data-act="uploadPick" style="height:180px;border-radius:10px;background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px"><span style="color:var(--lime);font-size:20px;display:flex">${ic('plus')}</span><span style="font-size:15px;line-height:20px">Add Photo</span></button>` : ''}
    ${list.slice(a, b).map((h, j) => { const i = a + j; return `<button class="press glp ${sel && sel.has(String(i)) ? 'issel' : ''}" data-act="galImg" data-k="${kind}" data-v="${i}" style="position:relative;height:180px;border-radius:10px;overflow:hidden">
      <img src="${IMG(h)}" alt="" loading="lazy" style="position:absolute;${h === '84470c5150' ? 'left:-14px;width:144px' : 'left:0;width:100%'};top:0;height:100%;object-fit:cover">${sel ? selMark() : ''}</button>`; }).join('')}</div>`;
}
function galImageBody() { return GAL_IMAGE.length ? galGrid(GAL_IMAGE, 'image') : galEmpty('No images yet', 'Images you create will show up here.', 'Start creating', 'galCreatePhoto'); }
function galUploadsBody() { return GAL_UPLOADS.length ? galGrid(GAL_UPLOADS, 'uploads', true) : galEmpty('Nothing here yet', 'Photos and videos you upload to create will be saved here and ready to reuse.', 'Upload photo', 'uploadPick'); }
function qCard(it, inner, info) {
  return `<div class="mcard" style="width:148px;height:264px;border-radius:12px"><img src="${IMG(it.img)}" alt=""><span class="abs" style="inset:0;background:rgba(0,0,0,.6)"></span>${inner}<div class="abs" style="left:8px;right:8px;bottom:8px">${info}</div></div>`;
}
const qInfo = (n, sub, col = '#a3a3a3') => `<div class="shs" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${n}</div><div style="font-size:13px;line-height:18px;color:${col};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${sub}</div>`;
function ring(p) { const r = 22, c = 2 * Math.PI * r; return `<svg width="48" height="48" viewBox="0 0 48 48" style="position:absolute;inset:0"><circle cx="24" cy="24" r="${r}" fill="none" stroke="#fff" stroke-width="4"/><circle cx="24" cy="24" r="${r}" fill="none" stroke="#30d158" stroke-width="4" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p / 100)}" transform="rotate(-90 24 24)"/></svg>`; }
const qBtn = (t, act, i, w) => `<button class="btn glass abs" style="left:${(148 - w) / 2}px;top:106px;width:${w}px;height:28px;font-size:15px;font-weight:500;padding:0" data-act="${act}" data-i="${i}">${t}</button>`;
function queueBody() {
  const q = QUEUE; if (!q.waiting.length && !q.making.length && !q.failed.length) return galEmpty('Your queue is empty', 'Start creating and track your progress here.', 'Start creating', 'galCreateVideo');
  const grp = (h, cards) => cards ? `<section style="display:flex;flex-direction:column;gap:16px">${galHead(h)}<div class="hscroll" style="gap:12px;padding:0 16px">${cards}</div></section>` : '';
  return grp('Waiting', q.waiting.map((it, i) => qCard(it, qBtn('Cancel', 'qCancel', i, 70), qInfo(it.name, 'Waiting to start'))).join(''))
    + grp('Making now', q.making.map((it, i) => `<button class="press" data-act="qOpen" data-i="${i}" style="flex:none">${qCard(it, `<span class="abs" style="left:50px;top:96px;width:48px;height:48px">${ring(it.p)}<span class="abs" style="inset:0;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600">${it.p}%</span></span>`, qInfo(it.name, 'Making · ' + it.eta))}</button>`).join(''))
    + grp('Didn’t work', q.failed.map((it, i) => qCard(it, qBtn('Try again', 'qRetry', i, 87), qInfo(it.name, it.note || 'Didn’t work · refunded', '#ff453a') /* PM 10/12 (REQ-46): it.note = e.g. waited over 1 hour */)).join(''));
}
SCREENS.tab_gallery = () => {
  const g = S.galleryTab; let body = '';
  if (g === 'video') body = galVideoBody();
  else if (g === 'queue') body = queueBody();
  else if (g === 'image') body = galImageBody();
  else if (g === 'uploads') body = galUploadsBody();
  else if (g === 'bookmarks') body = bookmarksBody();
  const sel = S.galSelect;
  const right = `<button class="circ s glass" data-act="profile" aria-label="Profile" style="overflow:hidden"><img src="${IMG(AVATAR)}" alt="" style="width:36px;height:36px;border-radius:50%;object-fit:cover;background:#fff"></button>`;
  const head = sel ? `<div class="abs" style="left:16px;right:16px;top:62px;height:50px;display:flex;align-items:center;justify-content:space-between;z-index:30"><button class="btn glass" style="height:50px;width:auto;min-width:110px;padding:0 18px;font-weight:500" data-act="galSelAll">${allSelected() ? 'Deselect All' : 'Select All'}</button><button class="circ glass" style="width:50px;height:50px" data-act="galSelCancel" aria-label="Done">${ic('close')}</button></div>
    <div class="abs selcount" style="left:16px;top:122px;font-size:34px;line-height:41px;font-weight:700;letter-spacing:.4px;z-index:30">${sel.size ? sel.size + ' selected' : 'Select items'}</div>` : largeTitle('Gallery', right);
  const bar = sel ? `<div class="abs" style="left:16px;right:16px;top:791px;display:flex;justify-content:space-between;z-index:40"><button class="btn glass" style="width:179px;height:50px;font-weight:500;${sel && !sel.size ? 'opacity:.4;pointer-events:none' : ''}" data-act="galSelSave" ${sel && !sel.size ? 'disabled' : ''}>Save to Photos</button><button class="circ glass" style="width:50px;height:50px;color:#ff453a;${sel && !sel.size ? 'opacity:.4;pointer-events:none' : ''}" data-act="galSelDelete" aria-label="Delete">${ic('trash')}</button></div>` : tabBar('gallery');
  return { html: `<div class="scroll"><div style="padding:${sel ? 124 : 124}px 0 140px;display:flex;flex-direction:column;gap:23px;${sel ? 'padding-top:124px' : ''}">${galleryChips(g)}<div style="display:flex;flex-direction:column;gap:28px">${body}</div></div></div>
  <div class="abs" style="left:0;top:0;width:100%;height:124px;background:linear-gradient(#000 70%,transparent);z-index:25;pointer-events:none"></div>${head}${bar}`,
    resume: () => { /* PM 20/12: chọn nhiều ở trang ngày không theo về tab */ const had = !!S.galSelect || S.galDirty; S.galDirty = false; S.galSelect = null; if (g === 'bookmarks' || had) rerender({ instant: true }); }, /* quay lại từ một collection: ảnh bìa và số đếm theo dữ liệu mới */
    mount(el) {
      el.querySelectorAll('.glp').forEach(b => { let t; b.addEventListener('pointerdown', () => { t = setTimeout(() => { b.dataset.lp = 1; if (!S.galSelect) { if (navigator.vibrate) navigator.vibrate(10); S.galSelKind = b.dataset.k; S.galSelect = new Set([b.dataset.v]); rerender(); } }, 450); }); ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => clearTimeout(t))); });
      if (g === 'queue' && QUEUE.making.some(m => m.name === 'Neon Corridor')) el._to = setTimeout(() => { if (stack[stack.length - 1].el !== el) return; const k = QUEUE.making.findIndex(m => m.name === 'Neon Corridor'); if (k < 0) return; QUEUE.making.splice(k, 1); rerender(); toast('Neon Corridor is ready', { icon: '', pos: 'bottom', act: 'View', fn: () => go('result', { id: 'wolf' }) }); }, 4000);
    }
  };
};
ACT.galTab = el => { S.galleryTab = el.dataset.v; S.galSelect = null; rerender(); };
ACT.profile = () => go('profile', {});
ACT.galCreateVideo = () => { S.tab = 'video'; reset('tab_video'); };
ACT.galCreatePhoto = () => { S.tab = 'photo'; reset('tab_photo'); };
const selToggle = el => { if (el.dataset.lp) { delete el.dataset.lp; return true; } if (!S.galSelect || S.galSelKind !== el.dataset.k) return false; const v = el.dataset.v;
  if (S.galSelect.has(v)) S.galSelect.delete(v); else S.galSelect.add(v); el.classList.toggle('issel', S.galSelect.has(v));
  /* PM 01/12/2026: bỏ chọn hết vẫn ở Select mode (thoát bằng ✕), nút Save/Delete mờ khi 0 mục */
  if (S.galSelect.size <= 1) { rerender(); return true; }
  const scr = stack[stack.length - 1].el; const t = scr.querySelector('.selcount'); if (t) t.textContent = S.galSelect.size + ' selected'; syncSelAll(scr); return true; };
ACT.galPlay = el => { if (selToggle(el)) return; const it = GAL_VIDEO[+el.dataset.g][1][+el.dataset.i]; go('galView', { img: it[3] || it[0], title: it[2], dur: it[1], kind: 'video', g: +el.dataset.g, i: +el.dataset.i }); };
ACT.galImg = el => { if (selToggle(el)) return; const list = el.dataset.k === 'uploads' ? GAL_UPLOADS : GAL_IMAGE; const up = el.dataset.k === 'uploads'; go('galView', { img: list[+el.dataset.v], title: up ? 'Uploaded photo' : 'Neon Corridor', kind: 'photo', src: up ? 'uploads' : 'image', i: +el.dataset.v }); };
/* PM 20/12 (Figma B3-6): chọn hết thì nút đổi thành "Deselect All" và bấm lại bỏ chọn hết (vẫn ở Select mode) */
const galAllKeys = k => { const top = stack[stack.length - 1]; if (top && top.name === 'galDay') return galDayItems(top.args.kind, top.args.g).map(x => x.key); return galAllKeysFull(k); };
const galAllKeysFull = k => k === 'video' ? GAL_VIDEO.flatMap(([, it], gi) => it.map((_, i) => gi + '-' + i)) : (k === 'uploads' ? GAL_UPLOADS : GAL_IMAGE).map((_, i) => String(i));
const allSelected = () => !!S.galSelect && S.galSelect.size > 0 && S.galSelect.size === galAllKeys(S.galSelKind).length;
const syncSelAll = el0 => { const b = el0.querySelector('[data-act=galSelAll]'); if (b) b.textContent = allSelected() ? 'Deselect All' : 'Select All'; };
ACT.galSelAll = () => { const el0 = stack[stack.length - 1].el; const k = S.galSelKind;
  if (allSelected()) { S.galSelect = new Set(); el0.querySelectorAll('.glp').forEach(b => b.classList.remove('issel')); }
  else { S.galSelect = new Set(galAllKeys(k)); el0.querySelectorAll('.glp').forEach((b, i) => setTimeout(() => b.classList.add('issel'), i * 25)); }
  const t = el0.querySelector('.selcount'); if (t) t.textContent = S.galSelect.size ? S.galSelect.size + ' selected' : 'Select items'; syncSelAll(el0); };
ACT.galSelCancel = () => { S.galSelect = null; rerender(); };
/* PM 01/12/2026: nút Select mở Select mode với 0 mục đã chọn */
ACT.galSelStart = () => { S.galSelKind = S.galleryTab; S.galSelect = new Set(); rerender(); };
ACT.galSelSave = () => { const n = S.galSelect.size; S.galSelect = null; rerender(); toast(`Saved ${n} item${n > 1 ? 's' : ''} to Photos`); };
function galAlert(title, msg, danger, keep, onDanger) { // Figma 03f / 04f
  const p = $phone(); const d = document.createElement('div'); d.className = 'alertdim';
  d.innerHTML = `<div class="glass dark" style="width:322px;border-radius:34px;padding:14px;animation:pop .3s var(--ease) both">
   <div style="padding:8px 8px 20px;text-align:center;display:flex;flex-direction:column;align-items:center"><img src="img/lg_risk.png" alt="" style="width:64px;height:64px;margin-bottom:10px"><div style="font-size:20px;line-height:25px;font-weight:600">${title}</div><div style="font-size:15px;line-height:20px;color:#a3a3a3;margin-top:8px">${msg}</div></div>
   <div style="display:flex;gap:8px"><button class="btn" style="flex:1;height:54px;background:rgba(255,255,255,.09);color:#ff383c;font-weight:600" data-x="d">${danger}</button><button class="btn glass prom" style="flex:1;height:54px;font-weight:600" data-x="k">${keep}</button></div></div>`;
  d.querySelector('[data-x=k]').onclick = () => d.remove(); d.querySelector('[data-x=d]').onclick = () => { d.remove(); onDanger(); };
  p.appendChild(d);
}
ACT.galSelDelete = () => { const n = S.galSelect.size, k = S.galSelKind; galAlert(`Delete ${n} item${n > 1 ? 's' : ''}?`, k === 'uploads' ? 'They\'ll be removed from this device. This can\'t be undone.' : 'They\'ll be removed from your Gallery on all your devices. This can\'t be undone.', 'Delete', 'Cancel', () => { const s = S.galSelect;
  if (k === 'video') GAL_VIDEO.forEach((g, gi) => { g[1] = g[1].filter((_, i) => !s.has(gi + '-' + i)); }); else if (k === 'uploads') GAL_UPLOADS = GAL_UPLOADS.filter((_, i) => !s.has(String(i))); else GAL_IMAGE = GAL_IMAGE.filter((_, i) => !s.has(String(i)));
  S.galDirty = true; S.galSelect = null; rerender(); toast(`Deleted ${n} item${n > 1 ? 's' : ''}`); }); };
/* Uploads: iOS 27 photo picker (Figma 05a) → Uploads grid (05b) */
ACT.uploadPick = () => {
  const imgs = [SELFIE, 'ffec858615', '30b2d83d18', '726146ff99', '3188779628', 'a0c009bf83', '2a841c84a2', 'cc8862499f', '3b449190bc', '9f43c6d6b2', '15cd66e195', '23e1943ea1', '5e89bb2630', 'd4bd65a314', '0e4cddc53b', '4378f76bb3', '5a2e1764e8', '8fa2b1b0eb'];
  const s = sheet({ title: '', cls: 'picker', right: 'close', html: `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin:0 -16px">${imgs.map(h => `<button data-act="uploadDone" data-v="${h}" style="aspect-ratio:1;overflow:hidden"><img src="${IMG(h)}" style="width:100%;height:100%;object-fit:cover" alt="" loading="lazy"></button>`).join('')}</div>` });
  s.style.top = '62px'; s.style.left = '0'; s.style.right = '0'; s.style.bottom = '0'; s.style.borderRadius = '38px 38px 0 0'; s.style.maxHeight = 'none';
  s.querySelector('.stb .ttl').innerHTML = `<div class="seg"><button class="on">Photos</button><button>Collections</button></div>`;
};
ACT.uploadDone = () => { closeSheet(); if (!GAL_UPLOADS.length) GAL_UPLOADS = ['beauty_1', '1b0f2344af', 'beauty_3', '06ccfcec0c', '412b08d966', '6bf99536b9', '84470c5150', 'beauty_2']; setTimeout(() => { S.galleryTab = 'uploads'; rerender(); toast('Photo uploaded'); }, 320); };
ACT.qCancel = el => galAlert('Cancel this creation?', 'It hasn\'t started yet. The coins on hold go back to your balance and you are not charged.', 'Cancel creation', 'Keep it', () => { QUEUE.waiting.splice(+el.dataset.i, 1); rerender(); toast('Cancelled · coins returned'); });
ACT.qRetry = el => { const it = QUEUE.failed.splice(+el.dataset.i, 1)[0]; QUEUE.waiting.push(it); rerender(); };
/* PM 22/12 (REQ-107): thẻ Queue mở màn đang tạo của đúng template video/ảnh (có dải Notify me), không phải công cụ */
const Q_TPL = { 'Moonlight Witch Cat': 'neon', 'Neon Corridor': 'lavender' };
ACT.qOpen = el => { const it = QUEUE.making[+el.dataset.i]; go('making', { id: (it && Q_TPL[it.name]) || 'neon', img: it && it.img }); };
ACT.openResult = el => go('result', { id: 'wolf' });

/* 03b/04b · Viewer (full screen) + 03c/04c · More menu — Figma 1607:89711, 1607:89757, 1612:76472, 1612:76486 */
SCREENS.galView = ({ img, title = 'Neon Corridor', kind = 'photo', dur = '0:08' }) => {
  const vid = kind === 'video';
  return {
    html: `<img src="${IMG(img)}" alt="" class="abs" style="inset:0;width:100%;height:100%;object-fit:cover">
    <div class="abs" style="left:0;top:0;width:100%;height:200px;background:linear-gradient(rgba(0,0,0,.8),rgba(0,0,0,.35) 50%,transparent)"></div>
    ${vid ? `<div class="abs" style="left:0;bottom:0;width:100%;height:200px;background:linear-gradient(transparent,rgba(0,0,0,.6))"></div>
    <button class="abs gpp" data-act="galPP" style="left:169px;top:405px;width:64px;height:64px;border-radius:1000px;background:rgba(0,0,0,.28);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);display:flex;align-items:center;justify-content:center;font-size:22px">${ic('play')}</button>
    <div class="abs glass dark" style="left:16px;right:16px;top:762px;height:52px;border-radius:1000px;display:flex;align-items:center;gap:12px;padding:0 14px">
      <button data-act="galPP" style="width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-size:15px" class="gppb">${ic('play')}</button>
      <span style="flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.3);position:relative"><i class="gprog" style="position:absolute;left:0;top:0;height:4px;width:37%;border-radius:2px;background:#fff"></i></span>
      <button data-act="galMute" style="width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-size:15px">${ic('sound')}</button></div>` : ''}
    <div class="tb">${backBtn()}<div class="ttl" style="font-size:20px;font-weight:600">${title}</div><span class="sp"></span><button class="circ s glass" data-act="galMore" aria-label="More">${ic('ellipsis')}</button></div>`
  };
};
ACT.galPP = () => { const el = stack[stack.length - 1].el; const b = el.querySelector('.gpp'); const on = b.style.opacity !== '0'; b.style.opacity = on ? 0 : 1; el.querySelector('.gppb').innerHTML = ic(on ? 'minus' : 'play'); };
ACT.galMute = el => { el.dataset.m = el.dataset.m ? '' : '1'; el.innerHTML = ic(el.dataset.m ? 'mute' : 'sound'); };
ACT.galMore = () => {
  const el = stack[stack.length - 1].el; const old = el.querySelector('.gmenu'); if (old) { old.remove(); return; }
  const m = document.createElement('div'); m.className = 'gmenu glass dark abs';
  m.style.cssText = 'left:148px;top:120px;width:238px;border-radius:24px;padding:10px 0;z-index:60;animation:pop .2s var(--ease) both;transform-origin:top right';
  /* PM 10/12 (REQ-111): Remake only on creations, not on uploaded photos; Report on both (REQ-31) */
  const up = stack[stack.length - 1].args.src === 'uploads';
  m.innerHTML = [['save', 'Save to Photos', 'galSave'], ['share', 'Share', 'shareTo'], ...(up ? [] : [['retry', 'Remake', 'galRemake']]), ['trash', 'Delete', 'galDel'], ['flag', 'Report', 'galReport']].map(([i, l, a]) => `<button data-act="${a}" style="width:100%;height:40px;display:flex;align-items:center;gap:8px;padding:0 22px;font-size:17px;${a === 'galDel' ? 'color:#ff4245' : ''}"><span style="width:28px;display:flex;justify-content:center;font-size:16px">${ic(i)}</span>${l}</button>`).join('');
  el.appendChild(m); setTimeout(() => el.addEventListener('click', function off(e) { if (!m.contains(e.target) || e.target.closest('button')) { setTimeout(() => m.remove(), 0); /* PM 10/12: removing the menu at once made the document click handler skip its own button (detached node), so Delete/Remake/Report did nothing on a real click */ el.removeEventListener('click', off); } }), 0);
};
ACT.galSave = () => toast('Saved to Photos');
ACT.galRemake = () => { const v = stack[stack.length - 1].args.kind === 'video'; go('create', { id: v ? 'neon' : 'lavender' }); };
/* PM 10/12 (REQ-32): a real delete from the viewer; the box says "from this device" for an upload and "on all your devices" for a creation */
ACT.galDel = () => { const a = stack[stack.length - 1].args; const up = a.src === 'uploads';
  galAlert('Delete this item?', up ? 'It\'ll be removed from this device. This can\'t be undone.' : 'It\'ll be removed from your Gallery on all your devices. This can\'t be undone.', 'Delete', 'Cancel', () => {
    const rm = (arr, i) => { const k = i != null ? i : arr.indexOf(a.img); if (k >= 0) arr.splice(k, 1); };
    if (a.kind === 'video') { if (GAL_VIDEO[a.g]) rm(GAL_VIDEO[a.g][1], a.i); } else if (up) rm(GAL_UPLOADS, a.i); else rm(GAL_IMAGE, a.i);
    back(); setTimeout(() => { const c = stack[stack.length - 1]; if (c && c.name === 'tab_gallery') rerender(); toast('Deleted 1 item'); }, 450); }); };
/* PM 10/12 (REQ-31): Report a creation from the ⋯ menu; pick a reason, add a note if you want */
ACT.galReport = () => { const m = stack[stack.length - 1].el.querySelector('.gmenu'); if (m) m.remove(); const rs = ['Offensive image', 'Distorted face', 'Someone else’s photo used'] /* PM 20/12 (REQ-31, Thiện chốt 17/12): 3 lý do; PM 22/12: chữ và bố cục theo ảnh Figma 3164:1204 (không nhãn Note, ô nhập nhiều dòng) */;
  const s = sheet({ title: 'Report', html: `<div class="shs" style="margin-bottom:12px">Why are you reporting this?</div><div class="grp noic">${rs.map(r => `<button class="row" data-act="galRepPick">${r}<span class="r"><span class="tick" style="width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.35);display:flex;align-items:center;justify-content:center;font-size:12px;color:#000"></span></span></button>`).join('')}</div>
    <textarea id="repnote" aria-label="Tell us what’s wrong" placeholder="Tell us what’s wrong" maxlength="200" style="display:block;width:100%;height:114px;margin-top:12px;padding:16px;border-radius:16px;background:var(--a100);border:0;outline:0;resize:none;color:#fff;font:inherit"></textarea>
    <button class="btn glass dis repsend" style="height:50px;margin:12px 0 8px" data-act="galRepSend">Submit</button>` }); };
ACT.galRepPick = el => { const s = el.closest('.sheet'); s.querySelectorAll('.row .tick').forEach(t => { t.style.background = ''; t.innerHTML = ''; }); const tk = el.querySelector('.tick'); tk.style.background = 'var(--lime)'; tk.innerHTML = ic('check'); s.dataset.picked = 1; const b = s.querySelector('.repsend'); b.classList.remove('dis'); b.classList.add('prom'); };
ACT.galRepSend = el => { if (el.classList.contains('dis')) return; closeSheet(); toast('Thanks. Our team will review it.'); }; /* PM 22/12 (REQ-31) */


/* ---------- Trang riêng của một ngày (PM 20/12, Figma B3-5: 1887:26102 Video – Detail, 1917:399 Image – Detail; Thiện chốt 20/12, REQ-109, REQ-112) ----------
   Back, tên ngày, lưới 2 cột; nhấn giữ vào một ô để chọn nhiều ngay trên trang (Select All chỉ chọn mục của ngày này). */
function galDayItems(kind, g) {
  if (kind === 'video') return (GAL_VIDEO[g] ? GAL_VIDEO[g][1] : []).map((it, i) => ({ img: it[3] || it[0], key: g + '-' + i, act: 'galPlay', g, i }));
  const list = kind === 'uploads' ? GAL_UPLOADS : GAL_IMAGE; const cut = Math.min(kind === 'uploads' ? 2 : 3, list.length); const [a, b] = g === 0 ? [0, cut] : [cut, list.length];
  return list.slice(a, b).map((h, j) => ({ img: h, key: String(a + j), act: 'galImg', i: a + j }));
}
const galDayName = (kind, g) => { const heads = GAL_VIDEO.map(([h]) => h); return heads[g] || (g ? 'Earlier' : 'Today'); };
SCREENS.galDay = ({ kind = 'video', g = 0 }) => {
  const sel = S.galSelKind === kind ? S.galSelect : null; const items = galDayItems(kind, g); const name = galDayName(kind, g);
  const head = sel ? `<div class="abs" style="left:16px;right:16px;top:62px;height:50px;display:flex;align-items:center;justify-content:space-between;z-index:30"><button class="btn glass" style="height:50px;width:auto;min-width:110px;padding:0 18px;font-weight:500" data-act="galSelAll">${allSelected() ? 'Deselect All' : 'Select All'}</button><button class="circ glass" style="width:50px;height:50px" data-act="galSelCancel" aria-label="Done">${ic('close')}</button></div>
    <div class="abs selcount" style="left:16px;top:122px;font-size:34px;line-height:41px;font-weight:700;letter-spacing:.4px;z-index:30">${sel.size ? sel.size + ' selected' : 'Select items'}</div>` : `<div class="tb">${backBtn()}<div class="ttl">${name}</div></div>`;
  const bar = sel ? `<div class="abs" style="left:16px;right:16px;top:791px;display:flex;justify-content:space-between;z-index:40"><button class="btn glass" style="width:179px;height:50px;font-weight:500;${!sel.size ? 'opacity:.4;pointer-events:none' : ''}" data-act="galSelSave">Save to Photos</button><button class="circ glass" style="width:50px;height:50px;color:#ff453a;${!sel.size ? 'opacity:.4;pointer-events:none' : ''}" data-act="galSelDelete" aria-label="Delete">${ic('trash')}</button></div>` : '';
  if (!items.length) return { html: `<div class="tb">${backBtn()}<div class="ttl">${name}</div></div><div style="padding:200px 32px 0;text-align:center" class="sh n5">Nothing here yet</div>` };
  return { html: `<div class="scroll"><div style="padding:${sel ? 176 : 124}px 16px 140px"><div style="display:grid;grid-template-columns:179px 179px;gap:12px">${items.map(x => `<button class="mcard press glp ${sel && sel.has(x.key) ? 'issel' : ''}" style="width:179px;height:264px;border-radius:12px" data-act="${x.act}" data-k="${kind}" data-v="${x.key}" data-g="${x.g ?? ''}" data-i="${x.i}"><img src="${IMG(x.img)}" alt="" loading="lazy">${sel ? selMark() : ''}</button>`).join('')}</div></div></div>
    <div class="abs" style="left:0;top:0;width:100%;height:${sel ? 170 : 120}px;background:linear-gradient(#000 60%,transparent);pointer-events:none;z-index:29"></div>${head}${bar}`,
    mount(el) { el.querySelectorAll('.glp').forEach(b => { let t; b.addEventListener('pointerdown', () => { t = setTimeout(() => { b.dataset.lp = 1; if (!S.galSelect) { if (navigator.vibrate) navigator.vibrate(10); S.galSelKind = b.dataset.k; S.galSelect = new Set([b.dataset.v]); rerender(); } }, 450); }); ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => clearTimeout(t))); }); } };
};
ACT.galDay = el => { if (S.galSelect) return; go('galDay', { kind: el.dataset.k, g: +el.dataset.g }); };
