# nguyenducdungvn.github.io – bản dự phòng ba nhà

Kho này **không phải trang công khai**: là bản sao dự phòng của ba trang chính, chạy trên GitHub Pages, không phụ thuộc tên miền. Nếu một tên miền hết hạn hoặc gặp sự cố, nội dung vẫn đọc được ở đây.

| Nhà | Bản chính | Bản dự phòng | Kho nguồn |
|---|---|---|---|
| Gieo Mầm Sức Khỏe (Hiểu) | gieomamsuckhoe.com | /gieomam/ | nguyenducdungvn/gieomamsuckhoe-web |
| Bếp Cô Kỹ (Làm) | bepcoky.com | /bepcoky/ | tranthiky/tranthiky.github.io |
| HLV · Hiểu Luật, Vào Sân (Chơi) | hlvsuckhoe.com | /hlv/ | nguyenducdungvn/hlvsuckhoe-web |
| Xem trước HLV 3.0 | – | /xem-truoc/hlv/ | hlvsuckhoe-web, nhánh ban-3 |

- Workflow `.github/workflows/dong-bo.yml` chép 6 tiếng một lần (bỏ CNAME). Chạy ngay: Actions → "Đồng bộ ba nhà" → Run workflow. GitHub tạm dừng lịch nếu kho 60 ngày không hoạt động: vào Actions bật lại.
- Thẻ canonical trong mỗi bài vẫn trỏ về tên miền chính nên Google không tính trùng.
- Ở bản dự phòng, bộ khung chung (`nha-chung`) chỉ **đọc** số đếm, không cộng thêm; liên kết giữa các nhà đi trong bản dự phòng.
- `index.html` (trang mục lục riêng, không cho Google lập chỉ mục) và `404.html` (đưa địa chỉ cũ `/bai-viet/...` tới đúng nhà) là tệp của kho này, workflow không ghi đè.

## Thêm chuyên mục riêng
Mở `index.html` → tìm `CHUYEN_MUC` → chép một dòng, sửa tên, mô tả, địa chỉ → Commit.

## Khi tên miền hết hạn
Báo người đọc địa chỉ bản dự phòng tương ứng ở bảng trên.
