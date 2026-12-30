# Changelog

## 2026-12-30 · PM: Paywall theo Figma 3606:4867 (REQ-49, REQ-59, REQ-156)
- Bốn slide tự chạy 3 giây như app iOS, vuốt được: AI Video, AI Photo, AI Editing, Creative Effects. Slide 1 và 4 dùng video của template Savanna Lion Encounter và Kitchen Floor Shuffle (img/pw/); slide 3 kéo được vạch trước/sau.
- Thẻ Weekly chọn sẵn, hai mốc First week 370 coins $2.99 và Then 1,000 coins $7.99 / week; Monthly 2,500 coins $19.99 / month. Gói đang chọn viền vàng chanh.
- Nút Claim offer khi có ưu đãi, còn lại Subscribe. Chân màn: Terms & Privacy, Restore Purchase; bỏ Contact Us và câu coin của gói reset.
- Ba trạng thái Figma chưa vẽ, dựng theo tài liệu: hết ưu đãi, không tải được gói, thiết bị bị chặn mua (checklist DR1b, DR1c, DR1d). Mua Weekly rồi thì ưu đãi hết.
- Menu trái: mỗi mục bắt đầu sạch, không dính trạng thái mua của mục trước; mục Pro không còn hiện coin âm sau khi mua thử.
- Ảnh Before của slide 3 trong Figma chỉ lấy được nửa trái, nên vạch chỉ chạy trong nửa trái.

## 2026-12-30 · PM: onboarding theo đúng Figma (REQ-1, REQ-147; Thiện chốt 30/12)
- Màn mở đầu: nút Let's Start, không có Skip và chấm báo màn.
- Skip chỉ ở màn tuổi (sang AI Video), AI Video và AI Tools (sang hộp quà).
- Chữ màn giới tính và AI Video theo Figma; thẻ ảnh gốc không có chữ và mũi tên.
- AI Tools: Backgrounds, Beard Grooming, Camera Filters, Hairstyles, Light & Sky, Try-On; bỏ nhãn Before, After.
- Hộp quà có Back về màn vừa rời; coin chỉ cộng khi bấm Claim.

## 2026-12-29 · PM: onboarding mới, hộp quà, ATT (REQ-1, REQ-3, REQ-5, REQ-147)
- Sáu màn theo Figma "Spark - Onboarding" 1129:9089 (Thái Thiện): mở đầu, giới tính, AI Photo, khung tuổi, AI Video, AI Tools (app/src/onb.js, onb.css, hình ở img/ob/). Thay ba slide cũ.
- Màn hỏi: chạm một lựa chọn thì tô vàng, 0,55 giây sau sang màn kế; Back giữ câu đã chọn. AI Tools: kéo vạch trước/sau, chạm từng công cụ.
- Hộp quà toàn màn, quà 30 coin (trước 60, Thiện chốt 28/12). Chữ ATT theo Figma.
- Giữ theo kịch bản Thiện chốt 29/12 ở chỗ Figma khác: Continue, Skip ở cả sáu màn, chữ màn AI Video, tên và thứ tự công cụ. Danh sách: pm-docs/figma-sync-20261229-onboarding/figma-delta.md.
- Video màn AI Video là clip minh hoạ, chờ video thật của designer.
- Back và vuốt phải chạy cả khi mở thẳng một màn từ menu.
- Menu: nhóm "Onboarding (29/12)"; checklist B9, N3, N19, DR12a-c cập nhật.

## 2026-12-25 · PM: giá coin theo lựa chọn (REQ-17, REQ-9, REQ-30; docs 4.56)
- Giá dưới Create và Save = giá gốc (SD; video mỗi độ dài một số) + phụ phí HD (video mỗi độ dài một số) + phụ phí Sound (0), tính lại ngay khi đổi lựa chọn (app/src/core.js, flow.js). Mặc định SD.
- Dòng giá "Price changes with your settings."; công cụ không có lựa chọn đổi giá (Camera Filters) ghi "Same price for every setting.".
- Try again giữ lựa chọn của lượt trước, ghi và trừ giá hiện hành; "refunded" ghi số đã giữ.
- Số mẫu: video Short 200 (HD +110), Long 400 (HD +220); ảnh 30 (HD +70); công cụ 15 (HD +10; Light & Sky, Try-On +5; Camera Filters +0). Long và công cụ là số prototype tự đặt.
- Sau review: phụ phí HD đi theo đúng công cụ đang mở (mọi công cụ dùng chung Create); Try again giữ ảnh đã chọn; DR17c đổi đúng giá công cụ; Coin history mẫu Color Change -15.
- Coin history mẫu: video -200. Menu flow: "Video · Generation settings", "Tool · Generation settings", "Camera Filter · same price"; checklist A8, A9, G4, N9, P2 cập nhật.

## 2026-12-24 · PM: AI Photo có Quality SD/HD như công cụ (REQ-17, Thiện chốt 24/12)
- Generation settings của template ảnh: Ratio + Quality (SD / HD); thanh thông số màn Create ghi "4:5 · SD". Video giữ Sound / Duration / Resolution (app/src/flow.js).
- Menu flow: "Photo · Generation settings" (?flow=photo-generation-settings); checklist A9, G6, N9 cập nhật.
- Giá theo SD/HD chưa chốt: giá ảnh không đổi.

## 2026-12-24 · PM: lưới công cụ 5 cột ở tab Tools (REQ-94, Thiện chốt 24/12)
- Thu gọn: 4 công cụ + ô "Expand" ở cột 5; mở rộng: ô đó thành "Collapse", công cụ còn lại xuống hàng dưới. Bỏ nút mũi tên dưới lưới. Từ 5 công cụ trở xuống hiện hết, không có ô (app/src/cats.js).
- Nhãn công cụ 12px/16px để "Backgrounds" vừa một dòng; "Camera Filters", "Beard & Grooming" xuống hai dòng.
- Menu flow: "Tools grid · collapsed / expanded" (?flow=tools-grid-collapsed, ?flow=tools-grid-expanded); checklist A13, G1 trỏ lại đúng lưới.
- Độ dài video: đã ghi Short / Long, không có số giây (REQ-17), không đổi code.
- Cỡ ô và khoảng cách chưa đối chiếu được với Figma "After · Tab · Tools · Expanded · Compact": plugin đang gắn bản (Copy), không có frame này.

## 2026-12-23 · PM: bookmark collection thêm tab Tool (Thiện chốt 23/12)
- Màn một collection lọc All / Video / Photo / Tool, Tool đứng cuối (app/src/bookmarks.js). Preset công cụ chỉ ở tab Tool, không còn ở Photo. Nhãn Tool trên card: Đã bỏ (Thiện sửa 23/12), ở mọi tab.
- Tab Tool trống: "No tools yet", nút "Browse tools" mở tab Tools.

## 2026-12-22 · PM: đợt Figma "Enhance v1.0.0" (pm-docs/figma-sync-20261222-enhance)
- Report: ghi chú tối đa 500 ký tự theo contract (trước 200); mở thẻ Queue thì kết quả giữ đúng ảnh của thẻ, Neon Corridor là video.
- Công cụ: ô Quality ghi SD / HD thay Standard / HD (REQ-17, Thiện chốt 22/12); danh mục đổ từ DEV nên Figma lệch danh mục không tính lỗi.
- Tools: gỡ Enhance, còn 6 công cụ đúng tên PRD: Hairstyles, Camera Filters, Beard & Grooming, Backgrounds, Light & Sky, Try-On (REQ-94, REQ-152); tên màn preset đổi theo.
- Giá video chỉ theo độ dài, bật hay tắt âm thanh cùng giá; dòng giá "Price changes with length." (REQ-17, Thiện chốt 21/12).
- Report ở Gallery: chữ theo Figma 3164 (Report, Why are you reporting this?, Submit; không nhãn cho ô ghi chú), toast "Thanks. Our team will review it."; giữ 3 lý do và giới hạn ghi chú 200 (REQ-31).
- Hộp thiếu coin: câu "Get more coins to keep creating." (REQ-106).
- Offline (REQ-68): thêm màn "No internet connection" toàn màn (Figma 2861:156); hộp khi đang dùng đổi chữ, nút Settings / Try again (2861:518), giữ câu "Nothing was charged.".
- Sau review: thẻ Queue mở màn đang tạo của template video/ảnh, có Notify me (REQ-107); bỏ nhóm preset Relight và Sky cũ; tên hàng công cụ mở màn preset (REQ-95); hộp Delete my data nói coin còn và gói vẫn chạy (REQ-62); Rate Us đứng đầu Feedback & about, dòng mã ghi "Support code" (REQ-60, REQ-150); ghi chú A7, B11, B14, B16 cập nhật.
- Checklist PM: thêm C1 (cần chốt) và G1-G14 (đợt 22/12); cập nhật A8, A9, A13, A25, A26, B10b, B12, N9, P2; sửa selector gãy ở A12, A15, A28, A32, L6, N3, B20.

## 2026-12-20 · PM: Figma nâng cấp (Thiện chốt 20/12) và sửa lệch PRD v1.11
- Tools: 8 công cụ mở màn preset (REQ-152; chỉ Enhance mở thẳng Create); lưới thu gọn 2 hàng (8 ô) + mũi tên mở rộng / thu lại (Figma A8). Preset Camera Filter, Beard, Background, Relight, Sky, Try-On theo bộ Content đang bật (docs 18/12), ảnh là dữ liệu mẫu. Giá công cụ 15 coin (core.js).
- Create: gợi ý ảnh theo công cụ/preset (REQ-16), Enhance có hero trước/sau; dòng "Add a photo to continue" dưới nút Create xám ở mọi Create (B1-8).
- Making: dải "Get notified when it’s ready" / "No need to wait on this screen." / nút "Notify me" (B1-13).
- Gallery: Report 3 lý do (REQ-31); Select All đổi thành Deselect All khi chọn hết (B3-6); trang riêng của ngày (B3-5): chạm tiêu đề ngày, lưới 2 cột, nhấn giữ để chọn nhiều ngay trên trang.
- Bookmark collection: lọc All / Video / Photo, mỗi tab trống có câu riêng (B2-21); preset công cụ tính là Photo.
- Hộp quà người mới có chuyển động (Tap to open, mở quà, coin bay, Claim); số coin từ NEW_GIFT; reduce motion thì vào thẳng bản đứng yên (A16).
- Profile: dòng Rate Us trong Feedback & about (B3-12).
- Ghi chú PM: A11, A18 ("refunded" là đúng), N1 (bookmark collection đã có REQ-114/115). Bỏ hàm quy đổi thừa ở profile.js.
- Sign in (PM 20/12, Thiện chốt, REQ-136): sheet thay bằng màn toàn trang "Sign up or Log in" (Email + Continue, Apple, Google, không Facebook); Continue mở "Verify your email" (mã 6 số, mẫu 123456, Resend code, lỗi "The code is incorrect"); xong thì vào trạng thái đã đăng nhập như Apple/Google (profile.js).
- Tools (PM 20/12, Thiện chốt bổ sung): bỏ Hair Color (ô lưới, hàng category, màn preset); Relight và Sky gộp thành một công cụ Light & Sky (12 preset: Relight rồi Sky); lưới thu gọn 4 ô + mũi tên, mở ra đủ 7 (Hairstyle, Enhance, Camera Filter, Beard, Background, Light & Sky, Try-On), chính nút mũi tên thu lại (cats.js).
- Chưa làm (đã làm riêng mục Sign in ở trên): đăng nhập Email, Facebook, Create AI avatar (Thiện chưa chốt hoặc không làm).

## 2026-12-17 · PM: Save ở Tools lưu item, không lưu công cụ (Thiện chốt)
- Màn preset: **Save** lưu item đang chọn (Pixie Cut); đổi sang item khác thì nút Save theo trạng thái của item đó.
- Item đã lưu nằm trong Default collection cùng template, có nhãn "Tool"; chạm mở lại màn preset với đúng item được chọn. Số đếm ở Bookmarks đổi từ "templates" thành "items".
- Thêm 6 ảnh `img/hp_*.jpg` cắt từ sprite Figma có sẵn. PRD v1.9 và docs 4.40.0 đã sửa theo (REQ-11, REQ-96, REQ-114, REQ-115).
- Sửa theo review opus: quay lại collection thì vẽ lại theo mục còn lưu (trước đó gỡ thẻ cũ xoá nhầm item cuối); bỏ lưu ở lưới hoặc feed cũng gỡ khỏi Default collection; ảnh thẻ đã lưu trùng ảnh ở màn chọn kiểu.

- (chiều) Save ở màn preset cũng hiện nút **Collections** trên toast "Saved", mở sheet Save to collection như ở feed và lưới. PM chốt 17/12.

## 2026-12-13 · PM: Categories v1 trên 3 home tab
- Lớp mới `app/src/cats.js` (nạp sau pm.js, build.py thêm vào thứ tự): Video, Photo, Tools và lưới category lấy theo `categories-seed-v2.csv` 13/12 (By tag = ANY, REQ-220; chip và sheet Categories chỉ của tab đang mở). Quyết định: `pm-docs/2026-12-13-categories-v1-quyet-dinh.md` (repo cha).
- Video: Trending, mùa vụ, Dance & Motion (vị trí 2, thay Sports), Action Hero, Star Moments, Top 10 (mẫu ảnh, REQ-91), Fantasy Worlds, Dream Life. Hero bỏ slide Couple (gate).
- Photo: Styles thành 5 lối tắt (Glow Up, Anime & Cartoon, Luxury & Glam, Pro Headshots, Birthday); Birthday thay Baby & Age khi G0-3 chưa xong; Top 10 bỏ mẫu 2 ảnh.
- Tools: lưới 4 cột, 6 công cụ v1, Hair Color có màn preset; hàng Hairstyles (chip Women, Men), Hair Colors (chip Natural, Fashion & Pastel), tên hàng mở màn preset (REQ-95).
- Sửa theo review opus: tên category trùng giữa Video và Photo mở đúng tab; mẫu gate (felt, papercut) không lọt sang category khác; chip và sheet Categories dùng một danh sách chung (REQ-73, REQ-97).
- Mùa vụ theo ngày: tối đa 2 hàng, Snow Day nhường mùa khác, trần 9 hàng. Cột trái có nhóm "Categories v1 (PM 13/12)" để đổi ngày và bật Baby & Age. Mỗi home có khung PM (viền cam) liệt kê category không lên Home và lý do. Ảnh, tên mẫu là dữ liệu mẫu.

## 2026-12-10 (đêm) · PM: feed bỏ hẳn giá coin (REQ-9)
- PM chốt 10/12 (PRD VI 2.2, REQ-9): feed chi tiết không hiện giá coin ở mọi trạng thái; overlay đầy đủ chỉ còn tên template, Save, ⋯, Use This Style. Giá chỉ ở dòng dưới Create (và Save trong cài đặt). Đã bỏ dòng "N coins" ở flow.js SCREENS.feed (.fmeta); rà tabs.js, hair.js, gallery.js, bookmarks.js: hero, banner, card, thanh lướt (Use this) không có giá. Sửa ghi chú PM A32, F1, P2 trong pm.js.

## 2026-12-10 (tối) · PM draft: P2 và P3 (DR12–DR26)
- Mười lăm nhóm bản nháp cho mục 11–25 của "màn cần vẽ cho designer", mỗi nhóm có Go trong PM checklist, tag xanh "PM draft · REQ-xx" (mã mới ở app/src/draft.js, draft.css; móc vào flow.js, gallery.js, profile.js, bookmarks.js, hair.js, tabs.js, main.js, pm.js, có chú thích "PM 10/12"). DR12 onboarding ba slide, hộp quà sau Get started, hộp ATT; DR13 Force update, Maintenance; DR14 lý do kiểm ảnh lỗi (trẻ em, người nổi tiếng, nhiều người, khung hình, mờ, lỗi kỹ thuật có Try again); DR15 đổi tỉ lệ sau khi ảnh đã đạt thì cắt lại và kiểm lại (C5); DR16 từ chối quyền ảnh, camera; DR17 Create bị chặn (quá 3 video hoặc 6 ảnh, giá đổi, template tắt, yêu cầu ảnh đổi) và lượt chờ quá 1 giờ tự huỷ; DR18 nội dung bị từ chối; DR19 deep link và push; DR20 Bookmarks (template tắt, công cụ đã lưu); DR21 Notification; DR22 Help Center, Trust Center, Terms; DR23 skeleton, lỗi màn, offline; DR24 Coin history (Expired, Bonus, Gift, Adjustment); DR25 đổi ngôn ngữ thật, Photo hero nhiều slide; DR26 Remake không ghi giá (REQ-111), mở đúng template theo id (N13 chuyển sang đã sửa). Hộp quà trong onboarding (C1) đã đóng.
- Onboarding và các trạng thái chỉ vào bằng Go hoặc nhóm "PM draft P2/P3" ở cột trái, không tự chạy khi mở trang. Chữ, số, ngày là bản mẫu.

## 2026-12-10 · PM: đã deploy commit 5062e70
- Bản live gồm PRD 2.0: gỡ menu ⋯ Result (DR11 không dùng lại), nhắc thanh toán chỉ khi lỗi, hạ gói không huỷ lịch, Delete account không lý do, Renew plan khi gói hết hạn.

## 2026-12-10 · PM draft: màn P1 còn thiếu cho designer
- Nhóm Draft trong PM checklist (tag xanh "PM draft · REQ-xx", mở bằng Go): mua đang chờ duyệt, mua lỗi, thiết bị bị chặn mua; Restore Purchases ba kết quả; Manage plan (đổi Weekly và Monthly có hộp xác nhận, huỷ mở store) và khối nhắc thanh toán ở Profile; Delete account; sheet Birthday chặn dưới 18 tuổi; AI photo sharing (trạng thái, Withdraw consent, Agree again); form Contact us; dòng Spark ID hoặc User ID; menu ⋯ ở màn Result (Remake, Delete, Report). Mã mới: app/src/draft.js. Kết quả của store chọn bằng S.nextBuy (ok, pending, failed), S.purchaseBlocked, S.restoreResult. Chữ và số là bản mẫu. D8 gắn ghi chú "Không thuộc bản đầu (PM chốt 10/12)".
- Sửa kèm: go() luôn lưu args là {} (jump Refill không còn lỗi khi bấm mua); toast có kiểu hai dòng (tall).

## 2026-12-01 (chiều) · PM: PM marks mặc định tắt
- Anh Thiện 01/12/2026: mỗi lần mở trang, "Show PM marks" luôn tắt (không nhớ lần trước); bật bằng công tắc hoặc ?pm=on. Bấm Go trong panel thì tự bật marks cho lần xem đó để thấy chỗ khoanh. Panel checklist vẫn đóng khi mở trang.

## 2026-12-01 (chiều) · PM: trả lại ảnh coin cũ
- Anh Thiện 01/12/2026, sau họp với design: đổi kiểu coin ảnh hưởng nhiều màn và trạng thái, nên trả lại ảnh coin cũ của Long (img/coin.png, img/bigcoin.png, img/credit_star.webp, icon trang). Mọi vị trí bố trí giữ nguyên (dòng giá dưới nút, số coin trên header…). File coin_s*.png vẫn trong img/ nhưng không dùng. So với trước khi đổi coin (712b5ad): profile.js, profile.css, shell.html trùng; core.js chỉ khác chú thích và joinNow. 0 ảnh hỏng, 0 lỗi console.

## 2026-12-01 (chiều) · PM: Gallery: Add Photo đầu tiên, header hiện coin, bỏ nút Select
- Anh Thiện 01/12/2026: Uploads: ô Add Photo luôn là ô đầu tiên (nhóm ngày đầu: Add Photo + 2 ảnh).
- Trạng thái đã dùng (có dữ liệu): header mọi màn hiện số coin (bấm mở Refill) thay JOIN NOW; JOIN NOW chỉ còn ở lần đầu dùng (core.js joinNow).
- Bỏ nút Select (đặt trên header không ổn); vào Select mode bằng nhấn giữ lên ảnh như cũ. Đã kiểm bằng nhấn giữ chuột thật: 1 selected, chạm ảnh khác 2 selected; 0 lỗi console.

## 2026-12-01 (chiều) · PM: Image, Uploads nhóm theo ngày như Video
- Anh Thiện 01/12/2026: đồng bộ cơ chế nhóm theo ngày. Gallery › Image và Uploads có tiêu đề ngày (cùng kiểu "Today ›", "Nov 16, 2026 ›" của Video), lưới 3 cột trong từng nhóm; ô Add Photo ở cuối nhóm cuối của Uploads. Chỉ số mục giữ theo danh sách phẳng: Select, Select All (8), mở viewer, xoá vẫn đúng. Ngày là dữ liệu mẫu. Figma (48:1388, 66:1229) vẽ lưới không nhóm: lệch Figma theo quyết định PM.

## 2026-12-01 (chiều) · PM: nút Select ở Gallery
- Anh Thiện 01/12/2026: Gallery thiếu nút Select. Thêm nút "Select" trên header (cạnh JOIN NOW, avatar) ở tab Video, Image, Uploads khi có mục; bấm vào Select mode với 0 mục ("Select items", Save to Photos và Delete mờ đến khi chọn). Nhấn giữ vẫn dùng được. Bỏ chọn hết vẫn ở Select mode, thoát bằng ✕. Queue và Bookmarks không có nút. Đã bấm thật ở Image và Video, 0 lỗi console.

## 2026-12-01 (chiều) · PM: bỏ nút hạ ở Create, hiện lại ✕
- Anh Thiện 01/12/2026: bỏ nút hạ (chevron) và vuốt xuống ở màn Create; hiện lại nút ✕ góc trên (closeCreate). Giữ dòng giá dưới nút Create. Đã bấm thật ✕ → về feed, 0 lỗi console.

## 2026-12-01 (chiều) · PM: đồng bộ coin S ở mọi chỗ
- Anh Thiện 01/12/2026 "đồng bộ hết". Coin lớn 600×600 img/coin_s_big.png (cùng mẫu A): BIGCOIN (Refill quay 3D, Top-up Spotlight, Receipt), mask glare (profile.css), hình trang trí trên thẻ Credits (thay img/credit_star.webp, cả Guest và Pro). Icon trang và apple-touch-icon (shell.html) dùng img/coin_s.png. Ảnh cũ của Long giữ nguyên trong img/. Đã chụp Guest, Pro, Refill, Top-up, Receipt, Coin history: 0 lỗi console.

## 2026-12-01 (chiều) · PM: icon coin mới có chữ S (mẫu A)
- Anh Thiện chọn mẫu A · lime nổi khối (codex-imagegen, pm-docs/figma-sync-20261201-flow-copy/coin-icon). Cắt nền thành tròn trong suốt 180×180: img/coin_s.png. Thay img/coin.png ở mọi chỗ hiện coin trong app (core.js COIN, flow.js, profile.js: 12 chỗ). Giữ img/coin.png cho icon trang và apple-touch-icon (shell.html). Ngôi sao lớn trên thẻ Credits và Refill (credit_star) chưa đổi.

## 2026-12-01 (chiều) · PM: Create bỏ nút ✕; giá luôn ở dòng dưới nút
- Anh Thiện 01/12/2026: màn Create bỏ nút ✕ góc trên (thoát bằng nút hạ / vuốt xuống).
- Giá coin luôn ở một chỗ: dòng ngay dưới nút chính, cùng một mẫu (priceLine: "🪙 120 · Price changes with the length only." / "Same price for every setting."). Nút Create chỉ ghi "Create" (bỏ "Create · 120", "Create with 120"). Sheet cài đặt dùng cùng dòng, nay hiện cả ở Tools (trước bị ẩn). "Checking your photo..." nằm dưới dòng giá.

## 2026-12-01 (chiều) · PM: nút hạ bảng chỉnh sửa ở Create
- Anh Thiện 01/12/2026: vào Create từ Use This Style không có cách hạ về trạng thái không chỉnh sửa. Thêm nút tròn mũi tên xuống ngay trên bảng chỉnh sửa (Add your photo, thanh cài đặt, nút Create); bấm, hoặc vuốt xuống trên bảng hơn 60 px, thì bảng hạ xuống rồi về màn trước (feed tại đúng mẫu; vào từ hero thì về home), không trượt ngang. Nút ✕ giữ nguyên. Đã kiểm: bấm thật, kéo chuột thật, chạm Add your photo vẫn mở sheet, 0 lỗi console.

## 2026-12-01 (chiều) · PM: viền chạy nút Use chậm lại
- Anh Thiện 01/12/2026: một vòng viền chạy từ 1,5 s lên 2,2 s (flow.css .pmglow::after).

## 2026-12-01 (chiều) · PM: icon Save / More ở feed bỏ chữ
- Anh Thiện 01/12/2026: icon bên phải feed chi tiết chỉ còn nút tròn, bỏ nhãn "Save", "More" (giữ aria-label). Cột icon dời xuống để nút More ngang hàng nút Use This Style.

## 2026-12-01 (chiều) · PM: vòng sáng nút Use giảm còn 1,5 px
- Anh Thiện 01/12/2026: vòng sáng của hào quang thở quanh Use This Style / Use this từ 3 px xuống 1,5 px (flow.css pmbreath).

## 2026-12-01 (chiều) · PM: nút Use This Style / Use this nhỏ lại, glow mạnh hơn
- Anh Thiện 01/12/2026: hai nút cỡ bằng badge JOIN NOW (cao 28, padding 12, chữ 15/600, icon 16). Viền chạy sáng mạnh hơn: 2 vệt sáng trắng + lime quay 1,5 s, viền 2,5 px, drop-shadow; hào quang lime thở 1,8 s. Áp cho cả nút đủ UI và nút compact khi lướt. Tắt chuyển động khi máy bật giảm chuyển động. A29 thành (a) PM đã sửa. Ảnh: pm-docs/figma-sync-20261201-flow-copy/pm-v3-shots/cta-glow*.png.

## 2026-12-01 (chiều) · PM: tab Photo thêm dữ liệu; lướt feed bỏ tiêu đề category
- Anh Thiện 01/12/2026: tab Photo ít dữ liệu. Thêm 5 mẫu ảnh từ prototype cũ (legacy PT: Santa Hat Portrait, Snow Angel, Retro Gain, 2000s Flashback, Film Dream; ảnh có sẵn trong img/). Tab Photo có thêm hàng Trending AI Photo, Holiday Glow, 2000s Vibe, Portrait (từ 2 lên 6 hàng). Feed ảnh 12 mẫu (trước 5). Lưới ảnh lọc theo category của tiêu đề (đủ 2 mẫu), không thì hiện mọi mẫu ảnh. Dữ liệu là mẫu.
- Anh Thiện 01/12/2026: lúc lướt feed (gập) bỏ tiêu đề category và nút lọc trên header, chỉ còn Back + JOIN NOW. Tag A28 chuyển sang thanh gập.
- Đã bấm lại 102 nút Go, 0 lỗi console; ảnh tab Photo không ảnh nào hỏng.

## 2026-12-01 (chiều) · PM: chạm video để ẩn / hiện chi tiết
- Anh Thiện yêu cầu 01/12/2026. Feed: chạm vào video khi đang hiện chi tiết thì ẩn đi như lúc lướt; chạm lần nữa hiện lại. Ẩn bằng chạm thì không tự hiện lại sau 1,5 s; lướt thì vẫn tự hiện. Chạm nút (Use This Style, Save, More) không đổi trạng thái. Đã bấm thật, 0 lỗi console.

## 2026-12-01 (chiều) · PM: jump xem nhanh hiệu ứng feed
- Menu jump thêm nhóm "Feed · hiệu ứng (PM 01/12)": "Nhún gợi ý vuốt (ngay)" chạy hiệu ứng nhún không chờ 2,5 s; "Lướt → tự hiện chi tiết (1,5 s)" tự lướt sang mẫu kế, giao diện gập rồi tự mở. Đã bấm thật cả hai, 0 lỗi console.

## 2026-12-01 (chiều) · PM: feed tự hiện chi tiết khi dừng, nhún gợi ý vuốt
- Anh Thiện yêu cầu 01/12/2026. Feed (`flow.js` SCREENS.feed mount): lướt xong, thả tay, đứng yên 1,5 s (FEED_DETAIL_MS) thì tự hiện lại đủ thông tin (details state); còn giữ tay thì không.
- Mới vào feed, đứng yên 2,5 s (FEED_NUDGE_MS) chưa lướt thì nhún một lần (trang hiện tại và trang kế dịch lên 72 px rồi về) để gợi ý vuốt được; đã lướt thì không nhún; tôn trọng prefers-reduced-motion.
- Thời gian là mẫu, chưa có REQ. A28 ghi thêm ý này. Đã kiểm: cuộn → gập, 1,5 s sau tự mở; giữ tay 2,5 s vẫn gập, thả ra 1,5 s mở; nhún chạy một lần; 0 lỗi console.

## 2026-12-01 (chiều) · PM: card home mở feed, bỏ coach mark
- Anh Thiện chốt 01/12/2026. Card ở hàng home và Top 10 mở feed chi tiết tại đúng mẫu (REQ-74, `tabs.js` openTpl); hero Try now vẫn mở Create (REQ-71).
- Bỏ coach mark / tour guide: `core.js` PM_NO_TOUR, `flow.js` bỏ tour bước 3 ở feed, `main.js` bỏ nhóm jump "Tour guide".
- Lớp PM: N12, N18 thành (a) "PM đã sửa"; L2 đi card → feed. Đã bấm cả 102 nút Go (84 mục + 18 luồng), 0 lỗi console.

## 2026-12-01 — PM pm/v2: đối chiếu Figma "Flow (Copy)" (trang Main flow), thêm nhóm Go "Luồng Figma" (PM agent theo uỷ quyền của Thiện)

- **Nguồn:** file Figma Flow (Copy), trang Main flow `20:356`; không có commit mới của Long (origin/main = 0238216). Bảng luồng và bằng chứng: `pm-docs/figma-sync-20261201-flow-copy/checklist-v3.md` (repo cha).
- **Đi từng cạnh luồng bằng cú bấm thật** (elementFromPoint ở tâm + click) trên https://spark-prototype-pm.localhost: 31 nhóm cạnh, khớp đích Figma trừ 2 lệch đích luồng: Gallery › Image tap ảnh (Figma mở Photo result, prototype mở viewer, F4) và mua Pro (Claim offer xong Profile vẫn hiện Free, F5, `profile.js:253`), cộng 1 lệch nhãn (B8: Figma "Keep editing" 48:1381 vs code "Keep it", không lệch PRD).
- **Lớp PM (`pm.js`, `pm.css`):** mục mới F3 (cạnh khớp), F4, F5, F6 (pill và banner mở lưới, PRD mở feed); N12 và A7 chuyển sang "cần chốt" (Figma cố ý mở thẳng Create / Hairstyle detail, PRD REQ-74, REQ-71/73 nói khác); bằng chứng Figma thêm vào N15 (frame Figma 66:1229 không có ô Add Photo), A2, B10, N5 (Profile gom Settings), B8 (nhãn "Keep editing" ở Figma, code là "Keep it"), A5, A18, A20, A21, B20, N1, N7, N10, F1. Panel thêm bộ lọc "Cần chốt (8)" và "Luồng Figma (18)": 18 nút Go chạy luồng chính bằng cú chạm có hẹn giờ (Video hero, card, grid → feed → Create, Save → Collections, Photo, Tools → Hairstyle → Create, Gallery Queue / Video / Image / Uploads, Profile guest → sign in → Pro → Refill → Top-up). Số mục: 84 (a 21, b 61, c 1, chưa kiểm 1).
- **Không sửa hành vi của Long.** Việc cho Long: F5; F4 (chờ PM chốt); `main.js:10` jump "Refill credits" gọi `go('refill')` không có args nên bấm pack hoặc Continue ném TypeError (đi bằng Get more coins thì đúng).
- **Kiểm:** bấm thật cả 84 nút Go + 18 nút Go luồng: 102/102 tới đúng màn, 46/46 tag hiện đúng chỗ, 0 lỗi console. Ảnh: `pm-docs/figma-sync-20261201-flow-copy/pm-v3-shots/`.

## 2026-11-30 (chiều) — PM pm/v2: gộp origin/main và rà theo Figma mới (PM agent theo uỷ quyền của Thiện)

- **Gộp origin/main** (14 commit của Long: Gallery làm lại, tab Tools mới, tour guide và trạng thái lần đầu, feed chạm để hiện lại UI, nút ✕ ở Result, điện thoại full screen): conflict ở CHANGELOG (giữ cả hai), flow.js, gallery.js (lấy phía Long rồi áp lại 2 sửa PM: bỏ giá ở gridCard và colCard, bỏ badge giây và nhãn 0:03/0:08), index.html (build lại bằng `python3 app/build.py`).
- **Rà lại lớp PM theo code mới:** 64 jump của Long (kể cả jump mới: Tour guide, Select mode, Uploads, Queue photo result) đều đúng màn, 0 lỗi console; `base()` của nút Go đưa app về "Đã dùng · có dữ liệu" (`setFirstUse(false)`) để tour không che màn. Bấm thật 80 nút Go (64 jump của Long).
- **Sau review vòng 2:** A22 (a) về luồng (lệch nhãn "Try now" / "Try it!" so với "Try Now"); A23 (a), sửa bằng chứng (banner Tools mở thẳng Create). A28 (b) một phần: chạm video hiện lại đủ UI nhưng chạm tên category khi gập chỉ mở sheet, feed vẫn gập. A7 (b): 3 tiêu đề hàng Tools đều mở trang Hairstyle. B7 (b) một phần: nhấn giữ → chọn → xoá hoạt động (8 → 7 ảnh), ⋯ → Delete ở viewer ảnh không xoá. A32 giữ (a). A29 vẫn (b).
- **Mục mới:** N12 card home mở Create thay vì feed (REQ-74), N13 menu ⋯ của viewer thiếu Report và Contact us, N14 Select mode chưa có REQ, N15 Uploads Add Photo, N16 empty states (đúng), N17 Queue photo result (đúng), N18 tour guide chưa có REQ, N19 feature carousel (chỉ có trong Figma), N20 nút ✕ ở Result (đúng). Bằng chứng cập nhật ở A3, A25, A29, B6, B9, N3, N4 (Valid until 2027 trái REQ-58), N6 (Edit username).
- **Layout điện thoại (≤600px) của Long:** cột trái và panel ẩn cùng cột trái, tag vẫn hiện trên màn full screen, 0 lỗi; `?pm=off` vẫn dùng được.
- Bảng: `pm-docs/figma-sync-20261130/checklist-v2.md`; ảnh: `pm-docs/figma-sync-20261130/pm-v2-shots2/`.

## 2026-11-30 — PM pm/v2: lớp PM trên v2 của Long (PM agent theo uỷ quyền của Thiện)

Nhánh `pm/v2` tạo từ origin/main (v2 dựng lại từ Figma ngày 27/11). Lớp PM cũ (pm/gaps, tag `pm-gaps-before-figma-sync-20261130`) không merge được vì cấu trúc khác hẳn, nên dựng lại thành file riêng, không đụng hành vi của Long ngoài 2 sửa nhỏ bên dưới.

- **Lớp PM (mới, tách riêng):** `app/src/pm.js` + `app/src/pm.css`, `app/build.py` ghép pm.js sau main.js. Công tắc "Show PM marks" (cột trái, mặc định BẬT; tắt bằng công tắc hoặc `?pm=off`), tag cam "PM · A# / B# / N# · REQ-xx" nằm trong một lớp phủ `#phone` (pointer-events none, không chèn node vào markup của Long, bố cục 402x874 không đổi: đã so toạ độ mọi `[data-act]` bật và tắt), panel "PM checklist" 71 mục (mỗi mục một tag, lệnh Go có huỷ khi bấm Go khác, `?pm=off` ẩn cả công tắc và nút) có nút Go (dùng JUMPS / go / reset của main.js) và khoanh phần tử sau khi nhảy.
- **Checklist:** 58 mục cũ phân loại theo v2 (sau review opus): 13 đúng (1 PM đã sửa), 43 còn lệch (có tag), 1 không còn áp dụng (A14), 1 chưa kiểm được (A24); thêm 13 mục mới (N1 tới N11, F1, F2). Bảng và bằng chứng ở `pm-docs/figma-sync-20261130/checklist-v2.md`.
- **Sửa hành vi (PM, REQ-73, REQ-74):** bỏ giá coin trên card lưới category và card trong collection (`flow.js` gridCard, `bookmarks.js` colCard). Giá còn ở feed chi tiết và nút Create.
- **Sửa hành vi (PM, REQ-17, REQ-74):** bỏ số giây độ dài video: badge trên card Gallery › Video và nhãn "0:03 / 0:08" ở viewer (`gallery.js`).
- **Không cần sửa:** "AI Editing" (v2 không còn chuỗi này), Short / Long (v2 đã có).
- **Chỉ gắn tag, không dựng lại:** feed liền mạch nhiều category, hàng chip gập, viền sáng chạy trên "Use This Style", Share trong ⋯ ở màn kết quả, "Not charged" thay "refunded", onboarding, Settings, Manage plan, Restore, Rate us, giới hạn chạy song song.
- **Cần chốt (tag vàng):** Save to collection / collection của người dùng (N1), mẫu 2 ảnh đã bỏ khỏi v1 (N2), gift (N3), "100 bonus Credits/month" và bonus khi mua pack (N4; "First Week 80% OFF" xếp ở B12 theo REQ-59), Profile / Sign in / Birthday (N5, N6), Coin history Pro (N7), nhãn Save to Album / Photos (N8), Top 10 photo styles (N10), copy "all your devices" (N11).

## 2026-11-30 — Điện thoại: full screen, không khung

- Mở trên điện thoại (≤600px hoặc màn cảm ứng nhỏ): bỏ khung iPhone, bỏ cột bên trái và status bar giả; màn 402×874 được phóng cho vừa màn hình.
- Màn dài (Add to Home Screen, Chrome full screen): phủ kín chiều ngang, canvas kéo dài xuống dưới. Màn thấp (Safari còn thanh địa chỉ): vừa chiều cao, căn giữa.
- Thêm meta để "Add to Home Screen" mở toàn màn hình như app.
- Sửa lỗi smoothScroll khi màn đã đóng.
- iPhone 16 Pro Max / màn dài: đo chiều cao bằng 100lvh (cả màn hình, kể cả dưới thanh Safari) nên phủ kín, không còn viền đen hai bên và dải đen ở đáy.

## 2026-11-27 — Thêm template video của bản cũ

- Giữ nguyên template và ảnh theo Figma; thêm 14 template video của prototype cũ (Granny Rush, Window Giant, Whale Wake-up, Game Day Glow, Night Pose, Sky Pool Duo, Storm Theater, Space Drop, Moonlit Walk, Glass Nurse, Missing Moss, Melon Panic, Blue Snack, Tiny Chefs) vào sau các card Figma ở tab Video, grid và feed. Sky Pool Duo và Moonlit Walk cần 2 ảnh.
- Video chỉ chạy khi đang hiện trên màn hình. Bỏ video Space Drop đang gắn nhầm vào Cosmic Night.
## 2026-11-30 — Refill credits: coin xoay theo motion Figma 1222:112838 (282px, có độ dày 13 lớp viền, nghiêng 28°), bỏ vòng tròn trắng bị dính style spinner

## 2026-11-30 — Bookmarks: collection trống và ô New collection viền nét đứt như Figma, "Add templates" màu lime, ảnh bìa bo 16

## 2026-11-30 — Các màn Result (video, ảnh, Tools, Failed) dùng nút ✕ thay cho nút quay lại

## 2026-11-30 — Feed: lăn chuột/trackpad cuộn theo tay (thấy template kế tiếp trượt vào như Figma 02b) rồi tự dừng đúng template; vùng cuối hàng chip trước nút lọc đổi từ phủ đen sang làm mờ

## 2026-11-30 — Feed: chạm vào video khi đang thu gọn thì hiện lại đầy đủ (chip, tên, Save/More, Use This Style) như pm-audit; vuốt tiếp thì thu gọn lại

## 2026-11-30 — Hairstyle detail đúng Figma (ảnh before/after và preset cắt theo Figma, khoảng cách preset 8px)

## 2026-11-30 — Bỏ "See all" ở tiêu đề hàng tab Tools

## 2026-11-30 — Thẻ Credits (Pro) theo Figma, motion coin

- Thẻ Credits (Pro) theo Figma 1222:117552: nền #1c1c1f 92% + quầng tím, 2 vệt sáng hồng/mint, ngôi sao xuất từ Figma (img/credit_star.webp), sparkle, coin 40px, thanh tiến độ như Figma.
- Motion lấy từ Figma: Refill credits — coin xoay (rotateY 360°, nghiêng rotateX 28°, 3s lặp) kèm vệt sáng quét; Gift · Claim offer Option 1 — vệt sáng quét qua coin 2.4s lặp.

## 2026-11-30 — Icon Styles/Tools, banner tab Photo

- Icon trong vòng tròn 56px đúng size Figma: Styles (tab Photo) SF 16pt, Tools 19pt.
- Banner tab Photo làm lại như nhánh pm-audit: ảnh trước (selfie) / sau (AI) riêng, kéo ở bất kỳ đâu trên banner, thanh chia tự đung đưa nhẹ cho tới khi chạm; Try it! vào thẳng Create (Candlelight Wish).
- Đổi màn / chuyển nhanh trong panel demo không còn để sót lớp tour guide.

## 2026-11-30 — Tour guide, trạng thái lần đầu, chọn nhiều, motion

- Tour guide (Figma 1672:17680): Tour 1 → 2 ở tab Video, Tour 3 → 4 khi mở feed lần đầu, Tour 5 nếu đã vuốt feed (thanh chip thu gọn). Mỗi bước hiện một lần, chạm bất kỳ đâu để qua bước sau; nền tối 68%, vùng sáng bo 24 viền trắng 70%, bàn tay có animation.
- Trạng thái lần đầu dùng (mặc định khi mở app): Queue / Video / Image / Uploads trống, Bookmarks chỉ có Default collection trống, Choose a photo chưa có ảnh, chưa đồng ý Guidelines, khách 480 coin. Panel demo: "Lần đầu dùng" / "Đã dùng · có dữ liệu" và từng bước Tour.
- Chọn nhiều: viền #30d158 2px, bo 16, dấu check 24px ở góc trên phải (cách 8px) như Figma; chọn/bỏ chọn tại chỗ có animation, Select All lần lượt.
- Motion: lăn chuột mượt cho các trang cuộn dọc; đổi trạng thái (tab Gallery, preset, chọn…) chuyển mờ dần thay vì giật; giữ vị trí cuộn ngang của các hàng; nội dung trượt nhẹ khi mở màn; chuyển tab có hiệu ứng; bấm lại tab đang mở thì cuộn lên đầu; bấm nhanh trong lúc chuyển màn không bị bỏ qua.

## 2026-11-30 — Theo flow FigJam mới + cập nhật Figma

- Điều hướng theo flow FigJam: bấm thẻ ở tab Video / Photo / Top 10 và Try now / Try it! vào thẳng Create; tiêu đề Top 10 và Discover Banner (tab Video) mở Collection grid ảnh; tab Tools: tiêu đề collection / See all → Hairstyle detail, banner Try Now và thẻ → Create.
- Tab Tools theo Figma mới: banner Short Hair → Long Hair, thẻ 160×252, nút See all, ảnh như Figma.
- Collection grid ảnh: Lavender Birthday, Candlelight Wish, Cake Princess, Paper Cut Portrait, Thirty & Thriving, Felt Doll; hàng chip ảnh bắt đầu bằng 📸 Trending AI Photo.
- Tools / Photo result – Failed: Try again · 100 + Use another photo.
- Gallery theo Figma mới: ảnh tab Video như Figma; viewer toàn màn hình (thanh play/tua/âm thanh) + menu ⋯ (Save to Photos, Share, Remake, Delete); chọn nhiều cho Video / Image / Uploads (nhấn giữ, Select All, ✕, Save to Photos, thùng rác) và alert Delete mới; Image – Empty; Uploads – Empty → Photo picker → Uploads grid (ô Add Photo); Queue → View mở Photo result kiểu Tools.

## 2026-11-27 — Vuốt, chuyển cảnh, Try now

- Hero banner, hàng category và các hàng thẻ kéo được bằng chuột (vuốt); hero tự trượt về đúng trang, tạm dừng tự chạy khi người dùng vuốt.
- Try now trên hero mở thẳng flow Generate video (Tiny Chefs, Granny Rush, Sky Pool Duo, Whale Wake-up, Game Day Glow — clip v/03, 12, 06, 14, 08).
- Feed: lăn chuột / kéo / phím ↑↓ chuyển đúng 1 cảnh mỗi lần, chuyển động mượt (ease-out) kèm parallax giữa 2 cảnh.
- Toast "Removed from Saved" nằm dưới cùng vị trí với toast "Saved".
- Mặc định không template nào được bookmark.

## 2026-11-27 — Tools → Hairstyle, Gallery → Queue & Library, quà tặng; dùng ảnh/video có sẵn

- **Ảnh & video**: dùng lại file đã có trong `img/`, `v/`, `p/` (banner_hair, beauty_1–3, selfie1–5, street, blackcat1/4, aivid02/16, cosmic, witchcat, tool_color/length/smooth). Chỉ thêm 12 ảnh Figma chưa có trong repo (hero Hairstyle, kết quả Wolf Cut, preset, Double Eyelids / V-Line / Brighten Skin, 4 ảnh tab Image).
- **Tab Video**: hero thành carousel 5 video (v/03, 12, 06, 14, 08) tự chạy, có chấm trang. Cosmic Night phát v/05.
- **Tab Tools** theo Figma flow Tools: banner Short Hair → Long Hair, các thẻ đúng ảnh; bấm Hairstyle / banner / thẻ Hairstyle mở flow mới.
- **Flow Tools → Hairstyle**: Hairstyle detail (before/after kéo được, preset Pixie Cut…Space Buns), Create (Full body…), Generation settings (Ratio + Quality), Guidelines lần đầu (I understand), Choose a photo (Recent / No recent photos), Crop, Checking, Looks good, Making, Photo result và Failed.
- **Flow Gallery**: Queue (Waiting / Making now / Didn’t work), Queue trống, Cancel creation (alert), Item ready (toast View), Video, Video trống, Video viewer (play, thanh tua, ⋯ Remake/Report/Delete), Image dạng grid 3 cột, chọn nhiều (nhấn giữ), Delete items (alert), Photo result.
- **Quà tặng**: Gift received (trên tab Tools), Top-up success theo Option 1 – Spotlight, thêm Option 2 – Receipt.
- Panel demo: thêm nhóm Tools → Hairstyle và Gallery → Queue & Library.

## 2026-11-27 — Khớp lại với Figma từng màn

- Generate video/image: feed (bỏ dòng category, nút Save/More), trạng thái thu gọn (Use this viền lime + nút lọc cạnh tiêu đề), lần đầu bấm Use This Style mở Guidelines ngay trên feed rồi vào Create; thẻ ảnh 152, nút + lime 48, Checking / Looks good (Change trắng) / No clear face (Change lime, viền đỏ); Making (thẻ 312×554, ngôi sao, toast Notify nằm trong thẻ); Result video/ảnh và Failed đúng kích thước; giá Try again 160 (video) / 100 (ảnh); giá template 100.
- More sheet: icon Messenger và chữ Other như Figma. Categories thêm Y2K Vibes.
- Profile: thẻ Credits Free/Pro đúng bố cục và chữ; Coin history đúng hàng 84, segmented control trắng.
- Bookmarks: ảnh bìa và số lượng như Figma, sheet Save to collection, sheet New collection (ô viền lime, nút xoá, dòng "… will be added"), collection trống, toast "Saved · Collections" ở dưới.
- Tab Video: khoảng cách giữa các hàng 40.

## 2026-11-27 — Icon theo Figma, bỏ Search ở tab bar

- Icon SF Symbols lấy trực tiếp từ Figma (tab bar, toolbar, settings bar, sheet, profile…). Icon nào Figma không có vẫn dùng Font Awesome.
- Tab bar chỉ còn 4 tab (Video · Photo · Tools · Gallery), bỏ nút Search, pill rộng 345 căn giữa như Figma.

## 2026-11-27 — v2: code lại web app từ section Main flow (5 section đã chốt)

- **App · 4 tabs**: Video / Photo (before–after kéo được) / Tools / Gallery (Queue, Video, Image, Uploads, Bookmarks), tab bar Liquid Glass + Search.
- **Flow · Collection grid → Generate video**: grid 2 cột + chip + sheet Categories; feed full màn hình (cuộn dọc, thu gọn thành "Use this" + viền lime chạy); sheet More (mạng xã hội + Copy link / Report / Contact us); Create 1 ảnh và 2 ảnh; Generation settings + dialog Discard changes; Guidelines + Permission (checkbox tròn); Choose a photo (có / chưa có creations); picker; Crop; Checking → Looks good / No clear face; Making (viền phát sáng, toast Notify có chuông rung); Result (share row, Save to Album, Try again · coin) và Result lỗi (chip vàng hoàn coin).
- **Flow Generate image**: dùng chung flow, Ratio 4:5 / 1:1 / 9:16 + Resolution, 100 coin, kết quả 4:5.
- **Flow · Profile → Credits & Account**: Guest (hết / ít / còn coin), sheet Sign in, Signed in Free / Pro (thẻ Credits), Coin history (trống / Pro, lọc All·Spent·Added), Edit profile (đổi tên, username có báo trùng, bio, giới tính, sinh nhật dạng wheel, ảnh đại diện, Switch account, Sign out), Refill credits, Top-up success, Paywall.
- **Flow · Save to collection → Gallery › Bookmarks**: toast "Saved · Collections", sheet Save to collection, tạo collection mới (báo trùng tên), Bookmarks grid, chi tiết collection, menu ··· Rename / Delete (+ Undo), collection trống.
- Bản cũ chuyển vào `legacy/`.

## 2026-11-23 — Prototype theo Figma (3 section: 4 tab · Flow tạo video · Flow tạo ảnh)

### Flow tạo video & tạo ảnh
- **03 · Create**: template tràn màn hình, ✕ + tên template; thẻ "Add your photo" (nút + lime đập kèm 2 vòng toả), thanh cài đặt, nút Create · coin. Trạng thái Checking → Your photo · Looks good + Change, hoặc Rejected (không trừ coin).
- **03a · Generation settings**: đổi ngay tại chỗ (không mở sheet thứ hai), nút Save. Video: Sound / Duration / Resolution. Ảnh: Ratio / Quality (ghi chú thêm coin khi chọn 720p / HD).
- **05 · Choose a photo**: sheet mới (Take a selfie / Photo library / Recent), chạm ảnh Recent là chọn luôn; trạng thái **No recent photos**.
- **05a · Photo library**: dùng picker mặc định của iPhone.
- **05b · Crop photo** (mới): kéo góc để cắt, không chọn tỉ lệ, Save.
- **Create → làm luôn**, bỏ bước preview poster.
- **08 · Making**: viền phát sáng Twin comets (lavender) + card chờ (ảnh mờ "thở", cực quang, vệt sáng quét, hạt lấp lánh, chip đổi chữ), bỏ vòng %.
- **09 · Result**: video 9:16 có nút play / ảnh 4:5; Share / Save.

### Template detail (feed)
- Header: Back + tiêu đề căn giữa, bỏ Join Now; cuối hàng chip là icon filter.
- Khi lướt: ẩn hàng chip, filter nằm cạnh tiêu đề; thanh dưới gọn (giá · Use this · Save).
- Chọn category bằng **sheet iOS** (tiêu đề Categories, ✕, list có ✓ lime) — áp dụng cho feed và Collection grid.

### Thành phần chung
- Coin mới từ Figma (`img/spark-coin.png`, nền trong suốt; đổi tên để thoát cache cũ).
- Nút **Join Now** export từ Figma (`img/join-now.png`).
- Khung tutorial (coach mark) không còn tràn ra ngoài màn hình.

### Panel demo
- Thêm nút **Crop photo** và công tắc **No recent photos**; "Create image" mở template Lavender Birthday.
