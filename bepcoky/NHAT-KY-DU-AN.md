# Nhật ký dự án bepcoky.com

Mỗi phiên làm việc ghi: ngày, đã làm gì, tệp đã sửa, việc còn dở, quyết định mới. Mới nhất ở trên.

## 31/12/2026 – Gắn mã đếm Cloudflare Web Analytics

Gắn mã trước `</body>` ở 72 trang công khai và trong hai công cụ dựng trang (`_cong-cu/dung_kien_thuc.py`, `tools/kiem_chung.py`) để bảng myweb có số lượt xem. Không gắn ở `quan-ly/` (có ô nhập PIN), `soi/` (trang chuyển hướng) và `404.html`. **Trang viết tay mới (vd `lam-dep/`) phải chép đoạn mã này.**

## 27/12/2026 – Mở chuyên mục Thịt đông & dưa hành, sáu bài

**Yêu cầu (anh Dũng):** tìm hiểu và viết loạt bài về thịt đông, dưa hành, dưa kiệu.

**Đã làm (nhánh `bai-thit-dong-dua-hanh`), chuyên mục mới `mam-tet`, hiện cho mọi khách, đọc theo thứ tự:**
1. `thit-dong-mien-bac` 2. `thit-dong-chua-hong` 3. `thit-ga-nau-dong` 4. `dua-hanh-muoi-chua` 5. `dua-kieu-ngam-chua-ngot` 6. `hanh-kieu-lich-lam-tet`
- Sáu hình SVG tự vẽ, hai tin nhật ký bếp. Bs. Phúc số 0063 (muối dưa). `sw.js` 2026-12-27a, `?v=20261227a` cho bai-viet.js, kien-thuc.js.

**Lưu ý khi cập nhật:** bài 6 có lịch riêng cho Tết Đinh Mùi 2027 (tháng Chạp thiếu, giao thừa 5/2/2027), sang năm phải tính lại bảng, hình và tiêu đề. Tỉ lệ là mức gom từ nguồn, chưa phải công thức Cô Kỹ tự nấu; Cô Kỹ có tỉ lệ riêng thì sửa lại. **Gợi ý kế tiếp:** bánh chưng, giò xào, canh măng, hành ngâm giấm nhanh.

## 26/12/2026 – Bài “Bữa cơm và viên kẹo”

Bài `bua-com-khong-dien-thoai` (chuyên mục Nguyên liệu & món), theo buổi 146 của Bs. Trần Văn Phúc: năm kiểu món “khóa tay”, thực đơn bảy tối không màn hình. Hình SVG tự vẽ, một tin nhật ký bếp. `sw.js` 2026-12-26a, `?v=20261226a` cho bai-viet.js, kien-thuc.js.

## 23/12/2026 – Mở chuyên mục Gà & gà tây, sáu bài

**Yêu cầu (anh Dũng):** viết các bài về gà, món gà, gà tây dịp Noel và Tết dương lịch, gà tây khác gà ta; kèm các câu hỏi để đăng trên tomomotti.com.

**Đã làm (nhánh `bai-ga-ga-tay`), chuyên mục mới `ga`, hiện cho mọi khách, đọc theo thứ tự:**
1. `ga-tay-khac-ga-ta` 2. `ga-tay-nuong-noel` 3. `ga-quay-thay-ga-tay` 4. `mon-ga-ta-dip-le` 5. `chon-va-so-che-ga` 6. `ga-tay-an-khong-het`
- Sáu hình SVG tự vẽ, hai tin nhật ký bếp. Bs. Phúc số 0057. `sw.js` 2026-12-23b, `?v=20261223b` cho bai-viet.js, kien-thuc.js.
- Tám câu hỏi về gà đăng ở kho nguyenducdungvn/tomomotti (trang Tò Mò Một Tí), theo mẫu của trang đó.

**Lưu ý khi cập nhật:** bài 2 có lịch theo ngày 24/12 và 31/12, năm sau vẫn dùng được. Giá gà tây trong bài 1 là số 2016–2023, có giá mới thì thay. **Gợi ý kế tiếp:** vịt và ngỗng dịp lễ, gà cúng giao thừa Tết âm.

## 22/12/2026 (đêm) – Gỡ hẳn mục mời trà sữa

Theo lời anh Dũng: thay "Mời Cô Kỹ ly trà sữa" bằng lời mời gửi trang cho một người bạn (`#moi-chia-se`). Ly trà sữa trong căn bếp đổi thành hộp quà "Rủ bạn". Xóa `tra-sua.js`, `img/qr-vib.svg`; đổi nút ở 9 bài kiểm chứng và `tools/kiem_chung.py`; `nha-chung/` lấy bản chung mới (không còn khối mời cà phê). Địa chỉ cũ `#moi-tra-sua` tự dẫn về mục mới.

## 22/12/2026 (tối) – Mở chuyên mục Pha chế & thi rượu, bảy bài

**Yêu cầu (anh Dũng):** viết loạt bài về pha chế, phục vụ rượu, các cuộc thi: thể lệ, cách chấm, thí sinh làm gì, giám khảo làm gì; tách nhiều bài cho dễ đọc.

**Đã làm (nhánh `bai-pha-che-thi-ruou`), chuyên mục mới `pha-che`, hiện cho mọi khách, đọc theo thứ tự:**
1. `pha-che-cocktail-can-ban` 2. `phuc-vu-ruou-tai-ban` 3. `cac-cuoc-thi-pha-che-va-ruou` 4. `the-le-thi-pha-che` 5. `thi-phuc-vu-ruou-vang` 6. `thi-sinh-thi-ruou-can-lam-gi` 7. `giam-khao-thi-ruou`
- Bảy hình SVG tự vẽ, một tin nhật ký bếp dẫn tới cả chuyên mục, link từ bài `cac-loai-ruou-vang-thuong-thuc`.
- `_cong-cu/dung_kien_thuc.py`: thêm trường tùy chọn `thu_tu` để loạt bài xếp theo thứ tự đọc.
- `sw.js` 2026-12-22e, `?v=20261222e` cho bai-viet.js, kien-thuc.js.

**Lưu ý khi cập nhật:** thể lệ IBA đang dẫn là bản 2024 (đối chiếu vòng tuyển Bỉ 2026); quy tắc chấm rượu OIV là bản mới OIV-OENO 671A-2025 (vàng lớn 93, vàng 89, bạc 85, bỏ đồng), nhiều trang còn ghi mức cũ. Có thể lệ mới thì sửa bài 4 và 7.

## 22/12/2026 (tối) – Tự làm vang, bia, whisky; các loại bia; nấu ăn với rượu bia

**Yêu cầu (anh Dũng):** viết tiếp bài về rượu và bia; thêm bài hướng dẫn tự làm rượu vang, bia, whisky cho người đam mê. Đăng luôn, không cần duyệt.

**Đã làm (nhánh `bai-tu-lam-ruou-bia`), chuyên mục Rượu – bia, hiện cho mọi khách:**
- `tu-lam-ruou-vang`: mẻ 10 kg nho, bảng bù đường, lịch từng ngày, kê khai theo Điều 17 Luật 44/2019.
- `tu-lam-bia`: mẻ 10 lít bằng cao mạch nha, giữ mát, nạp ga 6–7 g đường/lít, tránh nổ chai.
- `tu-lam-whisky`: giải thích quy trình; **không hướng dẫn tự chưng cất** (cháy nổ, methanol), chỉ cách ủ gỗ sồi từ rượu có nhãn.
- `cac-loai-bia`, `nau-an-voi-ruou-bia` (bảng cồn còn lại khi nấu; Bs. Phúc 0056, 0044).
- Năm hình SVG tự vẽ cùng tên bài, năm tin nhật ký bếp, link trong `ruou-bia-mo-dau`. `sw.js` 2026-12-22d, `?v=20261222d` cho bai-viet.js, kien-thuc.js.

**Lưu ý:** từ 01/7/2026 Nghị quyết 66.18/2026/NQ-CP bỏ thủ tục giấy phép kinh doanh rượu, áp dụng đến hết 28/02/2027; khi hết hạn thì xem lại câu về giấy phép ở bài whisky. **Gợi ý bài kế tiếp:** sáu vùng whisky Scotland, đọc nhãn rượu vang, rượu ngâm an toàn.

## 22/12/2026 (chiều) – Bài pha nước chấm theo từng món

**Đã làm (nhánh `bai-pha-nuoc-cham`):** `kien-thuc/pha-nuoc-cham-theo-mon` (Nước mắm): bảng tỉ lệ 7 nhóm món kèm lượng muối ước tính, 5 bước pha, mắm tôm, chữa cháy khi lỡ tay, an toàn. Hình `nuoc-cham-ti-le.svg`, tin nhật ký bếp, link qua lại với bài độ đạm. `sw.js` 2026-12-22c, `?v=20261222c`. Bài hiện cho mọi khách.

## 22/12/2026 (chiều) – Mở chuyên mục Nước mắm, Gia vị; bài mỡ lợn hay dầu ăn

**Quyết định mới (anh Dũng):** bài viết xong thì đăng lên trang thật luôn, không cần gửi duyệt trước.

**Đã làm (nhánh `bai-nuoc-mam-gia-vi`):**
- `kien-thuc/nuoc-mam-do-dam` (mở chuyên mục Nước mắm): độ đạm, nguyên chất – pha chế theo TCVN 5107:2018, đọc nhãn, nêm bớt mặn, cất, histamin. Bs. Phúc 0032, 0029.
- `kien-thuc/que-va-hoi` (mở chuyên mục Gia vị): quế cassia – Ceylon, coumarin (BfR), hồi độc, không pha trà hồi cho trẻ nhỏ.
- `kien-thuc/mo-lon-hay-dau-an` (Nguyên liệu & món): Bs. Phúc 0046, 0071, 0032, đặt cạnh sổ đính chính và khuyến nghị AHA (dầu là chính, mỡ vừa phải).
- Ba hình SVG tự vẽ, ba tin nhật ký bếp 22/12. Lời giới thiệu hai chuyên mục bỏ chữ "Sắp có"; trang chủ cũng vậy.
- `_cong-cu/dung_kien_thuc.py` bật bảng Markdown (`tables`, khung `.bang` cuộn ngang trên điện thoại); nhờ đó bảng ở bài `whisky-la-gi` trước đây hiện thành dấu gạch đứng nay đã đúng.
- `sw.js` 2026-12-22b, `?v=20261222b` cho bai-viet.js, kien-thuc.js.

**Nơi hiện:** cả ba bài hiện cho mọi khách (trang không còn chia chế độ).

## 22/12/2026 – Bài các loại rượu vang và bài ăn tiệc chuẩn hoàng gia

**Yêu cầu (anh Dũng):** viết về các loại rượu vang, cách thưởng thức rượu vang và ăn tiệc đúng chuẩn hoàng gia.

**Đã làm (nhánh `bai-ruou-vang-tiec-hoang-gia`):**
- Bài mới `kien-thuc/cac-loai-ruou-vang-thuong-thuc` (Rượu – bia), nối tiếp bài `ruou-vang-nhap-mon` (thêm một câu dẫn ở bài cũ); hình `img/kien-thuc/vang-bay-kieu.svg`. Có cảnh báo WHO, không lái xe, khung Gieo Mầm.
- Bài mới `kien-thuc/an-tiec-chuan-hoang-gia` (tạm xếp ở Nguyên liệu & món vì chưa có chuyên mục bàn tiệc); lấy nghi thức hoàng gia Anh làm chuẩn; hình `img/kien-thuc/ban-tiec-hoang-gia.svg`.
- Hai tin nhật ký bếp 22/12 dẫn sang bài. `sw.js` 2026-12-22, `?v=20261222a` cho bai-viet.js, kien-thuc.js. Dựng lại kien-thuc.

**Đã lên trang thật** (PR #13).

## 07/12/2026 (khuya) – Làm nốt việc nhỏ (PR #7)

- Vẽ lại ảnh chia sẻ `img/og/bepcoky.jpg` từ `_cong-cu/logo/og.html` (bỏ "Chuyện bếp · Hải Phòng", nay "Món nhà làm · Kiến thức bếp"); mọi trang và hai công cụ dựng trỏ `bepcoky.jpg?v=2` để Facebook/Zalo lấy ảnh mới.
- Khung `.gieo-mam` cho 2 bài Làm đẹp (`lam-dep/da-co-may-lop.html`, `vet-nam-va-lot-mat.html`, CSS ở `lam-dep/style.css`), trỏ gieomamsuckhoe.com.
- Kiểm các nhánh cũ: không còn nhánh nào có việc chưa gộp (bai-kiem-chung, tach-noi-dung-ca-nhan đã có trên main). `sw.js` 2026-12-07e.

## ▶ BÀN GIAO – "LÀM TIẾP" (cập nhật 22/12/2026)

Khi anh Dũng chỉ nói "làm tiếp", làm theo thứ tự dưới đây. Mỗi việc: nhánh riêng → PR → bài viết thì gộp luôn (anh Dũng cho phép 22/12/2026) → báo anh link bài.

**Trạng thái trang thật (07/12/2026):** đã gộp PR #4 (gỡ affiliate, tạm bỏ lịch YouTube, bài cơm nguội, bài trứng), PR #5 (👁 lượt xem, ♥ thả tim, chia sẻ cho mọi bài – `bai-dem.js`), PR #6 (bài chọn gạo, khung trỏ sang Gieo Mầm Sức Khỏe). `sw.js` bepcoky-2026-12-07e (PR #7). Kho kiến thức có 55 bài (27/12/2026).

**Việc anh Dũng phải tự làm (nhắc anh đầu buổi sau):**
1. Dán `_dem/worker.js` vào Worker `bep-dem` trên Cloudflare rồi bấm Deploy (các bước ở `_dem/HUONG-DAN.md`, mục "Nâng cấp 07/12/2026"). Chưa làm thì thanh đếm chỉ hiện nút tim, chia sẻ; số lượt xem chưa hiện. Container cloud không gọi được workers.dev: kiểm bằng trình duyệt trên máy anh.
2. Khi có video YouTube: báo để thêm lại lịch/video vào `youtube/index.html` (đang ghi "Video đầu tiên đang được chuẩn bị").

**Việc Claude làm tiếp (theo thứ tự):**
1. (Đã xong 22/12: Nước mắm, Mỡ lợn hay dầu ăn, Quế và hồi, Pha nước chấm.) **Gợi ý bài kế tiếp:** hạt tiêu, thảo quả (Gia vị); bột ngọt, hạt nêm và muối ẩn (Gia vị, Bs. Phúc 0029).
2. Việc nhỏ còn lại: Worker `ngung_don` (Bếp nghỉ thì ngừng nhận đơn hẳn) – chỉ làm nếu anh còn muốn, cần anh deploy lại Worker `bep-trang-thai`. (Khung Gieo Mầm cho 2 bài Làm đẹp và ảnh chia sẻ mới đã xong 07/12, PR #7.)

**Quy tắc viết bài đang áp dụng:** khung tóm tắt 3 dòng – cách làm – lưu ý an toàn – nguồn; giọng `giong-van.md` (chu đáo, độc lập, tự tin, hài hước nhẹ; không chồng con, không "con sen/ông chủ"); không affiliate; bài dựa Bs. Phúc hoặc về sức khỏe có khung `.gieo-mam` (mục 8 `giong-van.md`); tra Bs. Phúc ở `/mnt/project-files/knowledge/` (rg từ khóa, đừng đọc cả tệp) và sổ đính chính; viết bài bằng `kien-thuc/_nguon/<slug>.md` rồi chạy `python3 _cong-cu/dung_kien_thuc.py` (tự gắn thanh 👁 ♥ chia sẻ); tăng `PHIEN_BAN` trong `sw.js` và `?v=` của tệp js đã đổi.

## 07/12/2026 (tối) – Bài chọn gạo, trỏ sang Gieo Mầm Sức Khỏe

**Quyết định mới (anh Dũng):** bài nào dựa trên Bs. Trần Văn Phúc hoặc liên quan chủ đề sức khỏe của Gieo Mầm Sức Khỏe thì trỏ sang trang đó ("muốn xem kỹ hơn / tìm hiểu nhiều hơn"). Ghi ở `giong-van.md` mục 8 và `_QUY-TAC.md`.

**Đã làm (nhánh `bai-gao-gieo-mam`):**
- Bài mới `kien-thuc/chon-gao` (Nguyên liệu & món) + hình `img/kien-thuc/hat-gao-bon-lop.svg`; nguồn Bs. Phúc 0069, 0032, 0098, 0107, 0028, đặt cạnh các điểm sổ đính chính (gạo lứt, vo gạo, giấm – B1, hạt dài/tròn). Bài nhật ký 07/12 dẫn sang.
- Khung `.gieo-mam` (CSS trong `_cong-cu/kien-thuc.css`, `tools/kiem-chung.css`) ở cuối 10 bài: Bs. Phúc → `gieomamsuckhoe.com/mam-hieu/#tra-cuu` (chọn gạo, trứng, vo gạo, máy xay vi nhựa, rượu methanol, kiểm chứng: hướng dẫn mua, Manhaé); sức khỏe chung → `gieomamsuckhoe.com` (cơm nguội, gỏi cá, nha đam). Dựng lại kien-thuc và kiem-chung.
- `sw.js` 2026-12-07d (sau khi gộp PR 5), `?v=` mới cho bai-viet.js, kien-thuc.js. Gộp main (PR 5) vào nhánh rồi dựng lại, nên bài gạo cũng có thanh 👁 ♥ chia sẻ.

**Lưu ý:** PR 5 (bộ đếm, nhánh `dem-xem-tim-chia-se`) cũng sửa các trang dựng sẵn; gộp PR nào sau thì chạy lại `_cong-cu/dung_kien_thuc.py` và `tools/kiem_chung.py` nếu xung đột. Chưa thêm khung cho các bài Làm đẹp (`lam-dep/`).

## 07/12/2026 (tối) – Lượt xem cộng dồn, thả tim, chia sẻ cho mọi bài

**Yêu cầu (anh Dũng):** mọi bài trên trang có con mắt đếm lượt xem cộng dồn, nút thả tim và nút chia sẻ. Phần lịch YouTube vẫn để trống tới khi anh báo.

**Đã làm (nhánh `dem-xem-tim-chia-se`):**
- `bai-dem.js` (mới, dùng chung): thanh 👁 lượt xem · ♥ thả tim · Chia sẻ. Chia sẻ: điện thoại mở bảng chia sẻ của máy (có Zalo, Messenger), máy tính có menu Facebook (sharer.php) và Chép link để dán vào Zalo. Zalo không có link chia sẻ chính thức nếu không có Zalo Official Account (nút Zalo của họ bắt buộc `data-oaid`), nên không gắn nút Zalo riêng. Worker lỗi: tim vẫn bấm, nhớ trong máy, số lượt xem tạm ẩn. Số nhỏ "👁 n ♥ n" trên thẻ danh sách.
- Gắn vào: 20 bài kiến thức + trang danh sách (`_cong-cu/dung_kien_thuc.py`, dựng lại), 9 bài kiểm chứng + thẻ ở trang chủ (`tools/kiem_chung.py`, dựng lại), 2 bài làm đẹp + mục lục `lam-dep/`, hộp đọc nhật ký bếp (`nk-<mã #bai=>`, thay nút "Chép link bài này" cũ), hộp đọc Đồ em dùng, thẻ kiến thức và thẻ nhật ký trên trang chủ.
- `_dem/worker.js`: `/post/view` đếm cộng dồn mỗi máy mỗi bài mỗi ngày; `/post/stats` lấy số nhiều bài một lần (tối đa 100); Worker tự tạo bảng `post_marks`; cron dọn dấu "đã xem" quá 2 ngày. `/hit`, `/ping`, `/stats` giữ nguyên.
- `sw.js` 2026-12-07c, lưu sẵn `bai-dem.js`; không lưu đệm yêu cầu workers.dev (như cũ).
- Thử bằng trình duyệt tự động với Worker giả lập (mã thật + SQLite): xem, tim, bỏ tim, tải lại, Worker lỗi, điện thoại, chế độ tối, link `#bai=`.

**Phát hiện:** Worker `bep-dem` đang chạy trên Cloudflare là bản khác bản trong kho (trang gốc trả "Bep Co Ky counter OK", `/post/stats` trả 404), nên phải dán mã mới.

**Việc anh Dũng làm tay:** dán `_dem/worker.js` vào Worker bep-dem và Deploy, các bước ở `_dem/HUONG-DAN.md` mục "Nâng cấp 07/12/2026". Chưa dán thì trang vẫn chạy, chỉ chưa hiện số.

**Còn dở:** khi có video YouTube, thêm lại lịch/video; ảnh og `img/og/bepcoky.jpg`; Worker `ngung_don` (tùy anh).

## 07/12/2026 – Gỡ affiliate, tạm bỏ lịch YouTube, bài cơm nguội

**Quyết định mới (anh Dũng):** bỏ hẳn tiếp thị liên kết (affiliate) trên bepcoky.com; tạm bỏ lịch đăng kênh YouTube vì chưa có clip, khi có video anh sẽ báo lại.

**Đã làm (nhánh `go-affiliate-lich-youtube`):**
- Affiliate: xóa `lien-ket.js` (7 link s.shopee.vn + 1 link tìm kiếm Shopee) và mọi khung "🛒 tham khảo ở Shopee" trong 5 bài kiến thức (ốc bươu nhồi, phễu chóp nón, miếng rửa chén, chảo lồi giữa, tạp dề); bỏ trường `link:` trong `kien-thuc/_nguon/*.md`; sửa câu dẫn tới nút mua trong 4 bài. `_cong-cu/dung_kien_thuc.py` và `kien-thuc.css` không còn khung mua. Trang chủ: bỏ tab "Em giới thiệu" (lời công bố hoa hồng Shopee, nút "Xem trên Shopee"), bỏ dòng "Liên kết tiếp thị" ở Miễn trừ, CSS `.aff/.reviews/.rv`; tab "Đồ em dùng" giữ, hộp đọc bài không còn nút link. `gioi-thieu.js` bỏ trường link, sửa câu "pizza cho con". `README.md`, `_QUY-TAC.md` ghi quy tắc không làm affiliate.
- YouTube: `youtube/index.html` bỏ "Mỗi tuần lên sóng 4 buổi", "Tuần đầu ra mắt", khung trailer; thay bằng "Video đầu tiên đang được chuẩn bị"; giữ nút Đăng ký, logo, kênh cùng nhà. Ảnh `img/youtube-bang.webp` xóa dòng lịch; `img/youtube-bepcoky-01.webp` đổi "Trailer 01/12" → "Video sắp lên" (nguồn `_cong-cu/logo/the-youtube.html`). Trang chủ: khối YouTube nổi bật và mục hướng dẫn bỏ lịch/ngày trailer; bài nhật ký 28/11 bỏ lịch; bài "rãnh trên lưỡi dao" bỏ hẹn video 02/12.
- Bài mới `kien-thuc/com-nguoi-qua-dem` (An toàn thực phẩm, khung tóm tắt 3 dòng – cách làm – lưu ý an toàn – nguồn: Food Standards Scotland, UF/IFAS EDIS FS269) + hình `img/kien-thuc/com-nguoi-qua-dem.svg`; bài nhật ký 07/12 dẫn sang. Dựng lại kien-thuc, sitemap.
- `sw.js` phiên bản 2026-12-07a; `?v=` mới cho bai-viet.js, gioi-thieu.js, kien-thuc.js.

- Bổ sung (anh Dũng yêu cầu, giữ câu "chảo thép, chảo gang dày"): bài `kien-thuc/chon-va-nau-trung` (Nguyên liệu & món) – chọn trứng, cất trứng, xếp hạng cách nấu, 3 món chín vừa, ăn bao nhiêu, lưu ý an toàn; tham khảo Bs. Trần Văn Phúc số 0039, 0042, 0056 (không có đính chính về trứng), FDA, Evenepoel 1998. Hình `img/kien-thuc/nau-trung-cach-nao-bo.svg`, bài nhật ký 07/12 dẫn sang. `sw.js` 2026-12-07b.

**Còn dở:** khi có video YouTube, thêm lại lịch/video vào `youtube/index.html`; ảnh og `img/og/bepcoky.jpg` có thể còn chữ cũ; Worker `ngung_don` (tùy anh).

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
