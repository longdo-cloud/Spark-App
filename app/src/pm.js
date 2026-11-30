/* PM layer for the v2 prototype (PM agent, 2026-11-30). Non-invasive: never edits Long's markup.
   - "Show PM marks" switch (left column, default ON)
   - orange tags "PM · <id> · REQ-xx" in one overlay layer inside #phone (pointer-events:none), anchored to elements by selector
   - checklist panel (58 old items A1-A33, B1-B25 + new N/F items) with Go buttons that reuse JUMPS / go / reset
   Wrapped in an IIFE: build.py concatenates every file into one script, so nothing here may leak a top-level name. */
(() => {
'use strict';
const OLD_TITLES = {"A1":"Header: coin balance opens Settings, not paywall","A2":"Gallery: avatar → Settings gear (everyone)","A3":"Feed: no All/collection chip, continuous scroll across categories, both directions","A4":"Feed / grid shows use counts (31K uses): should not","A5":"Feed Share lives in the ⋯ sheet (Share, Report this template, Contact us) — Thiện chốt 26/11","A6":"Category grid / Categories sheet: only the categories of the open tab","A22":"Banner (Video, Photo, Tools): one Try Now button that opens the setup of the item","A7":"Home rows: \"See all\" on the row title opens the category grid","A8":"Create video settings: Duration Short / Long, each with its own price, shown before Create","A9":"Create image settings: Quality → Resolution, no price change","A10":"Making screen: progress bar, time left, queue position over 3 min","A11":"Failed screen: \"Not charged\", no \"coins back\" pill; Contact us open (P14)","A12":"Photo Styles opens the category grid (Thiện chốt 26/11) — prototype already correct","A13":"Tools tab: 8 tools shown, v1 has 6","A14":"Paywall was a draft with Yearly (now B12)","A15":"Photo Styles \"Birthday\" opened grid named \"Holiday Glow\" (data now computed from tags)","A16":"Tools grid: chip row only has the categories of the Tools tab","A17":"Photo picker: new photos (library, camera) go through crop; Recent does not","A18":"Queue failed or auto-canceled item: \"Didn't work · Not charged\" (not \"refunded\")","A19":"Coin state on header (payment issue red, low coins <=10 orange) opens Settings","A20":"Paywall footer: Restore · Terms · Privacy","A21":"Share → ⋯ sheet (Result, feed)","A23":"Banner Tools (Try Now) → setup of that preset, not a grid","A24":"Categories and templates by the new IA: pinned/tag types, items computed from tags, showOnHome","A25":"Tools home: preset card and grid card open the setup of that preset","B24":"Concurrent run limit: 3 videos, 6 photos; Create blocked with a message","A26":"Tools tab reviewed by the new IA: 6 tools, banner → setup, preset cards → setup, Hairstyle/Hair Color → preset grid","A27":"Category grid: chips fold into the round category button on scroll (same as Video feed) — Thiện 26/11","A28":"Feed detail: chips open in full when idle (open, tap to show details); fold into the round button while swiping — Thiện 26/11","A29":"Feed: Use this / Use This Style have a soft running outline light (Thiện 26/11)","A30":"Feed detail header: Back + title + Join Now / coin balance (Thiện 26/11)","A31":"No video length in seconds on any screen; Duration reads Short / Long + price (Thiện 26/11)","A32":"Swipe feed hides template price; details state shows it (Thiện 26/11)","A33":"One name: AI Tools (was AI Editing) — Thiện 26/11","B1":"AI data sharing consent box (first photo, after crop, before the check)","B2":"Confirm \"I am in the photo / everyone allowed me\" per new photo","B3":"Photo check: warning (continue / change) and could-not-check (retry)","B4":"Photo source: AI-generated photos (My creations)","B5":"Cinematic: no preview step, creates the video directly (Thiện chốt 25/11)","B6":"Result screen: Remake, Report, Delete (in the ⋯ sheet)","B7":"Uploads: delete a single photo (confirm, confirmation goes with it)","B8":"Queue: cancel a creation before the first AI step (Canceled · Not charged)","B9":"Onboarding (3 slides) → welcome gift → ATT box","B10":"Settings screen: User ID, plan block (Free / Weekly / Monthly / ended), groups","B13":"Coin history (consumption lines only, sample data)","B14":"Notifications: 4 toggles + phone-notifications-off state","B15":"AI data sharing: status, Withdraw consent, Agree again","B16":"Delete my data: confirm box with consequences","B17":"Contact us form","B18":"Settings: Free + payment reminder block","B19":"Manage plan screen (current plan, change plan, cancel)","B20":"Extra coins screen (coin packs, one-time purchase)","B21":"Restore purchases: found (header balance) / not found","B22":"Rate us: system rating box (simulated)","B23":"Terms of use / Privacy policy: opens in the browser (simulated)","B10b":"Not enough coins box (Create without enough coins)","B11":"Search, in-app banner, notification permission box, offline state","B12":"Paywall by the PRD: Weekly / Monthly, no Yearly, prices to confirm"};
const OLD_REQ = {"A1":"REQ-60","A2":"REQ-60, REQ-2","A3":"REQ-74 (Thiện chốt 25/11)","A4":"REQ-9","A5":"REQ-70, REQ-29","A6":"REQ-73 (Thiện chốt 25/11)","A22":"REQ-71 (Thiện chốt 25/11)","A7":"REQ-73","A8":"REQ-17","A9":"REQ-17","A10":"REQ-25, REQ-34","A11":"REQ-33","A12":"REQ-73, REQ-13","A13":"REQ-35","A14":"Paywall PRD","A15":"sample data, REQ-220","A16":"REQ-37, REQ-73","A17":"REQ-18, REQ-19","A18":"REQ-46, REQ-33","A19":"REQ-48 (Thiện chốt 25/11)","A20":"REQ-60, REQ-55 (Thiện chốt 25/11)","A21":"REQ-28, REQ-29, REQ-63 (Thiện chốt 25/11)","A23":"REQ-35 (Thiện chốt 25/11)","A24":"REQ-220, REQ-71, REQ-73 (Thiện chốt 25/11)","A25":"REQ-71, REQ-73","B24":"REQ-46, REQ-254","A26":"REQ-35, REQ-36, REQ-75","A27":"REQ-73","A28":"REQ-74, REQ-75","A29":"REQ-74 (UX)","A30":"REQ-60, REQ-74","A31":"REQ-17, REQ-25","A32":"REQ-17, REQ-74","A33":"glossary, REQ-35","B1":"REQ-20","B2":"REQ-21","B3":"REQ-79","B4":"REQ-18","B5":"REQ-27 (đã bỏ preview), REQ-17","B6":"REQ-28, REQ-30..32","B7":"REQ-19, REQ-21","B8":"REQ-46","B9":"REQ-1, REQ-3, REQ-5","B10":"REQ-60","B13":"REQ-57","B14":"REQ-44","B15":"REQ-61","B16":"REQ-62","B17":"REQ-63","B18":"REQ-51","B19":"REQ-54","B20":"REQ-51, REQ-50","B21":"REQ-55","B22":"REQ-64","B23":"REQ-60","B10b":"REQ-52","B11":"REQ-15, REQ-43, REQ-41, REQ-68","B12":"REQ-49, REQ-53, REQ-59"};
const phone = document.getElementById('phone');
const side = document.getElementById('side');
if (!phone) return;
const LS_ON = 'spark-pm-marks', LS_DONE = 'spark-pm-v2-done';
const q = new URLSearchParams(location.search);
let on = true; try { on = localStorage.getItem(LS_ON) !== '0'; } catch (e) { }
const forcedOff = q.get('pm') === 'off'; if (forcedOff) on = false;

/* ---------- navigation helpers (reuse main.js JUMPS / go / reset) ---------- */
function J(group, label) {
  const g = JUMPS.find(x => x[0].indexOf(group) === 0); const it = g && (g[1].find(i => i[0] === label) || g[1].find(i => i[0].indexOf(label) !== -1));
  if (!it) { console.warn('PM: no jump', group, label); return; } it[1]();
}
function base() { // clean state before a Go
  busy = false; pendingGo = null; closeOverlays(true); setFirstUse(false); /* Long's demo state: used app with data, no tour */ phone.querySelectorAll('.toast,.popdim,.popmenu').forEach(n => n.remove());
  S.signedIn = false; S.pro = false; S.coins = 480; S.galEmpty = false; S.galSelect = null; S.galleryTab = 'video'; S.guideAgreed = true;
}
const later = (fn, ms) => { const r = runId; setTimeout(() => { if (r !== runId) return; busy = false; fn(); }, ms); }; /* tied to the current Go: a newer Go cancels it */
const gj = (g, l, pre) => () => { base(); pre && pre(); J(g, l); };
const feedSwiped = () => { base(); J('Generate video', 'Template feed'); later(() => { const f = phone.querySelector('.feedsc'); f && f.scrollTo({ top: f.clientHeight }); }, 800); };
const signedProfile = (pro, then, ms) => () => { base(); S.signedIn = true; S.pro = pro; reset('tab_gallery'); later(() => go('profile'), 150); then && later(then, ms || 900); };
const guideVideo = () => { base(); S.guideAgreed = false; J('Generate video', 'Create (1 photo)'); later(() => ACT.addPhoto({ dataset: { i: 0 } }), 800); };

/* ---------- the checklist ----------
   v: a = v2 already right (or fixed by PM in this branch: f), b = v2 still differs (tagged), c = no longer applies
   a: anchors [{sel,text,scr}] — text matches the smallest element containing it; scr = top screen name
   tag: label inside the orange tag (default "<id> · <first REQ>"); see: id of the item that carries the tag */
let runId = 0;
const ITEMS = [
 {id:'A1',v:'b',ev:'Header của Pro mở Refill credits (ACT.coins), v2 không có Settings. Free vẫn là JOIN NOW.',go:() => { base(); S.pro = true; reset('tab_video'); },a:[{sel:'.tbL .badge',scr:'tab_video'}],when:() => S.pro},
 {id:'A2',v:'b',ev:'Gallery: avatar mở Profile "Credits & Account" (đăng nhập, Edit profile), PRD: bánh răng mở Settings, không avatar, không tài khoản.',go:gj('App','Gallery · Video'),a:[{sel:'.tbL [data-act=profile]'}],tag:'A2 · N5 · REQ-60'},
 {id:'A3',v:'b',ev:'Feed là một danh sách phẳng theo loại (FEED_VIDEO 19 mẫu, không xếp theo category); hàng chip chỉ mở lưới category mới (pickCat), không lướt liền sang category kế. Cuộn mượt bằng con lăn của Long không phải là cuộn xuyên category.',go:gj('Generate video','Template feed'),a:[{sel:'.feedtop .hscroll',scr:'feed'}],tag:'A3 · REQ-74'},
 {id:'A4',v:'a',ev:'Không màn nào hiện số lượt dùng (T.uses không được render).',go:gj('Generate video','Template feed'),a:[{sel:'.fmeta'}]},
 {id:'A5',v:'b',req:'REQ-74, REQ-29',ev:'Sheet More của feed (flow.js ACT.more) có thừa mục: hàng app mạng xã hội, Copy link, Other, tiêu đề "Report" thay "Report this template". REQ-74: chỉ Share, Report this template, Contact us, theo thứ tự đó (Share mở share sheet gốc).',go:() => { gj('Generate video','Template feed')(); later(() => ACT.more(), 800); },a:[{sel:'.sheet'}],tag:'A5 · REQ-74'},
 {id:'A6',v:'b',ev:'Sheet Categories và hàng chip dùng chung CATS: trộn Trending AI Video, Trending AI Photo, Trending AI Tools, Action Video, AI Hair Studio ở mọi tab.',go:() => { gj('Generate video','Template feed')(); later(() => ACT.cats(), 800); },a:[{text:'Categories',scr:undefined}]},
 {id:'A22',v:'a',ev:'Đã đúng về luồng: Try now (Video) và "Try it!" (Photo) đều gọi createTpl → mở thẳng màn Create của mẫu; banner Tools mở setup (toolCard). Chỉ lệch nhãn: v2 ghi "Try now" / "Try it!", REQ-71 ghi "Try Now".',go:gj('App','Photo tab'),a:[{text:'Try it!',scr:'tab_photo'}]},
 {id:'A7',v:'b',req:'REQ-71, REQ-73',ev:'Chỉ Video và Photo đúng. Cả 3 tiêu đề hàng Tools (More Hairstyles, More Beauty tools, Makeup with Spark) đều mở trang Hairstyle (tabs.js sec, data-act=hairstyle); REQ-71/73: mở lưới 2 cột của đúng category. "Top 10 photo styles" mở lưới Trending AI Photo (đúng chỗ, nhưng hàng này chưa có REQ, xem N10).',go:gj('App','Tools tab'),a:[{sel:'button.sech',scr:'tab_tools',at:'right'}],tag:'A7 · REQ-73'},
 {id:'A8',v:'b',ev:'Generation settings: Duration Short / Long không ghi giá từng độ dài; giá chỉ hiện ở dòng cuối cho độ dài đang chọn (120 / 160 mẫu).',go:() => { gj('Generate video','Create (1 photo)')(); later(() => ACT.openSettings(), 800); },a:[{text:'Duration'}]},
 {id:'A9',v:'a',ev:'Ảnh: Ratio + Resolution, ghi "Same price for every setting"; Tools: Ratio + Quality.',go:() => { gj('Generate image','Create (1 photo)')(); later(() => ACT.openSettings(), 800); },a:[{text:'Resolution'}]},
 {id:'A10',v:'b',ev:'Màn Making chỉ có chip "Dreaming up your scene..." , không thanh tiến độ, không thời gian còn lại, không vị trí hàng chờ. % và ~phút chỉ có ở Queue.',go:gj('Generate video','Making your video'),a:[{sel:'.mk-card'}]},
 {id:'A11',v:'b',ev:'Failed: pill "N coins refunded" và nút "Try again · N" có giá; PRD: lượt lỗi Not charged, không pill hoàn coin, Try again không ghi giá.',go:gj('Generate video','Result · failed'),a:[{sel:'.pill',text:'refunded'}],tag:'A11 · REQ-33'},
 {id:'A12',v:'a',ev:'Ô tròn Styles mở lưới category (data-act=grid).',go:gj('App','Photo tab'),a:[{sel:'[data-act=grid][data-v=Birthday]'}]},
 {id:'A13',v:'b',ev:'Lưới Tools có 8 mục (Stylist, Makeup, Skin Tone, Remove BG...), v1 có 6 (Hairstyle, Hair Color, Camera Filter, Face Slim, Body Slim, Enhance). PRD ghi lưới polish là mẫu, designer sửa.',go:gj('App','Tools tab'),a:[{sel:'[style*="repeat(4"]',scr:'tab_tools'}],tag:'A13 · A26 · REQ-35'},
 {id:'A14',v:'c',ev:'Gộp vào B12: bản nháp có Yearly không còn; v2 có paywall hai thẻ Weekly.',go:gj('Profile','Paywall')},
 {id:'A15',v:'a',ev:'Styles › Birthday mở lưới tên "Birthday" (grid lấy tên từ nhãn bấm).',go:gj('App','Photo tab'),a:[{sel:'[data-act=grid][data-v=Birthday]'}]},
 {id:'A16',v:'b',ev:'Hàng chip của lưới category là CATS.slice(0,5) cố định (trộn Video, Photo, Tools) ở mọi lưới; cuộn không gập thành nút tròn (A27).',go:gj('Generate video','Collection grid'),a:[{sel:'.hscroll',scr:'grid'}],tag:'A16 · A27 · REQ-73'},
 {id:'A17',v:'a',ev:'Take a selfie / Photo library qua màn Crop; Recent chọn thẳng.',go:() => { gj('Generate video','Create (1 photo)')(); later(() => ACT.selfie(), 800); },a:[{sel:'[data-act=cropSave]'}]},
 {id:'A18',v:'b',ev:'Queue thẻ lỗi ghi "Didn’t work · refunded", PRD: Not charged.',go:gj('Gallery','Queue'),a:[{text:'refunded'}],tag:'A18 · REQ-33'},
 {id:'A19',v:'b',ev:'Header không có trạng thái coin (thanh toán lỗi đỏ, coin thấp cam); xem A1.',go:() => { base(); S.pro = true; S.coins = 8; reset('tab_video'); },a:[{sel:'.tbL .badge',scr:'tab_video'}],see:'A1'},
 {id:'A20',v:'b',req:'REQ-76, REQ-55',ev:'Footer paywall "Contact Us · Privacy Policy · Restore Purchases" là chữ 10 px không bấm được, thiếu Terms.',go:gj('Profile','Paywall'),a:[{text:'Restore Purchases',at:'below'}],tag:'A20 · B21 · REQ-76'},
 {id:'A21',v:'b',ev:'Result có hàng Share mạng xã hội và "Save to Album"; PRD (REQ-28/29): nút Save + menu ⋯ (Share, Remake, Report, Delete, Contact us).',go:gj('Generate video','Video result'),a:[{sel:'[data-act=shareTo]',scr:'result'}],tag:'A21 · B6 · REQ-28'},
 {id:'A23',v:'a',ev:'Banner Tools nay mở thẳng Create (toolCard → go create, tabs.js banner), không qua trang Hairstyle; thẻ preset cũng vậy. Đúng REQ-35/71.',go:gj('App','Tools tab'),a:[{sel:'[data-act=toolCard]',scr:'tab_tools'}]},
 {id:'A24',v:'u',ev:'Chưa kiểm được: v2 dữ liệu cứng (ROWS_VIDEO, T.cat), không có Dashboard hay UI để đối chiếu pinned/tag/showOnHome.',go:gj('App','Video tab')},
 {id:'A25',v:'b',ev:'Tools home: banner và các thẻ preset (More Hairstyles, Beauty, Makeup) nay mở setup (toolCard → Create); lưới 8 công cụ vẫn chỉ Hairstyle mở flow, 7 công cụ còn lại hiện toast "not in this build".',go:gj('App','Tools tab'),a:[{sel:'[data-act=soon]',scr:'tab_tools',at:'below'}]},
 {id:'B24',v:'b',ev:'Không có giới hạn chạy song song 3 video / 6 ảnh; Create luôn được, Queue không có thông báo giới hạn.',go:gj('Gallery','Queue'),a:[{text:'Making now',scr:'tab_gallery',at:'right'}]},
 {id:'A26',v:'b',ev:'Tools: 8 công cụ, không Hair Color; xem A13 và A25.',go:gj('App','Tools tab'),see:'A13'},
 {id:'A27',v:'b',ev:'Lưới category: hàng chip tĩnh, không gập thành nút tròn khi cuộn; xem A16.',go:gj('Generate video','Collection grid'),see:'A16'},
 {id:'A28',v:'b',ev:'Đúng một nửa. Chạm video khi gập thì hiện lại đủ UI (kiểm bằng cú bấm thật). Nhưng chạm tên category / nút lọc ở thanh gập chỉ mở sheet Categories, feed vẫn gập (flow.js ACT.cats, feedttl; kiểm bấm thật); REQ-74: chạm nút tròn thì bung chip và đưa feed về đầy đủ.',go:feedSwiped,a:[{sel:'.feedttl'}],tag:'A28 · REQ-74'},
 {id:'A29',v:'b',ev:'Viền sáng chạy (.usethis::after, lime) chỉ có trên nút compact "Use this" khi đang lướt; nút "Use This Style" (.fuse) ở trạng thái đủ UI (lúc mở feed, và sau khi chạm hiện lại) không có (getComputedStyle ::after = none).',go:gj('Generate video','Template feed'),a:[{sel:'.fuse'}]},
 {id:'A30',v:'a',ev:'Feed: Back + JOIN NOW / số coin; tên mẫu hiện ở tiêu đề khi lướt.',go:gj('Generate video','Template feed'),a:[{sel:'.tb'}]},
 {id:'A31',v:'f',req:'REQ-17, REQ-74',ev:'ĐÃ SỬA trong nhánh này: bỏ badge giây ở card Gallery và nhãn "0:03 / 0:08" ở viewer (gallery.js). Short / Long đã có ở settings.',go:gj('Gallery','Video'),a:[{sel:'.mcard'}]},
 {id:'A32',v:'a',ev:'Đã đúng: lúc lướt tên và giá ẩn; chạm video thì hiện lại đủ thông tin (xem A28).',go:feedSwiped,a:[{sel:'.compact'}]},
 {id:'A33',v:'a',ev:'Không còn chuỗi "AI Editing" trong app/src; tab Tools, hàng "Trending AI Tools".',go:gj('App','Tools tab'),a:[{sel:'.tbL .lt'}]},
 {id:'B1',v:'b',ev:'Hộp đồng ý AI hiện ngay khi bấm thêm ảnh (flow.js ACT.addPhoto → guidelinesSheet), REQ-20 yêu cầu sau bước cắt, trước bước kiểm. Hộp của Tools chỉ có "I understand" nhưng đặt S.guideAgreed = true (flow.js agreeUnderstand), nên người đi Tools trước không bao giờ thấy hộp đồng ý sau đó.',go:guideVideo,a:[{text:'Permission required'}],tag:'B1 · REQ-20'},
 {id:'B2',v:'b',ev:'"I\'m in this photo, or everyone in it allowed me" chỉ là một gạch đầu dòng trong hộp một lần, không xác nhận cho từng ảnh mới.',go:guideVideo,a:[{text:'I\'m in this photo'}]},
 {id:'B3',v:'b',ev:'Kiểm ảnh chỉ có đạt / "No clear face"; không có cảnh báo (tiếp tục / đổi ảnh) và không có "không kiểm được" (thử lại).',go:gj('Generate video','Create (1 photo)'),a:[{text:'Add your photo'}]},
 {id:'B4',v:'a',ev:'Choose a photo của video/ảnh có mục "My creations".',go:() => { gj('Generate image','Create (1 photo)')(); later(() => ACT.addPhoto({ dataset: { i: 0 } }), 800); },a:[{text:'My creations'}]},
 {id:'B5',v:'a',ev:'Không có bước preview Cinematic; Create tạo video thẳng.',go:gj('Generate video','Create (1 photo)'),a:[{sel:'[data-act=doCreate]'}]},
 {id:'B6',v:'b',ev:'Result vẫn không có menu ⋯ (nút ✕, hàng Share, Save to Album). Viewer Gallery (video và ảnh) có ⋯ gồm Save to Photos, Share, Remake, Delete: thiếu Report và Contact us (REQ-28, REQ-31); xem N13.',go:gj('Gallery','Image viewer'),a:[{sel:'[data-act=galMore]'}],see:'N13'},
 {id:'B7',v:'b',ev:'Đúng một phần. Đường nhấn giữ → chọn → Delete → xác nhận: xoá thật (bấm thử: 8 → 7 ảnh). Đường mở ảnh → ⋯ → Delete: toast "Deleted 1 item" nhưng ảnh KHÔNG bị xoá (gallery.js ACT.galDel chỉ back()); viewer ảnh upload vẫn tên "Neon Corridor" và có Remake; hộp xoá chưa ghi lời xác nhận mất theo (REQ-21).',go:gj('Gallery','Uploads · grid'),a:[{sel:'.glp'}],tag:'B7 · REQ-19/21'},
 {id:'B8',v:'a',ev:'Queue › Waiting có Cancel, hộp "Cancel this creation?" ghi không bị trừ coin.',go:gj('Gallery','Queue'),a:[{sel:'[data-act=qCancel]'}]},
 {id:'B9',v:'b',ev:'Không có onboarding 3 trang giới thiệu AI Video, AI Photo, AI Tools (REQ-1) và hộp ATT (REQ-5). v2 có tour guide 5 bước (N18) và modal Gift received (N3).',go:gj('Tools','Gift received'),see:'N3'},
 {id:'B10',v:'b',ev:'Không có Settings theo REQ-60 (User ID, khối gói); thay bằng Profile "Credits & Account" (xem N5, N7).',go:signedProfile(false),see:'N5'},
 {id:'B13',v:'b',ev:'Coin history có dòng Purchase, Renew, Refund và bộ lọc All / Spent / Added; PRD: chỉ dòng tiêu thụ, không nhãn trạng thái (xem N7).',go:signedProfile(true,() => go('coinHistory'),900),see:'N7'},
 {id:'B14',v:'b',ev:'Sheet Notification có 3 công tắc (When a creation is ready, New templates, Offers & gifts); PRD có 4 công tắc và trạng thái tắt thông báo của máy.',go:signedProfile(false,() => ACT.notif(),900),a:[{text:'Notification'}]},
 {id:'B15',v:'b',ev:'Không có mục AI data sharing (trạng thái, Withdraw consent, Agree again).',go:signedProfile(false),a:[]},
 {id:'B16',v:'b',ev:'Delete my data có hộp xác nhận nhưng thiếu "coin sẽ mất" và "gói không tự huỷ" (profile.js ACT.deleteData); REQ-62 yêu cầu ghi hậu quả đó.',go:signedProfile(false,() => ACT.deleteData(),900),a:[{sel:'.alert'}],tag:'B16 · REQ-62'},
 {id:'B17',v:'b',ev:'Contact us chỉ là toast "Opening email…"; không có form.',go:() => { gj('Generate video','Template feed')(); later(() => ACT.more(), 800); },a:[{text:'Contact us',at:'right'}]},
 {id:'B18',v:'b',ev:'Không có khối nhắc thanh toán (payment reminder) ở Profile.',go:signedProfile(false),a:[]},
 {id:'B19',v:'b',ev:'Không có Manage plan (gói hiện tại, đổi gói, huỷ). Profile Pro chỉ có thanh dùng và "Get more coins".',go:signedProfile(true),a:[]},
 {id:'B20',v:'b',ev:'Refill credits có pack kèm bonus và "≈ 10 images or 3 videos", dòng "Credits valid for 1 year"; PRD: coin không hết hạn (REQ-58). Giá, bonus là mẫu.',go:() => { base(); S.signedIn = true; S.pro = true; reset('tab_gallery'); later(() => ACT.coins(), 200); },a:[{text:'Credits valid for 1 year'}],tag:'B20 · REQ-58'},
 {id:'B21',v:'b',ev:'Restore Purchases chỉ là chữ ở footer paywall; không có luồng tìm thấy / không tìm thấy.',go:gj('Profile','Paywall'),a:[{text:'Restore Purchases'}],see:'A20'},
 {id:'B22',v:'b',ev:'Không có hộp Rate us.',go:gj('App','Gallery · Video'),a:[]},
 {id:'B23',v:'b',ev:'Terms and Policies, Help Center, Trust Center chỉ báo toast "not in this build"; không mở trang web mô phỏng.',go:signedProfile(false),a:[]},
 {id:'B10b',v:'b',ev:'Hộp thiếu tiêu đề "Not enough coins" và số coin hiện có (title là "You need N more coins"); nút Get coins luôn mở Refill (flow.js notEnoughCoins), REQ-52: người chưa có gói phải tới paywall.',go:() => { gj('Generate video','Create (1 photo)',() => { S.coins = 10; })(); later(() => ACT.doCreate(), 800); },a:[{sel:'.alert'}],tag:'B10b · REQ-52'},
 {id:'B11',v:'b',ev:'Search đã bỏ khỏi tab bar (ACT.search chỉ toast "coming soon", không có nút); không có banner trong app, hộp xin quyền thông báo, trạng thái offline.',go:gj('App','Video tab'),a:[]},
 {id:'B12',v:'b',ev:'Paywall "Smart Enhance" có hai thẻ Weekly ($39.99, một thẻ "First Week 80% OFF"), không Monthly; REQ-59: Weekly $2.99 có ưu đãi tuần đầu, và Weekly / Monthly. Giá và tên ưu đãi của v2 khác REQ-59.',go:gj('Profile','Paywall'),a:[{sel:'[data-act=plan]'}]},
 /* new items (Figma v2 vs PM decisions) */
 {id:'N1',v:'b',nw:1,title:'Save to collection, Default collection, New collection, Rename, Delete, Bookmarks as a grid of collections',req:'REQ-11, REQ-72 (đã bỏ 25/11)',ev:'CẦN CHỐT. PM 25/11: bỏ Collection, chỉ còn Category. REQ-11 chỉ có Bookmarks phẳng (bookmark / bỏ bookmark, xem lại ở Gallery › Bookmarks). Nhóm do người dùng tự tạo chưa có REQ. Không xoá màn của Long.',go:gj('Save to','Gallery › Bookmarks'),a:[{sel:'[data-act=galTab][data-v=bookmarks]'},{sel:'[data-act=feedSave]'},{text:'Save to collection'},{sel:'.tb .ttl',scr:'collection'}],tag:'N1 · REQ-11 · cần chốt'},
 {id:'N2',v:'b',nw:1,title:'Two-photo template ("Add 2 photos", Photo 1 / Photo 2)',req:'REQ-87, REQ-88 (đã bỏ khỏi v1, 22/11)',ev:'Create (2 photos) và các mẫu 2 ảnh (Paper Cut Portrait, Sky Pool Duo). PRD v1 chỉ có mẫu một ảnh.',go:gj('Generate video','Create (2 photos)'),a:[{text:'Add 2 photos'}],tag:'N2 · REQ-87/88 đã bỏ v1'},
 {id:'N3',v:'b',nw:1,title:'Gift received modal ("Your gift has arrived!", +480) and guest default of 480 coins',req:'REQ-3',ev:'PRD: quà người mới báo ngay sau onboarding ("A welcome gift for you", nút Start creating), số coin do Dashboard đặt (2 lần giá Photo Remix mặc định), không ghi số ảnh. v2: modal chỉ do jump của Long dựng (main.js, jump "Gift received"), không có trong luồng thật, và hiện trên tab Tools; 480 cứng, cũng là số dư mặc định của khách (S.coins) và copy khác.',go:gj('Tools','Gift received'),a:[{text:'Your gift has arrived!'}],tag:'N3 · REQ-3 · copy khác'},
 {id:'N4',v:'b',nw:1,title:'"100 bonus Credits/month", bonus coins and "Valid until 26 Nov, 2027" on the top-up screens (Gift · Claim offer)',req:'chưa có REQ (REQ-50, REQ-51, REQ-58)',ev:'Coin thưởng hằng tháng và bonus khi mua pack chưa có REQ; "Valid until" / "Credits valid for 1 year" trái REQ-58 (coin không hết hạn). Các phương án Gift · Claim offer (cả shots2/gift3.png) chính là màn Top-up success (profile.js SCREENS.topup, topup2). "First Week 80% OFF" không thuộc mục này: xem B12, REQ-59.',go:gj('Profile','Top-up success · Receipt'),a:[{text:'Valid until',scr:'topup2'},{text:'Bonus',scr:'topup2'},{text:'100 bonus Credits',at:'above'}],tag:'N4 · chưa có REQ'},
 {id:'N5',v:'b',nw:1,title:'Profile, Sign in (Apple / Google), Switch account, Sign out, avatar, "Credits & Account"',req:'chưa có REQ; ngược REQ-60 (Thiện chốt 23/11: không tài khoản, không avatar)',ev:'PRD: app không đăng nhập, Gallery và coin gắn với thiết bị, Settings có User ID, không avatar. Cần chốt: Long bỏ, hay PM đổi quyết định.',go:gj('Profile','Guest · credits'),a:[{sel:'[data-act=signIn]'},{sel:'[data-act=editProfile]',scr:'profile'}],tag:'N5 · chưa có REQ'},
 {id:'N6',v:'b',nw:1,title:'Edit profile: Birthday, Gender, Username (Edit username), Bio, profile picture',req:'chưa có REQ',ev:'Tra PRD (vi, current/): không có REQ cho ngày sinh, giới tính, username (kể cả sheet Edit username và luật 30 ngày), bio, ảnh đại diện. Cùng lệch với N5.',go:signedProfile(true,() => go('editProfile'),900),a:[{text:'Birthday',scr:'editProfile'}],tag:'N6 · Birthday · chưa có REQ'},
 {id:'N7',v:'b',nw:1,title:'Coin history for Pro: Purchase / Renew / Refund lines, All / Spent / Added filter, "Current session 76% used", "Weekly limits"',req:'REQ-57, REQ-58 (PRD bỏ nhãn "Pro", 23/11)',ev:'REQ-57: chỉ dòng tiêu thụ (ngày, tên mẫu, coin), không nhãn trạng thái; lượt lỗi không có dòng. Thanh dùng theo phiên / tuần không có REQ (coin cộng dồn, không hết hạn).',go:signedProfile(true,() => go('coinHistory'),900),a:[{sel:'.seg',scr:'coinHistory'},{text:'Weekly limits'}],tag:'N7 · REQ-57'},
 {id:'N8',v:'b',nw:1,title:'Label "Save to Album" (result) vs "Save to Photos" (Gallery) vs "Save"',req:'REQ-28, REQ-29',ev:'Cần chốt một nhãn. Gợi ý theo PRD: nút "Save", báo "Saved to Photos" (design/checklist: báo đã lưu vào Photos).',go:gj('Generate video','Video result'),a:[{text:'Save to Album'}],tag:'N8 · REQ-28/29 nhãn'},
 {id:'N9',v:'a',nw:1,title:'Settings bar "On · Short · 480p" and Create "· 120"',req:'REQ-17',ev:'Khớp PRD: độ phân giải theo từng template (480p là ví dụ trong PRD), chỉ độ dài đổi giá, giá hiện ở nút Create.',go:gj('Generate video','Create (1 photo)'),a:[{text:'480p'}]},
 {id:'N10',v:'b',nw:1,title:'"Top 10 photo styles this week" ranked row',req:'chưa có REQ',ev:'REQ-71 chỉ nói hàng category. Hàng xếp hạng có số lớn chưa có REQ (thứ tự, cách tính tuần).',go:gj('App','Photo tab'),a:[{text:'Top 10 photo styles'}],tag:'N10 · chưa có REQ'},
 {id:'N11',v:'b',nw:1,title:'Delete copy "removed from your Gallery on all your devices"; Sign in copy "across devices"',req:'REQ-32, REQ-2, overview "không đăng nhập"',ev:'PRD: Gallery gắn với thiết bị, không đồng bộ nhiều máy. Copy của v2 hứa đồng bộ.',go:() => { base(); S.galleryTab = 'image'; S.galSelect = new Set([0, 2]); reset('tab_gallery'); later(() => ACT.galSelDelete(), 600); },a:[{text:'all your devices'}],tag:'N11 · REQ-32 · copy'},
 {id:'N12',v:'b',nw:1,title:'Home row cards and Top 10 cards open Create, not the feed',req:'REQ-74, REQ-71',ev:'REQ-74: chạm card mở feed chi tiết toàn màn tại đúng mẫu. v2 (tabs.js card ... "createTpl"): card ở hàng home và Top 10 mở thẳng Create; chỉ card trong lưới category mới mở feed.',go:gj('App','Video tab'),a:[{sel:'.mcard[data-act=createTpl]',scr:'tab_video'}],tag:'N12 · REQ-74'},
 {id:'N13',v:'b',nw:1,title:'Gallery viewer ⋯ menu: Save to Photos, Share, Remake, Delete',req:'REQ-28, REQ-30, REQ-31, REQ-32',ev:'REQ-28: Save là nút riêng; menu ⋯ gồm Share, Remake, Report, Delete, Contact us. Menu của viewer có Save to Photos (không phải nút riêng) và thiếu Report, Contact us. Thiếu Report/Contact us là suy ra từ REQ-45 (menu của viewer Gallery) và REQ-28. Remake lệch: REQ-28/30 tạo ngay cùng mẫu, cùng ảnh, nút ghi giá; v2 mở Create của mẫu cố định (gallery.js galRemake: neon / lavender) và không ghi giá. Delete có hộp xác nhận (REQ-32); PRD không nói hoàn coin khi xoá.',go:() => { gj('Gallery','Video viewer')(); later(() => ACT.galMore(), 900); },a:[{sel:'.gmenu'}],tag:'N13 · REQ-28/31'},
 {id:'N14',v:'b',nw:1,title:'Select mode (long press, Select All, bulk Save to Photos / Delete) in Gallery Video, Image, Uploads',req:'chưa có REQ (REQ-32, REQ-19 chỉ nói xoá từng mục)',ev:'PRD chỉ có xoá một tác phẩm (REQ-32) và xoá từng ảnh Uploads (REQ-19). Chọn nhiều, Select All và Save to Photos hàng loạt chưa có REQ. Hộp xoá nhiều mục dùng copy "removed from your Gallery on all your devices" (N11).',go:gj('Gallery','Image · select mode'),a:[{sel:'[data-act=galSelAll]'}],tag:'N14 · chưa có REQ'},
 {id:'N15',v:'b',nw:1,title:'Uploads tab: Add Photo tile, iOS photo picker, "Photos and videos you upload"',req:'REQ-18, REQ-19',ev:'REQ-18: ảnh vào Uploads sau khi chọn ở bước tạo và đã qua Crop; REQ-19: Uploads dùng lại và xoá từng ảnh. Thêm ảnh trực tiếp từ tab Uploads (không qua Crop, không kiểm ảnh, không xin đồng ý) chưa có REQ; "videos" trong copy rỗng không đúng (chỉ ảnh).',go:gj('Gallery','Uploads · grid'),a:[{sel:'[data-act=uploadPick]'}],tag:'N15 · REQ-18/19'},
 {id:'N16',v:'a',nw:1,title:'Empty states of Queue, Video, Image, Uploads with "Start creating" (→ Video / Photo tab)',req:'design/screens-errors (Gallery trống lần đầu)',ev:'Có trạng thái rỗng cho mọi tab Gallery, nút Start creating mở tab Video hoặc Photo. Wireframe PRD ghi "Your creations show up here" và nút Browse templates: khác copy, không phải REQ.',go:gj('Gallery','Image · empty'),a:[{sel:'[data-act=galCreatePhoto]'}]},
 {id:'N17',v:'a',nw:1,title:'Queue › photo result and "Neon Corridor is ready" toast with View',req:'REQ-46, REQ-28',ev:'Từ Queue (thẻ đang làm xong, toast View) mở màn result của ảnh; đúng luồng, màn result xem A21.',go:gj('Gallery','Queue · photo result'),a:[{sel:'.tb'}]},
 {id:'N18',v:'b',nw:1,title:'Tour guide, 5 coach-mark steps on first use (swipe collections, collection name, swipe up, swipe categories, change category)',req:'chưa có REQ (REQ-1 onboarding 3 phần, REQ-3, REQ-5)',ev:'PRD chốt onboarding giới thiệu AI Video, AI Photo, AI Tools (bỏ qua được, một lần), quà coin, ATT. Tour 5 bước chỉ cách dùng feed và category chưa có REQ; khớp ý "Tap the screen to show details" cũ của PM nhưng là bản của Long.',go:() => { base(); J('Tour guide','Tour 3'); },a:[{sel:'.spot-tip'}],tag:'N18 · chưa có REQ'},
 {id:'N19',v:'b',nw:1,title:'Full-screen feature carousel (Photoshoots, Daily Shots, AI Chat, Hot Trends)',req:'REQ-1 (onboarding)',ev:'Chỉ có trong Figma (shots2/carousel.png), chưa có trong code của Long. PRD: onboarding giới thiệu AI Video, AI Photo, AI Tools; tên "Photoshoots", "Daily Shots", "AI Chat", "Hot Trends" không có trong PRD ("AI Chat không thuộc v1" là suy ra từ phạm vi v1, PRD không nói thẳng). Cần chốt khi Long dựng.',go:gj('App','Video tab')},
 {id:'N20',v:'a',nw:1,title:'Result screens use a close button (✕) instead of Back',req:'REQ-28, REQ-29',ev:'REQ-28/29 không quy định nút đóng; ✕ đúng với màn cuối của luồng (resultBack về tab). Không lệch.',go:gj('Generate video','Video result'),a:[{sel:'[data-act=resultBack]'}]},
 {id:'F1',v:'f',nw:1,title:'No coin price on grid cards (category grid, collection grid)',req:'REQ-73, REQ-74',ev:'ĐÃ SỬA trong nhánh này (flow.js gridCard, bookmarks.js colCard). Giá còn ở feed chi tiết và nút Create.',go:gj('Generate video','Collection grid'),a:[{sel:'.mcard'}]},
 {id:'F2',v:'a',nw:1,title:'Duration reads Short / Long, never 5s / 10s',req:'REQ-17, REQ-74',ev:'v2 đã đúng (settings Short / Long). Màn Making và Queue theo phút, giữ nguyên.',go:() => { gj('Generate video','Create (1 photo)')(); later(() => ACT.openSettings(), 800); },a:[{text:'Short'}]},
];
ITEMS.forEach(it => { it.title = it.title || OLD_TITLES[it.id]; it.req = it.req || OLD_REQ[it.id] || ''; });
const VLAB = { a: 'v2 đã đúng', b: 'v2 còn lệch', c: 'không còn áp dụng', u: 'chưa kiểm được', f: 'PM đã sửa trong v2' };
const tagLabel = it => it.tag || (it.id + (/REQ-\d+/.test(it.req) ? ' · ' + it.req.match(/REQ-\d+/)[0] : ''));

/* ---------- anchors ---------- */
function roots() {
  const r = []; phone.querySelectorAll('.sheet:not(.out),.alertdim,.spot').forEach(n => r.push(n));
  const top = stack[stack.length - 1]; if (top && top.el) r.push(top.el); return r;
}
function visible(el, pr, sc) {
  const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return null;
  const y = (r.top - pr.top) / sc, h = r.height / sc; if (y + h < 44 || y > 850) return null;
  const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || +cs.opacity < .05) return null;
  const cx = Math.min(Math.max(r.left + r.width / 2, pr.left + 2), pr.right - 2), cy = Math.min(Math.max(r.top + r.height / 2, pr.top + 46 * sc), pr.bottom - 4 * sc);
  const ok = (x, y) => { const h = document.elementFromPoint(x, y); return !h || el.contains(h) || h.contains(el); };
  if (!ok(cx, cy) && !ok(cx, Math.min(r.top + 24 * sc, cy))) return null; /* centre covered (e.g. tab bar): try near the top edge */
  return r;
}
function find(a, pr, sc, loose) {
  const top = stack[stack.length - 1]; if (a.scr && (!top || top.name !== a.scr)) return null;
  for (const root of roots()) {
    let list = [].slice.call(root.querySelectorAll(a.sel || '*')); if (a.sel && root.matches(a.sel)) list.unshift(root);
    if (a.has) list = list.filter(e => e.querySelector(a.has));
    if (a.text) { list = list.filter(e => e.textContent.indexOf(a.text) !== -1); list = list.filter(e => ![].some.call(e.children, c => c.textContent.indexOf(a.text) !== -1)); }
    for (const el of list) { if (el.closest('#pmlayer')) continue; if (loose ? el.getBoundingClientRect().width > 1 : visible(el, pr, sc)) return el; }
  }
  return null;
}

/* ---------- overlay layer: tags, flash ring, note ---------- */
const layer = document.createElement('div'); layer.id = 'pmlayer'; phone.appendChild(layer);
let flashItem = null, flashUntil = 0, noteText = '', noteUntil = 0;
function layout() {
  if (!on) { layer.style.display = 'none'; return; } layer.style.display = '';
  const pr = phone.getBoundingClientRect(), sc = (pr.width / phone.offsetWidth) || 1; const placed = [];
  layer.textContent = '';
  const put = (cls, text, x, y) => {
    const t = document.createElement('span'); t.className = 'pm-tag ' + cls; t.textContent = text; layer.appendChild(t);
    const w = t.offsetWidth; let left = Math.max(6, Math.min(402 - w - 6, x)), top = Math.max(52, y);
    for (let k = 0; k < 10 && placed.some(p => Math.abs(p.t - top) < 18 && left < p.l + p.w && left + w > p.l); k++) top += 18;
    t.style.left = left + 'px'; t.style.top = top + 'px'; placed.push({ l: left, t: top, w });
  };
  if (flashItem && Date.now() < flashUntil) (flashItem.a || []).forEach(a => { const el = find(a, pr, sc); if (!el) return; const r = el.getBoundingClientRect(); const ring = document.createElement('i'); ring.className = 'pm-ring ' + (flashItem.v === 'b' ? '' : 'ok');
    ring.style.cssText = 'left:' + ((r.left - pr.left) / sc - 3) + 'px;top:' + ((r.top - pr.top) / sc - 3) + 'px;width:' + (r.width / sc + 6) + 'px;height:' + (r.height / sc + 6) + 'px'; layer.appendChild(ring); });
  for (const it of ITEMS) {
    if (it.v !== 'b' || !it.a || it.see || (it.when && !it.when())) continue;
    for (const a of it.a) { const el = find(a, pr, sc); if (!el) continue; const r = el.getBoundingClientRect(); const x = (r.left - pr.left) / sc, y = (r.top - pr.top) / sc, h = r.height / sc;
      /* one tag per item; a.at moves it off the text it explains: above / below / right edge */
      put(it.nw ? 'pm-new' : '', 'PM · ' + tagLabel(it), a.at === 'right' ? 999 : x + 4, a.at === 'below' ? y + h + 1 : a.at === 'above' ? y - 19 : y - 9); break; }
  }
  if (noteText && Date.now() < noteUntil) { const n = document.createElement('div'); n.className = 'pm-note'; n.textContent = noteText; layer.appendChild(n); }
}
let burstT = null;
function burst(ms) { clearInterval(burstT); const end = Date.now() + (ms || 800); layout(); burstT = setInterval(() => { layout(); if (Date.now() > end) clearInterval(burstT); }, 60); }
new MutationObserver(m => { if (m.every(x => layer.contains(x.target))) return; burst(700); }).observe(phone, { childList: true, subtree: true });
addEventListener('resize', () => burst(300)); phone.addEventListener('scroll', () => burst(200), true);
setInterval(layout, 400);

/* ---------- flash + Go ---------- */
function reveal(el) { const sc = el.closest('.scroll'); if (!sc || sc.classList.contains('feedsc')) return; const pr = phone.getBoundingClientRect(), k = (pr.width / phone.offsetWidth) || 1; const d = (el.getBoundingClientRect().top - sc.getBoundingClientRect().top) / k; if (d < 160 || d > sc.clientHeight - 320) sc.scrollTop += d - sc.clientHeight / 3; }
function flash(it, tries, id) {
  const pr = phone.getBoundingClientRect(), sc = (pr.width / phone.offsetWidth) || 1;
  if (id !== runId) return;
  const el = (it.a || []).map(a => find(a, pr, sc, true)).find(Boolean);
  if (!el) { if ((it.a || []).length && tries < 24) return setTimeout(() => flash(it, tries + 1, id), 160); noteText = it.id + ' · ' + (it.title || '') + ' — ' + it.ev; noteUntil = Date.now() + 6500; burst(6600); return; }
  reveal(el); setTimeout(() => { flashItem = it; flashUntil = Date.now() + 2600; burst(2700); }, 350);
}
function run(id) {
  const it = ITEMS.find(x => x.id === id); if (!it) return; const rid = ++runId; flashItem = null; noteText = ''; layer.textContent = '';
  try { it.go(); } catch (e) { console.error('PM go', id, e); }
  setTimeout(() => flash(it, 0, rid), 900);
}

/* ---------- left column controls + panel ---------- */
const bar = document.createElement('div'); bar.id = 'pmbar';
bar.innerHTML = '<label class="pm-sw"><input type="checkbox" id="pm-marks"><span>Show PM marks</span></label><button type="button" id="pm-open"></button>';
if (side && !forcedOff) side.insertBefore(bar, side.children[1] || null);
const panel = document.createElement('section'); panel.id = 'pmck'; panel.hidden = true; panel.setAttribute('aria-label', 'PM checklist'); document.body.appendChild(panel);
const loadDone = () => { try { return JSON.parse(localStorage.getItem(LS_DONE) || '{}'); } catch (e) { return {}; } };
const saveDone = o => { try { localStorage.setItem(LS_DONE, JSON.stringify(o)); } catch (e) { } };
let filter = 'diff';
const esc2 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function counts() { const c = { a: 0, b: 0, c: 0, u: 0, f: 0 }; ITEMS.forEach(i => c[i.v]++); return c; }
function renderBar() { if (forcedOff) return; const d = loadDone(), todo = ITEMS.filter(i => i.v === 'b' && !d[i.id]).length; $id('pm-open').textContent = 'PM checklist · ' + todo + ' to fix'; $id('pm-marks').checked = on; }
const $id = id => document.getElementById(id);
function render() {
  const d = loadDone(), c = counts();
  const rows = ITEMS.filter(i => filter === 'all' || (filter === 'diff' ? i.v === 'b' : filter === 'ok' ? (i.v === 'a' || i.v === 'f') : (i.v === 'c' || i.v === 'u')));
  panel.innerHTML = '<header><b>PM checklist for Long (v2)</b><span>' + ITEMS.length + ' items</span><button type="button" data-x="close" aria-label="Close">&times;</button></header>'
    + '<div class="pmck-f">' + [['diff', 'Còn lệch (' + c.b + ')'], ['ok', 'Đúng / đã sửa (' + (c.a + c.f) + ')'], ['c', 'Bỏ / chưa kiểm (' + (c.c + c.u) + ')'], ['all', 'Tất cả']].map(f => '<button type="button" data-f="' + f[0] + '" class="' + (filter === f[0] ? 'on' : '') + '">' + f[1] + '</button>').join('') + '</div>'
    + '<ul>' + rows.map(i => '<li class="v-' + i.v + '"><input type="checkbox" data-id="' + i.id + '" ' + (d[i.id] ? 'checked' : '') + ' aria-label="Long done ' + i.id + '"><div><div class="pmck-t"><b>' + i.id + '</b>' + esc2(i.title) + '</div><small>' + esc2(i.req) + ' · <em>' + VLAB[i.v] + '</em></small><p>' + esc2(i.ev) + '</p></div><button type="button" class="pmck-go" data-go="' + i.id + '">Go</button></li>').join('') + '</ul>'
    + '<p class="pmck-foot">Tick lưu trên trình duyệt này. Tag cam chỉ hiện cho mục "còn lệch". Sau nút Go app ở trạng thái "đã dùng" (không tour) và dữ liệu mẫu (bookmark, Queue, Uploads) được đặt lại. Ở ≤600px không có cột trái: chỉ dùng ?pm=off. Nguồn: pm-docs/figma-sync-20261130/checklist-v2.md</p>';
}
if (!forcedOff) $id('pm-marks').addEventListener('change', e => { on = e.target.checked; try { localStorage.setItem(LS_ON, on ? '1' : '0'); } catch (x) { } burst(300); });
if (!forcedOff) $id('pm-open').addEventListener('click', () => { panel.hidden = !panel.hidden; if (!panel.hidden) render(); });
panel.addEventListener('click', e => { const t = e.target; if (t.dataset.x) panel.hidden = true; else if (t.dataset.f) { filter = t.dataset.f; render(); } else if (t.dataset.go) run(t.dataset.go); });
panel.addEventListener('change', e => { const id = e.target.dataset.id; if (!id) return; const d = loadDone(); if (e.target.checked) d[id] = 1; else delete d[id]; saveDone(d); renderBar(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) panel.hidden = true; });
renderBar(); burst(1200);
window.PM = { ITEMS, run, layout, find: (a) => { const pr = phone.getBoundingClientRect(); return find(a, pr, (pr.width / phone.offsetWidth) || 1); }, on: () => on };
})();
