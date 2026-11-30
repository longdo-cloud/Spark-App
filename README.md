# Spark-App

Clickable iOS prototype of **Spark** (Option 2) for presenting: Discover, Video, Photo, Tools, Gallery tabs and the Create video / Create image flows. Content follows the Figma file and the PRD.

## Structure (v2 · từ 27/11/2026)

| Path | What |
|---|---|
| `index.html` | App đã build (HTML/CSS/JS tĩnh, deploy thẳng) |
| `app/src/` | Source v2: `base.css`, `flow.css`, `profile.css`, `core.js` (router, sheet, alert, toast), `tabs.js`, `flow.js` (Generate video/image), `hair.js` (Tools → Hairstyle), `gallery.js` (Gallery → Queue & Library), `profile.js`, `bookmarks.js`, `main.js`, `icons.json` (Font Awesome Free) |
| `app/build.py` | Ghép `app/src/` → `index.html` (`python3 app/build.py`) |
| `app/shot.js`, `app/multi.js` | Chụp màn hình kiểm tra bằng Playwright |
| `img/` | Ảnh xuất từ Figma (tên theo hash ảnh) + ảnh của bản cũ |
| `v/`, `p/` | Video và poster |
| `legacy/` | Prototype cũ (mở tại `/legacy`) |
| `vercel.json` | Cấu hình static hosting |

## PM layer (nhánh pm/v2)

Lớp PM nằm trong `app/src/pm.js` và `app/src/pm.css` (không sửa file của Long, ngoài 2 sửa nhỏ ghi trong CHANGELOG). Cột trái có công tắc **Show PM marks** (mặc định bật) và nút **PM checklist**; tag cam trên màn chỉ chỗ v2 lệch PRD, panel có nút **Go** nhảy tới màn. Tắt nhanh bằng `?pm=off`.

Chạy máy này: `portless run npm run dev` (đọc PORT / HOST do portless cấp) rồi mở https://spark-prototype-pm.localhost; đối chiếu `portless list` với port server in ra. Build: `python3 app/build.py` (ghép `app/src/` thành `index.html`, pm.js chạy sau main.js, pm.css tự được gộp). Checklist và bằng chứng: `pm-docs/figma-sync-20261130/checklist-v2.md` (repo cha).

## Edit and deploy

1. Sửa file trong `app/src/`.
2. `python3 app/build.py` để build lại `index.html`.
3. `git commit` rồi `git push` — Vercel tự deploy lên spark-app-xi.vercel.app.
