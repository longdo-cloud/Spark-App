/* Flow · Tools tab → Hairstyle — Figma 1030:42222 (02 Hairstyle detail; 03–09 reuse the shared create flow with T.wolf) */
const HAIR_PRESETS = ['Pixie Cut', 'Bob', 'Wolf Cut', 'Beach Waves', 'Curtain Bangs', 'Space Buns'];
const HAIR_CROP = [[.0302, 0], [.3635, 0], [.6969, 0], [.0302, .5], [.3635, .5], [.6969, .5]]; // Figma CROP offsets on sprite 2b00d32991 (scale .2728 × .5)
S.hairPreset = 'Wolf Cut';
/* PM 10/12/2026 (REQ-95, REQ-96): each Tools row opens the preset screen of its own group; the prototype has one create flow (T.wolf), so every group's presets feed it */
const TOOL_GROUPS = {
  hair: { title: 'Hairstyles', /* PM 22/12 (REQ-152) */ sub: 'Preview a new cut before the salon', presets: HAIR_PRESETS },
  beauty: { title: 'Beauty tools', sub: 'Retouch your face and skin in one tap', presets: ['Double Eyelids', 'V-Line Face', 'Brighten Skin'], thumbs: ['8495a865f8', 'db21aa5772', 'aae04f701a'], ba: ['8495a865f8', 'db21aa5772'] },
  makeup: { title: 'Makeup', sub: 'Try a look before you wear it', presets: ['Soft Glow', 'Soft Glow 2', 'Douyin Doll'], thumbs: ['3f38aee88d', 'd9d50e1ff3', 'f978d182a2'], ba: ['d9d50e1ff3', '3f38aee88d'] },
};
/* PM 17/12/2026 (Thiện chốt): Save ở màn này lưu item đang chọn (Pixie Cut), không lưu cả công cụ. Item vào Default collection cùng template. Trùng tên với item có sẵn trong T thì dùng chung id, để lưu ở lưới hay ở màn này là một. */
const HAIR_IMG = ['hp_pixie', 'hp_bob', 'hp_wolf', 'hp_waves', 'hp_bangs', 'hp_buns'];
T.wolf.pname = 'Wolf Cut'; // T.wolf.name đổi theo luồng Create dùng chung
const presetName = t => t.pname || t.name;
const presetGrp = n => Object.keys(TOOL_GROUPS).find(g => TOOL_GROUPS[g].presets.includes(n));
const curPreset = grp => grp === 'hair' ? S.hairPreset : (S['preset_' + grp] || TOOL_GROUPS[grp].presets[0]);
/* ảnh của item đã lưu = ảnh ở màn chọn kiểu, kể cả khi dùng chung id với lưới */
const presetImg = t => { const g = t.tool && presetGrp(presetName(t)); if (!g) return t.img; const k = TOOL_GROUPS[g].presets.indexOf(presetName(t)); return g === 'hair' ? HAIR_IMG[k] : TOOL_GROUPS[g].thumbs[k]; };
function presetId(grp, name) {
  const hit = Object.keys(T).find(k => T[k].tool && presetName(T[k]) === name); if (hit) return hit;
  const id = 'pst_' + grp + '_' + name.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  if (!T[id]) { const G = TOOL_GROUPS[grp], k = G.presets.indexOf(name); Object.defineProperty(T, id, { enumerable: false, value: { id, name, kind: 'photo', tool: grp, cat: G.title, img: grp === 'hair' ? HAIR_IMG[k] : G.thumbs[k], price: T.wolf.price } }); }
  return id;
}
SCREENS.hairDetail = ({ grp = 'hair' } = {}) => {
  const G = TOOL_GROUPS[grp] || TOOL_GROUPS.hair; const hairG = grp === 'hair'; const cur = hairG ? S.hairPreset : (S['preset_' + grp] || G.presets[0]);
  setToolCtx(TOOL_GROUPS[grp] ? grp : 'hair', cur); /* PM 20/12: ngữ cảnh Create theo preset đang chọn, không rò từ lần trước */
  return {
    html: `<div id="hba" class="abs" style="left:0;top:0;width:402px;height:660px;overflow:hidden;touch-action:pan-y">
      ${hairG ? `<i class="abs" style="left:3px;top:0;width:402px;height:660px;background:url(${IMG('3e95598550')}) 0 -19.6px/804px 679.5px no-repeat"></i>` : `<img class="abs" src="${IMG(G.ba[1])}" alt="" style="left:0;top:0;width:402px;height:660px;object-fit:cover">`}
      <div class="hb-clip abs" style="left:0;top:0;width:178px;height:664px;overflow:hidden">${hairG ? `<i class="abs" style="left:0;top:0;width:402px;height:672px;background:url(${IMG('347b928c97')}) -402px -19.6px/804px 691.4px no-repeat"></i>` : `<img class="abs" src="${IMG(G.ba[0])}" alt="" style="left:0;top:0;width:402px;height:664px;object-fit:cover">`}</div>
      <div class="abs" style="left:0;top:0;width:100%;height:140px;background:linear-gradient(rgba(0,0,0,.6),transparent)"></div>
      <div class="abs" style="left:0;top:487px;width:100%;height:173px;background:linear-gradient(rgba(10,10,13,0),#0a0a0d)"></div>
      <span class="abs shs" style="left:16px;top:484px;height:26px;padding:0 12px;border-radius:1000px;background:rgba(255,255,255,.12);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);display:flex;align-items:center;font-size:13px">Before</span>
      <span class="abs shs" style="left:330px;top:484px;height:26px;padding:0 12px;border-radius:1000px;background:rgba(255,255,255,.12);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);display:flex;align-items:center;font-size:13px">After</span>
      <i class="hb-line abs" style="left:177px;top:-6px;width:2px;height:672px;background:rgba(255,255,255,.36)"></i>
      <span class="hb-handle abs circ glass" style="left:157px;top:301px;width:44px;height:44px;font-size:18px">${ic('lr')}</span></div>
    <div class="abs" style="left:0;top:746px;width:100%;height:128px;background:linear-gradient(rgba(10,10,12,0),#0a0a0c 40%)"></div>
    <div class="tb">${backBtn()}</div>
    <div class="abs" style="left:16px;top:544px;width:370px;height:202px;border-radius:24px;background:rgba(255,255,255,.08);-webkit-backdrop-filter:blur(24px);backdrop-filter:blur(24px);overflow:hidden">
      <div style="display:flex;align-items:center;padding:16px 16px 0 18px"><div style="flex:1"><div style="font-size:22px;line-height:28px;font-weight:700">${G.title}</div><div style="font-size:13px;line-height:18px;color:rgba(255,255,255,.7)">${G.sub}</div></div>
        <button class="circ s glass" data-act="hairSave" data-grp="${grp}" aria-label="Save" style="width:44px;height:44px">${ic(S.bookmarks.has(presetId(TOOL_GROUPS[grp] ? grp : 'hair', cur)) ? 'bookmarkf' : 'bookmark')}</button></div>
      <div class="hscroll" style="gap:8px;padding:16px 16px 0;margin-top:0">${G.presets.map((p, k) => `<button class="press" data-act="hairPick" data-v="${p}" data-grp="${grp}" style="width:72px;flex:none;display:flex;flex-direction:column;gap:6px;align-items:center">
        <span style="width:72px;height:88px;border-radius:16px;overflow:hidden;display:block;position:relative">${hairG ? `<i style="position:absolute;inset:0;background:url(${IMG('2b00d32991')}) ${(-HAIR_CROP[k][0] * 263.93).toFixed(1)}px ${(-HAIR_CROP[k][1] * 176).toFixed(1)}px/263.93px 176px no-repeat"></i>` : `<img src="${IMG(G.thumbs[k])}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">`}${p === cur ? '<i style="position:absolute;inset:0;border-radius:16px;box-shadow:inset 0 0 0 2.5px var(--lime)"></i>' : ''}</span>
        <span style="font-size:12px;line-height:16px;font-weight:700;color:${p === cur ? '#fff' : '#a3a3a3'};white-space:nowrap;width:72px;overflow:hidden;text-overflow:ellipsis;text-align:center">${p}</span></button>`).join('')}</div></div>
    <button class="btn glass prom abs" style="left:16px;top:762px;width:370px;height:50px;font-weight:500;gap:8px" data-act="hairUse" data-grp="${grp}"><span style="font-size:18px;display:flex">${ic('sparkles')}</span>Use This Style</button>`,
    mount(el) {
      const ba = el.querySelector('#hba'), clip = el.querySelector('.hb-clip'), ln = el.querySelector('.hb-line'), hd = el.querySelector('.hb-handle');
      const set = x => { x = Math.max(24, Math.min(378, x)); clip.style.width = x + 'px'; ln.style.left = (x - 1) + 'px'; hd.style.left = (x - 22) + 'px'; };
      const scale = () => ba.getBoundingClientRect().width / 402; let drag = false;
      hd.addEventListener('pointerdown', e => { drag = true; hd.setPointerCapture(e.pointerId); });
      hd.addEventListener('pointermove', e => { if (drag) set((e.clientX - ba.getBoundingClientRect().left) / scale()); });
      hd.addEventListener('pointerup', () => drag = false);
    }
  };
};
ACT.hairstyle = () => go('hairDetail');
ACT.hairPick = el => { if (el.dataset.grp && el.dataset.grp !== 'hair') S['preset_' + el.dataset.grp] = el.dataset.v; else S.hairPreset = el.dataset.v; const sc = stack[stack.length - 1].el.querySelector('.hscroll').scrollLeft; rerender(); stack[stack.length - 1].el.querySelector('.hscroll').scrollLeft = sc; };
function toastAbovePanel(el) { const p = $phone(), t = p.querySelector('.toast'); if (!t) return; let pan = el; while (pan && pan !== p && pan.offsetHeight < 150) pan = pan.parentElement; if (!pan || pan === p) return; const pr = p.getBoundingClientRect(), k = pr.height / p.offsetHeight; t.style.bottom = ((pr.bottom - pan.getBoundingClientRect().top) / k + 10) + 'px'; }
ACT.hairSave = el => { const grp = el.dataset.grp || 'hair', id = presetId(grp, curPreset(grp)), on = !S.bookmarks.has(id);
  if (on) S.bookmarks.add(id); else S.bookmarks.delete(id); presetSaved(id, on);
  if (on) toast('Saved', { icon: BMI, pos: 'bottom', act: 'Collections', fn: () => saveToCollection(id) }); /* PM 17/12: lưu ở đâu cũng có nút Collections, như feed và lưới */
  else toast('Removed from Saved', { icon: BMO, pos: 'bottom' }); /* PM 23/12: toast nổi trên panel theo Figma S1 (3022:490), xử lý trong toast() */ el.innerHTML = ic(on ? 'bookmarkf' : 'bookmark'); };
/* PM 20/12 (REQ-16, REQ-36, Figma A12): gợi ý ảnh và hero của màn Create theo công cụ/preset; luồng Create dùng chung T.wolf nên ngữ cảnh đặt trên T.wolf */
const TOOL_HINTS = { hair: 'A clear photo showing your face and hair works best', filter: 'Any clear photo works best', beard: 'A front-facing photo of your face works best', background: 'A clear photo of you works best', lightsky: 'A photo with a clear subject works best', tryon: 'A front-facing photo with your eyes visible works best' };
function setToolCtx(grp, name) {
  const G = TOOL_GROUPS[grp]; let hint = TOOL_HINTS[grp] || TOOL_HINTS.hair;
  if (grp === 'tryon' && /Ink|Koi|Tattoo/.test(name || '')) hint = 'A photo showing your arm or skin area works best';
  T.wolf.hint = hint; T.wolf.priceTool = grp; /* PM 25/12 (REQ-40): mọi công cụ dùng chung T.wolf, giá theo công cụ đang mở */ const k = G && name ? G.presets.indexOf(name) : -1; T.wolf.hero = G && G.thumbs && k >= 0 ? G.thumbs[k] : null;
}
ACT.hairUse = el => { const grp = el.dataset.grp || 'hair'; T.wolf.name = grp === 'hair' ? S.hairPreset : (S['preset_' + grp] || TOOL_GROUPS[grp].presets[0]); setToolCtx(grp, T.wolf.name); go('create', { id: 'wolf' }); };
