/* App · 4 tabs (Video · Photo · Tools · Gallery) — Figma 908:13051 */
const ROWS_VIDEO = [
  ['🔥 Trending AI Video', ['gameday', 'chefs', 'melon', 'rain', 'billionaire', 'neon', 'cosmic']],
  ['⚡️ Action Video', ['granny', 'space', 'dream', 'street', 'skyhero']],
  ['✨ Fantasy Video', ['giant', 'storm', 'moss', 'cosmic', 'skyhero', 'neon']],
];
const TOP10 = ['candle', 'papercut', 'felt', 'midnight', 'noir'];
/* PM 01/12/2026 (REQ-74): card ở hàng home và Top 10 mở feed chi tiết tại đúng mẫu (openTpl), không mở thẳng Create. Hero Try now vẫn mở Create (REQ-71). */
function rowSection(title, ids, w = 160, h = 252) {
  return `<section style="display:flex;flex-direction:column;gap:16px"><button class="sech" style="padding:0 16px" data-act="grid" data-v="${esc(title)}">${title} ${ic('chev')}</button>
  <div class="hscroll" style="gap:12px;padding:0 16px">${ids.map(id => card(T[id], w, h, 'openTpl')).join('')}</div></section>`;
}
function top10() {
  return `<section style="display:flex;flex-direction:column;gap:16px"><button class="sech" style="padding:0 16px" data-act="grid" data-v="📸 Trending AI Photo">🏆 Top 10 photo styles this week ${ic('chev')}</button>
  <div class="hscroll" style="gap:12px;padding:0 16px">${TOP10.map((id, i) => `<button class="press" data-act="openTpl" data-v="${id}" style="position:relative;width:202px;height:224px;flex:none">
    <span style="position:absolute;left:0;bottom:-18px;font-size:176px;font-weight:900;letter-spacing:-10.5px;line-height:1;background:linear-gradient(#fff,rgba(140,140,148,.8) 55%,rgba(77,77,82,0));-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-stroke:1px rgba(255,255,255,.35)">${i + 1}</span>
    <span class="mcard" style="position:absolute;right:0;top:0;width:126px;height:224px;border-radius:16px"><img src="${IMG(T[id].img)}" alt="" loading="lazy"><span class="scrim" style="font-size:13px;line-height:16px;padding:40px 10px 12px;background:linear-gradient(transparent,rgba(0,0,0,.85))">${T[id].name}</span></span></button>`).join('')}</div></section>`;
}
/* PM 10/12/2026 (REQ-90, REQ-95): the whole banner is one tap area that opens the target item (template → its feed page, preset or tool → its screen); the title and the Try Now label are drawn by the app on the image */
function banner(img = T.cosmic.img, act = 'openTpl', v = 'cosmic', title = T.cosmic.name) {
  return `<button class="press" data-act="${act}" data-v="${v}" style="position:relative;width:370px;height:278px;border-radius:24px;overflow:hidden;margin:0 16px;flex:none">
  <img src="${IMG(img)}" alt="" style="position:absolute;left:-12px;top:0;width:402px;height:301px;object-fit:cover"><span style="position:absolute;left:0;right:0;bottom:-1px;height:120px;background:linear-gradient(transparent,rgba(0,0,0,.85))"></span>
  <span style="position:absolute;left:16px;right:16px;bottom:40px;display:flex;align-items:center;justify-content:space-between;gap:12px"><span style="font-size:22px;line-height:28px;font-weight:700;text-align:left">${title}</span><span class="btn glass prom" style="height:40px;width:auto;padding:0 16px;font-size:15px;pointer-events:none">Try Now</span></span>
  <span class="dots" style="position:absolute;left:0;right:0;bottom:18px"><i class="on"></i><i></i><i></i><i></i><i class="s"></i><i class="xs"></i></span></button>`;
}
/* Hero carousel — clips from v/ (same set and copy as the earlier prototype's Discover hero) */
const HERO = [['03', 'A little imagination', 'Ordinary, meet art.', 'chefs'], ['12', 'Action Video', 'Grandma goes full blockbuster.', 'granny'], ['06', 'Couple', 'Two of you, one movie scene.', 'pool'], ['14', 'Funny', 'Wake up to something big.', 'whale'], ['08', 'Trending AI Video', 'Game day, main character.', 'gameday']];
function videoHero() {
  return `<div class="hscroll herotrack" style="position:absolute;inset:0;gap:0;scroll-snap-type:x mandatory">${HERO.map(([v, k, t, col], i) => `<div style="position:relative;flex:none;width:402px;height:536px;scroll-snap-align:start;overflow:hidden">
    <video src="v/${v}.mp4" poster="p/${v}.jpg" muted loop playsinline autoplay preload="${i ? 'none' : 'auto'}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></video>
    <div class="abs" style="left:0;top:0;width:100%;height:130px;background:linear-gradient(rgba(0,0,0,.6),transparent)"></div>
    <div class="abs" style="left:0;top:236px;width:100%;height:300px;background:linear-gradient(transparent,rgba(0,0,0,.8) 70%,#000)"></div>
    <div class="abs" style="left:0;right:0;bottom:34px;display:flex;flex-direction:column;align-items:center;gap:4px">
      <div class="c1" style="font-weight:700;color:var(--n3)">${k}</div><div class="t1">${t}</div>
      <button class="btn glass prom" style="width:222px;margin-top:10px" data-act="heroTry" data-v="${col}">Try now ${ic('arrowr')}</button></div></div>`).join('')}</div>
  <div class="dots abs herodots" style="left:0;right:0;top:518px;pointer-events:none">${HERO.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>`;
}
ACT.heroTry = el => ACT.createTpl(el);
ACT.createTpl = el => { const id = el.dataset.v; go('create', { id, people: T[id].people || 1 }); };
function mountHero(el) {
  const tr = el.querySelector('.herotrack'); if (!tr) return; const dots = el.querySelectorAll('.herodots i'); const vids = tr.querySelectorAll('video');
  let cur = 0; const show = i => { cur = i; dots.forEach((d, k) => d.className = k === i ? 'on' : ''); vids.forEach((v, k) => { if (k === i) { v.preload = 'auto'; v.play().catch(() => { }); } else v.pause(); }); };
  tr.addEventListener('scroll', () => { const i = Math.round(tr.scrollLeft / 402); if (i !== cur) show(i); }, { passive: true });
  el._hero = setInterval(() => { if (!document.body.contains(tr)) return clearInterval(el._hero); if (tr._drag || Date.now() - (tr._touched || 0) < 5000) return; smoothScroll(tr, 'scrollLeft', ((cur + 1) % HERO.length) * 402, 650); }, 6000);
  show(0);
}
SCREENS.tab_video = () => ({
  html: `<div class="scroll"><div style="padding-bottom:140px;display:flex;flex-direction:column;gap:32px">
   <div style="display:flex;flex-direction:column;gap:24px">
    <div style="position:relative;height:536px;overflow:hidden">${videoHero()}</div>
    <div class="hscroll" style="gap:8px;padding:0 16px">${['🔥 Trending AI Video', '⚡️ Action Video', '🎀 AI Hair Studio', 'Birthday'].map(c => `<button class="chip" data-act="grid" data-v="${c}">${c}</button>`).join('')}</div>
   </div>
   <div style="display:flex;flex-direction:column;gap:40px">${ROWS_VIDEO.map(r => rowSection(r[0], r[1])).join('')}
   ${top10()}
   ${rowSection('✨ Fantasy Video', ['whale', 'nurse', 'snack', 'cosmic', 'skyhero', 'neon'])}
   ${banner()}
   ${rowSection('✨ Fantasy Video', ['pool', 'moon', 'cosmic', 'skyhero', 'neon'])}</div>
  </div></div>
  <div class="abs" style="left:0;top:0;width:100%;height:120px;background:linear-gradient(rgba(0,0,0,.55),transparent);pointer-events:none;z-index:25"></div>
  ${largeTitle('Video')}${tabBar('video')}`,
  mount(el) { mountHero(el); autoVideos(el); if (S.firstUse && !S.toured[1]) setTimeout(() => { if (stack[stack.length - 1].el === el && !document.querySelector('.sheet')) tour(1, () => tour(2)); }, 700); },
  resume(el) { el.querySelectorAll('video[data-auto]').forEach(v => { const r = v.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) v.play().catch(() => { }); }); }
});
/* PM 01/12/2026 (anh Thiện: tab Photo ít dữ liệu): thêm hàng Trending AI Photo, Holiday Glow, 2000s Vibe, Portrait (dữ liệu mẫu) */
/* PM 10/12 (REQ-92): the Photo hero takes several before/after slides (sample: 3). Drag the divider to compare (grab it within 44 px); swipe elsewhere, or tap a dot, for the next slide. The mobile team separates the two gestures. */
const PHERO = [
  { b: 'img/photo_before.jpg', a: 'img/photo_after.jpg', t: 'Candlelight Wish', s: 'Birthday edit', id: 'candle' },
  { b: IMG(SELFIE), a: IMG(T.lavender.img), t: T.lavender.name, s: 'Soft light edit', id: 'lavender' },
  { b: IMG(SELFIE), a: IMG(T.santa.img), t: T.santa.name, s: 'Holiday edit', id: 'santa' },
];
function photoHeroInner(i) {
  const h = PHERO[i];
  return `<img src="${h.b}" alt="Your selfie" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none">
     <img src="${h.a}" alt="AI result" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;clip-path:inset(0 0 0 var(--x))">
     <div class="abs" style="left:0;top:0;width:100%;height:160px;background:linear-gradient(rgba(0,0,0,.6),transparent);pointer-events:none"></div>
     <div class="abs" style="left:0;right:0;bottom:0;height:200px;background:linear-gradient(rgba(10,10,12,0),#000);pointer-events:none;z-index:1"></div>
     <span class="abs" style="top:0;bottom:0;left:var(--x);width:2px;margin-left:-1px;background:rgba(255,255,255,.75);z-index:2;pointer-events:none"></span>
     <span class="abs circ glass" style="top:50%;left:var(--x);width:40px;height:40px;margin:-20px 0 0 -20px;font-size:18px;z-index:3;pointer-events:none">${ic('lr')}</span>
     <span class="abs" style="left:16px;top:252px;z-index:3;font-size:12px;font-weight:600;padding:4px 10px;border-radius:999px;background:rgba(0,0,0,.35)">Your selfie</span>
     <span class="abs" style="right:16px;top:252px;z-index:3;font-size:12px;font-weight:600;padding:4px 10px;border-radius:999px;background:rgba(0,0,0,.35)">AI result</span>
     <div class="abs" style="left:16px;right:16px;bottom:44px;z-index:4;display:flex;align-items:flex-end;justify-content:space-between"><div><div style="font-size:22px;line-height:28px;font-weight:700">${h.t}</div><div style="font-size:15px;line-height:20px;color:rgba(255,255,255,.6);margin-top:2px">${h.s}</div></div>
       <button class="btn glass prom" style="height:50px;width:auto;padding:0 20px" data-act="createTpl" data-v="${h.id}">Try it!</button></div>
     <div class="dots abs pmhd" style="left:0;right:0;bottom:14px;z-index:4">${PHERO.map((_, k) => `<i class="${k === i ? 'on' : ''}" data-i="${k}" style="cursor:pointer"></i>`).join('')}</div>`;
}
SCREENS.tab_photo = () => ({
  html: `<div class="scroll"><div style="padding-bottom:140px">
   <div id="ba" style="position:relative;height:536px;overflow:hidden;touch-action:pan-y;user-select:none;--x:50%;cursor:ew-resize">${photoHeroInner(0)}</div>
   <div style="padding:28px 16px 0"><div class="sech">✨ Styles</div>
    <div style="display:flex;justify-content:space-between;margin-top:16px">${[['gift', 'Birthday'], ['camera', 'Portrait'], ['brush', 'Art'], ['heart', 'Cute'], ['couple', 'Couple']].map(([i, l]) => `<button class="press" data-act="grid" data-v="${l}" style="display:flex;flex-direction:column;align-items:center;gap:8px;width:61px"><span class="circ l glass" style="font-size:16px">${ic(i)}</span><span class="shs n5">${l}</span></button>`).join('')}</div></div>
   <div style="margin-top:36px">${rowSection('📸 Trending AI Photo', ['candle', 'santa', 'flash', 'lavender', 'snowp', 'midnight'])}</div>
   <div style="margin-top:36px">${rowSection('🎂 Birthday Glow', ['cake', 'lavender', 'thirty', 'candle'])}</div>
   <div style="margin-top:36px">${top10()}</div>
   <div style="margin-top:36px">${rowSection('🎄 Holiday Glow', ['santa', 'snowp', 'candle', 'cake'])}</div>
   <div style="margin-top:36px">${rowSection('🪩 2000s Vibe', ['retro', 'flash', 'film'])}</div>
   <div style="margin-top:36px">${rowSection('🖼 Portrait', ['midnight', 'noir', 'felt'])}</div>
  </div></div>
  ${largeTitle('Photo')}${tabBar('photo')}`,
  mount(el) { // before/after: drag anywhere, gentle wobble until touched (same as pm-audit)
    const ba = el.querySelector('#ba'); let drag = false;
    const setX = e => { const r = ba.getBoundingClientRect(); ba.style.setProperty('--x', Math.min(96, Math.max(4, (e.clientX - r.left) / r.width * 100)) + '%'); };
    let slide = 0, sx = null; ba._pmSlide = i => { slide = (i + PHERO.length) % PHERO.length; ba.innerHTML = photoHeroInner(slide); ba.style.setProperty('--x', '50%'); ba.dataset.touched = ''; };
    ba.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; const r = ba.getBoundingClientRect(), k = r.width / ba.offsetWidth || 1; const dx = Math.abs((e.clientX - r.left) / k - parseFloat(getComputedStyle(ba).getPropertyValue('--x')) / 100 * ba.offsetWidth);
      if (e.target.closest('.dots')) return; if (dx < 44) { drag = true; ba.dataset.touched = 1; ba.setPointerCapture(e.pointerId); setX(e); } else sx = e.clientX; });
    ba.addEventListener('pointermove', e => drag && setX(e));
    ba.addEventListener('pointerup', e => { drag = false; if (sx !== null && Math.abs(e.clientX - sx) > 40) ba._pmSlide(slide + (e.clientX < sx ? 1 : -1)); sx = null; });
    ba.addEventListener('click', e => { const d = e.target.closest('.dots i'); if (d) ba._pmSlide(+d.dataset.i); });
    const t0 = performance.now(); (function wob(t) { if (!ba.isConnected) return; if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; /* PM 10/12 (REQ-92, NFR-5): reduce motion → the divider stays still */ if (!drag && !ba.dataset.touched) ba.style.setProperty('--x', (50 + Math.sin((t - t0) / 1400) * 14) + '%'); requestAnimationFrame(wob); })(t0);
  }
});
SCREENS.tab_tools = () => { // Figma 1607:87935
  const tools = [['sparkles', 'Enhance'], ['brush', 'Stylist'], ['scissors', 'Hairstyle', 'New'], ['eyedrop', 'Makeup', 'Hot'], ['face', 'Face Slim'], ['person', 'Body Slim'], ['sun', 'Skin Tone'], ['halfcircle', 'Remove BG']];
  const pc = (img, title) => `<button class="mcard press" style="width:160px;height:252px;border-radius:12px" data-act="toolCard" data-v="${title}"><img src="${IMG(img)}" alt="" loading="lazy"><div class="scrim" style="background:linear-gradient(transparent,rgba(0,0,0,.6))">${title}</div></button>`;
  const sec = (t, cards, grp) => `<section style="display:flex;flex-direction:column;gap:12px"><div style="display:flex;align-items:center;padding:0 16px"><button class="sech" data-act="toolGroup" data-v="${grp}">${t} ${ic('chev')}</button></div><div class="hscroll" style="gap:12px;padding:0 16px">${cards}</div></section>`;
  return {
    html: `<div class="scroll"><div style="padding:118px 0 140px;display:flex;flex-direction:column;gap:24px">
    <div style="display:grid;grid-template-columns:repeat(4,1fr);row-gap:20px;padding:8px 16px">${tools.map(([i, l, b]) => `<button class="press" data-act="${l === 'Hairstyle' ? 'hairstyle' : 'soon'}" style="position:relative;display:flex;flex-direction:column;align-items:center;gap:8px"><span class="circ l glass" style="font-size:19px">${ic(i)}</span><span class="fns">${l}</span>${b ? `<span class="c2s" style="position:absolute;right:4px;top:-4px;background:var(--lime);color:#000;border-radius:8px;padding:0 8px">${b}</span>` : ''}</button>`).join('')}</div>
    ${banner('5a2e1764e8', 'toolCard', 'Short Hair to Long Hair', 'Short Hair to Long Hair')}
    ${sec('🎀 More Hairstyles', pc('8fa2b1b0eb', 'Color Change') + pc('8fa2b1b0eb', 'Hair Length') + pc('8fa2b1b0eb', 'Smooth Hair'), 'hair')}
    ${sec('✨ More Beauty tools', pc('8495a865f8', 'Double Eyelids') + pc('db21aa5772', 'V-Line Face') + pc('aae04f701a', 'Brighten Skin'), 'beauty')}
    ${sec('💄 Makeup with Spark', pc('3f38aee88d', 'Soft Glow') + pc('d9d50e1ff3', 'Soft Glow') + pc('f978d182a2', 'Douyin Doll'), 'makeup')}
    </div></div>${largeTitle('Tools')}${tabBar('tools')}`
  };
};
ACT.toolCard = el => { setToolCtx('hair'); T.wolf.name = el.dataset.v === 'Short Hair to Long Hair' ? S.hairPreset : el.dataset.v; go('create', { id: 'wolf' }); };
ACT.toolGroup = el => go('hairDetail', { grp: el.dataset.v });
ACT.soon = () => toast('This tool has its own flow (not in this build)', { icon: '' });
ACT.grid = el => go('grid', { title: el.dataset.v });

