# Nhật ký dự án bepcoky.com

Mỗi phiên làm việc ghi: ngày, đã làm gì, tệp đã sửa, việc còn dở, quyết định mới. Mới nhất ở trên.

## 03/12/2026 (khuya) – Đưa giọng mới lên trang thật, viết lại nhật ký bếp

**Quyết định (anh Dũng):** đồng ý đưa lên trang thật; nhật ký bếp cũng viết lại theo giọng mới; giữ tên tập YouTube 04/12 "Em là Kỹ – người đứng bếp".

**Đã làm:** gộp PR #2 (giọng văn, dọn ảnh, bài methanol). Nhánh `nhat-ky-giong-moi`: viết lại 71/82 bài trong `bai-viet.js` (11 bài ngắn đã hợp giọng giữ nguyên), đổi 14 tiêu đề; giữ ngày, ảnh, giá, lịch Tết; bỏ chồng con ("Cụ Chí", "con zai", "các đại ca"), em dâu, bố mẹ, nội ngoại, tự giễu (chân ngắn, sở đoản, giảm cân, "10 người chỉ cần 4–5 người tin"), câu thô ("ib vùng kín"). Mẻ kim chi mặn: nói thẳng và nhận xử lý. `giong-van.md` mục 7 cập nhật. `sw.js` phiên bản 2026-12-03b, `index.html` đổi `?v=` của bai-viet.js. Lời Facebook gốc còn trong lịch sử git.

**Còn dở:** ảnh og `img/og/bepcoky.jpg` có thể còn chữ cũ; Worker `ngung_don` (tùy anh).

## 03/12/2026 (tối) – Dọn kho, giọng văn mới, bài methanol

**Quyết định mới (anh Dũng):** giọng bepcoky.com là người phụ nữ chu đáo, độc lập, tự tin, pha chút hài hước; bỏ con sen, bỏ giới thiệu kiểu quê quán Hải Phòng; giữ cách gọi chung (các bác, các mom, quý zị). Giọng đời tư chỉ ở Chuyện của Kỹ. Chi tiết: `giong-van.md`.

**Đã làm (nhánh `giong-van-moi`):**
- Xóa 169 ảnh `img/fb/` chỉ dùng cho bài đã chuyển (đã kiểm: đủ ở kho tranthiky).
- `giong-van.md` mới. Viết lại chữ trang chủ (Về Bếp, gian hàng, Em làm thế nào, Cùng Cô Kỹ, hướng dẫn, chân trang, mô tả), `loi-chao.js`, `youtube/index.html` (tên tập 04/12 đổi thành "Em là Kỹ – người đứng bếp"), `manifest`, `tu-vung.js` (1 câu), `_cong-cu/logo/og.html` (chữ mẫu ảnh chia sẻ, ảnh og cũ chưa vẽ lại).
- Bài kiến thức sửa giọng: whisky-la-gi (tiêu đề), nha-dam, kim-chi, ruou-bia-mo-dau, thuong-thuc-whisky; kiểm chứng: manhae, hướng dẫn mua. Dựng lại kien-thuc và kiem-chung.
- Bài mới `kien-thuc/ruou-methanol` (chuyên mục Rượu – bia) + hình `img/kien-thuc/ruou-methanol.svg`.

**Còn dở:** Nhật ký bếp (`bai-viet.js`) giữ nguyên lời Facebook gốc, chưa viết lại; ảnh og `img/og/bepcoky.jpg` có thể còn chữ cũ.

## 03/12/2026 – Tách nội dung cá nhân sang trang riêng

**Quyết định mới (anh Dũng):** bepcoky.com chỉ còn bán hàng và kiến thức chia sẻ. Toàn bộ bài cá nhân (chồng con, nội ngoại, nhà & vườn, sống khỏe, đi đây đó, bài hát về em, những điều em tin) chuyển sang trang riêng của Cô Kỹ, dự kiến tranthiky.github.io. Kế hoạch "3 chế độ giao diện" trong hướng dẫn dự án cũ không làm nữa.

**Phát hiện:** kho `tranthiky/tranthiky.github.io` không phải bản copy riêng – GitHub tự chuyển sang `bepcoky/bepcoky.github.io` (tài khoản tranthiky đã đổi tên thành bepcoky). Muốn có tranthiky.github.io thật thì phải tạo tài khoản GitHub `tranthiky` mới và kho `tranthiky.github.io`. DNS bepcoky.com hiện có CNAME `www` → `tranthiky.github.io`: khi tạo tài khoản mới nên đổi thành `bepcoky.github.io`.

**Đã làm (nhánh `tach-noi-dung-ca-nhan`):**
- `bai-viet.js`: còn 82 bài (`muc` bep, ban); chuyển 89 bài (nha, noingoai, vuon, khoe, di và 5 bài bếp/bán có chồng con là nhân vật chính). Trang cũng tự lọc chỉ hiện bep/ban.
- `index.html`: Về em → Về Bếp Cô Kỹ (không chồng con, Bố Mẹ); bỏ mục Nội ngoại, Nhà & vườn, Sống khỏe, Đi đây đó, Bài hát, Những điều em tin (giữ đếm ngược Tết); đổi đích 5 đồ vật trong căn bếp; sửa menu, chip, dải ảnh, câu chữ nhắc chồng con, chân trang bỏ link "trang của ông chủ".
- `menu-do-vat.js` (nhánh mới), `loi-chao.js` (3 câu), `youtube/index.html`, `kien-thuc/ruou-bia-mo-dau.*` (bỏ "ông chủ"), `manifest.webmanifest`, `sw.js` (phiên bản mới), `giao-dien.js` (chú thích), README, `_QUY-TAC.md`. Xóa `bai-hat.js` (chuyển sang trang riêng).
- Dựng sẵn trang "Chuyện của Kỹ" (nhánh `trang-ca-nhan-tranthiky`, thư mục gốc là trang): đủ 171 bài, các mục cá nhân, bài hát, khối dẫn sang bepcoky.com.
- Danh sách chuyển/giữ: `tach-trang/danh-sach-chuyen-giu.md` trong thư mục dự án.

**Cập nhật cuối phiên 03/12/2026:**
- Anh Dũng tạo kho `tranthiky/tranthiky.github.io` (tài khoản tranthiky vẫn còn, chỉ kho cũ đã chuyển sang bepcoky), mời `nguyenducdungvn` cộng tác. Claude đẩy trang Chuyện của Kỹ lên nhánh `main`; anh bật Pages → https://tranthiky.github.io/
- DNS Cloudflare: CNAME `www` của bepcoky.com đổi sang `bepcoky.github.io`.
- Anh duyệt, gộp PR #1 lên trang thật.

**Việc còn dở (cũ):**
- Anh Dũng duyệt danh sách và PR rồi mới gộp vào `main`. Chỉ gộp khi trang Chuyện của Kỹ đã chạy, để bài cá nhân không "mất chỗ".
- Chọn nơi đặt trang cá nhân (tạo tài khoản `tranthiky` hay kho mới dưới `bepcoky`), rồi đẩy nhánh `trang-ca-nhan-tranthiky` vào đó và bật GitHub Pages.
- Sau khi trang riêng chạy ổn: dọn ảnh trong `img/` chỉ còn bài cá nhân dùng.
- Giai đoạn 1 cũ (Worker `che_do`, `ngung_don`) chưa làm; `che_do` không cần nữa, `ngung_don` vẫn có ích nếu anh muốn.
