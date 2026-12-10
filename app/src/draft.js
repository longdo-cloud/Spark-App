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
   | Contact us                | Anyone with a problem, from More, Paywall or Profile   | The message box                            | The attached IDs                 |
   | Result ⋯ menu             | Maker who just got a result                            | Save / Try again stay primary              | Remake, Delete, Report           | */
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
function payReminder() {
  if (!S.pro || !S.payIssue) return '';
  return '<div role="alert" style="margin:12px 1px 0;border-radius:20px;padding:14px 16px;background:var(--orange20);box-shadow:inset 0 0 0 1px rgba(255,159,10,.4);display:flex;gap:12px;align-items:flex-start"><span style="color:var(--orange);font-size:20px;margin-top:1px">' + ic('warn') + '</span><span style="flex:1"><span class="shs" style="display:block">We couldn’t renew your ' + S.plan + ' plan</span><span class="fn" style="display:block;margin-top:2px;color:rgba(255,255,255,.75)">Update your payment method in App Store or Google Play. You can keep using your plan coins while we retry.</span><button data-act="storePage" data-v="payment" style="margin-top:8px;font-size:15px;font-weight:600;color:#fff;text-decoration:underline">Update payment</button></span></div>';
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
        (sched && !cx ? '<div class="fn" style="margin-top:12px;color:rgba(255,255,255,.75)">Switches to ' + sched + ' on ' + S.planReset + '. You keep ' + cur + ' until then.</div>' : '')) + '</div>' +
      '<div style="display:flex;flex-direction:column;gap:12px"><div class="hl">Change plan</div>' + card('<div style="display:flex;align-items:baseline;justify-content:space-between"><span class="shs">' + oth + '</span><span class="shs">' + O.price + ' per ' + O.per + '</span></div><div class="fn n5" style="margin-top:2px">' + fmt(O.coins) + ' coins per ' + O.per + '</div>' +
        '<button class="btn glass m ' + (sched || cx ? 'dis' : '') + '" style="margin-top:14px" data-act="switchPlan" data-v="' + oth + '">' + (cx ? 'Plan is cancelled' : sched ? 'Scheduled for ' + S.planReset : 'Switch to ' + oth) + '</button>') +
        '<div class="fn n5" style="padding:0 4px">' + (cx ? '' : cur === 'Weekly' ? 'Starts now. Your plan coins become 2,500, minus the coins you used this week.' : 'Starts when your current period ends. No coins are taken away.') + '</div></div>' +
      (S.payIssue ? '<div role="alert" class="fn" style="padding:10px 12px;border-radius:12px;background:var(--orange20);font-weight:600">We couldn’t renew your plan. <button data-act="storePage" data-v="payment" style="font:inherit;text-decoration:underline">Update payment</button></div>' : '') + '<div style="display:flex;flex-direction:column;gap:12px">' + (cx ? '' : '<div class="grp noic" style="border-radius:20px"><button class="row" data-act="storePage" data-v="cancel">Cancel plan<span class="r">Opens your store ' + ic('chev') + '</span></button></div>') +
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
  acts: [{ t: 'Delete account', cls: 'des', fn: () => { setFirstUse(true); S.coins = 0; S.payIssue = false; S.planNext = ''; S.planCancelled = false; reset('tab_gallery'); setTimeout(() => { go('profile'); toast('Account deletion requested. It finishes within 24 hours.', { icon: '', tall: true, ms: 5000 }); }, 150); /* the device goes back to a guest with no creations, saved templates or profile */ } }, { t: 'Cancel' }]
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
ACT.copySupportId = () => toast((S.signedIn ? 'Spark ID' : 'User ID') + ' copied', { icon: '' });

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

/* ---------- Result ⋯ menu (draft asked by the PM 10/12; REQ-28 lists no ⋯, REQ-31 puts Report in the Gallery viewer): Remake, Delete, Report ---------- */
ACT.resultMore = () => {
  const el = stack[stack.length - 1].el; const old = el.querySelector('.gmenu'); if (old) { old.remove(); return; }
  const m = document.createElement('div'); m.className = 'gmenu glass dark abs';
  m.style.cssText = 'left:148px;top:120px;width:238px;border-radius:24px;padding:10px 0;z-index:60;animation:pop .2s var(--ease) both;transform-origin:top right';
  m.innerHTML = [['retry', 'Remake', 'resultRemake'], ['trash', 'Delete', 'resultDelete'], ['flag', 'Report', 'galReport']].map(([i, l, a]) => '<button data-act="' + a + '" style="width:100%;height:40px;display:flex;align-items:center;gap:8px;padding:0 22px;font-size:17px;' + (a === 'resultDelete' ? 'color:#ff4245' : '') + '"><span style="width:28px;display:flex;justify-content:center;font-size:16px">' + ic(i) + '</span>' + l + '</button>').join('');
  el.appendChild(m); setTimeout(() => el.addEventListener('click', function off(e) { if (!m.contains(e.target) || e.target.closest('button')) { setTimeout(() => m.remove(), 0); el.removeEventListener('click', off); } }), 0);
};
ACT.resultRemake = () => { const id = stack[stack.length - 1].args.id || 'neon'; go('create', { id, people: (T[id] || {}).people || 1 }); }; /* Remake = Create of the same template with an empty photo slot; Try again re-runs with the same photo */
ACT.resultDelete = () => galAlert('Delete this creation?', 'It’ll be removed from your Gallery on all your devices. This can’t be undone.', 'Delete', 'Cancel', () => { const id = stack[stack.length - 1].args.id || 'neon'; if (isVid(T[id] || T.neon)) { if (GAL_VIDEO[0]) GAL_VIDEO[0][1].shift(); } else GAL_IMAGE.shift(); /* sample data: the latest creation leaves the Gallery */ ACT.resultBack(); setTimeout(() => toast('Deleted 1 item'), 500); });
