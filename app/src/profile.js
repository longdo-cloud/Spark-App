/* Profile → Credits & Account — Figma 1222:114910 */
const BIGCOIN = 'img/bigcoin.png';
/* Coin with Figma motion: 'spin' = Refill credits (Coin Spin 3s loop: rotateY 360°, rotateX 0→28°→0, glare sweeps); 'glare' = Gift · Claim offer Option 1 (glare 2.4s loop) */
const coinFx = (w, mode, style = '') => `<div class="coinfx ${mode}" style="width:${w}px;height:${w}px;${style}"><div class="cf-tilt"><div class="cf-in">${Array.from({ length: 13 }, (_, k) => `<img class="cf-edge" src="${BIGCOIN}" alt="" style="transform:translateZ(${-(k + 1) * w / 282}px)">`).join('')}<img class="cf-back" src="${BIGCOIN}" alt="" style="transform:translateZ(${-14 * w / 282}px) rotateY(180deg)"><img class="cf-face" src="${BIGCOIN}" alt=""><i class="cf-glare"><b></b></i></div></div></div>`;
/* PM 10/12/2026 (REQ-135, REQ-134): Pro card = plan name, plan coins used this period, reset date, Get more coins, one pack hint. The only limit is the number of coins. */
const fmt = n => n.toLocaleString('en-US');
const chevR = `<span class="r">${ic('chev')}</span>`;
const valR = v => `<span class="r">${v} ${ic('chev')}</span>`;

function creditsCard() {
  const bg = `background:radial-gradient(70% 60% at 90% 0%,rgba(190,180,230,.45),transparent 70%),radial-gradient(80% 70% at 10% 100%,rgba(120,80,200,.45),transparent 70%),linear-gradient(160deg,#2b2638,#1c1828 60%,#2a1f45)`;
  const stars = [[300, 30], [250, 70], [60, 110], [330, 120], [190, 20]].map(([x, y]) => `<i style="position:absolute;left:${x}px;top:${y}px;width:2px;height:2px;border-radius:1px;background:rgba(255,255,255,.7)"></i>`).join('');
  if (S.pro) {
    const used = Math.min(S.planUsed, S.planTotal); const pct = Math.round(used / S.planTotal * 100); /* PM 15/12: plan coins are spent first (REQ-149), so used never passes the period total */
    // Figma 1222:117552 · Sheet · Credits (Pro): #1c1c1f 92% + violet radial, pearl glows, star art exported from Figma (img/credit_star.webp)
    const sp = [[301, 30], [251, 70], [61, 110], [331, 120], [191, 20], [105, 167], [61, 202], [9, 158]].map(([x, y]) => `<i style="position:absolute;left:${x}px;top:${y}px;width:2px;height:2px;border-radius:1px;background:rgba(255,255,255,.5)"></i>`).join('');
    return `<div style="position:relative;margin:20px 3px 0;border-radius:28px;padding:25px 21px 25px;background:radial-gradient(85% 75% at 12% 92%,rgba(140,77,242,.35),rgba(140,77,242,0) 100%),rgba(28,28,31,.92);-webkit-backdrop-filter:blur(40px);backdrop-filter:blur(40px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)">
      <div style="position:absolute;inset:0;border-radius:28px;overflow:hidden;pointer-events:none">
        <i style="position:absolute;left:-69px;top:-90px;width:240px;height:120px;border-radius:50%;background:rgba(239,203,234,.45);filter:blur(72px)"></i>
        <i style="position:absolute;left:61px;top:-100px;width:200px;height:110px;border-radius:50%;background:rgba(205,239,218,.28);filter:blur(72px)"></i>
        ${sp}<img src="img/credit_star.webp" alt="" class="credstar" style="position:absolute;left:201px;top:-21px;width:185px;height:185px;opacity:.85;mix-blend-mode:lighten;-webkit-mask:linear-gradient(#000 38%,rgba(0,0,0,.35) 62%,transparent 88%);mask:linear-gradient(#000 38%,rgba(0,0,0,.35) 62%,transparent 88%)"></div>
      <div style="position:relative;font-size:20px;line-height:25px;font-weight:600">Coins</div><div style="position:relative;font-size:13px;line-height:18px;color:rgba(255,255,255,.6);margin-top:4px;white-space:nowrap">You’re on the <b style="color:#fff;font-weight:600">${S.plan}</b> plan.<br>Plan coins reset each ${PLANS[S.plan].per}.</div>
      ${(() => { const left = Math.max(0, S.planTotal - Math.min(S.planUsed, S.planTotal)), extra = Math.max(0, S.coins - left), xTot = Math.max(S.extraTotal || 0, extra), xUsed = xTot - extra, per = PLANS[S.plan].per === 'week' ? 'Weekly' : 'Monthly';
        /* PM 15/12/2026 (REQ-135 draft): Figma layout kept. Block 1 = plan coins (left of the period, used, reset date). Block 2 = extra coins (packs, gift, refunds; never expire): left of all extra coins received, used. Block 2 shows only when the user has received extra coins. */
        const stat = (l, v, r, rv) => `<div style="display:flex;justify-content:space-between;margin-top:10px;font-size:13px;line-height:18px;color:rgba(255,255,255,.6)"><span>${l}</span><span>${r}</span></div><div style="display:flex;justify-content:space-between;font-size:15px;line-height:20px;font-weight:600"><span>${v}</span><span>${rv}</span></div>`;
        const barH = (f, c, h) => `<div style="height:${h}px;border-radius:${h / 2}px;background:rgba(120,120,128,.32);margin-top:10px;overflow:hidden"><i style="display:block;height:100%;width:${Math.round(Math.min(1, f) * 100)}%;border-radius:${h / 2}px;background:${c}"></i></div>`;
        return `<div style="display:flex;justify-content:space-between;margin-top:12px;font-size:13px;line-height:18px"><span>${per} coins left</span><b style="font-weight:600">Total ${fmt(S.coins)}</b></div>
      <div style="display:flex;align-items:center;gap:8px;margin-top:12px;height:41px"><img src="img/coin.png" style="width:40px;height:40px" alt=""><span style="font-size:34px;font-weight:700;letter-spacing:-.4px">${fmt(left)}</span><span style="margin-left:auto;font-size:17px;color:rgba(255,255,255,.6)">of ${fmt(S.planTotal)}</span></div>
      ${barH(left / Math.max(1, S.planTotal), 'linear-gradient(90deg,#efcbea,#cecbf4,#cdefda,#f6f3cb)', 8)}
      ${stat('Used', fmt(S.planTotal - left), left ? 'Resets' : 'Refills', S.planReset)}
      ${xTot ? `<div style="height:1px;background:rgba(255,255,255,.12);margin-top:16px"></div>
      <div style="display:flex;justify-content:space-between;margin-top:14px;font-size:13px;line-height:18px"><span>Extra coins left</span><b style="font-weight:600;color:#cdefda">Never expire</b></div>
      <div style="display:flex;align-items:baseline;gap:6px;margin-top:6px"><span style="font-size:24px;font-weight:700">${fmt(extra)}</span><span style="margin-left:auto;font-size:15px;color:rgba(255,255,255,.6)">of ${fmt(xTot)}</span></div>
      ${barH(extra / xTot, '#cdefda', 6)}
      ${stat('Used', fmt(xUsed), '', '')}` : ''}`; })()}
      <button class="btn glass pastel" style="height:46px;margin-top:24px;font-weight:600" data-act="coins">${ic('plus')} Get more coins</button>
      <div style="text-align:center;font-size:13px;line-height:18px;color:rgba(255,255,255,.6);margin-top:12px">${fmt(PACKS[1][0] + PACKS[1][1])} coins for $${PACKS[1][2]}</div><button style="display:block;margin:4px auto 0;text-decoration:underline;font-size:13px;font-weight:600" data-act="coins">See all options</button></div>`;
  }
  const c = S.coins; const low = c > 0 && c < LOW_COINS; const wk = PLANS.Weekly.coins;
  /* REQ-134: the sentence follows the balance (some / running low under 100 / out); the coin count and period come from the plan the Paywall pre-selects (Weekly, 1,000) */
  const sub = c === 0 ? `You're out of coins. Go Pro for ${fmt(wk)} coins every week.` : low ? `Running low. Go Pro for ${fmt(wk)} coins every week.` : `Go Pro for ${fmt(wk)} coins every week.`;
  /* PM 20/12: bỏ hàm quy đổi "about N videos or N photos" (không hiện ở UI, không có REQ) */
  return `<div style="position:relative;margin:24px 1px 0;border-radius:28px;padding:21px 21px 21px;${bg};box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)">
    <div style="position:absolute;inset:0;border-radius:28px;overflow:hidden;pointer-events:none">${stars}</div>
    <img src="${BIGCOIN}" alt="" style="position:absolute;left:217px;top:-24px;width:137px;height:137px">
    <div style="position:relative;font-size:20px;line-height:25px;font-weight:600">Coins</div><div style="position:relative;font-size:13px;line-height:18px;color:rgba(255,255,255,.6);margin-top:4px;width:194px">${sub}</div>
    <div style="margin-top:12px;display:flex;align-items:baseline;gap:4px;height:41px"><span style="font-size:34px;line-height:41px;font-weight:700">${fmt(c)}</span><span style="font-size:15px;color:rgba(255,255,255,.7)">coins</span></div>
    <!-- PM 15/12/2026: conversion line ("Enough for about…") removed from the Coins card -->
    <button class="btn glass pastel" style="height:46px;margin-top:36px;font-weight:600" data-act="paywall">${ic('sparkles')} Go Pro</button></div>`;
}
SCREENS.profile = () => {
  const head = S.signedIn
    ? `<button data-act="editProfile" style="display:flex;flex-direction:column;align-items:center;width:100%;height:172px"><img src="${IMG(S.avatar || AVATAR)}" style="width:88px;height:88px;border-radius:50%;object-fit:cover;background:#f5c518" alt="">
       <div style="display:flex;align-items:center;gap:8px;margin-top:12px;height:28px"><span style="font-size:22px;font-weight:700">${S.profile.name}</span><span class="pill" style="height:26px;padding:0 10px;font-size:15px;font-weight:600;${S.pro ? 'background:linear-gradient(90deg,#efcbea,#cdefda);color:#000' : 'background:rgba(255,255,255,.12);color:#fff;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.3)'}">${S.pro ? 'Pro' : 'Free'}</span></div>
       <span style="display:flex;align-items:center;gap:4px;margin-top:8px;font-size:15px;color:rgba(255,255,255,.6)">@${S.profile.user} <span style="font-size:13px">${ic('pencil')}</span></span></button>`
    : `<button data-act="signIn" style="display:flex;flex-direction:column;align-items:center;width:100%;height:172px"><span style="width:88px;height:88px;border-radius:50%;background:#3a3a3c;display:flex;align-items:flex-end;justify-content:center;overflow:hidden"><svg width="88" height="88" viewBox="0 0 88 88"><circle cx="44" cy="35" r="16" fill="#8e8e93"/><path d="M12 88c2-20 16-30 32-30s30 10 32 30z" fill="#8e8e93"/></svg></span>
       <span style="font-size:20px;font-weight:700;margin-top:20px">Tap to sign in</span><span style="font-size:15px;color:rgba(255,255,255,.6);margin-top:4px">to save your creations and templates</span></button>`;
  const sec = (t, rows) => `<div style="display:flex;flex-direction:column;gap:12px"><div style="font-size:17px;line-height:22px;font-weight:600">${t}</div><div class="grp noic" style="border-radius:20px">${rows}</div></div>`;
  return {
    html: `<div class="scroll"><div style="padding:122px 16px 100px">${head}${payReminder()}${renewBlock()}${creditsCard()}
      <div style="display:flex;flex-direction:column;gap:24px;margin-top:${S.pro ? 20 : 24}px">
      ${sec('Preferences', `<button class="row" data-act="lang">App language${valR(S.lang)}</button><button class="row" data-act="notif">Notification${chevR}</button><button class="row" data-act="coinHistory">Coin history${chevR}</button><button class="row" data-act="shareApp">Share the app${chevR}</button><button class="row" data-act="deleteData">Delete my data${chevR}</button>${S.signedIn ? `<button class="row" data-act="deleteAccount" style="color:var(--red)">Delete account${chevR}</button>` : ''}`)}
      ${sec('Plan & privacy', `${S.pro ? `<button class="row" data-act="managePlan">Manage plan${valR(S.plan)}</button>` : ''}<button class="row" data-act="restore">Restore purchases${chevR}</button><button class="row" data-act="consent">AI photo sharing${valR(S.guideAgreed ? 'Agreed' : 'Not agreed')}</button>`)}
      ${sec('Feedback & about', `<button class="row" data-act="rateUs">Rate Us${chevR}</button><button class="row" data-act="infoPage" data-v="help">Help Center${chevR}</button><button class="row" data-act="infoPage" data-v="trust">Trust Center${chevR}</button><button class="row" data-act="infoPage" data-v="terms">Terms and Policies${chevR}</button><button class="row" data-act="clearCache">Clear cache<span class="r cache">2 MB</span></button><div class="row">Version<span class="r">1.0.0</span></div><button class="row" data-act="contact">Contact us${chevR}</button><button class="row" data-act="copySupportId">Support code<span class="r">${S.signedIn ? SPARK_ID : USER_ID} ${ic('doc')}</span></button>`)}
    </div></div></div><div class="abs" style="left:0;top:0;width:100%;height:120px;background:linear-gradient(#000 60%,transparent);pointer-events:none;z-index:29"></div>
    <div class="tb">${backBtn()}<span class="sp"></span>${S.signedIn && S.pro ? `<button class="circ s glass" data-act="editProfile" aria-label="Settings">${ic('gearo')}</button>` : ''}</div>`
  };
};
ACT.lang = () => sheet({ title: 'App language', html: `<div class="grp noic">${['English', 'Tiếng Việt', '日本語', 'Español', 'Português'].map((l, i) => `<button class="row" data-act="closeSheet">${l}${i ? '' : `<span class="r" style="color:var(--lime)">${ic('check')}</span>`}</button>`).join('')}</div>` });
/* PM 20/12 (Figma B3-12, Thiện chốt 20/12, REQ-60, REQ-64): dòng Rate Us thủ công trong Feedback & about, mở hộp đánh giá của hệ thống; không thêm FAQs (dùng Help Center) */
ACT.rateUs = () => alertBox({ title: 'Enjoying Spark?', msg: 'Tap a star to rate it on the App Store.', h: true, acts: [{ t: 'Not now' }, { t: 'Rate Spark', cls: 'def', fn: () => toast('Thanks for rating Spark') }] });
ACT.notif = () => sheet({ title: 'Notification', html: `<div class="grp noic"><div class="row">When a creation is ready<span class="r"><button class="tog on" onclick="this.classList.toggle('on')"></button></span></div><div class="row">New templates<span class="r"><button class="tog" onclick="this.classList.toggle('on')"></button></span></div><div class="row">Offers & gifts<span class="r"><button class="tog" onclick="this.classList.toggle('on')"></button></span></div></div>` });
ACT.shareApp = () => ACT.more();
ACT.clearCache = el => { el.querySelector('.cache').textContent = '0 KB'; toast('Cache cleared'); };
ACT.deleteData = () => alertBox({ title: 'Delete my data?', msg: 'This removes your creations, uploads and saved templates from Spark. It can’t be undone. Your coins stay and your plan keeps running.' /* PM 22/12 (REQ-62) */, acts: [{ t: 'Delete', cls: 'des', fn: () => toast('Your data will be deleted within 24 hours', { icon: '' }) }, { t: 'Cancel' }] });

/* PM 20/12 (Figma 1698:33292 · 33347 · 33404 · 33454, Thiện chốt 20/12, REQ-136): sheet "Sign in" thay bằng màn toàn trang "Sign up or Log in": Email + Continue, Apple, Google (KHÔNG Facebook); Continue mở "Verify your email" nhập mã 6 số (mã mẫu đúng 123456), Resend code, lỗi "The code is incorrect". Giữ câu "Coins on this device will move to your account." */
const SIGNIN_CODE = '123456';
SCREENS.signin = () => ({
  html: `<div class="scroll"><div style="padding:124px 16px 48px">
  <div style="font-size:34px;line-height:41px;font-weight:700">Sign up or Log in</div>
  <label style="display:block;margin-top:28px"><span class="fns" style="display:block;font-weight:600;color:rgba(255,255,255,.7);margin-bottom:8px">Email</span><span class="tf" id="siBox"><input id="siEmail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" placeholder="Eg. my@gmail.com"></span></label>
  <button class="btn glass" id="siGo" data-act="signinContinue" style="margin-top:20px" disabled>Continue</button>
  <div style="display:flex;align-items:center;gap:12px;margin:24px 0;color:rgba(255,255,255,.6);font-size:13px"><i style="flex:1;height:1px;background:rgba(255,255,255,.2)"></i>or<i style="flex:1;height:1px;background:rgba(255,255,255,.2)"></i></div>
  <div style="display:flex;flex-direction:column;gap:12px">
  <button class="btn glass" data-act="doSignIn">${ic('apple')} Continue with Apple</button>
  <button class="btn glass" data-act="doSignIn">${ic('google')} Continue with Google</button></div>
  <div class="fns ctr n5" style="padding:24px 8px 0">By continuing you agree to Spark’s Terms and Privacy Policy. Coins on this device will move to your account.</div>
  </div></div><div class="tb">${backBtn()}</div>`,
  mount(el) {
    const i = el.querySelector('#siEmail'), g = el.querySelector('#siGo');
    const ok = () => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim());
    i.addEventListener('input', () => { g.disabled = !ok(); g.classList.toggle('prom', ok()); });
    i.addEventListener('keydown', e => { if (e.key === 'Enter' && ok()) ACT.signinContinue(g); });
  }
});
ACT.signIn = () => { const c = stack[stack.length - 1]; if (c && (c.name === 'signin' || c.name === 'verify')) return; go('signin'); };
ACT.signinContinue = el => { const i = document.querySelector('[data-screen=signin] #siEmail'); const v = i && i.value.trim(); if (!v || el.disabled) return; go('verify', { email: v }); };
SCREENS.verify = ({ email }) => ({
  html: `<div class="scroll"><div style="padding:124px 16px 48px">
  <div style="font-size:34px;line-height:41px;font-weight:700">Verify your email</div>
  <div class="sh n5" style="margin-top:12px">Enter the 6-digit code we sent to <b style="color:#fff;font-weight:600">${esc(email)}</b>.</div>
  <label style="display:block;position:relative;margin-top:28px"><div id="vbox" style="display:flex;gap:8px">${[0, 1, 2, 3, 4, 5].map(k => `<span class="vc" style="flex:1;height:56px;border-radius:14px;background:var(--a100);display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:600"></span>`).join('')}</div>
  <input id="vcode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" aria-label="6-digit code" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;color:transparent;caret-color:transparent"></label>
  <div id="verr" class="fns red" style="margin-top:12px;min-height:18px" role="alert"></div>
  <div class="fns n5" style="margin-top:20px;display:flex;gap:6px;align-items:center">Didn’t get it? <button data-act="resendCode" style="text-decoration:underline;font-weight:600;color:#fff">Resend code</button></div>
  <div class="fns" style="margin-top:16px;color:#ff9f0a">Prototype: the sample code is ${SIGNIN_CODE}.</div>
  </div></div><div class="tb">${backBtn()}</div>`,
  mount(el) {
    const i = el.querySelector('#vcode'), cells = [...el.querySelectorAll('.vc')], err = el.querySelector('#verr');
    const paint = (bad) => { cells.forEach((c, k) => { c.textContent = i.value[k] || ''; c.style.boxShadow = bad ? 'inset 0 0 0 1.5px var(--red)' : (k === Math.min(i.value.length, 5) ? 'inset 0 0 0 1.5px var(--lime)' : ''); }); err.textContent = bad ? 'The code is incorrect' : ''; };
    i.addEventListener('input', () => { i.value = i.value.replace(/\D/g, '').slice(0, 6); paint(false);
      if (i.value.length === 6) { if (i.value === SIGNIN_CODE) ACT.doSignIn(); else paint(true); } });
    paint(false); setTimeout(() => i.focus(), 450);
  }
});
ACT.resendCode = () => { const i = document.querySelector('[data-screen=verify] #vcode'); if (i) { i.value = ''; i.dispatchEvent(new Event('input')); i.focus(); } toast('New code sent'); };
ACT.doSignIn = () => { closeSheet(); S.signedIn = true; const n = stack.filter(x => x.name === 'signin' || x.name === 'verify').length; if (n) back(n); setTimeout(() => { rerender(); toast(`Signed in as ${S.profile.name}`); }, n ? 480 : 300); };

/* Coin history (03 / 03a) */
/* PM 10/12 (REQ-57): sample lines; renew lines only for people with a plan; a guest sees the lines of this device (gift, spend, packs) */
const HIST = [['TODAY', [['Neon Corridor', 'Video', '11:42 AM', -100, '3188779628'], ['Coin pack · 750 coins', 'Purchase', '8:05 PM', 750, 'cart'], ['Bonus · Coin pack', 'Bonus', '8:05 PM', 50, 'gift'], ['Plan coins expired · Weekly', 'Expired', '12:00 AM', -310, 'clock', 'pro'], ['Renew · Weekly plan', 'Renew', '8:05 PM', 1000, 'retry', 'pro'], ['Lavender Birthday', 'Image', '10:15 AM', -30, '0e4cddc53b'], ['Color Change', 'Photo', '9:03 AM', -30, '8495a865f8']]],
['NOV 24, 2026', [['Neon Corridor', 'Video', '11:42 AM', -100, '3188779628'], ['Refund · Failed render', 'Photo', '8:05 PM', 30, 'refund']]],
['NOV 16, 2026', [['Support credit', 'Adjustment', '2:10 PM', 30, 'sparkles'], ['Welcome gift', 'Gift', '9:41 AM', 60, 'gift']]]]; /* PM 10/12 (REQ-57): Expired (plan only), Bonus, Gift, Adjustment lines */
SCREENS.coinHistory = ({ filter = 'All' } = {}) => {
  const empty = S.histEmpty && !S.pro && !S.spent; /* PM 10/12 (REQ-57): a guest sees the history of this device; only a device with no activity yet is empty */
  const row = ([n, k, t, d, im]) => { const isImg = /^[0-9a-f]{10}$/.test(im);
    return `<div style="height:84px;display:flex;align-items:center;gap:12px;padding:0 16px 0 12px;position:relative">${isImg ? `<span style="width:44px;height:60px;border-radius:8px;overflow:hidden;flex:none"><img src="${IMG(im)}" style="width:100%;height:100%;object-fit:cover" alt=""></span>` : `<span style="width:44px;height:44px;border-radius:10px;background:rgba(255,255,255,.09);flex:none;display:flex;align-items:center;justify-content:center;color:var(--lime);font-size:19px">${ic(im)}</span>`}
    <span style="flex:1;min-width:0"><span style="display:block;font-size:17px;line-height:22px;font-weight:600">${n}</span><span style="font-size:13px;line-height:18px;color:rgba(255,255,255,.6)">${k} | ${t}</span></span><span style="display:flex;align-items:center;gap:4px;font-size:17px;font-weight:600;color:${d > 0 ? 'var(--green)' : '#fff'}">${d > 0 ? '+' + d : '−' + Math.abs(d)}<img src="img/coin.png" style="width:24px;height:24px" alt=""></span></div>`; };
  const list = HIST.map(([h, items]) => { const f = items.filter(i => (!i[5] || S.pro) && (filter === 'All' || (filter === 'Spent' ? i[3] < 0 : i[3] > 0))); return f.length ? `<div style="margin-top:20px;font-size:13px;line-height:18px;font-weight:600;color:rgba(255,255,255,.6)">${h}</div><div style="margin-top:12px;border-radius:20px;background:rgba(255,255,255,.09);overflow:hidden">${f.map(row).join('<div style="height:1px;margin:0 16px 0 12px;background:rgba(255,255,255,.08)"></div>')}</div>` : ''; }).join('');
  const body = empty ? `<div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;padding:96px 24px 0"><img src="img/ee471ee025.jpg" style="width:120px;height:120px;mix-blend-mode:screen" alt=""><div class="t3" style="margin-top:8px">No activity yet</div><div class="sh n5">Coins you use or add will show up here. Start creating and they’ll appear in this list.</div><button class="btn glass prom m" style="width:auto;padding:0 24px;margin-top:16px" data-act="startCreating">Start creating</button></div>`
    : `${S.pro ? `<div style="border-radius:28px;padding:20px;background:radial-gradient(90% 80% at 85% 10%,rgba(120,90,200,.55),transparent 60%),linear-gradient(160deg,#2a2440,#191626 70%)">
        <div class="fns" style="display:flex;justify-content:space-between"><span style="color:rgba(255,255,255,.7)">${S.plan} plan coins used</span><b>${Math.round(S.planUsed / S.planTotal * 100)}% used</b></div>
        <div style="display:flex;align-items:center;gap:8px;margin-top:8px"><img src="img/coin.png" style="width:32px;height:32px" alt=""><span style="font-size:34px;font-weight:800">${fmt(S.planUsed)}</span><span class="sh n5" style="margin-left:auto">of ${fmt(S.planTotal)}</span></div>
        <div style="height:6px;border-radius:3px;background:rgba(255,255,255,.12);margin-top:10px"><i style="display:block;height:100%;width:${Math.round(S.planUsed / S.planTotal * 100)}%;border-radius:3px;background:linear-gradient(90deg,#efcbea,#cecbf4,#cdefda,#f6f3cb)"></i></div>
        <div class="fns" style="display:flex;justify-content:space-between;margin-top:12px;color:rgba(255,255,255,.7)"><span>Resets</span></div><div class="shs" style="display:flex;justify-content:space-between"><span>${S.planReset}</span></div>
        <button class="btn glass pastel" style="height:50px;margin-top:16px" data-act="coins">${ic('plus')} Get more coins</button></div>` : ''}
      <div class="seg" style="margin-top:20px;height:40px;padding:2px;gap:4px">${['All', 'Spent', 'Added'].map(f => `<button style="flex:1;height:36px;${f === filter ? 'background:#fff;color:#000;font-size:15px' : 'font-size:13.3px;color:#fff;font-weight:500'}" class="${f === filter ? 'on' : ''}" data-act="histF" data-v="${f}">${f}</button>`).join('')}</div>${list}`;
  return { html: `<div class="scroll"><div style="padding:124px 16px 48px">${body}</div></div><div class="abs" style="left:0;top:0;width:100%;height:120px;background:linear-gradient(#000 60%,transparent);pointer-events:none;z-index:29"></div><div class="tb">${backBtn()}<div class="ttl">Coin history</div></div>` };
};
ACT.coinHistory = () => go('coinHistory', {});
ACT.histF = el => { stack[stack.length - 1].args.filter = el.dataset.v; rerender(); };
ACT.startCreating = () => reset('tab_video');

/* Edit profile (04 …) */
SCREENS.editProfile = () => {
  const p = S.profile;
  return {
    html: `<div class="scroll"><div style="padding:124px 16px 48px;display:flex;flex-direction:column;gap:24px">
    <div style="display:flex;flex-direction:column;align-items:center;gap:6px"><button data-act="setPic" style="position:relative;width:104px;height:104px;border-radius:50%;box-shadow:0 0 0 3px rgba(255,255,255,.85)"><img src="${IMG(S.avatar || AVATAR)}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;background:#f5c518" alt=""><span class="circ xs" style="position:absolute;right:-6px;bottom:2px;background:#2c2c2e;box-shadow:0 0 0 3px #000">${ic('camera')}</span></button>
      <div style="display:flex;align-items:center;gap:8px;margin-top:10px"><span class="t2">${p.name}</span><span class="pill neu" style="color:#fff">${S.pro ? 'Pro' : 'Free'}</span></div><span class="sh n5">@${p.user}</span></div>
    <div class="grp noic">
      <button class="row" data-act="editField" data-k="name">Display name${valR(p.name)}</button>
      <button class="row" data-act="editField" data-k="user">Username${valR('@' + p.user)}</button>
      <button class="row" data-act="copyId">Spark ID<span class="r">7634100170 ${ic('doc')}</span></button>
      <button class="row" data-act="editField" data-k="bio">Bio${valR(p.bio || 'Add a bio')}</button>
      <button class="row" data-act="gender">Gender${valR(p.gender || "Don't display")}</button>
      <button class="row" data-act="birthday">Birthday${valR(p.bday || 'Add')}</button></div>
    <div style="display:flex;flex-direction:column;gap:12px"><button class="btn glass" data-act="switchAcc">Switch account</button><button class="btn glass" style="color:var(--red)" data-act="signOut">Sign out</button></div>
    </div></div><div class="tb">${backBtn()}<div class="ttl">Edit profile</div></div>`
  };
};
S.profile.gender = "Don't display"; S.profile.bday = '';
ACT.editProfile = () => { if (!S.signedIn) return ACT.signIn(); go('editProfile', {}); };
ACT.copyId = () => toast('Spark ID copied');
ACT.editField = el => {
  const k = el.dataset.k, p = S.profile; const lab = { name: 'Display name', user: 'Username', bio: 'Bio' }[k];
  const s = sheet({
    title: lab, right: `<button class="circ s glass prom" data-act="saveField" data-k="${k}">${ic('check')}</button>`, left: `<button class="circ s glass" data-act="closeSheet">${ic('close')}</button>`, html: `<div style="padding-bottom:8px">
    <div class="tf" style="display:flex;align-items:center;gap:4px">${k === 'user' ? '<span class="n5">@</span>' : ''}<input id="fld" value="${esc(p[k] || '')}" placeholder="${k === 'bio' ? 'Say something about you' : ''}" maxlength="${k === 'bio' ? 80 : 24}" style="flex:1;background:none;border:0;outline:0;color:#fff;font:inherit"></div>
    <div class="fns n5 fhint" style="padding:8px 4px 0">${k === 'user' ? 'Letters, numbers, dots and underscores. You can change it once every 30 days.' : k === 'name' ? 'This is how you appear in Spark.' : 'Up to 80 characters.'}</div></div>`
  });
  const i = s.querySelector('#fld'); setTimeout(() => i.focus(), 350);
  if (k === 'user') i.oninput = () => { const taken = ['spark', 'admin', 'susu'].includes(i.value.toLowerCase()); const bad = !/^[a-z0-9._]{3,24}$/i.test(i.value); s.querySelector('.tf').classList.toggle('err', taken || bad); s.querySelector('.fhint').innerHTML = taken ? `<span class="red">@${esc(i.value)} is taken. Try another.</span>` : bad ? '<span class="red">3–24 letters, numbers, dots or underscores.</span>' : `<span class="green">${ic('checkc')} @${esc(i.value)} is available</span>`; };
};
ACT.saveField = el => { const v = document.getElementById('fld').value.trim(); const k = el.dataset.k; if (el.closest('.sheet').querySelector('.tf.err') || (!v && k !== 'bio')) return; S.profile[k] = v; closeSheet(); setTimeout(() => { rerender(); toast('Profile updated'); }, 300); };
ACT.gender = () => sheet({ title: 'Gender', html: `<div class="grp noic">${['Female', 'Male', 'Non-binary', "Don't display"].map(g => `<button class="row" data-act="setGender" data-v="${g}">${g}${S.profile.gender === g ? `<span class="r" style="color:var(--lime)">${ic('check')}</span>` : ''}</button>`).join('')}</div>` });
ACT.setGender = el => { S.profile.gender = el.dataset.v; closeSheet(); setTimeout(rerender, 300); };
/* PM draft 10/12 (REQ-140): the Birthday sheet checks the full date; under 18 or an impossible date shows the reason and does not save */
const BDAY_M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function bdayCheck(s) {
  const pick = k => { const w = s.querySelector(`.wheel[data-k=${k}]`); return w.children[Math.min(w.children.length - 1, Math.max(0, Math.round(w.scrollTop / 40)))].dataset.v; };
  const m = BDAY_M.indexOf(pick('m')), d = +pick('d'), y = +pick('y'); const dt = new Date(y, m, d); const now = new Date();
  let msg = '';
  if (dt.getMonth() !== m) msg = 'That date doesn’t exist. Check the day.';
  else if (dt > now) msg = 'That date is in the future. Check the year.';
  else { let age = now.getFullYear() - y; if (now.getMonth() < m || (now.getMonth() === m && now.getDate() < d)) age--; if (age < 18) msg = 'You must be 18 or older to use Spark. Check the year you entered.'; }
  const e = s.querySelector('.bdayerr'), ok = s.querySelector('[data-act=saveBday]');
  e.textContent = msg; e.hidden = !msg; s.querySelectorAll('.wheel').forEach(w => w.classList.toggle('bad', !!msg));
  ok.classList.toggle('dis', !!msg); ok.style.opacity = msg ? .4 : ''; ok.style.pointerEvents = msg ? 'none' : ''; ok.setAttribute('aria-disabled', msg ? 'true' : 'false');
  return !msg;
}
function openBirthday(preset = { m: 'August', d: '14', y: '2000' }) {
  const col = (arr, k) => `<div class="wheel" data-k="${k}" style="flex:1;height:200px;overflow-y:auto;scroll-snap-type:y mandatory;scrollbar-width:none;padding:80px 0;text-align:center">${arr.map(v => `<div style="height:40px;line-height:40px;scroll-snap-align:center;font-size:20px" data-v="${v}">${v}</div>`).join('')}</div>`;
  const thisYear = new Date().getFullYear();
  const s = sheet({
    title: 'Birthday', left: `<button class="circ s glass" data-act="closeSheet">${ic('close')}</button>`, right: `<button class="circ s glass prom" data-act="saveBday" aria-label="Save birthday">${ic('check')}</button>`, html: `<div style="position:relative;display:flex;gap:8px;padding:0 8px 8px;-webkit-mask:linear-gradient(transparent,#000 35%,#000 65%,transparent);mask:linear-gradient(transparent,#000 35%,#000 65%,transparent)">
    <div class="abs" style="left:0;right:0;top:80px;height:40px;border-radius:10px;background:var(--a100);pointer-events:none"></div>${col(BDAY_M, 'm')}${col(Array.from({ length: 31 }, (_, i) => i + 1), 'd')}${col(Array.from({ length: thisYear - 1960 + 1 }, (_, i) => 1960 + i), 'y')}</div>
    <div class="bdayerr fn" role="alert" hidden style="margin:0 8px 8px;padding:10px 12px;border-radius:12px;background:var(--red20);color:var(--red);font-weight:600"></div>
    <div class="fns n5 ctr" style="padding-bottom:8px;font-weight:400">Only you can see your birthday. Spark is for people 18 and older.</div>`
  });
  setTimeout(() => { s.querySelectorAll('.wheel').forEach(w => { const it = [...w.children].find(c => c.dataset.v == preset[w.dataset.k]); w.scrollTop = it.offsetTop - 80; let t = 0; w.addEventListener('scroll', () => { cancelAnimationFrame(t); t = requestAnimationFrame(() => bdayCheck(s)); }); }); bdayCheck(s); }, 30);
  return s;
}
ACT.birthday = () => openBirthday();
ACT.saveBday = el => { const s = el.closest('.sheet'); if (!bdayCheck(s)) return; const pick = k => { const w = s.querySelector(`.wheel[data-k=${k}]`); return w.children[Math.round(w.scrollTop / 40)].dataset.v; }; S.profile.bday = `${pick('m').slice(0, 3)} ${pick('d')}, ${pick('y')}`; closeSheet(); setTimeout(rerender, 300); };
ACT.setPic = () => sheet({
  title: 'Profile picture', html: `<div style="display:flex;flex-direction:column;gap:16px;padding-bottom:12px">
  <div style="display:flex;gap:12px">${[['camera', 'Take a photo'], ['library', 'Choose photo']].map(([i, l]) => `<button class="press" data-act="pickPic" data-v="${SELFIE2}" style="flex:1;height:56px;border-radius:20px;background:var(--a100);display:flex;align-items:center;gap:12px;padding:0 16px"><span class="icbox" style="width:24px;height:24px;font-size:20px">${ic(i)}</span><span class="shs">${l}</span></button>`).join('')}</div>
  <div class="hl">Recent</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${['34e7b56b89', '31dbb12d8b', 'd74e5168ca', 'bd760bddc5', 'e05ffa8a60', 'c8e5d0019a', 'caa1d9aba8', 'fde6191389'].map(h => `<button data-act="pickPic" data-v="${h}" style="aspect-ratio:1;border-radius:50%;overflow:hidden"><img src="${IMG(h)}" style="width:100%;height:100%;object-fit:cover" alt=""></button>`).join('')}</div>
  <button class="btn glass" style="color:var(--red);height:50px" data-act="pickPic" data-v="">Remove current photo</button></div>`
});
ACT.pickPic = el => { S.avatar = el.dataset.v || ''; closeSheet(); setTimeout(() => { rerender(); toast('Profile picture updated'); }, 300); };
ACT.switchAcc = () => sheet({
  title: 'Switch account', html: `<div class="grp" style="margin-bottom:12px"><div class="row" style="min-height:64px"><img src="${IMG(AVATAR)}" style="width:40px;height:40px;border-radius:50%;background:#f5c518" alt=""><span style="flex:1"><span class="shs" style="display:block">${S.profile.name}</span><span class="fns n5">@${S.profile.user} · Apple</span></span><span class="r" style="color:var(--lime)">${ic('checkc')}</span></div>
  <button class="row" style="min-height:64px" data-act="otherAcc"><img src="${IMG('34e7b56b89')}" style="width:40px;height:40px;border-radius:50%;object-fit:cover" alt=""><span style="flex:1"><span class="shs" style="display:block">Linh Tran</span><span class="fns n5">@linh.tr · Google</span></span></button></div>
  <button class="btn glass" style="height:50px;margin-bottom:8px" data-act="signIn">${ic('plus')} Add account</button>`
});
ACT.otherAcc = () => { closeSheet(); toast('Switched to @linh.tr'); };
ACT.signOut = () => alertBox({ title: 'Sign out of Spark?', msg: 'This device goes back to guest mode. You can’t use your plan or your account’s coins until you sign in again. Your creations stay safe in your account.', acts: [{ t: 'Sign out', cls: 'des', fn: () => { S.signedIn = false; S.pro = false; back(); setTimeout(() => toast('Signed out', { icon: '' }), 450); } }, { t: 'Cancel' }] });

/* Refill coins (05) — PACKS lives in core.js (PM 10/12: $4.99 400, $9.99 750+50 Popular, $19.99 1,500+150) */
function raysBg() { return `<div class="abs" style="left:0;top:0;width:100%;height:560px;background:radial-gradient(60% 45% at 50% 34%,rgba(126,87,214,.75),transparent 70%),repeating-conic-gradient(from 0deg at 50% 30%,rgba(255,255,255,.05) 0 4deg,transparent 4deg 12deg),linear-gradient(180deg,#5b6b70 0%,#2b2440 40%,#000 100%);-webkit-mask:linear-gradient(#000 70%,transparent);mask:linear-gradient(#000 70%,transparent)"></div>`; }
SCREENS.refill = ({ sel = 1 } = {}) => ({
  html: `<div class="scroll">${raysBg()}<div style="position:relative;padding:92px 16px 40px;display:flex;flex-direction:column;align-items:center">
    ${coinFx(282, 'cspin', 'margin:0 auto')}
    <div class="sh" style="color:rgba(255,255,255,.7);margin-top:24px">My current coins</div><div style="font-size:34px;font-weight:800;margin-top:4px">${fmt(S.coins)}</div>
    <div style="width:100%;display:flex;flex-direction:column;gap:12px;margin-top:24px">${PACKS.map(([c, b, p, pop], i) => `<button class="press" data-act="pack" data-i="${i}" style="height:64px;border-radius:20px;background:rgba(28,28,30,.9);display:flex;align-items:center;gap:12px;padding:0 16px;text-align:left;${i === sel ? 'box-shadow:inset 0 0 0 1.5px #e9f3c6,0 0 0 1px rgba(205,239,218,.35)' : ''}">
      <span class="cbx ${i === sel ? 'on' : ''}" style="${i === sel ? 'background:#fff' : ''}">${ic('check')}</span><span style="flex:1"><span style="font-size:17px;font-weight:600">${fmt(c)}${b ? ` <span style="color:var(--lime)">+${b}</span>` : ''}${pop ? ' <span class="pill" style="height:18px;font-size:11px;background:linear-gradient(90deg,#efcbea,#cdefda);color:#000;vertical-align:2px">Popular</span>' : ''}</span></span><span style="font-size:17px;font-weight:700">$${p}</span></button>`).join('')}</div>
    <button class="btn glass pastel" style="margin-top:24px;height:50px" data-act="buyPack">Continue</button>
    <div class="fns n5" style="margin-top:12px">Coin packs never expire · <u>Privacy Policy</u></div></div></div>
    <div class="tb">${backBtn()}</div>`
});
ACT.pack = el => { stack[stack.length - 1].args.sel = +el.dataset.i; rerender(); };
ACT.buyPack = () => storeOutcome(ACT.buyPack, () => { const [c, b, p] = PACKS[stack[stack.length - 1].args.sel ?? 1]; const add = c + b; S.coins += add; S.extraTotal = (S.extraTotal || 0) + add; S.spent = true; S.histEmpty = false; replace('topup', { add, c, b, paid: '$' + p }, 'fade'); });

/* Top-up success (06b) */
SCREENS.topup = ({ add = 800, c = 750, b = 50 }) => ({ // Figma 1367:18953 · Gift · Claim offer · Option 1 – Spotlight
  html: `<div class="abs" style="left:-16px;top:-2px;width:583px;height:576px;border-radius:50%;background:radial-gradient(closest-side,rgba(162,127,224,.9),rgba(74,47,134,.6) 55%,transparent);filter:blur(50px)"></div>
  <div class="abs" style="left:-60px;top:-120px;width:520px;height:420px;border-radius:50%;background:rgba(189,168,250,.28);filter:blur(120px)"></div>
  <div class="abs" style="left:-160px;top:420px;width:360px;height:360px;border-radius:50%;background:rgba(242,184,229,.16);filter:blur(120px)"></div>
  <div class="abs" style="left:260px;top:480px;width:320px;height:360px;border-radius:50%;background:rgba(184,242,214,.14);filter:blur(120px)"></div>
  ${[[40, 60, 46, 'bda8fa', .18], [300, 140, 90, 'b2d6ff', .12], [330, 420, 64, 'b8f2d6', .14], [20, 380, 50, 'f2b8e5', .14], [80, 620, 70, 'bda8fa', .12], [280, 640, 56, 'faf2bd', .10], [230, 40, 30, 'f2b8e5', .16]].map(([x, y, w, c, o]) => `<i class="abs" style="left:${x + 20}px;top:${y + 40}px;width:${w}px;height:${w}px;border-radius:50%;background:#${c};opacity:${o};filter:blur(4px)"></i>`).join('')}
  ${[[70, 140, 22, 1], [312, 110, 18, 1], [58, 300, 14, .9], [340, 300, 16, .9], [96, 470, 12, .8], [318, 500, 20, .8], [200, 60, 40, .25], [20, 210, 34, .2], [350, 220, 30, .22]].map(([x, y, w, o]) => `<span class="abs mk-star" style="left:${x}px;top:${y}px;font-size:${w}px;line-height:1;opacity:${o};color:#fff">✦</span>`).join('')}
  ${coinFx(257, 'glare coinpop', 'position:absolute;left:73px;top:134px')}
  <div class="abs ctr" style="left:16px;right:16px;top:442px">
    <div style="font-size:17px;line-height:22px;color:rgba(255,255,255,.62)">Purchase complete</div>
    <div style="font-size:34px;line-height:41px;font-weight:700;margin-top:8px">+${fmt(add)} coins</div>
    <div style="font-size:17px;line-height:22px;font-weight:600;color:rgba(255,255,255,.9);margin-top:8px">${b ? `${fmt(c)} coins + ${b} coins bonus` : `${fmt(c)} coins`}</div>
    <div style="font-size:17px;line-height:22px;color:#999;margin-top:24px">Balance: ${fmt(S.coins)} coins</div></div>
  <div class="abs" style="left:16px;right:16px;top:720px;display:flex;flex-direction:column;gap:12px"><button class="btn glass pastel" style="height:54px;font-weight:600" data-act="continueCreating">Continue creating</button>
  <button class="btn glass" style="height:54px;font-weight:600" data-act="histFromTopup">View coin history</button></div>`,
  mount() { burst(); }
});
/* Gift · Claim offer · Option 2 – Receipt — Figma 1402:19364 */
SCREENS.topup2 = ({ add = 800, c = 750, b = 50, paid = '$9.99' }) => ({
  html: `<div class="abs" style="left:-80px;top:-100px;width:560px;height:460px;border-radius:50%;background:rgba(189,168,250,.3);filter:blur(120px)"></div>
  <div class="abs" style="left:220px;top:300px;width:300px;height:300px;border-radius:50%;background:rgba(184,242,214,.12);filter:blur(120px)"></div>
  <div class="abs" style="left:-140px;top:260px;width:300px;height:300px;border-radius:50%;background:rgba(242,184,229,.14);filter:blur(120px)"></div>
  <div class="abs" style="left:-109px;top:-80px;width:620px;height:620px;border-radius:50%;opacity:.65;filter:blur(6px);background:repeating-conic-gradient(rgba(242,184,229,.22) 0 5deg,transparent 5deg 11.25deg,rgba(189,168,250,.22) 11.25deg 16.25deg,transparent 16.25deg 22.5deg,rgba(184,242,214,.22) 22.5deg 27.5deg,transparent 27.5deg 33.75deg,rgba(250,242,189,.22) 33.75deg 38.75deg,transparent 38.75deg 45deg)"></div>
  <div class="abs" style="left:-109px;top:-80px;width:620px;height:620px;border-radius:50%;background:radial-gradient(closest-side,transparent,rgba(0,0,0,.25) 40%,#000)"></div>
  ${[[50, 84, 13, 10, 'f2b8e5'], [328, 80, 15, 10, 'b8f2d6'], [80, 250, 9, 9, 'faf2bd'], [310, 250, 10, 13, 'bda8fa'], [30, 330, 7, 7, 'b3d6ff'], [348, 340, 13, 13, 'faf2bd'], [140, 70, 7, 7, 'b8f2d6'], [260, 57, 13, 8, 'f2b8e5'], [110, 351, 7, 11, 'bda8fa'], [290, 370, 8, 8, 'f2b8e5'], [187, 40, 8, 11, 'faf2bd'], [360, 180, 8, 8, 'bda8fa'], [24, 172, 12, 11, 'b8f2d6']].map(([x, y, w, h, c], i) => `<i class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:3px;background:#${c};transform:rotate(${(i * 37) % 90 - 45}deg)"></i>`).join('')}
  <img src="${BIGCOIN}" class="coinpop abs" style="left:96px;top:104px;width:211px;height:211px" alt="">
  <div class="abs ctr" style="left:16px;right:16px;top:344px"><div style="font-size:15px;line-height:20px;font-weight:600;color:rgba(235,235,245,.7)">Purchase complete</div>
    <div style="font-size:56px;line-height:62px;font-weight:700;margin-top:4px">+${fmt(add)}</div><div style="font-size:17px;line-height:22px;font-weight:600;margin-top:4px">coins added to your wallet</div></div>
  <div class="abs" style="left:16px;right:16px;top:476px;border-radius:20px;background:#1c1c1e;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);padding:7px 17px">
    ${[['Coin pack', `${fmt(c)} coins`], ...(b ? [['Bonus', `<span style="color:var(--lime)">+${b} coins</span>`]] : []), ['Paid', paid]].map(([l, v]) => `<div style="height:42px;display:flex;align-items:center;justify-content:space-between;font-size:15px"><span style="color:rgba(235,235,245,.7)">${l}</span><span>${v}</span></div>`).join('')}
    <div style="height:1px;background:rgba(255,255,255,.09)"></div>
    <div style="height:42px;display:flex;align-items:center;justify-content:space-between;font-size:15px"><span style="color:rgba(235,235,245,.7)">New balance</span><span style="display:flex;align-items:center;gap:6px;font-size:17px;font-weight:600">${fmt(S.coins)}<img src="img/coin.png" style="width:18px;height:18px" alt=""></span></div></div>
  <div class="abs" style="left:16px;right:16px;top:720px;display:flex;flex-direction:column;gap:12px"><button class="btn glass pastel" style="height:54px;font-weight:600" data-act="continueCreating">Continue creating</button>
  <button class="btn glass" style="height:54px;font-weight:600" data-act="histFromTopup">View coin history</button></div>`,
  mount() { burst(); }
});
/* Reward / Gift received — Figma 1222:115339 (over the Tools tab) */
function giftReceived() {
  /* PM 20/12 (Figma A16: Reward Phase 1 2868:30, Phase 2 2864:7374; Thiện chốt 20/12, REQ-147, REQ-3): hộp quà xuất hiện, nhún lắc, "Tap to open"; chạm thì mở quà, coin bay, rồi hộp "Your gift has arrived!" + Claim. Số coin = NEW_GIFT (cấu hình, mẫu 60). Khi bật reduce motion: bỏ chuyển động, vào thẳng bản đứng yên (hộp đã mở). Vẫn không đóng được, coin chỉ cộng khi bấm Claim. */
  const p = $phone(); const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const d = document.createElement('div'); d.className = 'alertdim pmgift'; d.style.background = 'rgba(0,0,0,.72)'; d.style.backdropFilter = d.style.webkitBackdropFilter = 'blur(12px)';
  const card = `<div class="pmgift-card" style="position:relative;width:338px;height:501px;border-radius:32px;background:#131417;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);overflow:hidden;${calm ? '' : 'animation:pop .35s var(--ease) both'}">
    <div class="abs" style="left:-51px;top:-57px;width:440px;height:440px;border-radius:50%;background:radial-gradient(closest-side,rgba(237,237,237,.22),transparent);"></div>
    <div class="abs" style="left:24px;right:24px;top:196px;text-align:center"><div style="font-size:22px;line-height:28px;font-weight:700">Your gift has arrived!</div>
      <div style="font-size:13px;line-height:18px;color:#c4c6cb;margin-top:8px">Thanks for joining Spark. Try Hairstyle and other AI tools, or make your first video or photo.</div>
      <div style="height:78px;border-radius:20px;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.12);margin-top:24px;display:flex;align-items:center;justify-content:center;gap:10px"><img src="img/coin.png" style="width:40px;height:40px" alt=""><span style="font-size:34px;line-height:41px;font-weight:700">+${NEW_GIFT}</span><span style="font-size:17px;color:rgba(235,235,245,.7);margin-top:8px">coins</span></div>
      <button class="btn" style="margin-top:24px;height:52px;background:linear-gradient(90deg,#efcbea,#cecbf4 38%,#cdefda 72%,#f6f3cb);color:#0b0e0e;font-weight:600" data-x="claim">Claim ${NEW_GIFT} coins</button>
      <div style="font-size:13px;color:#979aa2;margin-top:12px">Coins never expire</div></div></div>`;
  const claim = () => { d.remove(); S.coins += NEW_GIFT; S.histEmpty = false; toast(`${NEW_GIFT} coins added`); if (S.afterGift) { const nx = S.afterGift; S.afterGift = null; setTimeout(nx, 900); } /* PM 10/12 (REQ-5, REQ-147): the iOS tracking box comes right after Claim */ };
  const showCard = () => { d.style.background = 'rgba(0,0,0,.72)'; d.style.backdropFilter = d.style.webkitBackdropFilter = 'blur(12px)'; d.innerHTML = card; d.querySelector('[data-x=claim]').onclick = claim; };
  if (calm) { showCard(); p.appendChild(d); return; }
  const dots = Array.from({ length: 22 }, (_, i) => `<i class="pmg-dot" style="left:${(i * 37 + 11) % 100}%;top:${(i * 53 + 7) % 90}%;background:${['#efcbea', '#cecbf4', '#cdefda', '#f6f3cb', '#f0fe65'][i % 5]};animation-delay:${(i % 7) * .35}s"></i>`).join('');
  d.style.background = 'radial-gradient(ellipse at 50% 18%,#4a3b66 0%,#1b1426 45%,#050407 100%)'; d.style.backdropFilter = d.style.webkitBackdropFilter = 'none'; d.style.flexDirection = 'column';
  d.innerHTML = `<div class="abs" style="inset:0;overflow:hidden;pointer-events:none">${dots}</div>
    <button class="pmg-box" data-x="open" aria-label="Open your gift" style="position:relative;width:200px;height:190px;display:block"><svg viewBox="0 0 200 190" width="200" height="190" aria-hidden="true" style="overflow:visible">
      <defs><linearGradient id="pmgb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9a7f3" stop-opacity=".85"/><stop offset="1" stop-color="#5a3f9e" stop-opacity=".75"/></linearGradient></defs>
      <rect x="22" y="78" width="156" height="104" rx="14" fill="url(#pmgb)" stroke="rgba(255,255,255,.45)" stroke-width="2"/><rect x="88" y="78" width="24" height="104" fill="rgba(200,190,255,.7)"/>
      <g class="pmg-lid"><rect x="12" y="52" width="176" height="34" rx="12" fill="url(#pmgb)" stroke="rgba(255,255,255,.55)" stroke-width="2"/><rect x="88" y="52" width="24" height="34" fill="rgba(200,190,255,.85)"/>
      <path d="M100 52 C70 14 40 22 62 44 C74 54 92 52 100 52Z M100 52 C130 14 160 22 138 44 C126 54 108 52 100 52Z" fill="none" stroke="rgba(220,212,255,.9)" stroke-width="7" stroke-linejoin="round"/></g></svg></button>
    <div class="pmg-tap" style="margin-top:36px;font-size:15px;color:rgba(255,255,255,.75)">Tap to open</div>`;
  d.querySelector('[data-x=open]').onclick = () => {
    const box = d.querySelector('.pmg-box'); box.classList.add('open'); d.querySelector('.pmg-tap').style.opacity = 0;
    for (let i = 0; i < 8; i++) { const c = document.createElement('img'); c.src = 'img/coin.png'; c.className = 'pmg-coin'; c.style.cssText = `left:calc(50% - 14px);top:calc(50% - 40px);--dx:${(Math.random() - .5) * 220}px;--dy:${-170 - Math.random() * 90}px;animation-delay:${i * .07}s`; d.appendChild(c); }
    burst(); setTimeout(showCard, 1400);
  };
  p.appendChild(d);
}
function burst() { const p = $phone(); for (let i = 0; i < 26; i++) { const s = document.createElement('i'); s.className = 'confetti'; s.style.cssText = `left:${50 + (Math.random() - .5) * 20}%;top:30%;--dx:${(Math.random() - .5) * 360}px;--dy:${-80 - Math.random() * 260}px;background:${['#efcbea', '#cecbf4', '#cdefda', '#f6f3cb', '#f0fe65'][i % 5]};animation-delay:${Math.random() * .2}s`; p.appendChild(s); setTimeout(() => s.remove(), 1800); } }
ACT.continueCreating = () => { const i = stack.findIndex(s => s.name === 'create'); if (i >= 0) back(stack.length - 1 - i); else back(); };
ACT.histFromTopup = () => { S.signedIn = true; replace('coinHistory', {}); };

/* Paywall — PM 10/12/2026 (REQ-49, REQ-59, REQ-58, REQ-50): Weekly (first week $2.99, pre-selected) and Monthly; price line right above Claim offer (first week, renewal, how to cancel); footer with Terms of use. No Yearly, no monthly bonus coins, no discount badge. */
SCREENS.paywall = ({ sel = 0 } = {}) => {
  const W = PLANS.Weekly, M = PLANS.Monthly;
  const plans = [['Weekly', `${fmt(W.coins)} coins per week`, W.price, `(${W.perWeek}/week)`, 'First week ' + W.firstPrice], ['Monthly', `${fmt(M.coins)} coins per month`, M.price, `($${(19.99 * 12 / 52).toFixed(2)}/week)`, '']];
  const offer = sel === 0 ? `First week ${W.firstPrice} (${W.firstCoins} coins), then ${W.price} per week. Cancel anytime in App Store or Google Play settings.` : `${M.price} per month. Cancel anytime in App Store or Google Play settings.`;
  return {
  html: `<div class="abs ba" style="left:0;top:0;width:402px;height:500px;overflow:hidden">
    <img src="${IMG('4acd41b598')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(1.4px) saturate(.7) contrast(.9)" alt="">
    <div class="baR" style="position:absolute;inset:0;clip-path:inset(0 0 0 50%)"><img src="${IMG('789eeedb44')}" style="width:100%;height:100%;object-fit:cover" alt=""></div>
    <div class="baL" style="position:absolute;top:0;bottom:0;left:50%;width:1px;background:rgba(255,255,255,.7)"><span class="circ xs glass" style="position:absolute;left:-18px;top:220px">${ic('lr')}</span></div>
    <span class="twk" style="left:300px;top:120px">✦</span><span class="twk" style="left:330px;top:170px;font-size:16px;animation-delay:.6s">✦</span><span class="twk" style="left:80px;top:300px;font-size:14px;animation-delay:1.1s">✦</span>
    <div class="abs" style="left:0;bottom:0;width:100%;height:220px;background:linear-gradient(transparent,#000)"></div></div>
  <div class="tb">${closeBtn()}</div>
  <div class="abs" style="left:16px;right:16px;top:374px"><!-- PM 22/12 (REQ-49): giữ slide tính năng Smart Enhance, bỏ "fixed to 4K" --><div class="payslide"><div class="t2">Smart Enhance</div><div class="shs" style="margin-top:4px">Restore Any Photo Instantly!</div><div class="fn n5" style="margin-top:2px">Blur, noise, bad lighting</div></div>
    <div class="dots" style="margin-top:10px;gap:4px;display:flex"><i class="on" style="width:16px"></i><i></i><i></i><i></i><i></i></div></div>
  <div class="abs" style="left:16px;right:16px;top:496px;display:flex;flex-direction:column;gap:12px">${plans.map(([a, b, p, q, tag], i) => `<button class="press" data-act="plan" data-i="${i}" style="position:relative;height:64px;border-radius:20px;background:rgba(28,28,30,.95);display:flex;align-items:center;gap:12px;padding:0 16px;text-align:left;${i === sel ? 'box-shadow:inset 0 0 0 1.5px #fff' : ''}">
    <span class="cbx ${i === sel ? 'on' : ''}" style="${i === sel ? 'background:#fff' : ''}">${ic('check')}</span><span style="flex:1"><span class="shs" style="display:block">${a}</span><span class="fns n5">${b}</span></span><span style="text-align:right"><span class="shs" style="display:block">${p}</span><span class="fns n5">${q}</span></span>
    ${tag ? `<span class="pill" style="position:absolute;right:12px;top:-10px;height:20px;font-size:11px;background:#fff;color:#000;font-weight:700">${tag}</span>` : ''}</button>`).join('')}</div>
  <div class="abs" style="left:16px;right:16px;top:672px"><div class="fns ctr n5 payoffer" style="line-height:16px;height:32px;padding:0 4px">${offer}</div>
    <button class="btn glass pastel" style="height:50px;margin-top:10px" data-act="claim">Claim offer</button>
    <div class="fns ctr n5" style="margin-top:8px;line-height:16px">Plan coins reset each billing period; coin packs never expire.</div>
    <div class="ctr n6" style="font-size:11px;margin-top:8px">${['Terms of use', 'Contact Us', 'Privacy Policy', 'Restore Purchases'].map(l => `<button data-act="payLink" data-v="${l}" style="font-size:11px;text-decoration:underline;color:inherit">${l}</button>`).join(' · ')}</div></div>`,
  mount(el) { const R = el.querySelector('.baR'), L = el.querySelector('.baL'); let t = 0, drag = false; const set = x => { R.style.clipPath = `inset(0 0 0 ${x}%)`; L.style.left = x + '%'; };
    const box = el.querySelector('.ba'); const mv = e => { if (!drag) return; const r = box.getBoundingClientRect(); set(Math.max(5, Math.min(95, ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) / r.width * 100))); };
    box.addEventListener('pointerdown', e => { drag = true; mv(e); }); addEventListener('pointermove', mv); addEventListener('pointerup', () => drag = false);
    el._iv = setInterval(() => { if (drag || !el.isConnected || matchMedia('(prefers-reduced-motion: reduce)').matches) return; t += .03; set(50 + Math.sin(t) * 22); }, 30); }
  };
};
/* PM draft 10/12 (REQ-49, REQ-55, REQ-63): Contact Us opens the in-app form; Restore Purchases runs the restore (draft.js) */
ACT.payLink = el => el.dataset.v === 'Contact Us' ? go('contact', {}) : el.dataset.v === 'Restore Purchases' ? ACT.restore() : toast('Opens in your browser', { icon: '' });
ACT.plan = el => { stack[stack.length - 1].args.sel = +el.dataset.i; rerender(); };
/* PM 10/12 (REQ-132): after a purchase every screen that shows the plan (Coins card, Pro label, header badge) is rebuilt at once */
function refreshStack() {
  stack.forEach((s, i) => { if (i === stack.length - 1) return; if (s.name === 'create') s.args.fresh = false; const sc = s.el.querySelector('.scroll'); const top = sc ? sc.scrollTop : 0; const disp = s.el.style.display; const el = build(s.name, s.args); s.el.replaceWith(el); s.el = el; el.style.display = disp; mountEl(el); const sc2 = el.querySelector('.scroll'); if (sc2) sc2.scrollTop = top; });
  rerender({ instant: true }); pauseOthers(stack[stack.length - 1].el);
}
ACT.claim = () => storeOutcome(ACT.claim, () => { const sel = stack[stack.length - 1].args.sel ?? 0; const name = sel === 0 ? 'Weekly' : 'Monthly'; const P = PLANS[name]; const add = sel === 0 ? P.firstCoins : P.coins;
  S.pro = true; S.planExpired = false; S.plan = name; S.planTotal = add; S.planUsed = 0; S.planReset = name === 'Weekly' ? 'Dec 17, 2026' : 'Jan 10, 2027'; S.coins += add; S.histEmpty = false;
  back(); setTimeout(() => { refreshStack(); toast('Welcome to Spark Pro', { icon: `<img src="img/crown.png" alt="" style="width:20px;height:20px">` }); }, 450); });
