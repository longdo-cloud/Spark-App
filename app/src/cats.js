/* PM 13/12/2026 · Categories v1 (anh Thiện uỷ quyền tự quyết a–e, 13/12).
   Nguồn: pm-docs/2026-12-12-category-sitemap-v1-pm-ba-handoff/categories-seed-v2.csv (đã sửa 13/12), pm-docs/2026-12-13-categories-v1-quyet-dinh.md.
   Lớp này nạp sau pm.js: thay 3 home tab (Video, Photo, Tools), lưới category và sheet Categories. Không sửa file của Long.
   Ảnh và tên template là dữ liệu mẫu lấy lại từ prototype; điều cần xem là thứ tự hàng, hàng nào lên Home, mùa vụ nào bật.
   Glance (actor + 2 giây): người dùng mở tab → thấy ngay hàng Trending và mùa đang chạy; Producer/Content xem để biết hàng nào lên Home theo ngày. */
(function () {
/* --- dữ liệu mẫu thêm (ảnh có sẵn) --- */
Object.assign(T, {
  hs_bob: { id: 'hs_bob', name: 'Soft Bob', kind: 'photo', tool: 'hair', img: '3e95598550', price: 30, cat: 'Hairstyle' },
  hs_wave: { id: 'hs_wave', name: 'Beach Waves', kind: 'photo', tool: 'hair', img: '8fa2b1b0eb', price: 30, cat: 'Hairstyle' },
  hs_fade: { id: 'hs_fade', name: 'Taper Fade', kind: 'photo', tool: 'hair', img: '93deccbe6a', price: 30, cat: 'Hairstyle' },
  hs_crop: { id: 'hs_crop', name: 'Textured Crop', kind: 'photo', tool: 'hair', img: '61f1c491d9', price: 30, cat: 'Hairstyle' },
  hc_pink: { id: 'hc_pink', name: 'Pastel Pink', kind: 'photo', tool: 'hair', img: '89c24bbb5c', price: 30, cat: 'Hair Color' },
  hc_copper: { id: 'hc_copper', name: 'Copper Brown', kind: 'photo', tool: 'hair', img: '347b928c97', price: 30, cat: 'Hair Color' },
  hc_ash: { id: 'hc_ash', name: 'Ash Blonde', kind: 'photo', tool: 'hair', img: '93deccbe6a', price: 30, cat: 'Hair Color' },
  hc_lilac: { id: 'hc_lilac', name: 'Lilac Dream', kind: 'photo', tool: 'hair', img: '8fa2b1b0eb', price: 30, cat: 'Hair Color' },
  cf_noir: { ...T.noir, id: 'cf_noir', name: 'Noir Film', tool: 'filter', price: 20, cat: 'Camera Filter' },
  cf_candle: { ...T.candle, id: 'cf_candle', name: 'Warm Disposable', tool: 'filter', price: 20, cat: 'Camera Filter' },
  cf_midnight: { ...T.midnight, id: 'cf_midnight', name: 'Night Flash', tool: 'filter', price: 20, cat: 'Camera Filter' },
  cf_felt: { ...T.felt, id: 'cf_felt', name: 'Pastel Polaroid', tool: 'filter', price: 20, cat: 'Camera Filter' },
  bd_stubble: { ...T.granny, id: 'bd_stubble', name: 'Light Stubble', tool: 'beard', price: 30, cat: 'Beard' },
  bd_full: { ...T.billionaire, id: 'bd_full', name: 'Full Beard', tool: 'beard', price: 30, cat: 'Beard' },
  bd_goatee: { ...T.street, id: 'bd_goatee', name: 'Goatee', tool: 'beard', price: 30, cat: 'Beard' },
  bd_clean: { ...T.skyhero, id: 'bd_clean', name: 'Clean Shave', tool: 'beard', price: 30, cat: 'Beard' },
  bg_studio: { ...T.dream, id: 'bg_studio', name: 'Studio Gray', tool: 'background', price: 30, cat: 'Background' },
  bg_beach: { ...T.pool, id: 'bg_beach', name: 'Beach Sunset', tool: 'background', price: 30, cat: 'Background' },
  bg_city: { ...T.neon, id: 'bg_city', name: 'City Night', tool: 'background', price: 30, cat: 'Background' },
  bg_snow: { ...T.space, id: 'bg_snow', name: 'Snowy Cabin', tool: 'background', price: 30, cat: 'Background' },
  lt_golden: { ...T.candle, id: 'lt_golden', name: 'Golden Hour', tool: 'relight', price: 30, cat: 'Relight' },
  lt_neon: { ...T.midnight, id: 'lt_neon', name: 'Neon Glow', tool: 'relight', price: 30, cat: 'Relight' },
  sk_aurora: { ...T.cosmic, id: 'sk_aurora', name: 'Aurora Sky', tool: 'sky', price: 30, cat: 'Sky' },
  sk_sunset: { ...T.rain, id: 'sk_sunset', name: 'Sunset Sky', tool: 'sky', price: 30, cat: 'Sky' },
  to_glasses: { ...T.pinkhair, id: 'to_glasses', name: 'Round Gold Frames', tool: 'tryon', price: 30, cat: 'Try-On' },
  to_tattoo: { ...T.storm, id: 'to_tattoo', name: 'Fine-line Floral', tool: 'tryon', price: 30, cat: 'Try-On' },
  to_eye: { ...T.noir, id: 'to_eye', name: 'Ice Blue Eyes', tool: 'tryon', price: 30, cat: 'Try-On' },
  glow1: { id: 'glow1', name: 'Soft Glow Up', kind: 'photo', img: 'beauty_1', price: 30, cat: 'Glow Up' },
  glow2: { id: 'glow2', name: 'Clean Girl', kind: 'photo', img: 'beauty_2', price: 30, cat: 'Glow Up' },
  glow3: { id: 'glow3', name: 'Golden Hour', kind: 'photo', img: 'beauty_3', price: 30, cat: 'Glow Up' },
});
/* tag mẫu (seed v2: kebab-case; By tag = ANY, REQ-220) */
const TAGS = {
  granny: 'action funny', giant: 'fantasy transform', whale: 'funny', gameday: 'gameday sports', rain: 'dance', pool: 'love-couples', storm: 'fantasy xmas',
  space: 'action luxury travel', moon: 'love-couples', nurse: 'funny dance', moss: 'fantasy xmas', melon: 'funny', snack: 'transform dance xmas', chefs: 'transform',
  neon: 'action star newyear lunarnewyear', cosmic: 'fantasy star newyear lunarnewyear xmas', billionaire: 'luxury star newyear', street: 'star dance action gameday', skyhero: 'action fantasy lunarnewyear',
  dream: 'luxury travel newyear', pinkhair: 'dance star',
  lavender: 'birthday', cake: 'birthday', thirty: 'birthday luxury glam', candle: 'birthday xmas newyear lunarnewyear', papercut: 'couple', felt: 'cartoon chibi lunarnewyear',
  midnight: 'glowup glam headshot newyear valentine winter', noir: 'headshot old-money film valentine', santa: 'xmas winter', snowp: 'xmas winter', retro: 'retro y2k anime', flash: 'y2k cartoon glam valentine gameday', film: 'film retro anime',
  glow1: 'glowup beauty', glow2: 'glowup beauty headshot', glow3: 'glowup beauty luxury', wolf: 'hairstyle-women newlook',
  hs_bob: 'hairstyle-women newlook', hs_wave: 'hairstyle-women', hs_fade: 'hairstyle-men newlook', hs_crop: 'hairstyle-men',
  hc_pink: 'hair-color-fashion newlook', hc_copper: 'hair-color-natural', hc_ash: 'hair-color-natural newlook', hc_lilac: 'hair-color-fashion',
  cf_noir: 'camera-filter', cf_candle: 'camera-filter', cf_midnight: 'camera-filter', cf_felt: 'camera-filter',
  bd_stubble: 'beard', bd_full: 'beard', bd_goatee: 'beard', bd_clean: 'beard', bg_studio: 'background', bg_beach: 'background', bg_city: 'background', bg_snow: 'background', lt_golden: 'relight', lt_neon: 'relight', sk_aurora: 'sky', sk_sunset: 'sky', to_glasses: 'glasses', to_tattoo: 'tattoo', to_eye: 'eye-color',
};
Object.keys(TAGS).forEach(id => { if (T[id]) T[id].tags = TAGS[id].split(' '); });
/* --- category registry (khớp categories-seed-v2.csv 13/12) ---
   home: lên Home; p: priority; s/e: kỳ mùa vụ (giờ New York, NFR-7); rank: thứ tự ưu tiên mùa khi chồng nhau (nhỏ = ưu tiên);
   gate: chặn bật (Dashboard OFF); pin: ghim tay (Producer) */
const C = (tab, e, n, tags, o = {}) => ({ tab, e, n, tags: tags ? tags.split(' ') : [], ...o });
const REG = [
  C('video', '🔥', 'Trending AI Video', '', { home: 1, pin: ['chefs', 'neon', 'cosmic', 'billionaire', 'melon', 'giant', 'rain'] }),
  C('video', '💃', 'Dance & Motion', 'dance', { home: 1 }),
  C('video', '⚡️', 'Action Hero', 'action', { home: 1 }),
  C('video', '🌟', 'Star Moments', 'star', { home: 1 }),
  C('video', '🧚', 'Fantasy Worlds', 'fantasy', { home: 1 }),
  C('video', '🛥', 'Dream Life', 'luxury travel cars', { home: 1 }),
  C('video', '🏈', 'Sports', 'sports'),
  C('video', '🪄', 'Magic Transform', 'transform', { home: 1 }),
  C('video', '👟', 'Street Style', 'street-style'),
  C('video', '😂', 'Funny Moments', 'funny'),
  C('video', '🐶', 'Pets Video', 'pet', { gate: 'Chờ kiểm tra ảnh thú cưng' }),
  C('video', '💞', 'Love & Couples', 'love-couples', { gate: 'REQ-21, REQ-23, O-184' }),
  C('video', '🫂', 'Memories & Family', 'memories-family', { gate: 'REQ-21, REQ-23, O-184, tưởng niệm' }),
  C('video', '🎄', 'Holiday Magic', 'xmas', { sea: 1, s: '2026-12-01', end: '2026-12-26', rank: 1 }),
  C('video', '🥂', 'New Year 2027', 'newyear', { sea: 1, s: '2026-12-26', end: '2027-01-02', rank: 2 }),
  C('video', '🏈', 'Game Day', 'gameday', { sea: 1, s: '2027-01-25', end: '2027-02-15', rank: 4 }),
  C('video', '🧧', 'Lunar New Year', 'lunarnewyear', { sea: 1, s: '2027-01-25', end: '2027-02-21', rank: 5 }),

  C('photo', '📸', 'Trending AI Photo', '', { home: 1, pin: ['candle', 'glow1', 'midnight', 'felt', 'flash', 'noir'] }),
  C('photo', '✨', 'Glow Up', 'glowup beauty', { home: 1 }),
  C('photo', '👶', 'Baby & Age', 'baby age-change', { home: 1, baby: 1 }),
  C('photo', '🎂', 'Birthday', 'birthday zodiac', { fallback: 1 }),
  C('photo', '🎨', 'Anime & Cartoon', 'anime cartoon chibi', { home: 1 }),
  C('photo', '💎', 'Luxury & Glam', 'luxury old-money glam', { home: 1 }),
  C('photo', '💼', 'Pro Headshots', 'headshot', { home: 1 }),
  C('photo', '📼', 'Vintage & Retro', 'retro y2k film'),
  C('photo', '🧚', 'Fantasy', 'fantasy'),
  C('photo', '🖌', 'Art Styles', 'art'),
  C('photo', '🐾', 'Pets', 'pet', { gate: 'Chờ kiểm tra ảnh thú cưng' }),
  C('photo', '🧸', 'Kids & Avatars', 'kids avatar', { gate: 'HOLD-v1' }),
  C('photo', '💞', 'Love & Couples', 'love-couples', { gate: 'REQ-21, REQ-23, O-184' }),
  C('photo', '🫂', 'Memories & Family', 'memories-family', { gate: 'REQ-21, REQ-23, O-184, tưởng niệm' }),
  C('photo', '🎄', 'Holiday Glow', 'xmas', { sea: 1, s: '2026-12-01', end: '2026-12-26', rank: 1 }),
  C('photo', '🥂', 'New Year 2027', 'newyear', { sea: 1, s: '2026-12-26', end: '2027-01-02', rank: 2 }),
  C('photo', '💌', 'Valentine Glow', 'valentine', { sea: 1, s: '2027-01-31', end: '2027-02-15', rank: 3 }),
  C('photo', '🏈', 'Game Day', 'gameday', { sea: 1, s: '2027-01-25', end: '2027-02-15', rank: 4 }),
  C('photo', '🧧', 'Lunar New Year', 'lunarnewyear', { sea: 1, s: '2027-01-25', end: '2027-02-21', rank: 5 }),
  C('photo', '❄️', 'Snow Day', 'winter', { sea: 1, s: '2027-01-03', end: '2027-01-24', rank: 9, low: 1 }),

  C('tools', '✨', 'Trending AI Tools', '', { home: 1, pin: ['wolf', 'hs_fade', 'hs_bob'] }), /* PM 20/12: Hair Color đã bỏ khỏi v1 (Thiện chốt 20/12), bỏ preset hc_* khỏi Trending */
  C('tools', '💇', 'Hairstyles', 'hairstyle-women hairstyle-men', { home: 1, chips: [['Women', 'hairstyle-women'], ['Men', 'hairstyle-men']] }),
  /* PM 20/12: hàng category Hair Colors đã bỏ (Hair Color tắt ở DEV, 0 preset bật) */
  C('tools', '🎞', 'Camera Filters', 'camera-filter', { home: 1 }),
  C('tools', '🧔', 'Beard & Grooming', 'beard', { home: 1 }),
  C('tools', '🏝', 'Backgrounds', 'background', { home: 1 }),
  C('tools', '🌅', 'Light & Sky', 'relight sky', { home: 1, chips: [['Light', 'relight'], ['Sky', 'sky']] }),
  C('tools', '🕶', 'Try-On', 'glasses tattoo eye-color', { home: 1, chips: [['Glasses', 'glasses'], ['Tattoo', 'tattoo'], ['Eye Color', 'eye-color']] }),
  C('tools', '🪞', 'New Year, New Look', 'newlook', { sea: 1, s: '2027-01-01', end: '2027-01-31', rank: 1 }),
];
Object.values(T).forEach(t => { if (t.tool) t.kind = 'photo'; t.price = priceFor(t); }); /* PM 20/12: item công cụ luôn là Photo (kết quả là ảnh), kể cả mẫu mượn từ video; */ /* PM 20/12: giá công cụ 15 (core.js COIN_PRICE) áp cho cả mẫu thêm ở đây */
const SEA_MAX = 2, CAP = 9;
S.catDate = S.catDate || '2026-12-13'; S.babyOn = !!S.babyOn;
const inSeason = c => c.sea && S.catDate >= c.s && S.catDate <= c.end;
const kindOk = (c, t) => c.tab === 'tools' ? !!t.tool : c.tab === 'video' ? t.kind === 'video' : (t.kind === 'photo' && !t.tool);
const itemsOf = (c, tag) => c.pin ? c.pin : Object.keys(TAGS).filter(id => T[id] && kindOk(c, T[id]) && T[id].tags.some(t => tag ? t === tag : c.tags.includes(t)));
const byName = (n, tab) => REG.find(c => c.n === n && (!tab || c.tab === tab)) || REG.find(c => c.n === n);
/* Home lineup: Trending → mùa đang chạy (tối đa 2, theo rank; Snow Day nhường) → hàng P0 → Top 10 sau hàng thứ 3 → trần 9 hàng */
function lineup(tab) {
  const rows = REG.filter(c => c.tab === tab);
  const seas = rows.filter(inSeason).sort((a, b) => a.rank - b.rank);
  const peak = seas.filter(c => !c.low); const shownSea = (peak.length ? peak : seas).slice(0, SEA_MAX), yielded = seas.filter(c => !shownSea.includes(c));
  let fixed = rows.filter(c => c.home && !c.pin && !(c.baby && !S.babyOn));
  if (tab === 'photo' && !S.babyOn) { const fb = rows.find(c => c.fallback); const i = rows.filter(c => c.home && !c.pin).findIndex(c => c.baby); fixed.splice(i, 0, fb); }
  const list = [rows.find(c => c.pin), ...shownSea, ...fixed];
  if (tab !== 'tools') list.splice(Math.min(1 + shownSea.length + 3, list.length), 0, { top10: 1, n: 'Top 10', tab });
  return { list: list.slice(0, CAP), yielded, cut: list.slice(CAP) };
}
const visibleCats = tab => REG.filter(c => c.tab === tab && !c.gate && (!c.sea || inSeason(c)) && !(c.baby && !S.babyOn));
/* --- PM note (chỉ có ở prototype PM, không phải UI app) --- */
const dd = s => s.slice(8) + '/' + s.slice(5, 7);
function pmNote(tab) {
  const L = lineup(tab); const off = REG.filter(c => c.tab === tab && !L.list.includes(c));
  const why = c => c.gate ? 'chặn bật: ' + c.gate : c.sea ? (inSeason(c) ? (c.low ? 'nhường mùa cao điểm' : 'nhường chỗ (tối đa ' + SEA_MAX + ' mùa)') : 'mùa ' + dd(c.s) + '–' + dd(c.end)) : c.baby ? 'chờ G0-3 (REQ-23)' : c.fallback ? 'thay Baby & Age khi G0-3 chưa xong' : 'không lên Home, có trong Categories';
  return '<div class="pmcatnote"><b>PM · Categories v1 (13/12)</b> · ngày ' + S.catDate.split('-').reverse().join('/') + ' · ' + L.list.length + '/' + CAP + ' hàng' + (tab === 'tools' ? '' : ' (gồm Top 10)') +
    '<div>' + off.map(c => '<span>' + c.e + ' ' + c.n + ' · <i>' + why(c) + '</i></span>').join('') + '</div>' +
    (tab === 'tools' ? '<div style="margin-top:6px">Category Tools (14/12, Thiện chốt làm v1.1 luôn; 20/12 bỏ Hair Colors, Relight và Sky gộp thành Light &amp;amp; Sky): Hairstyles, Camera Filters, Beard &amp; Grooming, Backgrounds, Light &amp; Sky (chip Light, Sky), Try-On (chip Glasses, Tattoo, Eye Color; 15/12 bỏ Nails). Lưới 9 công cụ (15/12: bỏ Face Slim, Body Slim, Remove BG, Expand, Eraser); Enhance chỉ ở lưới. Sau: Makeup Looks, Outfit Try-On. Chi tiết: pm-docs/2026-12-14-ai-tools-categories.md. Không công cụ chỉnh dáng người ở cả hai nền tảng (G0-4, REQ-38).</div>' : '') +
    '<div style="margin-top:6px;color:#8a8a93">Đổi ngày và trạng thái ở cột trái, nhóm "Categories v1". Ảnh, tên mẫu là dữ liệu mẫu.</div></div>';
}
/* --- rows --- */
const TOP10V = ['neon', 'rain', 'cosmic', 'granny', 'billionaire'];
function catRow(c) {
  if (c.top10) return top10(); /* REQ-91: Top 10 mẫu ảnh ở cả hai home */
  const ids = itemsOf(c);
  return '<section style="display:flex;flex-direction:column;gap:16px"><button class="sech" style="padding:0 16px" data-act="' + (c.tab === 'tools' && c.chips && c.tags[0].startsWith('hair') ? (c.tags[0].startsWith('hairstyle') ? 'hairstyle' : 'hairColor') : 'grid') + '" data-tab="' + c.tab + '" data-v="' + esc(c.e + ' ' + c.n) + '">' + c.e + ' ' + esc(c.n) + ' ' + ic('chev') + '</button>' +
    (c.chips ? '<div class="hscroll" style="gap:8px;padding:0 16px">' + c.chips.map(([l, t], k) => '<button class="chip ' + ((S['chip_' + c.n] || c.chips[0][1]) === t ? 'on' : '') + '" style="height:32px;font-size:14px" data-act="catChip" data-c="' + esc(c.n) + '" data-v="' + t + '">' + l + '</button>').join('') + '</div>' : '') +
    '<div class="hscroll" style="gap:12px;padding:0 16px">' + (c.chips ? itemsOf(c, S['chip_' + c.n] || c.chips[0][1]) : ids).map(id => card(T[id], 160, 252, T[id].tool ? 'toolCard2' : 'openTpl')).join('') + '</div></section>';
}
ACT.grid = el => go('grid', { title: el.dataset.v, tab: el.dataset.tab || S.tab }); /* tên trùng giữa Video và Photo (New Year, Game Day...) mở đúng tab */
ACT.catChip = el => { S['chip_' + el.dataset.c] = el.dataset.v; rerender(); };
ACT.toolCard2 = el => { const t = T[el.dataset.v]; T.wolf.name = t.name; setToolCtx(presetGrp(t.name) || (TOOL_GROUPS[t.tool] ? t.tool : 'hair'), t.name); if (!T.wolf.hero) T.wolf.hero = t.img; go('create', { id: 'wolf' }); };
/* top 10: bỏ mẫu 2 ảnh (papercut, gate) */
TOP10.splice(0, TOP10.length, 'candle', 'glow1', 'felt', 'midnight', 'noir');
/* hero Video: bỏ slide Couple (gate), thay bằng Dance & Motion */
HERO.splice(0, HERO.length, ['03', 'Trending AI Video', 'Ordinary, meet art.', 'chefs'], ['10', 'Dance & Motion', 'Your photo, on the beat.', 'rain'], ['12', 'Action Hero', 'Grandma goes full blockbuster.', 'granny'], ['14', 'Funny Moments', 'Wake up to something big.', 'whale'], ['05', 'Fantasy Worlds', 'Step into another world.', 'cosmic']);
const origVideo = SCREENS.tab_video, origPhoto = SCREENS.tab_photo;
SCREENS.tab_video = () => {
  const r = origVideo(); const L = lineup('video').list; const cats = visibleCats('video').slice(0, 5);
  const body = '<div class="hscroll" style="gap:8px;padding:0 16px">' + cats.map(c => '<button class="chip" data-act="grid" data-tab="video" data-v="' + esc(c.e + ' ' + c.n) + '">' + c.e + ' ' + esc(c.n) + '</button>').join('') + '</div>';
  const rows = L.map((c, i) => catRow(c) + (i === 3 ? banner() : '')).join('');
  const v0 = r.html; r.html = r.html.replace(/<div class="hscroll" style="gap:8px;padding:0 16px">[\s\S]*?<\/div>\s*<\/div>\s*<div style="display:flex;flex-direction:column;gap:40px">[\s\S]*?<\/div>\s*<\/div><\/div>/, () => body + '</div><div style="display:flex;flex-direction:column;gap:40px">' + rows + pmNote('video') + '</div></div></div>');
  if (r.html === v0) console.warn('cats.js: Video home không thay được, kiểm lại tabs.js');
  return r;
};
SCREENS.tab_photo = () => {
  const r = origPhoto(); const L = lineup('photo').list;
  const sc = [['sparkles', 'Glow Up'], ['brush', 'Anime & Cartoon'], ['crown', 'Luxury & Glam'], ['camera', 'Pro Headshots'], ['gift', 'Birthday']];
  const styles = '<div style="padding:28px 16px 0"><div class="sech">✨ Styles</div><div style="display:flex;justify-content:space-between;margin-top:16px">' + sc.map(([i, l]) => { const c = byName(l, 'photo'); return '<button class="press" data-act="grid" data-tab="photo" data-v="' + esc(c.e + ' ' + c.n) + '" style="display:flex;flex-direction:column;align-items:center;gap:8px;width:66px"><span class="circ l glass" style="font-size:16px">' + ic(i) + '</span><span class="shs n5" style="text-align:center;font-size:12px;line-height:15px">' + esc(l) + '</span></button>'; }).join('') + '</div></div>';
  const rows = L.map(c => '<div style="margin-top:36px">' + catRow(c) + '</div>').join('');
  const i0 = r.html.indexOf('<div style="padding:28px 16px 0">'), i1 = r.html.lastIndexOf('</div></div>', r.html.indexOf(largeTitle('Photo')));
  r.html = r.html.slice(0, i0) + styles + rows + '<div style="margin-top:36px">' + pmNote('photo') + '</div>' + r.html.slice(i1);
  return r;
};
/* Tools: lưới 6 công cụ v1 (REQ-35), banner, Trending, Hairstyles (chip Women/Men), Hair Colors (chip Natural/Fashion), mùa vụ */
/* PM 20/12 (REQ-152, Thiện chốt 20/12): 8 công cụ mở màn preset (Hairstyle, Hair Color, Camera Filter, Beard, Background, Relight, Sky, Try-On), chỉ Enhance mở thẳng Create. Preset theo bộ Content đang bật (docs concepts/categories-v1.md, mục "Preset đang dùng", 18/12); ảnh là dữ liệu mẫu có sẵn. Hair Color: Content ghi công cụ đang tắt, 0 preset; giữ 4 preset mẫu cũ để còn màn xem. Hairstyle: giữ 6 kiểu của Long (ảnh sprite khớp tên). */
const TG = id => T[id].img;
Object.assign(TOOL_GROUPS, {
  filter: { title: 'Camera Filter', sub: 'Give your photo a film look', presets: ['Noir Film', 'Warm Disposable', 'Pastel Polaroid', 'Y2K Flash', 'VHS', 'Dream Bloom'], thumbs: ['noir', 'candle', 'felt', 'flash', 'film', 'midnight'].map(TG), ba: ['selfie1', TG('noir')] },
  beard: { title: 'Beard', sub: 'Try a beard before you grow it', presets: ['Short Boxed Beard', 'Five O’Clock Shadow', 'Van Dyke', 'Ducktail', 'Classic Chevron', 'Clean Shave'], thumbs: ['bd_full', 'bd_stubble', 'bd_goatee', 'billionaire', 'street', 'bd_clean'].map(TG), ba: ['selfie1', TG('bd_full')] },
  background: { title: 'Background', sub: 'Put yourself anywhere', presets: ['Warm Studio', 'Yacht Life', 'Midnight Tokyo', 'Swiss Escape', 'Red Carpet', 'Crystal Cave'], thumbs: ['bg_studio', 'bg_beach', 'bg_city', 'bg_snow', 'dream', 'space'].map(TG), ba: ['selfie1', TG('bg_beach')] },
  relight: { title: 'Relight', sub: 'Change the light on your photo', presets: ['Sunlit Halo', 'Neon Duo', 'Softbox Glow', 'Split Light', 'Campfire Glow', 'Window Blinds'], thumbs: ['lt_golden', 'lt_neon', 'candle', 'midnight', 'storm', 'rain'].map(TG), ba: ['selfie1', TG('lt_golden')] },
  sky: { title: 'Sky', sub: 'Swap the sky behind you', presets: ['Northern Lights', 'Peach Sunset', 'Milky Way', 'Cotton Clouds', 'Harvest Moon', 'Polar Blue'], thumbs: ['sk_aurora', 'sk_sunset', 'cosmic', 'rain', 'moon', 'space'].map(TG), ba: ['selfie1', TG('sk_aurora')] },
  /* PM 20/12: một công cụ Light & Sky, preset của Relight rồi Sky (theo Content đang bật) */
  lightsky: { title: 'Light & Sky', sub: 'Change the light or the sky in your photo', presets: ['Sunlit Halo', 'Neon Duo', 'Softbox Glow', 'Split Light', 'Campfire Glow', 'Window Blinds', 'Northern Lights', 'Peach Sunset', 'Milky Way', 'Cotton Clouds', 'Harvest Moon', 'Polar Blue'], thumbs: ['lt_golden', 'lt_neon', 'candle', 'midnight', 'storm', 'rain', 'sk_aurora', 'sk_sunset', 'cosmic', 'rain', 'moon', 'space'].map(TG), ba: ['selfie1', TG('lt_golden')] },
  tryon: { title: 'Try-On', sub: 'Glasses, tattoos and eye colors', presets: ['Gold Wire', 'Bold Square', 'Wildflower Ink', 'Koi Sleeve', 'Olive Hazel', 'Slate Blue'], thumbs: ['to_glasses', 'pinkhair', 'to_tattoo', 'storm', 'to_eye', 'noir'].map(TG), ba: ['selfie1', TG('to_glasses')] },
});
/* PM 20/12 (Figma A8, Thiện chốt 20/12, REQ-94): lưới thu gọn còn 2 hàng (8 ô) + mũi tên mở rộng; mở ra có nút thu lại */
/* PM 20/12: bỏ ô Hair Color (Thiện chốt 20/12): còn 8 công cụ, lưới thu gọn 8 ô không cần mũi tên mở rộng */
/* PM 20/12 (bổ sung): Light & Sky là MỘT công cụ (slug light-sky), bỏ Relight và Sky tách riêng. Thứ tự theo DEFAULT_TOOL_ORDER: Hairstyle, Enhance, Camera Filter, Beard, Background, Light & Sky, Try-On. Lưới thu gọn 4 ô (1 hàng) + mũi tên; chính nút đó thu lại */
const TOOLS_V1 = [['scissors', 'Hairstyle', 'hairstyle'], ['sparkles', 'Enhance', 'enhance'], ['camera', 'Camera Filter', 'toolOpen', 'filter'], ['brush', 'Beard', 'toolOpen', 'beard'], ['globe', 'Background', 'toolOpen', 'background'], ['sun', 'Light & Sky', 'toolOpen', 'lightsky'], ['selfie', 'Try-On', 'toolOpen', 'tryon']];
S.toolsOpen = !!S.toolsOpen;
const toolsGrid = () => { const shown = S.toolsOpen ? TOOLS_V1 : TOOLS_V1.slice(0, 4);
  return '<div style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:8px 16px"><div style="display:grid;grid-template-columns:repeat(4,1fr);row-gap:20px;width:100%">' + shown.map(([i, l, a, g]) => '<button class="press" data-act="' + a + '" data-v="' + l + '"' + (g ? ' data-g="' + g + '"' : '') + ' style="display:flex;flex-direction:column;align-items:center;gap:8px"><span class="circ l glass" style="font-size:19px">' + ic(i) + '</span><span class="fns">' + l + '</span></button>').join('') + '</div>' +
    (TOOLS_V1.length > 4 ? '<button class="press glass toolsmore" data-act="toolsMore" aria-expanded="' + S.toolsOpen + '" aria-label="' + (S.toolsOpen ? 'Show fewer tools' : 'Show all tools') + '" style="width:44px;height:24px;border-radius:12px;font-size:12px;display:flex;align-items:center;justify-content:center"><span style="display:flex;transform:rotate(' + (S.toolsOpen ? -90 : 90) + 'deg)">' + ic('chev') + '</span></button>' : '') + '</div>'; };
ACT.toolsMore = () => { S.toolsOpen = !S.toolsOpen; const sc = stack[stack.length - 1].el.querySelector('.scroll'); const y = sc ? sc.scrollTop : 0; rerender({ instant: true }); const s2 = stack[stack.length - 1].el.querySelector('.scroll'); if (s2) s2.scrollTop = y; };
ACT.toolOpen = el => go('hairDetail', { grp: el.dataset.g });
ACT.enhance = () => { T.wolf.name = 'Enhance'; setToolCtx('enh'); go('create', { id: 'wolf' }); }; /* REQ-152: Enhance không có preset, mở thẳng Create */
SCREENS.tab_tools = () => (T.wolf.name = 'Wolf Cut', setToolCtx('hair'), {
  html: '<div class="scroll"><div style="padding:118px 0 140px;display:flex;flex-direction:column;gap:28px">' +
    toolsGrid() +
    banner('5a2e1764e8', 'toolCard', 'Short Hair to Long Hair', 'Short Hair to Long Hair') +
    lineup('tools').list.map(catRow).join('') + pmNote('tools') +
    '</div></div>' + largeTitle('Tools') + tabBar('tools')
});
/* PM 20/12: ACT.hairColor và màn preset Hair Color đã bỏ */
ACT.soon1 = el => { T.wolf.name = el.dataset.v; setToolCtx('hair'); go('create', { id: 'wolf' }); }; /* còn lại cho đường cũ; 20/12: lưới không dùng nữa */
/* lưới category: lấy mẫu theo tag (ANY), chip và sheet Categories chỉ của tab đang mở */
const origGrid = SCREENS.grid;
SCREENS.grid = (args = {}) => {
  const clean = catName(args.title || '🔥 Trending AI Video'); const c = byName(clean, args.tab);
  if (!c) return origGrid(args);
  CATS.splice(0, CATS.length, ...['video', 'photo', 'tools'].flatMap(visibleCats).map(x => [x.e, x.n]));
  const ids = itemsOf(c);
  const r = origGrid(args);
  r.html = r.html.replace(/(grid-template-columns:179px 179px;gap:12px">)[\s\S]*?(<\/div><\/div>\s*<div class="abs" style="left:0;top:0;width:100%;height:168px)/, (m, a, b) => a + ids.map(id => gridCard(T[id])).join('') + b);
  return r;
};
/* --- cột trái: nhóm Categories v1 --- */
const tabAt = (tab, d) => () => { S.catDate = d; S.tab = tab; reset('tab_' + tab); };
JUMPS.push(['Categories v1 (PM 13/12)', [
  ['Video · 13/12 (Holiday Magic)', tabAt('video', '2026-12-13')],
  ['Photo · 13/12 (Birthday thay Baby & Age)', () => { S.babyOn = false; tabAt('photo', '2026-12-13')(); }],
  ['Photo · 20/12 (Holiday Glow)', tabAt('photo', '2026-12-20')],
  ['Photo · 28/12 (New Year 2027)', tabAt('photo', '2026-12-28')],
  ['Photo · 10/01 (Snow Day, giữa hai mùa)', tabAt('photo', '2027-01-10')],
  ['Photo · 01/02 (3 mùa chồng, Lunar nhường)', tabAt('photo', '2027-02-01')],
  ['Video · 01/02 (Game Day, Lunar New Year)', tabAt('video', '2027-02-01')],
  ['Tools · 13/12', tabAt('tools', '2026-12-13')],
  ['Tools · 05/01 (New Year, New Look)', tabAt('tools', '2027-01-05')],
  ['Photo · Baby & Age đã bật (G0-3 xong)', () => { S.babyOn = true; tabAt('photo', '2026-12-13')(); }],
  ['Lưới · Dance & Motion', () => { S.catDate = '2026-12-13'; S.tab = 'video'; reset('tab_video'); go('grid', { title: '💃 Dance & Motion' }); }],
  ['Lưới · Hairstyles', () => { S.tab = 'tools'; reset('tab_tools'); go('grid', { title: '💇 Hairstyles' }); }],
]]);
if (typeof buildJump === 'function') buildJump();
const st = document.createElement('style'); st.textContent = '.pmcatnote{margin:0 16px;border:1px dashed #ff9f0a;border-radius:14px;padding:10px 12px;font-size:12px;line-height:17px;color:#ddd;background:rgba(255,159,10,.06)}.pmcatnote b{color:#ff9f0a}.pmcatnote>div{display:flex;flex-direction:column;gap:2px;margin-top:6px}.pmcatnote i{color:#a3a3ab;font-style:normal}'; document.head.appendChild(st);
if (stack.length) reset(stack[0].name);
})();
