# Bật bộ đếm truy cập cho bepcoky.com (bep-dem)

Làm một lần trên Cloudflare (tài khoản đang giữ tên miền bepcoky.com), khoảng 10 phút:

1. **Storage & Databases → D1 → Create** → tên `bep-dem` → mở Console, dán toàn bộ `schema.sql`, bấm Execute.
2. **Workers & Pages → Create → Worker** → tên `bep-dem` → Deploy → **Edit code** → xóa mã mẫu, dán toàn bộ `worker.js` → Deploy.
3. Worker `bep-dem` → **Settings → Bindings → Add → D1 database**: tên biến `DB`, chọn `bep-dem` → Deploy lại.
4. **Settings → Triggers → Cron**: `0 18 * * *` (dọn dữ liệu cũ lúc 1 giờ sáng giờ VN).
5. Thử: mở `https://bep-dem.<tên-tài-khoản>.workers.dev/stats?site=home` → thấy `{"today":0,...}` là được.
6. Mở `cau-hinh.js` trong kho, điền `counterUrl: 'https://bep-dem.<tên-tài-khoản>.workers.dev'`, đẩy lên.
7. Sửa dòng Quyền riêng tư ở chân trang nếu cần (đã ghi sẵn: bộ đếm không lưu IP, tên, email).

Bộ đếm không lưu IP, tên hay email; mỗi máy chỉ có một mã ngẫu nhiên do trình duyệt tự tạo.
Thư mục `_dem/` bắt đầu bằng dấu gạch dưới nên GitHub Pages không đăng ra ngoài.

---

## Nâng cấp 07/12/2026: lượt xem, thả tim cho mọi bài (anh Dũng làm tay, khoảng 5 phút)

Trang đã có sẵn thanh 👁 lượt xem · ♥ thả tim · Chia sẻ ở mọi bài (tệp `bai-dem.js`). Worker `bep-dem` đang chạy trên Cloudflare là **bản cũ, chưa có** các đường `/post/...`, nên phải dán mã mới:

1. Cloudflare → **Workers & Pages → bep-dem → Edit code**.
2. (Phòng xa) chép toàn bộ mã cũ đang có, dán vào Notepad lưu lại.
3. Xóa hết, dán toàn bộ `_dem/worker.js` mới → **Deploy**.
4. Không cần chạy SQL gì thêm: Worker tự tạo bảng `post_marks` ở lần đầu có người xem bài. Biến D1 vẫn là `DB` như cũ.
5. Thử (mở trên trình duyệt):
   - `https://bep-dem.nddzungx.workers.dev/post/stats?slugs=kt-vo-gao` → thấy `{"kt-vo-gao":{"views":0,"likes":0}}` là được.
   - `https://bep-dem.nddzungx.workers.dev/stats?site=home` → vẫn ra số như trước (bộ đếm trang chủ không đổi).
   - Mở một bài trên bepcoky.com → dưới tiêu đề hiện "👁 1 lượt xem".
6. Nếu bộ đếm trang chủ bị lỗi sau khi dán: vào **bep-dem → Deployments**, bấm **Rollback** về bản trước, rồi báo Claude.

Cách đếm: mỗi máy được tính 1 lượt xem cho mỗi bài **mỗi ngày** (tải lại trong ngày không cộng thêm, hôm sau đọc lại thì cộng). Mỗi máy 1 tim cho mỗi bài, bấm lại là bỏ tim. Worker không lưu IP, tên, email.

Xem số liệu trong D1 Console: `SELECT k, n FROM totals WHERE k LIKE 'view:%' OR k LIKE 'like:%' ORDER BY n DESC;`
Mã bài: `kt-` kiến thức, `kc-` kiểm chứng, `ld-` làm đẹp, `nk-` nhật ký bếp (mã sau `#bai=`), `do-` đồ em dùng.
