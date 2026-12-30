/* ---------- Onboarding, hộp quà, ATT (REQ-1, REQ-3, REQ-147, REQ-5) ----------
   Theo Figma "Spark - Onboarding", section 1129:9089 (Thái Thiện, 29/12/2026): hình, chữ, nút, Skip, Back, thứ tự công cụ (Thiện chốt 30/12/2026).
   Hình tạm ghi ở pm-docs/figma-sync-20261229-onboarding/figma-delta.md.
   | Màn        | Ai mở                       | Thấy trong 2 giây                      | Lùi xuống       |
   | Mở đầu     | Người vừa cài app           | Một ảnh thường thành nhiều ảnh đẹp     | Câu phụ         |
   | Giới tính  | Như trên                    | Ba lựa chọn, chạm là qua               | Câu phụ         |
   | AI Photo   | Như trên                    | Ảnh gốc và chân dung làm từ ảnh đó     | Câu phụ         |
   | Khung tuổi | Như trên                    | Bốn khung tuổi, chạm là qua            | Câu phụ, Skip   |
   | AI Video   | Như trên                    | Ảnh gốc và video đang chạy             | Câu phụ         |
   | AI Tools   | Như trên                    | Trước và sau của một công cụ           | Các công cụ khác|
   | Hộp quà    | Người mới, chưa có coin     | Hộp quà, Tap to open, rồi số coin nhận | Back            | */
const OBI = 'img/ob/';
const OB_TOOLS = [['Backgrounds', 3], ['Beard Grooming', 2], ['Camera Filters', 1], ['Hairstyles', 0], ['Light & Sky', 4], ['Try-On', 5]]; /* tên và thứ tự theo Figma 1191:2734; số là mã hình t<k>, ic<k> */
const OB_SKIP = ['age', 'video', 'tools']; /* Figma: ba màn này có Skip */
const OB_STEPS = ['welcome', 'gender', 'photo', 'age', 'video', 'tools'];
const obCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const obTop = el => { const c = stack[stack.length - 1]; return c && c.el === el; };
/* chạy fn mỗi ms khi màn đang mở; tự dừng khi màn bị gỡ */
function obEvery(el, ms, fn) { const t = setInterval(() => { if (!el.isConnected) clearInterval(t); else if (obTop(el)) fn(); }, ms); }
const obText = (t, s) => `<div class="ob-h">${t}</div>${s ? `<div class="ob-s">${s}</div>` : ''}`;
const obBtn = t => `<button class="btn ob-btn" data-act="obNext">${t}</button>`, obGo = obBtn('Continue');
const obYour = src => `<div class="ob-your"><img src="${src}" alt="Your photo"></div>`;
const obOpts = (key, list) => list.map(([v, l]) => `<button class="ob-opt${(S.ob || {})[key] === v ? ' on' : ''}" data-act="obPick" data-k="${key}" data-v="${v}">${l}<i>${ic('check')}</i></button>`).join('');
const OB_VIEW = {
  welcome: () => `<div class="ob-media ob-wel"><img class="wall" src="${OBI}w-wall.jpg" alt=""><img class="hero" src="${OBI}w-in.jpg" alt=""></div><div class="ob-foot">${obText('One photo<br>Endless you ✨', 'Stunning photos and videos, made from yours.')}${obBtn('Let’s Start')}</div>`,
  gender: () => `<div class="ob-media" style="height:480px"><img src="${OBI}gender.jpg" alt=""></div><div class="ob-q" style="top:504px"><div class="ob-h2">What’s your gender?</div><div class="ob-s2">This helps us tailor suggestions. It’s optional and completely anonymous.</div><div class="ob-opts" style="margin-top:20px">${obOpts('gender', [['female', 'Female'], ['male', 'Male'], ['none', 'Prefer not to say']])}</div></div>`,
  photo: () => `<div class="ob-media ob-pair"><img class="in" src="${OBI}p-in.jpg" alt="">${Array.from({ length: 11 }, (_, i) => `<img class="out" src="${OBI}p${i}.jpg" alt="">`).join('')}</div>${obYour(OBI + 'p-in.jpg')}<div class="ob-foot">${obText('Turn your photo into a stunning portrait', 'Add one photo and pick a style you love.')}${obGo}</div>`,
  age: () => `<div class="ob-q" style="top:118px"><div class="ob-h2">What’s your age range?</div><div class="ob-s2">Just a range, no birthday needed.</div><div class="ob-opts big" style="margin-top:32px">${obOpts('age', [['18', '18–24'], ['25', '25–34'], ['35', '35–44'], ['45', '45+']])}</div></div>`,
  video: () => `<div class="ob-media ob-pair"><img class="in" src="${OBI}v2-in.jpg" alt=""><video class="out" src="${OBI}v2.mp4" muted loop playsinline data-auto></video><img class="out pan" src="${OBI}v-neon.jpg" alt=""></div>${obYour(OBI + 'v2-in.jpg')}<div class="ob-foot">${obText('Turn your photo into a stunning portrait', 'Add one photo and pick a style you love.')}${obGo}</div>`,
  tools: () => `<div class="ob-media ob-ba" style="height:620px"><img class="bf" alt="Before"><img class="af" alt="After"><div class="ln"><i><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M3 12h18"/></svg></i></div></div><div class="ob-foot"><div class="ob-h">Try a new look</div><div class="ob-chips">${OB_TOOLS.map(([n, m], k) => `<button data-act="obTool" data-i="${k}"><i style="-webkit-mask-image:url(${OBI}ic${m}.png);mask-image:url(${OBI}ic${m}.png)"></i>${n}</button>`).join('')}</div>${obGo}</div>`
};
SCREENS.onboarding = ({ i = 0 } = {}) => ({
  html: `<div class="ob" data-step="${OB_STEPS[i]}">${OB_VIEW[OB_STEPS[i]]()}<div class="tb">${i ? `<button class="circ s glass" data-act="obBack" aria-label="Back">${ic('back')}</button>` : ''}<span class="sp"></span>${OB_SKIP.includes(OB_STEPS[i]) ? '<button class="ob-skip" data-act="obSkip">Skip</button>' : ''}</div>${i ? `<div class="ob-dots" aria-label="Step ${i + 1} of 6">${OB_STEPS.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>` : ''}</div>`,
  mount(el) {
    const calm = obCalm(), step = OB_STEPS[i];
    if (step === 'welcome') { const m = el.querySelector('.ob-wel'); calm ? m.classList.add('go', 'still') : setTimeout(() => m.classList.add('go'), 1100); }
    if (step === 'photo' || step === 'video') {
      const out = [...el.querySelectorAll('.out')], your = el.querySelector('.ob-your'); let n = 0;
      /* video có hai cặp: đổi cả ảnh gốc theo video đang chạy */
      const srcs = step === 'video' ? [OBI + 'v2-in.jpg', OBI + 'v-in.jpg'] : null;
      const show = k => { n = k % out.length; out.forEach((o, j) => o.classList.toggle('on', j === n)); if (srcs) your.querySelector('img').src = srcs[n]; };
      const start = () => { your.classList.add('on'); show(0); };
      if (calm) { el.querySelector('.ob').classList.add('still'); start(); const v = el.querySelector('video'); if (v) { delete v.dataset.auto; v.pause(); v.currentTime = .1; } }
      else { setTimeout(start, 900); setTimeout(() => obEvery(el, step === 'video' ? 5000 : 1800, () => show(n + 1)), 900); }
    }
    if (step === 'tools') {
      const ba = el.querySelector('.ob-ba'); let cur = 0, touched = false, drag = false, t0 = performance.now();
      const at = p => ba.style.setProperty('--x', p + '%');
      const show = k => { cur = k; ba.querySelector('.bf').src = `${OBI}t${OB_TOOLS[k][1]}i.jpg`; ba.querySelector('.af').src = `${OBI}t${OB_TOOLS[k][1]}o.jpg`; el.querySelectorAll('.ob-chips button').forEach((b, j) => { b.classList.toggle('on', j === k); b.setAttribute('aria-pressed', j === k); }); t0 = performance.now(); at(50); };
      ba._pick = k => { touched = true; show(k); }; show(0);
      if (!calm) { obEvery(el, 3600, () => { if (!touched && !drag) show((cur + 1) % 6); });
        const tick = now => { if (!el.isConnected) return; if (!drag && !ba._held) at(50 + 32 * Math.sin((now - t0) / 1800 * Math.PI)); requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
      const mv = e => { const r = ba.getBoundingClientRect(); at(Math.max(4, Math.min(96, (e.clientX - r.left) / r.width * 100))); };
      ba.querySelector('.ln').addEventListener('pointerdown', e => { drag = true; touched = true; ba._held = true; e.currentTarget.setPointerCapture(e.pointerId); e.stopPropagation(); });
      ba.querySelector('.ln').addEventListener('pointermove', e => drag && mv(e));
      ['pointerup', 'pointercancel'].forEach(t => ba.querySelector('.ln').addEventListener(t, () => { drag = false; }));
    }
    /* vuốt ngang ở màn giới thiệu */
    if (step !== 'gender' && step !== 'age') { let x0 = null; const o = el.querySelector('.ob');
      o.addEventListener('pointerdown', e => { x0 = e.clientX; });
      o.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (dx < -60) ACT.obNext(); else if (dx > 60 && i) ACT.obBack(); }); }
  }
});
/* mở thẳng một màn từ menu thì chưa có màn trước trong ngăn xếp */
ACT.obBack = () => { const c = stack[stack.length - 1]; if (busy || c.name !== 'onboarding') return; const i = c.args.i || 0; if (stack.length > 1) back(); else if (i) replace('onboarding', { i: i - 1 }); };
ACT.obNext = () => { const c = stack[stack.length - 1]; if (busy || c.name !== 'onboarding') return; const i = c.args.i || 0; if (i < 5) go('onboarding', { i: i + 1 }, 'fade'); else finishOnboarding(); };
/* Skip ở màn tuổi chỉ bỏ qua câu hỏi; ở AI Video và AI Tools thì sang hộp quà */
ACT.obSkip = () => { const c = stack[stack.length - 1]; if (busy || c.name !== 'onboarding') return; if (OB_STEPS[c.args.i || 0] === 'age') ACT.obNext(); else finishOnboarding(); };
ACT.obTool = b => b.closest('.scr').querySelector('.ob-ba')._pick(+b.dataset.i);
/* chạm một lựa chọn: tô vàng, 0,55 giây sau sang màn kế */
ACT.obPick = b => { const scr = b.closest('.scr'); if (scr._picked) return; scr._picked = true; S.ob = Object.assign(S.ob || {}, { [b.dataset.k]: b.dataset.v });
  scr.querySelectorAll('.ob-opt').forEach(o => o.classList.toggle('on', o === b)); setTimeout(() => { scr._picked = false; if (obTop(scr)) ACT.obNext(); }, 550); };
function finishOnboarding() { const c = stack[stack.length - 1]; S.giftFrom = c.name === 'onboarding' ? c.args.i || 0 : null; S.coins = 0; S.afterGift = attBox; S.tab = 'video'; reset('tab_video'); giftReceived(); } /* coin chỉ cộng khi bấm Claim (REQ-147) */

/* Hộp quà toàn màn, Figma 1167:17256. Back về màn onboarding vừa rời, coin chưa cộng (REQ-147). */
function giftReceived() {
  const p = $phone(), calm = obCalm(), from = S.giftFrom; S.giftFrom = null; const d = document.createElement('div'); d.className = 'alertdim obg' + (calm ? ' calm' : '');
  const bits = Array.from({ length: 20 }, (_, i) => `<i style="left:${(i * 37 + 11) % 96}%;top:${(i * 53 + 7) % 66 + 4}%;background:${['#efcbea', '#cecbf4', '#cdefda', '#f6f3cb', '#f0fe65'][i % 5]};animation-delay:${(i % 7) * .35}s"></i>`).join('');
  d.innerHTML = `<img class="bg" src="${OBI}gift-bg.webp" alt=""><div class="bits" aria-hidden="true">${bits}</div>
    <button class="box" data-x="open" aria-label="Open your gift"><img class="c" src="${OBI}gift-closed.webp" alt=""><img class="o" src="${OBI}gift-open.webp" alt=""></button>
    <img class="coin" src="img/bigcoin.png" alt=""><div class="hint">Tap to open</div><div class="amt">+${NEW_GIFT} coins</div>
    <button class="btn claim" data-x="claim">Claim ${NEW_GIFT} coins</button><button class="circ s glass bk" data-x="back" aria-label="Back">${ic('back')}</button>${statusBar()}`;
  const claimB = d.querySelector('[data-x=claim]'), box = d.querySelector('[data-x=open]'); claimB.disabled = true;
  const open = () => { if (d.classList.contains('open')) return; d.classList.add('open'); box.disabled = true; if (!calm) burst(); setTimeout(() => { claimB.disabled = false; }, calm ? 0 : 900); };
  box.onclick = open; if (calm) open(); /* giảm chuyển động: vào thẳng bản đã mở */
  d.querySelector('[data-x=back]').onclick = () => { d.remove(); S.afterGift = null; if (from != null) reset('onboarding', { i: from }); }; /* mở riêng từ menu thì chỉ đóng */
  claimB.onclick = () => { d.remove(); S.coins += NEW_GIFT; S.histEmpty = false; rerender({ instant: true }); toast(`${NEW_GIFT} coins added`); if (S.afterGift) { const nx = S.afterGift; S.afterGift = null; setTimeout(nx, 900); } };
  p.appendChild(d);
}
function attBox() { /* hộp hệ thống iOS (REQ-5); chữ theo Figma 1203:14917 */
  alertBox({ title: 'Allow “Spark” to track your activity across other companies’ apps and websites?', msg: 'This helps us show you more relevant ads.', acts: [{ t: 'Ask App Not to Track' }, { t: 'Allow' }] });
}
