/* PM draft 10/12/2026 — screens and states the designer still has to draw (man-can-ve-cho-designer.md, list P1).
   Built for Long to see them running, then redraw in Figma. Sample copy and numbers; every item carries a "PM draft · REQ-xx" tag in pm.js (group Draft).
   Glance table (who opens it, when, the one thing to see in 2 s, what recedes) — the people are app users, not Dashboard roles:
   | Screen / state            | Who, when                                              | One thing in 2 s                          | Recedes                          |
   | Purchase pending / failed | Buyer, right after Claim offer or Continue             | Where the purchase stands + charged or not | Plan details                     |
   | Purchases unavailable     | Buyer on a blocked device, after Get coins             | Why they can't buy + Contact us            | The Refill screen (not shown)    |
   | Restore Purchases         | New-phone owner, from Paywall footer or Profile        | Did the plan come back                     | Everything else                  |
   | Manage plan               | Pro user who wants to switch or stop                   | Current plan + when it renews              | Other plan, cancel link          |
   | Payment reminder          | Pro user whose renewal failed, opening Profile         | Renewal failed + what to do                | Coins card                       |
   | Delete account            | Signed-in user leaving                                 | What is lost                               | Cancel                           |
   | Birthday under 18         | Person entering a birthday                             | Why it can't be saved                      | The wheels                       |
   | AI photo sharing          | User checking or withdrawing consent                   | Agreed or not                              | Policy text                      |
   | Contact us                | Anyone with a problem, from More, Paywall or Profile   | The message box                            | The attached IDs                 | */
const SPARK_ID = '7634100170', USER_ID = '5H2K-9QX3';
const ERR_IMG = '<img src="img/lg_error.png" style="width:56px;height:56px;margin:4px auto 12px" alt="">';
const kvDraft = (l, v) => '<div style="display:flex;flex-direction:column;gap:2px;min-width:0"><span class="c1 n5">' + l + '</span><span style="font-size:14px;line-height:20px;font-weight:500">' + v + '</span></div>';

/* ---------- purchases (REQ-49, REQ-51, REQ-52, REQ-69, REQ-86) ---------- */
/* The store decides the outcome. In the prototype S.nextBuy picks it for the next Continue / Claim offer: 'ok' | 'pending' | 'failed'. */
function storeOutcome(retry, onOk) {
  const k = S.nextBuy; S.nextBuy = 'ok';
  if (k === 'pending') { back(); setTimeout(() => toast('Waiting for approval. Coins are added once it’s approved.', { icon: '', ms: 6500, tall: true }), 450); return; }
  if (k === 'failed') { alertBox({ icon: ERR_IMG, title: 'Purchase didn’t go through', msg: 'You weren’t charged. Check your payment method and try again.', h: true, acts: [{ t: 'Cancel' }, { t: 'Try again', cls: 'def', fn: retry }] }); return; }
  onOk();
}
function blockedBox() {
  alertBox({ icon: ERR_IMG, title: 'Purchases are unavailable on this device', msg: 'Coin packs can’t be bought here. If you think this is a mistake, contact us.', h: true, acts: [{ t: 'Close' }, { t: 'Contact us', cls: 'def', fn: () => go('contact', {}) }] });
}
function openRefill(returnTo) { if (S.purchaseBlocked) return blockedBox(); go('refill', returnTo ? { returnTo: true } : {}); }

/* Restore Purchases (REQ-55): found | none | other (a guest whose plan belongs to another account) */
ACT.restore = () => {
  toast('Restoring purchases…', { icon: '', ms: 1400 });
  setTimeout(() => {
    const r = S.restoreResult || (S.pro ? 'active' : 'found'); S.restoreResult = '';
    if (r === 'found') {
      S.pro = true; S.plan = 'Weekly'; S.planTotal = 1000; S.planUsed = 690; S.planReset = 'Dec 17, 2026'; S.planCancelled = false; S.coins += S.planTotal - S.planUsed; S.histEmpty = false; /* the plan and its unused coins move here; coins already on this device stay (REQ-55, REQ-58) */
      const onPay = stack[stack.length - 1].name === 'paywall'; if (onPay) back();
      setTimeout(() => { refreshStack(); toast('Weekly plan restored. Your plan and coins are on this device.', { tall: true, ms: 5000 }); }, onPay ? 450 : 0);
    } else if (r === 'active') alertBox({ title: 'Your plan is already active', msg: 'Your ' + S.plan + ' plan renews on ' + S.planReset + '. There is nothing to restore.', acts: [{ t: 'OK', cls: 'def' }] });
    else if (r === 'other') alertBox({ title: 'This plan belongs to another account', msg: 'Sign in to the account that bought it to use the plan and its coins on this device.', h: true, acts: [{ t: 'Not now' }, { t: 'Sign in', cls: 'def', fn: () => ACT.signIn() }] });
    else alertBox({ title: 'No plan to restore', msg: 'We couldn’t find a plan for this store account. If you bought it with another account, restore it there.', acts: [{ t: 'OK', cls: 'def' }] });
  }, 1450);
};

/* ---------- Manage plan (REQ-54) + payment reminder (REQ-60, REQ-149; copy is a sample, trigger to be decided) ---------- */
function payReminder() { /* PM 10/12 (REQ-60, REQ-149): only while the store reports a payment problem (grace period / billing retry); one line + one button to the store's payment page */
  if (!S.pro || !S.payIssue) return '';
  return '<div role="alert" style="margin:12px 1px 0;border-radius:20px;padding:14px 16px;background:var(--orange20);box-shadow:inset 0 0 0 1px rgba(255,159,10,.4);display:flex;gap:12px;align-items:flex-start"><span style="color:var(--orange);font-size:20px;margin-top:1px">' + ic('warn') + '</span><span style="flex:1"><span class="shs" style="display:block">Payment issue. Update your payment method to keep your plan.</span><button data-act="storePage" data-v="payment" style="margin-top:8px;font-size:15px;font-weight:600;color:#fff;text-decoration:underline">Update payment</button></span></div>';
}
/* PM 10/12 (REQ-54, DR5): expired plan = signed in, no plan, S.planExpired; "Renew plan" opens the Paywall. */
S.planExpired = false;
function renewBlock() {
  if (S.pro || !S.signedIn || !S.planExpired) return '';
  return '<div style="margin:12px 1px 0;border-radius:20px;padding:14px 16px;background:var(--a100);display:flex;gap:12px;align-items:center"><span style="flex:1"><span class="shs" style="display:block">Your plan has ended</span><span class="fn n5" style="display:block;margin-top:2px">Renew to get plan coins again.</span></span><button class="btn glass prom" style="height:40px;padding:0 18px;font-weight:600" data-act="paywall">Renew plan</button></div>';
}
ACT.storePage = el => toast(el.dataset.v === 'cancel' ? 'Opens your store’s subscription page' : 'Opens your store’s payment settings', { icon: '', ms: 3500 });
ACT.managePlan = () => go('managePlan', {});
SCREENS.managePlan = () => {
  const cur = S.plan, P = PLANS[cur], oth = cur === 'Weekly' ? 'Monthly' : 'Weekly', O = PLANS[oth]; const sched = S.planNext, cx = S.planCancelled;
  const card = (inner, st = '') => '<div style="border-radius:20px;background:var(--a100);padding:16px;' + st + '">' + inner + '</div>';
  return {
    html: '<div class="scroll"><div style="padding:124px 16px 48px;display:flex;flex-direction:column;gap:24px">' +
      '<div style="display:flex;flex-direction:column;gap:12px"><div class="hl">Current plan</div>' + card('<div class="t2">' + cur + '</div><div style="display:flex;gap:20px;margin-top:12px;white-space:nowrap">' + kvDraft('Price', P.price + ' per ' + P.per) + kvDraft('Plan coins used', fmt(S.planUsed) + ' of ' + fmt(S.planTotal)) + kvDraft(cx ? 'Ends' : 'Renews', S.planReset) + '</div>' +
        (cx ? '<div class="fn" style="margin-top:12px;color:rgba(255,255,255,.75)">You cancelled this plan. You keep it and its plan coins until ' + S.planReset + '.</div>' : '') +
        (sched && !cx ? '<div class="fn" style="margin-top:12px;color:rgba(255,255,255,.75)">Changes to ' + sched + ' on ' + S.planReset + '</div>' : '')) + '</div>' +
      '<div style="display:flex;flex-direction:column;gap:12px"><div class="hl">Change plan</div>' + card('<div style="display:flex;align-items:baseline;justify-content:space-between"><span class="shs">' + oth + '</span><span class="shs">' + O.price + ' per ' + O.per + '</span></div><div class="fn n5" style="margin-top:2px">' + fmt(O.coins) + ' coins per ' + O.per + '</div>' +
        '<button class="btn glass m ' + (sched || cx ? 'dis' : '') + '" style="margin-top:14px" data-act="switchPlan" data-v="' + oth + '">' + (cx ? 'Plan is cancelled' : sched ? 'Scheduled for ' + S.planReset : 'Switch to ' + oth) + '</button>') +
        '<div class="fn n5" style="padding:0 4px">' + (cx ? '' : cur === 'Weekly' ? 'Starts now. Your plan coins become 2,500, minus the coins you used this week.' : 'Starts when your current period ends. No coins are taken away.') + '</div></div>' +
      (S.payIssue ? '<div role="alert" class="fn" style="padding:10px 12px;border-radius:12px;background:var(--orange20);font-weight:600">Payment issue. Update your payment method to keep your plan. <button data-act="storePage" data-v="payment" style="font:inherit;text-decoration:underline">Update payment</button></div>' : '') + '<div style="display:flex;flex-direction:column;gap:12px">' + (cx ? '' : '<div class="grp noic" style="border-radius:20px"><button class="row" data-act="storePage" data-v="cancel">Cancel plan<span class="r">Opens your store ' + ic('chev') + '</span></button></div>') +
      '<div class="fn n5" style="padding:0 4px">Plan coins reset each billing period; coin packs never expire.</div></div>' +
      '</div></div><div class="abs" style="left:0;top:0;width:100%;height:120px;background:linear-gradient(#000 60%,transparent);pointer-events:none;z-index:29"></div><div class="tb">' + backBtn() + '<div class="ttl">Manage plan</div></div>'
  };
};
ACT.switchPlan = el => {
  const to = el.dataset.v; if (S.planNext) return;
  if (to === 'Monthly') alertBox({ title: 'Switch to Monthly?', msg: 'Starts now at ' + PLANS.Monthly.price + ' per month. Your plan coins become ' + fmt(PLANS.Monthly.coins) + ', minus the ' + fmt(S.planUsed) + ' you used this week. The new period ends Jan 10, 2027.', acts: [{ t: 'Switch to Monthly', cls: 'def', fn: () => { S.plan = 'Monthly'; S.coins += PLANS.Monthly.coins - S.planTotal; S.planTotal = PLANS.Monthly.coins; S.planReset = 'Jan 10, 2027'; refreshStack(); toast('Switched to Monthly'); } }, { t: 'Cancel' }] });
  else alertBox({ title: 'Switch to Weekly?', msg: 'Starts when your Monthly period ends on ' + S.planReset + ', at ' + PLANS.Weekly.price + ' per week. You keep Monthly and its coins until then.', acts: [{ t: 'Switch to Weekly', cls: 'def', fn: () => { S.planNext = 'Weekly'; refreshStack(); toast('Weekly starts on ' + S.planReset, { icon: '' }); } }, { t: 'Cancel' }] });
};

/* ---------- Delete account (REQ-148) ---------- */
ACT.deleteAccount = () => alertBox({
  title: 'Delete your account?',
  msg: 'Your account, creations and saved templates are deleted within 24 hours. Your ' + fmt(S.coins) + ' coins are lost.' + (S.pro ? ' Your ' + S.plan + ' plan is not cancelled: cancel it in App Store or Google Play, or you keep being charged.' : '') + ' This can’t be undone.',
  acts: [{ t: 'Delete account', cls: 'des', fn: () => { setFirstUse(true); S.coins = 0; S.payIssue = false; S.planExpired = false; S.planNext = ''; S.planCancelled = false; reset('tab_gallery'); setTimeout(() => { go('profile'); toast('Account deletion requested. It finishes within 24 hours.', { icon: '', tall: true, ms: 5000 }); }, 150); /* the device goes back to a guest with no creations, saved templates or profile */ } }, { t: 'Cancel' }]
});

/* ---------- AI photo sharing: status + Withdraw consent (REQ-61) ---------- */
const todayStr = () => new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
S.consentDate = 'Dec 3, 2026';
ACT.consent = () => {
  const on = S.guideAgreed;
  sheet({ title: 'AI photo sharing', html: '<div style="display:flex;flex-direction:column;gap:16px;padding-bottom:8px"><div class="sh n5">Your photo is sent to third-party AI providers only to make your result. Your original photo is deleted within 24 hours.</div>' +
    '<div style="display:flex;gap:32px">' + kvDraft('Status', on ? 'Agreed' : 'Not agreed') + (on ? kvDraft('Agreed on', S.consentDate) : '') + '</div>' +
    (on ? '<div class="fn n5">If you withdraw, you can’t make videos, photos or tool results until you agree again.</div><button class="btn glass" style="height:50px;color:var(--red)" data-act="withdraw">Withdraw consent</button>'
      : '<div class="fn n5">Agree to make videos, photos and tool results.</div><button class="btn glass prom" style="height:50px" data-act="agreeAgain">Agree again</button>') + '</div>' });
};
ACT.withdraw = () => alertBox({ title: 'Withdraw consent?', msg: 'You can’t make videos, photos or tool results until you agree again. Creations already sent will finish. Waiting ones are cancelled and their coins go back to your balance.',
  acts: [{ t: 'Withdraw', cls: 'des', fn: () => { S.guideAgreed = false; const n = QUEUE.waiting.length; if (n) { S.coins += QUEUE.waiting.reduce((a, it) => a + (it.price || COIN_PRICE.short), 0); QUEUE.waiting = []; } closeSheet(); rerender(); toast('Consent withdrawn', { icon: '' }); } }, { t: 'Keep' }] });
ACT.agreeAgain = () => { closeSheet(); setTimeout(() => guidelinesSheet(() => { rerender(); toast('Thanks. You can create again.', { icon: '' }); }), 350); };

/* ---------- support code row (REQ-150) ---------- */
ACT.copySupportId = () => toast('ID copied', { icon: '' });

/* ---------- Contact us form (REQ-63) ---------- */
SCREENS.contact = () => {
  const mail = S.signedIn ? 'su.creates@example.com' : '';
  return {
    html: '<div class="scroll"><div style="padding:124px 16px 48px;display:flex;flex-direction:column;gap:20px"><div class="sh n5">Tell us what happened. We reply by email.</div>' +
      '<label style="display:flex;flex-direction:column;gap:8px"><span class="fns">Your email</span><span class="tf" id="ctBox"><input id="ctEmail" type="email" inputmode="email" autocomplete="email" placeholder="name@example.com" value="' + mail + '"></span><span class="fn red" id="ctErr" hidden>Enter a valid email address.</span></label>' +
      '<label style="display:flex;flex-direction:column;gap:8px"><span class="fns">Message</span><textarea id="ctMsg" maxlength="1000" placeholder="What can we help with?" style="min-height:150px;padding:14px 16px;border-radius:16px;background:var(--a100);border:0;outline:0;resize:none;color:#fff;font:inherit;font-size:17px"></textarea><span class="fn n5" id="ctCount">0 / 1000</span></label>' +
      '<div style="display:flex;gap:28px">' + (S.signedIn ? kvDraft('Spark ID', SPARK_ID) : '') + kvDraft('User ID', USER_ID) + '</div><div class="fn n5" style="margin-top:-12px">Sent with your message so we can find your account.</div>' +
      '<div class="fn red" id="ctFail" role="alert" hidden style="padding:10px 12px;border-radius:12px;background:var(--red20);font-weight:600">Couldn’t send your message. Check your connection and try again.</div><button class="btn glass dis" id="ctSend" style="height:54px" data-act="contactSend">Send message</button></div></div>' +
      '<div class="abs" style="left:0;top:0;width:100%;height:120px;background:linear-gradient(#000 60%,transparent);pointer-events:none;z-index:29"></div><div class="tb">' + backBtn() + '<div class="ttl">Contact us</div></div>',
    mount(el) {
      const em = el.querySelector('#ctEmail'), ms = el.querySelector('#ctMsg'), bt = el.querySelector('#ctSend'), ct = el.querySelector('#ctCount');
      const okMail = () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim());
      const upd = () => { ct.textContent = ms.value.length + ' / 1000'; const ok = okMail() && ms.value.trim().length > 0; bt.classList.toggle('dis', !ok); bt.classList.toggle('prom', ok); };
      em.addEventListener('input', () => { el.querySelector('#ctBox').classList.remove('err'); el.querySelector('#ctErr').hidden = true; upd(); });
      em.addEventListener('blur', () => { const bad = em.value.trim() && !okMail(); el.querySelector('#ctBox').classList.toggle('err', !!bad); el.querySelector('#ctErr').hidden = !bad; });
      ms.addEventListener('input', upd); upd();
    }
  };
};
ACT.contactSend = el => {
  if (el.classList.contains('dis')) return; el.textContent = 'Sending…'; el.classList.add('dis'); el.classList.remove('prom');
  setTimeout(() => {
    if (S.sendFail) { S.sendFail = false; const t = stack[stack.length - 1]; if (t.name !== 'contact') return; el.textContent = 'Send message'; el.classList.remove('dis'); el.classList.add('prom'); t.el.querySelector('#ctFail').hidden = false; return; }
    if (stack[stack.length - 1].name === 'contact') back(); setTimeout(() => toast('Message sent. We’ll reply by email.', { tall: true, ms: 4500 }), 450);
  }, 900);
};

/* =====================================================================================================
   PM 10/12/2026 — P2 and P3 drafts (man-can-ve-cho-designer.md, items 11 to 24; DR12 to DR26). Same rules as above:
   sample copy in English, sentence case; one "PM draft · REQ-n" tag per item in pm.js (group Draft). Item 25 (Android) is a Figma-only set, no draft.
   Glance table (people are app users):
   | Screen / state            | Who, when                                   | One thing in 2 s                      | Recedes                    |
   | Onboarding, gift, ATT     | New user, first open                        | What Spark makes + the free coins     | Everything else            |
   | Update / maintenance      | Anyone while the switch is on               | Why the app is closed + what to do    | The app                    |
   | Photo check reasons       | Creator after adding a photo                | Why the photo failed + how to fix it  | Price line                 |
   | Create blocked            | Creator tapping Create                      | Why nothing started, coins untouched  | Settings bar               |
   | Content rejected          | Creator whose run was declined              | Refunded + what to change             | Share row                  |
   | Deep link / push          | Anyone arriving from outside                | The exact template or tool            | Home                       |
   | Help, Trust, Terms        | Anyone with a question                      | The answer, then Contact us           | Settings rows              |
   | Loading, error, offline   | Anyone on a slow or lost connection         | Is it loading, broken or offline      | Content                    | */
const COIN_PRICE0 = Object.assign({}, COIN_PRICE);
Object.assign(S, { offline: false, lang: 'English', notifOff: false, notifSet: { ready: true, tpl: false, offers: false }, blockCreate: '', permDenied: '', offTpl: new Set(), afterGift: null });
/* every Go in pm.js starts from here (base()) so no draft state leaks into the next one */
const WOLF0 = T.wolf && T.wolf.name;
function p23reset() {
  if (T.wolf) T.wolf.name = WOLF0;
  S.offline = false; S.notifOff = false; S.notifSet = { ready: true, tpl: false, offers: false }; S.blockCreate = ''; S.permDenied = ''; S.offTpl = new Set(); S.afterGift = null; S.lang = 'English';
  Object.assign(COIN_PRICE, COIN_PRICE0); document.querySelectorAll('#phone .pmoff').forEach(n => n.remove());
}

/* ---------- 11 · Onboarding, gift box, ATT (REQ-1, REQ-3, REQ-147, REQ-5) ---------- */
const OB = [
  ['AI Video', 'Turn one photo into a short video', 'Pick a template, add your photo, and watch it move.', 'p/12.jpg'],
  ['AI Photo', 'Restyle your selfie in one tap', 'Birthday, portrait, holiday looks and more.', 'img/photo_after.jpg'],
  ['AI Tools', 'Try a new look before you commit', 'Hairstyle, makeup and other tools made for you.', IMG('5a2e1764e8')],
];
SCREENS.onboarding = ({ i = 0 }) => {
  const [k, t, s, img] = OB[i];
  return {
    html: '<div class="abs" style="inset:0;background:#000"><img src="' + img + '" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><div class="abs" style="left:0;top:0;width:100%;height:150px;background:linear-gradient(rgba(0,0,0,.6),transparent)"></div><div class="abs" style="left:0;top:360px;width:100%;bottom:0;background:linear-gradient(transparent,#000 58%)"></div></div>' +
      '<div class="tb"><span class="sp"></span><button class="btn glass" style="height:36px;width:auto;padding:0 16px;font-size:15px;font-weight:600" data-act="obSkip">Skip</button></div>' +
      '<div class="abs" style="left:24px;right:24px;top:556px;text-align:center"><div class="c1" style="font-weight:700;color:var(--n3)">' + k + '</div><div class="t1" style="margin-top:6px">' + t + '</div><div class="sh n5" style="margin-top:8px">' + s + '</div></div>' +
      '<div class="dots abs" style="left:0;right:0;top:722px">' + OB.map((_, j) => '<i class="' + (j === i ? 'on' : '') + '"></i>').join('') + '</div>' +
      '<div class="abs" style="left:16px;right:16px;top:762px"><button class="btn glass prom" style="height:50px;font-weight:600" data-act="obNext">' + (i < 2 ? 'Next' : 'Get started') + '</button></div>'
  };
};
ACT.obNext = () => { const c = stack[stack.length - 1]; if (c.args.i < 2) { c.args.i = (c.args.i || 0) + 1; rerender({ instant: true }); } else finishOnboarding(); };
ACT.obSkip = () => finishOnboarding();
function finishOnboarding() { S.coins = 0; S.afterGift = attBox; S.tab = 'video'; reset('tab_video'); setTimeout(giftReceived, 550); } /* the gift box opens at once and cannot be closed; coins are added only by Claim (REQ-147) */
function attBox() { /* iOS system box (REQ-5): shown only to fix the order, not drawn by the designer */
  alertBox({ title: '“Spark” would like permission to track you across apps and websites owned by other companies', msg: 'Your data will be used to deliver personalized ads to you.', acts: [{ t: 'Ask App Not to Track' }, { t: 'Allow', cls: 'def' }] });
}

/* ---------- 12 · Force update and maintenance (REQ-6) ---------- */
const fullState = (img, title, msg, note, btn, act) => ({ html: '<div class="abs" style="inset:0;background:#000"></div><div class="abs" style="left:32px;right:32px;top:250px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px"><img src="' + img + '" style="width:72px;height:72px;margin-bottom:4px" alt=""><div class="t2">' + title + '</div><div class="sh n5">' + msg + '</div><div class="fn n5">' + note + '</div></div><div class="abs" style="left:16px;right:16px;top:762px"><button class="btn glass prom" style="height:50px;font-weight:600" data-act="' + act + '">' + btn + '</button></div>' });
SCREENS.forceUpdate = () => fullState('img/lg_risk.png', 'Update Spark to keep going', 'This version is no longer supported. Update to the latest version to keep creating.', 'Creations in progress keep running while you update.', 'Update', 'storeOpen');
SCREENS.maintenance = () => fullState('img/lg_risk.png', 'Spark is under maintenance', 'We’re making Spark better. We expect to be back around 3:00 PM.', 'Creations in progress keep running.', 'Check again', 'maintCheck');
ACT.storeOpen = () => toast('Opens the App Store', { icon: '', ms: 3000 });
ACT.maintCheck = () => toast('Still under maintenance. Back around 3:00 PM.', { icon: '', tall: true, ms: 3500 });

/* ---------- 13 · Photo check: reasons and "couldn't check" (REQ-105, REQ-79, REQ-23) ----------
   st.check stays 'ok' | 'bad' | 'checking' (Long's code reads it); the reason lives in st.why[i]: face | child | celeb | count | frame | blur | error */
function chkInfo(st, i) {
  const k = (st.why && st.why[i]) || 'face', tool = isTool(st);
  const M = {
    face: ['No clear face', 'Try one person<br>facing the camera'],
    child: ['Child in photo', 'Spark can’t use photos<br>of children'],
    celeb: ['Well-known person', 'Use your own photo,<br>not a public figure'],
    count: ['Wrong number of people', 'Use a photo with<br>only you in it'],
    frame: ['Wrong framing', tool ? 'Show your full body,<br>head to toe' : 'Show your face and<br>shoulders'],
    blur: ['Photo is blurry', 'Use a sharp photo<br>in good light'],
    error: ['Couldn’t check', 'Something went wrong.<br>Your coins are safe']
  }[k] || ['No clear face', 'Try one person<br>facing the camera'];
  return { label: M[0], fix: M[1], tech: k === 'error' };
}
ACT.checkRetry = el => { const st = curSetup(); const i = +el.dataset.i || 0; const img = st.photos[i]; if (!img) return; st.slot = i; if (st.why) st.why[i] = ''; setPhoto(img); };

/* ---------- 14 · Crop: locked frame, re-pick with another ratio, ratio changed after the check (REQ-104, REQ-18) ---------- */
const _crop = SCREENS.crop;
SCREENS.crop = a => { const r = _crop(a); if (a.note) r.html += '<div class="abs glass dark" style="left:16px;right:16px;top:126px;border-radius:20px;padding:10px 14px;font-size:15px;line-height:20px;font-weight:600;z-index:5">' + a.note + '</div>'; return r; };
const _saveSettings = ACT.saveSettings;
ACT.saveSettings = () => { /* PM 10/12 (REQ-104, C5): a new ratio after the photo passed the check means crop again and check again; the old photo leaves the card until it is cropped */
  const top = stack[stack.length - 1]; const st = SETUP[top.el.dataset.key]; const d = st && st.draft;
  const changed = !!(st && d && d.ratio && d.ratio !== st.ratio && st.photos.some(Boolean));
  _saveSettings(); if (!changed) return;
  st.recrop = st.photos.map((p, i) => p ? [i, p] : null).filter(Boolean); st.photos = st.photos.map(() => null); st.check = st.check.map(() => ''); if (st.why) st.why = [];
  setTimeout(() => nextRecrop(st), 650);
};
function nextRecrop(st) {
  if (!st.recrop || !st.recrop.length) return; const [i, img] = st.recrop.shift(); st.slot = i;
  go('crop', { img, ratio: st.ratio, note: 'Ratio changed to ' + st.ratio + '. Crop your photo again so we can check it.' + (st.people === 2 ? ' (' + (i + 1) + ' of 2)' : '') });
}
const _cropSave = ACT.cropSave;
ACT.cropSave = el => { _cropSave(el); const top = stack[stack.length - 1]; const st = top && top.el && SETUP[top.el.dataset.key]; if (st && st.recrop && st.recrop.length) setTimeout(() => nextRecrop(st), 900); };

/* ---------- 15 · Photo and camera access denied (REQ-24) ---------- */
function permSheet(kind) {
  const cam = kind === 'camera';
  sheet({ title: cam ? 'Camera access is off' : 'Photo access is off', html: '<div style="display:flex;flex-direction:column;gap:16px;padding-bottom:8px"><div class="sh n5">' + (cam ? 'Spark needs your camera to take a selfie.' : 'Spark needs your photos to add one.') + ' Turn it on in your phone’s Settings.</div><button class="btn glass prom" style="height:50px" data-act="openOsSettings">Open Settings</button><div class="fn n5 ctr">You can still use photos you uploaded to Spark.</div><button class="btn glass" style="height:50px" data-act="pickUploads">Choose from uploads</button></div>' });
}
ACT.openOsSettings = () => toast('Opens your phone’s Settings', { icon: '', ms: 3000 });
ACT.pickUploads = () => {
  closeSheet(); setTimeout(() => {
    const list = GAL_UPLOADS.length ? GAL_UPLOADS : [];
    sheet({ title: 'Your uploads', html: list.length ? '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin:0 -16px 16px">' + list.map(h => '<button data-act="pickLib" data-v="' + h + '" style="aspect-ratio:1;overflow:hidden"><img src="' + IMG(h) + '" style="width:100%;height:100%;object-fit:cover" alt=""></button>').join('') + '</div>' : '<div class="sh n5 ctr" style="padding:24px 16px 32px">No uploads yet. Photos you add in Spark show up here.</div>' });
  }, 300);
};
const _selfie = ACT.selfie, _library = ACT.library;
ACT.selfie = () => { if (S.permDenied === 'camera') { closeSheet(); setTimeout(() => permSheet('camera'), 320); return; } _selfie(); };
ACT.library = () => { if (S.permDenied === 'photos') { closeSheet(); setTimeout(() => permSheet('photos'), 320); return; } _library(); };

/* ---------- 16 · Create blocked (REQ-46, REQ-56) and 1-hour auto cancel ---------- */
const _doCreate = ACT.doCreate;
ACT.doCreate = () => {
  if (S.offline) return offlineBox();
  const k = S.blockCreate; if (!k) return _doCreate();
  const st = curSetup(), t = T[st.id], vid = isVid(t);
  if (k === 'limit') alertBox({ icon: ERR_IMG, title: 'Too many creations in progress', msg: (vid ? 'You can have up to 3 videos in progress.' : 'You can have up to 6 photos in progress.') + ' Wait for one to finish, then try again. Nothing was charged.', h: true, acts: [{ t: 'Close' }, { t: 'Go to Queue', cls: 'def', fn: () => { S.blockCreate = ''; S.galleryTab = 'queue'; reset('tab_gallery'); } }] });
  else if (k === 'price') { const up = vid ? 20 : 10, now = priceOf(st) + up; alertBox({ icon: ERR_IMG, title: 'The price changed', msg: 'This now costs ' + now + ' coins. Nothing was charged. Check the new price, then tap Create again.', acts: [{ t: 'OK', cls: 'def', fn: () => { S.blockCreate = ''; if (vid) COIN_PRICE[st.dur === 'Long' ? 'long' : 'short'] += up /* PM 25/12 (REQ-17) */; else COIN_PRICE[t.tool ? 'tool' : 'photo'] += up; refreshCreate(); } }] }); }
  else if (k === 'off') alertBox({ icon: ERR_IMG, title: 'This template isn’t available', msg: 'It was turned off a moment ago. Nothing was charged.', h: true, acts: [{ t: 'Close' }, { t: 'Browse templates', cls: 'def', fn: () => { S.blockCreate = ''; reset(vid ? 'tab_video' : 'tab_photo'); } }] });
  else if (k === 'pack') alertBox({ icon: ERR_IMG, title: 'This template changed', msg: 'Its photo requirements changed. Add your photo again so we can check it. Nothing was charged.', acts: [{ t: 'Add photo', cls: 'def', fn: () => { S.blockCreate = ''; st.photos = st.photos.map(() => null); st.check = st.check.map(() => ''); refreshCreate(); } }] });
};

/* ---------- 17 · Content rejected: its own error screen, with a reason (REQ-33) ---------- */
const _result = SCREENS.result;
SCREENS.result = a => { const r = _result(a); if (a.failed && a.rejected) r.html = r.html.replace('Something went wrong on our side. Please try again.', 'The AI provider declined this photo. It may show restricted content. Try a different photo.').replace(/Couldn't make your (video|photo)/, 'Content not allowed'); return r; };

/* ---------- 18 · Deep links and push (REQ-70, REQ-42) ---------- */
const linkOff = () => { S.tab = 'video'; reset('tab_video'); setTimeout(() => toast('That template isn’t available anymore.', { icon: '', tall: true, ms: 5000 }), 500); };
const pushBanner = () => toast('<b>Spark</b><br>Neon Run is ready. Tap to watch.', { icon: 'bell', act: 'Open', fn: () => go('result', { id: 'neon' }), tall: true, ms: 12000 });

/* ---------- 19 · Bookmarks: turned-off template, saved Tools item (REQ-11, REQ-114) ---------- */
ACT.colOff = () => toast('This template is turned off right now. You can remove it or keep it.', { icon: '', tall: true, ms: 4500 });
ACT.colTool = el => { /* PM 17/12: mở màn của công cụ với đúng item đã lưu được chọn sẵn; item không có trong màn mẫu thì mở Create */
  const t = T[el.dataset.v], n = presetName(t), grp = presetGrp(n);
  if (!grp) { T.wolf.name = n; return go('create', { id: 'wolf' }); }
  if (grp === 'hair') S.hairPreset = n; else S['preset_' + grp] = n; go('hairDetail', { grp });
};
function presetSaved(id, on) { /* PM 17/12 (REQ-11, REQ-114): the saved item goes into Default collection, (PM 23/12: nhãn Tool Đã bỏ, chỉ có tab Tool trong collection) */
  const d = S.collections.find(c => c.def); if (!d) return; const i = d.items.indexOf(id); if (on && i < 0) d.items.unshift(id); if (!on && i >= 0) d.items.splice(i, 1);
}

/* ---------- 20 · Notification sheet: device off, saved toggles (REQ-44, REQ-41, REQ-42) ---------- */
ACT.notif = () => {
  const n = S.notifSet, off = S.notifOff;
  const row = (k, l) => '<div class="row">' + l + '<span class="r"><button class="tog ' + (n[k] ? 'on' : '') + '" data-act="notifTog" data-k="' + k + '" aria-label="' + l + '"></button></span></div>';
  sheet({ title: 'Notification', html: (off ? '<div style="display:flex;flex-direction:column;gap:12px;padding:0 0 16px"><div class="hl">Notifications are off for Spark</div><div class="sh n5">Turn them on in your phone’s Settings to hear when a creation is ready, and about new templates and offers.</div><button class="btn glass prom" style="height:50px" data-act="openOsSettings">Open Settings</button></div>' : '') + '<div class="grp noic" style="' + (off ? 'opacity:.4;pointer-events:none' : '') + '">' + row('ready', 'When a creation is ready') + row('tpl', 'New templates') + row('offers', 'Offers &amp; gifts') + '</div>' });
};
ACT.notifTog = el => { const k = el.dataset.k; S.notifSet[k] = !S.notifSet[k]; el.classList.toggle('on', S.notifSet[k]); };
const _notifyOn = ACT.notifyOn;
ACT.notifyOn = el => { if (S.notifOff) return alertBox({ title: 'Notifications are off', msg: 'Turn them on in your phone’s Settings to hear when it’s ready.', h: true, acts: [{ t: 'Not now' }, { t: 'Open Settings', cls: 'def', fn: () => ACT.openOsSettings() }] }); _notifyOn(el); };

/* ---------- 21 · Help Center, Trust Center, Terms and Policies (REQ-145) ---------- */
const INFO_HEAD = ttl => '<div class="abs" style="left:0;top:0;width:100%;height:120px;background:linear-gradient(#000 60%,transparent);pointer-events:none;z-index:29"></div><div class="tb">' + backBtn() + '<div class="ttl">' + ttl + '</div></div>';
const FAQ = [
  ['How do coins work?', 'Each creation costs coins, and the price is shown before you tap Create. Plan coins reset each billing period. Coin packs never expire.'],
  ['What if a creation fails?', 'The coins held for it go back to your balance, and Coin history shows a Refund line.'],
  ['Why was my photo not accepted?', 'We check for one clear face, and we don’t accept photos of children or well-known people. Pick another photo and try again.'],
  ['How do I cancel my plan?', 'Cancel in the App Store or Google Play. You keep your plan and its coins until the period ends. Profile › Manage plan opens your store page.'],
  ['Where are my creations?', 'In Gallery: Queue while they are being made, then Video or Image.'],
  ['How do I delete my data?', 'Profile › Delete my data removes your creations, uploads and saved templates. Delete account removes the account too.'],
];
const TRUST = [
  ['Your photos', 'Your photo is sent to third-party AI providers only to make your result. Your original photo is deleted within 24 hours.'],
  ['Your consent', 'You agree before your first photo is sent. You can withdraw in Profile › AI photo sharing at any time.'],
  ['Who can use Spark', 'Spark is for people 18 and older, or of legal age where they live.'],
  ['Reporting', 'Report a template from the feed, or a creation from the Gallery viewer. We review every report.'],
  ['Your data', 'Delete my data removes your creations, uploads and saved templates. Delete account removes the account.'],
];
SCREENS.infoPage = ({ k = 'help' }) => {
  const cardS = 'border-radius:20px;background:var(--a100);padding:16px';
  let body, ttl;
  if (k === 'help') { ttl = 'Help Center'; body = '<div class="grp noic" style="border-radius:20px;overflow:hidden">' + FAQ.map(([q, a]) => '<details class="pmfaq"><summary>' + q + '<span class="r">' + ic('chev') + '</span></summary><div class="fn n5" style="padding:0 16px 16px;line-height:20px">' + a + '</div></details>').join('') + '</div><div style="' + cardS + ';display:flex;flex-direction:column;gap:12px"><div><div class="shs">Still need help?</div><div class="fn n5" style="margin-top:2px">Tell us what happened. We reply by email.</div></div><button class="btn glass prom" style="height:48px" data-act="contact">Contact us</button></div>'; }
  else if (k === 'trust') { ttl = 'Trust Center'; body = TRUST.map(([h, t]) => '<div style="' + cardS + '"><div class="shs">' + h + '</div><div class="sh n5" style="margin-top:6px">' + t + '</div></div>').join(''); }
  else { ttl = 'Terms and Policies'; body = '<div class="grp noic" style="border-radius:20px"><button class="row" data-act="legalDoc" data-v="terms">Terms of use<span class="r">' + ic('chev') + '</span></button><button class="row" data-act="legalDoc" data-v="privacy">Privacy policy<span class="r">' + ic('chev') + '</span></button></div><div class="fn n5" style="padding:0 4px">Last updated Dec 10, 2026. Sample text, the final wording ships with the release.</div>'; }
  return { html: '<div class="scroll"><div style="padding:124px 16px 48px;display:flex;flex-direction:column;gap:16px">' + body + '</div></div>' + INFO_HEAD(ttl) };
};
SCREENS.legalDoc = ({ v = 'terms' }) => {
  const terms = v === 'terms';
  return { html: '<div class="scroll"><div style="padding:124px 20px 48px;display:flex;flex-direction:column;gap:14px"><div class="t3">' + (terms ? 'Terms of use' : 'Privacy policy') + '</div><div class="fn n5">Last updated Dec 10, 2026</div>' + (terms ? ['1. Using Spark', '2. Your photos and results', '3. Coins and plans', '4. Reporting and removal'] : ['1. What we collect', '2. Who we share it with', '3. How long we keep it', '4. Your choices']).map(h => '<div class="shs" style="margin-top:8px">' + h + '</div><div class="sh n5">Sample text. The final wording is added before release.</div>').join('') + '</div></div>' + INFO_HEAD(terms ? 'Terms of use' : 'Privacy policy') };
};
ACT.infoPage = el => go('infoPage', { k: el.dataset.v });
ACT.legalDoc = el => go('legalDoc', { v: el.dataset.v });

/* ---------- 22 · Loading, error, offline (REQ-67, REQ-68) ---------- */
const sk = (w, h, r) => '<i style="width:' + w + ';height:' + h + 'px;border-radius:' + (r || 16) + 'px"></i>';
function stateHtml(kind, shape) {
  if (shape === 'net') return '<div class="pmstate pmnet abs" style="inset:0;z-index:20;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8px;padding:0 32px 40px"><img src="img/lg_error.png" style="width:56px;height:56px;margin-bottom:8px" alt=""><div class="t3">No internet connection</div><div class="sh n5">Check your Wi‑Fi or cellular data and try again. Your coins and creations are safe.</div><button class="btn glass prom" style="width:auto;height:48px;padding:0 28px;margin-top:16px" data-act="stateRetry" data-v="home">Try again</button></div>'; /* PM 22/12 (REQ-68): Figma 2861:156, mở app hoặc đổi tab khi chưa tải được gì */
  if (kind === 'skel') {
    const card = '<div style="display:flex;flex-direction:column;gap:8px;flex:none">' + sk('160px', 252, 12) + sk('110px', 14, 7) + '</div>';
    if (shape === 'grid') return '<div class="pmstate pmskel abs" style="inset:0;z-index:20;background:#000;padding:124px 0 0"><div style="display:flex;gap:8px;padding:0 16px">' + sk('64px', 36, 18) + sk('72px', 36, 18) + sk('72px', 36, 18) + sk('96px', 36, 18) + '</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin-top:24px">' + Array(12).fill(sk('100%', 160, 0)).join('') + '</div></div>';
    return '<div class="pmstate pmskel abs" style="inset:0;z-index:20;background:#000"><div style="padding:0">' + sk('100%', 480, 0) + '</div><div style="display:flex;gap:8px;padding:16px">' + sk('120px', 36, 18) + sk('96px', 36, 18) + sk('72px', 36, 18) + '</div><div style="display:flex;gap:12px;padding:8px 16px">' + card + card + card + '</div></div>';
  }
  const copy = { home: ['Couldn’t load templates', 'Check your connection and try again.'], grid: ['Couldn’t load your creations', 'Check your connection and try again.'], coins: ['Couldn’t load your coin history', 'Your coins are safe. Check your connection and try again.'] }[shape];
  return '<div class="pmstate abs" style="inset:0;z-index:20;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8px;padding:0 32px 80px"><img src="img/lg_error.png" style="width:56px;height:56px;margin-bottom:8px" alt=""><div class="t3">' + copy[0] + '</div><div class="sh n5">' + copy[1] + '</div><button class="btn glass prom" style="width:auto;height:48px;padding:0 28px;margin-top:16px" data-act="stateRetry" data-v="' + shape + '">Try again</button></div>';
}
function showState(kind, shape) { const top = stack[stack.length - 1]; if (!top) return; top.el.querySelectorAll('.pmstate').forEach(n => n.remove()); top.el.insertAdjacentHTML('beforeend', stateHtml(kind, shape)); }
ACT.stateRetry = el => { const shape = el.dataset.v; showState('skel', shape === 'grid' ? 'grid' : 'home'); setTimeout(() => { const top = stack[stack.length - 1]; top && top.el.querySelectorAll('.pmstate').forEach(n => n.remove()); }, 1600); };
function offlineBanner() {
  const p = $phone(); p.querySelectorAll('.pmoff').forEach(n => n.remove()); S.offline = true;
  const d = document.createElement('div'); d.className = 'pmoff'; d.setAttribute('role', 'status');
  d.innerHTML = '<span style="color:var(--orange);font-size:18px;display:flex">' + ic('warn') + '</span><span style="flex:1">You’re offline. Showing what you loaded earlier.</span><button data-act="offRetry">Try again</button>'; p.appendChild(d);
}
ACT.offRetry = () => { const b = document.querySelector('#phone .pmoff button'); if (b) b.textContent = 'Checking…'; setTimeout(() => { document.querySelectorAll('#phone .pmoff').forEach(n => n.remove()); S.offline = false; toast('You’re back online', { icon: '', ms: 2500 }); }, 1100); };
/* PM 22/12 (REQ-68, REQ-67): chữ và nút theo Figma 2861:518, giữ câu chưa bị trừ coin */
function offlineBox() { alertBox({ icon: ERR_IMG, title: 'No internet connection', msg: 'Check your Wi‑Fi or cellular data, then try again. Nothing was charged.', h: true, acts: [{ t: 'Settings', fn: () => toast('Opening Settings…', { icon: '' }) }, { t: 'Try again', cls: 'def', fn: () => ACT.offRetry() }] }); }

/* ---------- 24 · App language: the text really changes (REQ-143); hero Photo carousel lives in tabs.js ---------- */
const I18N = {
  'Tiếng Việt': { Video: 'Video', Photo: 'Ảnh', Tools: 'Công cụ', Gallery: 'Thư viện', Queue: 'Hàng chờ', Image: 'Ảnh', Uploads: 'Đã tải lên', Bookmarks: 'Đã lưu', Preferences: 'Tùy chọn', 'App language': 'Ngôn ngữ ứng dụng', Notification: 'Thông báo', 'Coin history': 'Lịch sử xu', 'Share the app': 'Chia sẻ ứng dụng', 'Delete my data': 'Xóa dữ liệu của tôi', 'Delete account': 'Xóa tài khoản', 'Plan & privacy': 'Gói và quyền riêng tư', 'Restore purchases': 'Khôi phục giao dịch mua', 'AI photo sharing': 'Chia sẻ ảnh cho AI', 'Feedback & about': 'Phản hồi và giới thiệu', 'Contact us': 'Liên hệ', 'Help Center': 'Trung tâm trợ giúp', 'Trust Center': 'Trung tâm tin cậy', 'Terms and Policies': 'Điều khoản và chính sách', 'Clear cache': 'Xóa bộ nhớ đệm', Version: 'Phiên bản', Create: 'Tạo', 'Try again': 'Thử lại', 'Choose a photo': 'Chọn ảnh', 'Take a selfie': 'Chụp ảnh selfie', 'Photo library': 'Thư viện ảnh', 'Go Pro': 'Nâng cấp Pro', 'Get more coins': 'Nhận thêm xu', 'Keep browsing': 'Tiếp tục xem', 'Go to Queue': 'Đến hàng chờ', 'Try it!': 'Thử ngay!', 'Try now': 'Thử ngay', 'Save to Album': 'Lưu vào album', 'Manage plan': 'Quản lý gói' },
  '日本語': { Video: '動画', Photo: '写真', Tools: 'ツール', Gallery: 'ギャラリー', Queue: 'キュー', Image: '画像', Uploads: 'アップロード', Bookmarks: 'ブックマーク', Preferences: '設定', 'App language': 'アプリの言語', Notification: '通知', 'Coin history': 'コイン履歴', 'Share the app': 'アプリをシェア', 'Delete my data': 'データを削除', 'Delete account': 'アカウントを削除', 'Plan & privacy': 'プランとプライバシー', 'Restore purchases': '購入を復元', 'AI photo sharing': 'AIへの写真共有', 'Feedback & about': 'フィードバックと情報', 'Contact us': 'お問い合わせ', 'Help Center': 'ヘルプセンター', 'Trust Center': 'トラストセンター', 'Terms and Policies': '利用規約とポリシー', 'Clear cache': 'キャッシュを消去', Version: 'バージョン', Create: '作成', 'Try again': 'もう一度', 'Choose a photo': '写真を選択', 'Take a selfie': '自撮りする', 'Photo library': 'フォトライブラリ', 'Go Pro': 'Proにする', 'Get more coins': 'コインを追加', 'Keep browsing': '閲覧を続ける', 'Go to Queue': 'キューへ', 'Try it!': '試す', 'Try now': '今すぐ試す', 'Save to Album': 'アルバムに保存', 'Manage plan': 'プランを管理' },
  'Español': { Video: 'Video', Photo: 'Foto', Tools: 'Herramientas', Gallery: 'Galería', Queue: 'Cola', Image: 'Imagen', Uploads: 'Subidas', Bookmarks: 'Guardados', Preferences: 'Preferencias', 'App language': 'Idioma de la app', Notification: 'Notificaciones', 'Coin history': 'Historial de monedas', 'Share the app': 'Compartir la app', 'Delete my data': 'Borrar mis datos', 'Delete account': 'Eliminar cuenta', 'Plan & privacy': 'Plan y privacidad', 'Restore purchases': 'Restaurar compras', 'AI photo sharing': 'Compartir fotos con IA', 'Feedback & about': 'Comentarios e información', 'Contact us': 'Contáctanos', 'Help Center': 'Centro de ayuda', 'Trust Center': 'Centro de confianza', 'Terms and Policies': 'Términos y políticas', 'Clear cache': 'Borrar caché', Version: 'Versión', Create: 'Crear', 'Try again': 'Intentar de nuevo', 'Choose a photo': 'Elige una foto', 'Take a selfie': 'Tomar un selfie', 'Photo library': 'Fototeca', 'Go Pro': 'Hazte Pro', 'Get more coins': 'Obtener más monedas', 'Keep browsing': 'Seguir explorando', 'Go to Queue': 'Ir a la cola', 'Try it!': '¡Pruébalo!', 'Try now': 'Probar ahora', 'Save to Album': 'Guardar en el álbum', 'Manage plan': 'Gestionar plan' },
  'Português': { Video: 'Vídeo', Photo: 'Foto', Tools: 'Ferramentas', Gallery: 'Galeria', Queue: 'Fila', Image: 'Imagem', Uploads: 'Envios', Bookmarks: 'Salvos', Preferences: 'Preferências', 'App language': 'Idioma do app', Notification: 'Notificações', 'Coin history': 'Histórico de moedas', 'Share the app': 'Compartilhar o app', 'Delete my data': 'Excluir meus dados', 'Delete account': 'Excluir conta', 'Plan & privacy': 'Plano e privacidade', 'Restore purchases': 'Restaurar compras', 'AI photo sharing': 'Compartilhamento de fotos com IA', 'Feedback & about': 'Feedback e sobre', 'Contact us': 'Fale conosco', 'Help Center': 'Central de ajuda', 'Trust Center': 'Central de confiança', 'Terms and Policies': 'Termos e políticas', 'Clear cache': 'Limpar cache', Version: 'Versão', Create: 'Criar', 'Try again': 'Tentar de novo', 'Choose a photo': 'Escolha uma foto', 'Take a selfie': 'Tirar uma selfie', 'Photo library': 'Biblioteca de fotos', 'Go Pro': 'Seja Pro', 'Get more coins': 'Obter mais moedas', 'Keep browsing': 'Continuar navegando', 'Go to Queue': 'Ir para a fila', 'Try it!': 'Experimente!', 'Try now': 'Testar agora', 'Save to Album': 'Salvar no álbum', 'Manage plan': 'Gerenciar plano' },
};
function trText(root) {
  const d = I18N[S.lang]; if (!d) return; const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) { const t = n.nodeValue.trim(); if (t && d[t]) n.nodeValue = n.nodeValue.replace(t, d[t]); }
}
function rebuildAll() { stack.forEach(s => { const old = s.el, el = build(s.name, s.args); el.style.display = old.style.display; old.replaceWith(el); s.el = el; mountEl(el); }); }
ACT.lang = () => sheet({ title: 'App language', html: '<div class="grp noic">' + ['English', 'Tiếng Việt', '日本語', 'Español', 'Português'].map(l => '<button class="row" data-act="langPick" data-v="' + l + '">' + l + (l === S.lang ? '<span class="r" style="color:var(--lime)">' + ic('check') + '</span>' : '') + '</button>').join('') + '</div>' });
ACT.langPick = el => { S.lang = el.dataset.v; closeSheet(); setTimeout(() => { rebuildAll(); trText($phone()); }, 250); };
new MutationObserver(m => { if (S.lang === 'English') return; m.forEach(x => x.addedNodes.forEach(n => { if (n.nodeType === 1 && n.id !== 'pmlayer' && !n.closest('#pmlayer')) trText(n); })); }).observe($phone(), { childList: true, subtree: true });

/* ---------- 26 · Gallery viewer: Remake shows its price and opens that creation's own template (REQ-111, N13) ---------- */
const REMAKE_ID = { 'Neon Corridor': 'neon' }; /* gallery sample titles that are not template names: map to the template id (REQ-111) */
function remakeId() { const a = stack[stack.length - 1].args || {}; const vid = a.kind === 'video'; if (REMAKE_ID[a.title]) return REMAKE_ID[a.title]; return Object.keys(T).find(k => T[k].name === a.title && !T[k].tool && isVid(T[k]) === vid) || (vid ? 'neon' : 'lavender'); }
ACT.galRemake = () => go('create', { id: remakeId() });
