/* =========================================================
   KHO BÀI VIẾT CỦA BẾP CÔ KỸ (chỉ bài bếp & bán hàng)
   Từ 03/12/2026: bài chuyện nhà, nội ngoại, vườn, sống khỏe, đi đây đó, chồng con
   chuyển sang trang cá nhân của Cô Kỹ (kho riêng). Ở đây chỉ để muc "bep" hoặc "ban".
   Mỗi bài là một khối { ... }. Thêm bài mới: chép một khối, sửa nội dung.
   - ngay   : ngày chị đăng gốc trên Facebook, dạng "2024-11-24" (để "" nếu chưa rõ)
   - muc    : "bep" (chuyện bếp) · "nha" (chuyện nhà) · "ban" (bếp bán)
              · "noingoai" · "vuon" · "khoe" · "di" (đi đây đó)
   - tieuDe : tiêu đề ngắn
   - anh    : tên ảnh trong thư mục img/, ảnh đầu là ảnh bìa
   - noiDung: nội dung bài, viết theo giọng bepcoky (giong-van.md), xuống dòng bình thường.
              Bài Facebook gốc (lời nguyên văn) xem lịch sử git trước 03/12/2026.
   - nguon  : "Facebook" nếu bài đăng lần đầu trên Facebook
   - loa    : (tùy chọn) bài Cô Kỹ KÊU GỌI ĐẶT HÀNG thì ghi một câu ngắn, vd  loa:"Mẻ kim chi mới, nhận đơn đến hết thứ Bảy ạ!"
              → trang chủ hiện cái loa rung + nút "📣 Đang nhận đơn" (tin-moi.js). Bếp đang nghỉ thì loa tự ẩn.
   - link   : (tùy chọn) {href:"youtube/", chu:"chữ trên nút"} – nút dẫn sang trang/khối khác trong khung đọc bài
   - loaDen : (tùy chọn) loa hiện đến hết ngày này, dạng "2026-11-30"; bỏ trống = 3 ngày sau ngày đăng
   Bài mới nhất tự lên bảng TIN MỚI trên căn bếp. Link mở thẳng bài: bepcoky.com/#bai=<tên ảnh bìa bỏ -01.jpg>, vd #bai=261126
   LƯU Ý: kho GitHub công khai – không đưa ảnh các con, ảnh chụp tin nhắn,
   số điện thoại hay thông tin của khách vào đây.
   ========================================================= */
window.BAI_VIET = [
{ngay:"2026-12-31", muc:"bep", tieuDe:"Ấm nước nhà mình: đun mấy phút, để được bao lâu, đun lại có sao không?", anh:["kien-thuc/am-nuoc-nha-minh.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/am-nuoc-nha-minh.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Sôi già thêm 3 phút, bình sạch đậy nắp, dùng trong 24 đến 48 giờ. Đun lại vài lần không thành thuốc độc đâu các bác ạ, cái đáng lo là để lâu nhiễm khuẩn.

Bài có thêm chuyện cặn trắng đáy ấm, nước ép thay nước lọc, và ba câu hỏi lại khi có người mời mua nước “thần kỳ”.`},
{ngay:"2026-12-30", muc:"bep", tieuDe:"Mâm cơm giàu canxi, magie, vitamin D: nấu gì để bớt phải uống viên", anh:["kien-thuc/mam-com-giau-canxi-magie-vitamin-d.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/mam-com-giau-canxi-magie-vitamin-d.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Bs. Phúc gọi canxi, magie, vitamin D là “tam giác vàng”. Lên mâm thì dễ nhớ lắm: cá nhỏ kho nhừ ăn cả xương, đậu phụ, sữa chua lo canxi; hạt bí, vừng, đậu, rau lá lo magie; cá béo, trứng và chút nắng lo vitamin D.

Nồi nước hầm xương thì ngon thật mà canxi chẳng có bao nhiêu, các bác đừng trông vào nước nhé. Bài có bảng số liệu và ba mâm mẫu nấu được ngay.`},
{ngay:"2026-12-27", muc:"bep", tieuDe:"Tết này không có 30: lịch làm dưa hành, dưa kiệu, thịt đông", anh:["kien-thuc/lich-dua-thit-dong-tet.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/#mam-tet", chu:"📖 Xem cả sáu bài"},
noiDung:`Giao thừa năm nay rơi vào 29 tháng Chạp, tức 5/2/2027. Ai hẹn “30 Tết em làm” là hụt đấy ạ 😂

Dưa hành muối quãng 18–20/1, dưa kiệu ngâm 22–23/1, thịt đông để tới 4/2 hẵng nấu cho tươi.

Em viết liền sáu bài: nấu thịt đông, chữa nồi thịt không đông, gà nấu đông, dưa hành, dưa kiệu, và lịch từng ngày. Các bác lưu lại, tới ngày mở ra làm theo là thong thả.`},
{ngay:"2026-12-27", muc:"bep", tieuDe:"Thịt đông: bao nhiêu bì cho một cân thịt?", anh:["kien-thuc/thit-dong-ti-le.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/thit-dong-mien-bac.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Một cân chân giò, hai lạng bì. Ít bì thì thành canh, nhiều bì thì thành cục tẩy 😜

Muốn nước trong thì lửa nhỏ, hé vung, chịu khó hớt bọt. Trước khi múc ra bát, để một thìa nước vào ngăn mát 10 phút, đông là yên tâm.

Còn lỡ sáng ra nó vẫn lỏng, em có hẳn một bài chữa nồi thịt đông có chuyện.`},
{ngay:"2026-12-26", muc:"bep", tieuDe:"Bữa cơm và viên kẹo: nấu gì để cả nhà quên cái điện thoại?", anh:["kien-thuc/bua-com-vien-keo.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/bua-com-khong-dien-thoai.html", chu:"📖 Đọc cả bài"},
noiDung:`Bs. Phúc bảo phim AI như viên kẹo, phim xưa như bữa cơm. Em nghe trúng nghề quá 😂

Vậy là em gom năm kiểu món “khóa tay”: cuốn, nhúng, gỡ, nướng, tự ghép. Tay dính nước chấm thì ai còn vuốt điện thoại được nữa.

Các bác thử ba tối một tuần thôi. Nhớ để cái rổ đựng máy ở góc bàn, máy của người nấu bỏ vào trước nhé.`},
{ngay:"2026-12-23", muc:"bep", tieuDe:"Gà ta hay gà tây cho bữa Noel, đêm giao thừa dương lịch?", anh:["kien-thuc/ga-tay-ga-ta.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/#ga", chu:"📖 Xem cả sáu bài về gà"},
noiDung:`Cuối năm, con gà nào cũng bận 😂 Con thì lên đĩa luộc, con thì vào lò, con thì còn nằm trong tủ đá chờ người nhớ ra mà rã đông.

Em viết liền sáu bài: gà tây khác gà ta thế nào, nướng gà tây từng bước, gà quay cho nhà ít người, món gà ta cho mâm lễ, cách chọn và sơ chế gà, và ăn không hết thì cất ra sao.

Nhà bốn người thì một con gà ta là đẹp mâm. Nhà mười người hẵng tính tới gà tây các bác nhé.`},
{ngay:"2026-12-23", muc:"bep", tieuDe:"Gà tây đông lạnh: nhớ rã đông trước mấy ngày", anh:["kien-thuc/ga-tay-lich-ra-dong.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/ga-tay-nuong-noel.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Con gà tây 5 kg cần 2–3 ngày trong ngăn mát mới tan hết đá. Ăn tối 31/12 thì sáng 27 đã phải chuyển nó xuống rồi ạ.

Lỡ quên thì ngâm nước lạnh, gà để nguyên bao, 30 phút thay nước một lần. Đừng để trên bàn bếp cho nhanh, nhanh kiểu ấy là vi khuẩn mừng trước nhà mình.

Muối bao nhiêu, nướng mấy tiếng, đo nhiệt chỗ nào, em viết đủ trong bài.`},
{ngay:"2026-12-22", muc:"bep", tieuDe:"Pha chế và thi rượu: bảy bài, đọc xong xem thi như giám khảo", anh:["kien-thuc/ba-loai-cuoc-thi.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/#pha-che", chu:"📖 Xem cả chuyên mục"},
noiDung:`Nghe "thi rượu" cứ tưởng thi xem ai uống khỏe. Không phải đâu ạ, thi nghề thì càng tỉnh càng dễ thắng 😂

Em mở chuyên mục mới, chia bảy bài ngắn cho dễ đọc: pha chế căn bản, phục vụ rượu tại bàn, các cuộc thi, thể lệ thi pha chế, thi phục vụ rượu vang, việc của thí sinh và việc của giám khảo.

Đọc để hiểu nghề, để xem thi cho hay. Còn đã uống thì không lái xe, câu này em nhắc hoài không chán.`},
{ngay:"2026-12-22", muc:"bep", tieuDe:"Tự làm rượu vang: 10 kg nho, 6 chai và rất nhiều kiên nhẫn", anh:["kien-thuc/tu-lam-ruou-vang.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/tu-lam-ruou-vang.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Hũ nho xếp đường thì nhiều nhà làm rồi. Còn vang đúng nghĩa thì phải đo đường, giữ men, gạn cặn, rồi… ngồi chờ 😂

Em viết từng bước cho mẻ 10 kg nho đỏ, có bảng bù đường và lịch từng ngày. Nhớ một câu: đang lên men thì đừng bao giờ đậy kín.`},
{ngay:"2026-12-22", muc:"bep", tieuDe:"Tự nấu bia tại nhà: mẻ 10 lít đầu tiên", anh:["kien-thuc/tu-lam-bia.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/tu-lam-bia.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Bia có bốn thứ: nước, mạch nha, hoa bia, men. Mình chỉ là người dọn chỗ, men mới là thợ chính 😜

Bài có công thức 10 lít cho người mới, cách giữ mát khi trời nóng và cách cân đường để chai khỏi thành pháo.`},
{ngay:"2026-12-22", muc:"bep", tieuDe:"Tự làm whisky: khâu nào làm được, khâu nào đừng", anh:["kien-thuc/tu-lam-whisky.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/tu-lam-whisky.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Ai mê whisky đọc bài này trước khi mua nồi nhé. Em nói thẳng vì sao không nên tự chưng cất ở nhà, và mẹo "bỏ chén rượu đầu là hết methanol" sai ở đâu.

Phần vui nhất thì vẫn làm được: một hũ thủy tinh, 3 g gỗ sồi, một lít rượu có nhãn, mỗi tuần nếm vài giọt.`},
{ngay:"2026-12-22", muc:"bep", tieuDe:"Lager, ale, IPA, stout: đứng trước tủ bia hết bối rối", anh:["kien-thuc/cac-loai-bia.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/cac-loai-bia.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Bia đen không mạnh hơn bia vàng đâu các bác, phải nhìn số độ cồn 😜

Em gom sáu kiểu bia hay gặp vào một bảng: vị ra sao, rót lạnh bao nhiêu, ăn với món Việt nào. Đã uống một lon thì cũng không lái xe nhé.`},
{ngay:"2026-12-22", muc:"bep", tieuDe:"Đun lên là bay hết cồn? Chưa đâu ạ", anh:["kien-thuc/nau-an-voi-ruou-bia.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/nau-an-voi-ruou-bia.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Đun nhỏ lửa 15 phút, cồn vẫn còn khoảng 40%. Hầm hai tiếng rưỡi mới còn khoảng 5%.

Bài này em chỉ cách dùng rượu trắng, rượu vang, bia trong bếp cho đúng việc, kèm bảng thay thế khi nhà có trẻ nhỏ, bà bầu, người kiêng rượu.`},
{ngay:"2026-12-22", muc:"bep", tieuDe:"Pha nước chấm: nhớ 1 – 1 – 1 – 5 là xong", anh:["kien-thuc/nuoc-cham-ti-le.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/pha-nuoc-cham-theo-mon.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Nem rán giòn tan mà bát nước chấm mặn chát thì coi như công toi 😂

Em gom tỉ lệ cho nem, bún chả, bánh xèo, cá hấp, ốc, vịt, thịt luộc, cá rán vào một bảng, đong bằng đúng một cái thìa. Có cả cách chữa cháy khi lỡ tay mặn, ngọt, chua, đắng.

Bí quyết nhỏ: nếm cho vừa rồi mới cho tỏi ớt.`},
{ngay:"2026-12-22", muc:"bep", tieuDe:"Nước mắm: đọc nhãn nửa phút, ngon cơm cả tháng", anh:["kien-thuc/nuoc-mam-doc-nhan.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/nuoc-mam-do-dam.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Chai nào cũng "cốt", cũng "nhĩ", cũng "thượng hạng". Chữ to ở mặt trước là để ngắm, chữ nhỏ ở mặt sau mới là để mua 😜

Em viết một bài: độ đạm là gì, "nước mắm nguyên chất" khác "nước mắm" ở chỗ nào, bốn dòng cần đọc trên nhãn, và nêm thế nào cho ngon mà bớt mặn. Một thìa canh nước mắm đã có khoảng 3,6 g muối đấy các bác.`},
{ngay:"2026-12-22", muc:"bep", tieuDe:"Quế và hồi: bé tí mà nức cả nồi phở", anh:["kien-thuc/que-hoi-phan-biet.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/que-va-hoi.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Thả đúng tay thì nức mũi, quá tay thì nồi phở thành nồi thuốc bắc 😂

Bài này em kể cách chọn quế, chọn hồi, rang và cất sao cho giữ mùi. Có hai điều cần cẩn thận: đừng ăn nhiều bột quế mỗi ngày, và đừng pha trà hồi cho trẻ nhỏ.`},
{ngay:"2026-12-22", muc:"bep", tieuDe:"Mỡ lợn hay dầu ăn? Món nào loại nấy", anh:["kien-thuc/mo-lon-dau-an.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/mo-lon-hay-dau-an.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Không có loại dầu mỡ nào hoàn hảo, chỉ có dùng đúng chỗ hay sai chỗ. Dầu để nấu hằng ngày, mỡ lợn để dành cho mỡ hành, tóp mỡ và món cần thơm.

Trong bài có bảng so tám loại dầu mỡ, cách rán mỡ cho trắng, lượng dùng mỗi ngày và năm điều đừng làm với chảo dầu.`},
{ngay:"2026-12-22", muc:"bep", tieuDe:"Ăn tiệc chuẩn hoàng gia: dao nĩa nào trước, ly nào của mình?", anh:["kien-thuc/ban-tiec-hoang-gia.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/an-tiec-chuan-hoang-gia.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Nhìn ảnh quốc yến ai cũng hoa mắt: dao nĩa một hàng, mỗi khách sáu cái ly. Vậy mà gom lại chỉ cần ba câu: dao nĩa dùng từ ngoài vào trong, bánh mì bên trái, ly bên phải.

Em viết hẳn một bài: từ lúc mở khăn ăn đến lúc đứng lên, dao nĩa đặt thế nào là "em ăn xong rồi", vì sao nâng ly mà không cụng ly, và cách mang chút hoàng gia về bàn ăn nhà mình.

Riêng khoản tám người đánh bóng bộ bạc suốt ba tuần thì em xin phép không học theo 😂`},
{ngay:"2026-12-22", muc:"bep", tieuDe:"Các loại rượu vang và cách thưởng thức cho đúng điệu", anh:["kien-thuc/vang-bay-kieu.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/cac-loai-ruou-vang-thuong-thuc.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Cuối năm nhà nào cũng có chai vang được biếu. Bài này em kể bảy kiểu vang hay gặp, mỗi kiểu rót ở bao nhiêu độ, cầm ly ra sao, bốn bước nhìn – ngửi – nhấp – ngẫm, và ghép vang với bánh xèo, gỏi cuốn, phở bò, bò kho.

Bài để tìm hiểu, không quảng cáo cho loại rượu nào. Rót ít, nhấp chậm, đã uống thì không lái xe các bác nhé.`},
{ngay:"2026-12-18", muc:"bep", tieuDe:"Mâm cơm giàu sắt: nấu thế nào cho sắt vào người", anh:["kien-thuc/mam-com-giau-sat.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/mam-com-giau-sat.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Em nghe lại buổi Bs. Phúc nói về sắt rồi soát lại mâm cơm nhà mình. Sắt trong thịt cá vào người dễ, sắt trong rau đậu thì kém và rất dễ bị trà, cà phê chặn.

Mẹo bếp: mỗi bữa một ít thịt cá, rau giàu sắt đi cùng quả chua (ổi, cam, bưởi, cà chua), trà – cà phê để sau bữa 1–2 tiếng. Tiết phải nấu chín, không ăn tiết canh. Còn đã mệt, da xanh thì đi xét nghiệm trước, đừng tự mua viên sắt về uống các bác nhé.`},
{ngay:"2026-12-18", muc:"bep", tieuDe:"Nấu cho người thân đang hóa trị: ăn đủ, nấu chín, ăn ngay", anh:["kien-thuc/nau-cho-nguoi-hoa-tri.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/nau-cho-nguoi-dang-hoa-tri.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Mấy hôm nay nhiều người lặng đi trước tin một bạn trẻ ra đi vì ung thư máu. Chuyện bệnh em không dám bàn, nhưng chuyện bếp thì em gom được mấy điều hướng dẫn chính thống dặn người nấu cho người đang hóa trị.

Khi bạch cầu xuống thấp, gỏi, đồ tái, trứng lòng đào, rau sống, đồ để qua đêm đều đáng ngại. Nhưng kiêng khem cho thật ngặt cũng không giúp thêm đâu các bác: cái cần là nấu chín, ăn ngay, rửa tay, đồ sống – đồ chín để riêng, và hỏi khoa xem được mang gì vào.

Bài đầy đủ có danh sách nên – tránh và mẹo cho người chán ăn, lở miệng ạ 🤍`},

{ngay:"2026-12-07", muc:"bep", tieuDe:"Các loại gạo và cách chọn gạo: dẻo hay tơi, trắng hay lứt?", anh:["kien-thuc/hat-gao-bon-lop.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/chon-gao.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Gạo lứt, gạo mầm, gạo trắng hóa ra cùng từ một hạt thóc – chỉ khác nhau ở lớp cám, nơi giữ phần lớn chất xơ và vitamin B1.

Bài mới của em: ba "họ" gạo dẻo – tơi, vì sao gạo càng dẻo đường huyết lên càng nhanh, 6 bước chọn gạo ở chợ, ăn gạo lứt thế nào cho vừa, và vì sao đừng tin mẹo "thử gạo nhựa".

Chọn đúng hạt gạo là cả nhà được lợi cả đời các mom ạ 🥰`},

{ngay:"2026-12-07", muc:"bep", tieuDe:"Quả trứng: chọn quả nào tươi, nấu kiểu nào bổ nhất?", anh:["kien-thuc/nau-trung-cach-nao-bo.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/chon-va-nau-trung.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`Trứng gà ta có bổ hơn trứng công nghiệp? Lòng đỏ đỏ au có tốt hơn? Ăn sống mới "giữ chất"?

Em gom bài giảng của Bác sĩ Trần Văn Phúc với tài liệu y khoa thành một bài: chọn trứng bằng mắt, tay và một bát nước; xếp hạng cách nấu từ bổ nhất đến nên tránh; ba món trứng chín vừa ngon mà bổ.

Bật mí trước một câu: trứng nấu chín được hấp thu khoảng 91% lượng đạm, trứng sống chỉ khoảng một nửa. Ăn sống cho bổ là... phí của đấy các bác 😜`},

{ngay:"2026-12-07", muc:"bep", tieuDe:"Cơm nguội để qua đêm đem rang: rang thật nóng vẫn chưa chắc an toàn", anh:["kien-thuc/com-nguoi-qua-dem.svg"], nguon:"Bếp Cô Kỹ",
link:{href:"kien-thuc/com-nguoi-qua-dem.html", chu:"📖 Đọc bài kiến thức"},
noiDung:`"Cơm để qua đêm thì cứ rang thật nóng là sạch" – câu này đúng một nửa thôi các bác ạ.

Vi khuẩn trong cơm nguội thì nấu nóng là chết, nhưng độc tố nó tiết ra lúc cơm nằm trên bàn lại chịu được tới 121°C, chảo rang nhà mình không phá nổi.

Em viết hẳn một bài: vì sao lại thế, và 4 bước cất cơm thừa cho đúng – nguội trong 1 giờ, vào tủ lạnh, ăn trong 24 giờ, hâm một lần. Cất đúng thì cơm rang còn tơi và ngon hơn nữa 😜`},

{ngay:"2026-11-28", muc:"bep", tieuDe:"Bếp Cô Kỹ có kênh YouTube rồi các bác ơi!", anh:["youtube-bepcoky-01.webp"], nguon:"Bếp Cô Kỹ",
link:{href:"youtube/", chu:"▶ Đọc bài và bấm Đăng ký kênh"},
noiDung:`Các bác ơi, Bếp Cô Kỹ mở kênh YouTube rồi ạ: Bếp Cô Kỹ – @bepcoky 🥰

Chọn đúng · Nấu lành · Khỏe đẹp cả nhà. Kênh Gieo Mầm Sức Khỏe "gieo" hiểu biết về sức khỏe, còn em xin phần "chăm, nuôi lớn" hiểu biết ấy ngay trong căn bếp: đi chợ chọn đúng, soi nhãn, nấu và bảo quản cho lành để cả nhà khỏe từ trong, đẹp ra ngoài.

Em đang quay và dựng những video đầu tiên, có video là em báo ngay ở đây. Các bác bấm Đăng ký kênh và bật chuông trước giúp em nhé, em cảm ơn nhiều ạ!

Các bác muốn em làm video món gì, soi nhãn gì, để lại lời nhắn cho em nhé.`},

{ngay:"2026-11-27", muc:"ban", tieuDe:"Mẻ xôi vò cuối cùng trong ngày", anh:["fb/271126b-01.jpg", "fb/271126b-02.jpg", "fb/271126b-03.jpg"], nguon:"Facebook",
noiDung:`Hạt nếp tròn, căng mọng thì làm xôi gì cũng ngon các bác ạ! Mẻ xôi vò cuối cùng trong ngày, giao xong hết em mới kịp lên bài 😜`},

{ngay:"2026-11-27", muc:"ban", tieuDe:"Gạo nếp Thái Nguyên về rồi – em nhận đơn xôi vò", anh:["fb/271126d-01.jpg", "fb/271126b-01.jpg"], nguon:"Facebook",
loa:"Gạo nếp Thái Nguyên về rồi – em nhận đơn xôi vò ạ!", loaDen:"2026-12-04",
noiDung:`🌹☘️👉 Cả năm nay em mới lại có gạo nếp ưng ý: dẻo, thơm, hạt mẩy. Nhiều bác hỏi xôi vò, em đều báo chưa nấu, vì chưa mua được gạo đạt.
Có bác bảo: ra chợ mua đại nếp cái hoa vàng cũng ngon mà 😂. Em mua thử nhiều nơi rồi, nhưng từ khi dùng nếp Thái Nguyên thì các loại khác em thấy chưa bằng. Nguyên liệu chưa ưng thì em không bán, các bác thuyết phục mấy em cũng không làm đâu ạ 😂
Gạo này em lấy tận gốc trên Thái Nguyên, giá cao hơn chút nhưng chất lượng xứng đáng. Em chọn ngon trước, giá sau.
Bác nào thích xôi vò của #BẾP_CÔ_KỸ thì lên đơn nhé, em nhận đơn từ ngày mai ạ!
📞 Zalo 0342.668.311 – gọi hoặc nhắn tin cho em nha.`},

{ngay:"2026-10-18", muc:"bep", tieuDe:"Tôm này làm những món gì? – 11 món biến tấu", anh:["fb/181026-1-01.jpg", "fb/181026-2-01.jpg"], nguon:"Facebook",
noiDung:`Nhiều bác hỏi: tôm nõn này làm được những món gì?
Nhiều lắm các bác ạ, em gợi ý vài món dễ làm:
- Nấu bánh đa, miến
- Tẩm bột chiên
- Nấu súp
- Gỏi cuốn
- Trộn salad
- Sốt cà chua
- Rim mắm đường
- Cho vào nồi chiên không dầu, chấm tương ớt
- Nấu canh rau ngót, mồng tơi, cải
- Pizza
- Xào miến, xào mướp với nấm hương…
Tôm đã sạch chỉ, sạch đầu, các bác chỉ việc chọn món là vào bếp 😜`},

{ngay:"2026-10-17", muc:"ban", tieuDe:"Khách ăn xong đi tuyên truyền bán hộ em", anh:["fb/171026-1-01.jpg", "fb/171026-1-02.jpg", "fb/171026-1-03.jpg", "fb/171026-1-04.jpg", "fb/171026-2-01.jpg"], nguon:"Facebook",
noiDung:`🌹☘️🌼 Khách ăn xong đi giới thiệu cho người nhà, bạn bè, chốt đơn hộ em luôn 😂😂. Không cần quảng cáo, món ngon tự đi đường của nó. Tết này khách lại có quà to em tri ân rồi nhé!`},

{ngay:"2026-10-15", muc:"ban", tieuDe:"Hơn 20 kg tôm – ăn đã ngon lên ảnh cũng phải đẹp", anh:["fb/151026-1-01.jpg", "fb/151026-1-02.jpg", "fb/151026-1-03.jpg", "fb/151026-2-01.jpg"], nguon:"Facebook",
noiDung:`📌♻️🌼 Hơn 20kg tôm. Ăn đã ngon lên ảnh cũng phải đẹp😂`},

{ngay:"2026-10-14", muc:"ban", tieuDe:"Mải làm cho khách nên lên mâm hơi muộn", anh:["fb/141026-1-01.jpg"], nguon:"Facebook",
noiDung:`👉 Làm đơn cho khách xong em mới dọn mâm nhà mình nên hơi muộn. Món này dễ ăn, không ngán đâu quý zị ạ 😂`},

{ngay:"2026-10-12", muc:"ban", tieuDe:"Đang ăn cơm cũng buông bát đi giao", anh:["fb/121026-a-01.jpg", "fb/121026-a-02.jpg", "fb/121026-a-03.jpg"], nguon:"Facebook",
noiDung:`🌹 Trưa em giao cho khách 3 kg, 8 giờ tối đang ăn cơm thì khách gọi: chị ơi giao thêm 2 kg để em gửi người nhà bay chuyến muộn được không ạ?
Được chứ! Em đặt bát, đóng hàng, lên đường ngay, kịp để khách gửi chuyến sáng mai. Đơn gấp mà đi được là em đi, các bác cứ yên tâm nhé ❤️`},

{ngay:"2026-10-12", muc:"ban", tieuDe:"Mắm tép chưng thịt băm – bài thơ quảng cáo", anh:["fb/121026-b-01.jpg"], nguon:"Facebook",
noiDung:`Mắm tép chưng với thịt băm,
Vàng ươm, bóng bẩy, sực mùi gừng hành.
Trưa hè cho tới đông lạnh,
Cơm nóng xới vội, chan đầy yêu thương.
Mặn mà, béo ngậy, vấn vương,
Món ngon bình dị, ấm lòng người xa.
📞 Alo 0342.668.311 hoặc ib em nhé mọi người!`},

{ngay:"2026-10-07", muc:"bep", tieuDe:"Trời se lạnh thèm bánh mì nóng giòn", anh:["fb/071026-01.jpg", "fb/071026-02.jpg", "fb/071026-03.jpg"], nguon:"Facebook",
noiDung:`Trời se lạnh tự nhiên thèm cái bánh mì nhiều nhân nóng hổi. 6 nghìn mà đã cơn thèm, quá hời 😂`},

{ngay:"2026-10-06", muc:"ban", tieuDe:"Kimbap: mấy hôm nay chạy hết công suất", anh:["fb/061026-1-01.jpg", "fb/061026-1-02.jpg"], nguon:"Facebook",
noiDung:`Mấy hôm nay đơn kimbap về dồn dập, em chạy hết công suất như lắp thêm mô tơ 😂. Các bác tin em thì em làm hết lòng, cuộn nào cũng chặt tay, đều nhân.`},

{ngay:"2026-10-05", muc:"bep", tieuDe:"Bắp cải cuộn thịt theo đơn đặt món", anh:["fb/051026-01.jpg", "fb/051026-02.jpg", "fb/051026-03.jpg", "fb/051026-04.jpg"], nguon:"Facebook",
noiDung:`🌹☘️📌 Nhiều bác đặt món bắp cải cuộn thịt, em làm xong rồi đây. Phần còn lại là việc của dạ dày các bác nhé 😂`},

{ngay:"2026-10-04", muc:"bep", tieuDe:"Ngày thường kiếm xèng, cuối tuần làm điều mình thích", anh:["fb/041026-1-01.jpg", "fb/041026-1-02.jpg", "fb/041026-1-03.jpg", "fb/041026-1-04.jpg", "fb/041026-2-01.jpg"], nguon:"Facebook",
noiDung:`Ngày thường kiếm xèng, cuối tuần vào bếp làm món mình thích. Làm cho vui mà ra mâm cũng ra trò đấy chứ 😜`},

{ngay:"2026-10-03", muc:"ban", tieuDe:"Xôi vò siêu tơi rời, khô dẻo không bết", anh:["fb/031026-xoi-01.jpg"], nguon:"Facebook",
noiDung:`Xôi vò tơi rời, khô dẻo, không bết, không vón cục. Màu vàng chanh đẹp mắt, lên mâm cúng là sáng cả mâm.
Có chị khách kể: cuối buổi, khách nhà chị thi nhau xin túi gói xôi vò mang về.
Nghe vậy là em thấy những giờ đứng bếp dưới cái nóng cuối tháng 8 âm hoàn toàn xứng đáng. Em vẫn nấu xôi vò phục vụ đến cuối năm nhé quý zị! Cảm ơn các bác đã tin và quý món của em 🥰`},

{ngay:"2026-10-02", muc:"bep", tieuDe:"Nạp năng lượng rồi chiến tiếp", anh:["fb/021026-uong-nuoc-01.jpg"], nguon:"Facebook",
noiDung:`Nạp năng lượng rồi chiến tiếp nào🥰`},

{ngay:"2026-09-28", muc:"ban", tieuDe:"Gần chục cân tôm – cứ phải cầu kì mới làm", anh:["fb/280926-01.jpg"], nguon:"Facebook",
noiDung:`🌹☘️📌 Gần chục cân tôm, luộc lên bóc nõn giao khách thì có gì mà lâu?
Đúng, ai cũng làm được. Nhưng em làm gần trọn một ngày cho gần chục cân tôm bóc nõn làm sạch thế này. Tiền các bác trả em, em phải làm cho xứng.
Cứ phải cầu kì, cứ phải cẩn thận, cứ phải là ngon nhất mới làm. Nhà em ăn như nào, khách được ăn y như thế. Có vậy đêm em mới ngủ ngon được các bác ạ 😂`},

{ngay:"2026-09-23", muc:"bep", tieuDe:"Em cũng có quà Trung thu", anh:["fb/230926-01.jpg", "fb/230926-02.jpg"], nguon:"Facebook",
noiDung:`Trung thu này em cũng có quà nhé 😂`},

{ngay:"2026-09-20", muc:"bep", tieuDe:"Mua mít tố nữ lại ra mít tố nam", anh:["fb/200926-01.jpg", "fb/200926-02.jpg"], nguon:"Facebook",
noiDung:`Lần đầu tiên mua mít tố nữ xong thì lại ra mít tố nam với nửa nam nửa nữ😜😜😜`},

{ngay:"2026-09-15", muc:"bep", tieuDe:"Chanh leo vàng ngọt thật các bác ạ", anh:["fb/150926-01.jpg"], nguon:"Facebook",
noiDung:`Chanh leo vàng ngọt thật các bác ạ. Nghe đồn lâu rồi, nay em mới thử: 70 nghìn được 1 kg, 14 quả. Thử rồi mới dám nói 😂`},

{ngay:"2026-09-12", muc:"ban", tieuDe:"Tôm bóc nõn: khâu rút chỉ để em lo", anh:["fb/120926-01.jpg"], nguon:"Facebook",
noiDung:`☘️📌 Tôm ngoài chợ lúc nào cũng có, luộc lên bóc vỏ cũng đơn giản. Cái tốn công là rút chỉ lưng và bỏ phần túi bẩn ở đầu đuôi, mà không phải ai cũng có thời gian.
Các bác giao khâu đó cho em: tôm về là chỉ việc chế biến theo món nhà mình thích, không phải lo chất lượng. Vẫn là khẩu hiệu đó: Nhà em ăn như nào em làm cho mọi người y như thế luôn.
📞 0342.668.311 – cần thì gọi em nhé!`},

{ngay:"2026-09-12", muc:"ban", tieuDe:"Mát zời với cơm nóng, cơm nguội, bánh mì, xôi", anh:["fb/120926-thit-trung-01.jpg"], nguon:"Facebook",
noiDung:`📌📌📌 Mát zời nhá món này với cơm nóng cơm nguội bánh mì, xôi đều ok các bác ạ! Lên đơn alo em nhé!`},

{ngay:"2026-09-10", muc:"ban", tieuDe:"Bếp vẫn đỏ lửa, quý zị lên đơn nha", anh:["fb/100926-01.jpg"], nguon:"Facebook",
noiDung:`Bếp vẫn đỏ lửa đều đều, quý zị lên đơn nha 😜`},

{ngay:"2026-09-07", muc:"ban", tieuDe:"Nghỉ lễ xong rồi, bếp vào việc", anh:["fb/070926-01.jpg"], nguon:"Facebook",
noiDung:`Nghỉ lễ vui đủ rồi, giờ bếp vào việc thôi các bác nhỉ? Gọi hoặc nhắn em là có đơn ngay ạ.`},

{ngay:"2026-09-03", muc:"ban", tieuDe:"Nghỉ lễ xong rồi, lại đảo thịt chưng", anh:["fb/030926-thit-trung-01.jpg"], nguon:"Facebook",
noiDung:`Mọi thứ cứ bình thường là đời vui rồi! Nghỉ lễ xong, em lại đảo thịt chưng, các bác lên đơn em giao nha 😂`},

{ngay:"2026-08-25", muc:"ban", tieuDe:"Chả nem rán sơ – về rán lại lửa hai cho giòn", anh:["fb/250826-01.jpg"], nguon:"Facebook",
noiDung:`🌹 Chả nem em rán sơ thế này để khách về rán lại lửa hai cho giòn, bày mâm thắp hương rằm tháng 7. Tháng Vu Lan, nhớ ơn tổ tiên, cội nguồn 🌹
P/s: Mẻ này em hết chả nem và ngừng nhận đơn nhé. Bếp xin nghỉ lấy sức đợt sau 😂`},

{ngay:"2026-08-21", muc:"ban", tieuDe:"Mưa mát trời, thịt chưng là chân ái", anh:["fb/210826-01.jpg", "fb/210826-02.jpg", "fb/210826-03.jpg"], nguon:"Facebook",
noiDung:`♻️‼️☘️ Mưa mát trời em ấy là chân ái luôn ấy các bác ạ! Lên đơn ới em nha`},

{ngay:"2026-08-10", muc:"ban", tieuDe:"Bếp mở lại – em trả đơn dần nhé", anh:["fb/100826-01.jpg", "fb/100826-02.jpg", "fb/100826-03.jpg"], nguon:"Facebook",
noiDung:`Bếp mở lại rồi ạ 😂. Đơn các bác đặt em trả dần: hôm nay từng này, còn lại cuối tuần em trả nốt nha quý zị 🥰`},

{ngay:"2026-08-05", muc:"ban", tieuDe:"Hương xa, mùi thịt chưng buổi sáng", anh:["fb/050826-thit-trung-01.jpg"], nguon:"Facebook",
noiDung:`Hương xa, mùi #THỊT_CHƯNG buổi sáng
Hương xa, mùi hành, sả mới ép xong.
Hương xa, nồi thịt bên song
Làm ai đi ngang cũng phải ngoái trông 😂
Bác nào cần cứ gọi, nhắn em nhé!`},

{ngay:"2026-07-13", muc:"ban", tieuDe:"Cứ nhẩn nha thế này cho đỡ cuống khách", anh:["fb/130726-01.jpg"], nguon:"Facebook",
noiDung:`Bếp làm đều tay, giao đúng hẹn, khách khỏi phải cuống nhé 🥰`},

{ngay:"2026-07-02", muc:"ban", tieuDe:"Lại là em đây – thịt chưng mắm tép", anh:[], nguon:"Facebook",
noiDung:`❤️ Lại là em đây, Bếp Cô Kỹ – thịt chưng mắm tép đây ạ 😂`},

{ngay:"2026-05-16", muc:"ban", tieuDe:"Đơn đầy bếp, chỉ thiếu chỗ cất tiền", anh:["fb/160526-01.jpg"], nguon:"Facebook",
noiDung:`Đơn về đầy bếp, giờ chỉ thiếu cái két để cất xèng thôi quý zị ạ 😂`},

{ngay:"2026-05-13", muc:"bep", tieuDe:"Thử dưa chuột trộn xì dầu theo mạng – ăn cũng bình thường", anh:["fb/130526-01.jpg", "fb/130526-02.jpg", "fb/130526-03.jpg", "fb/130526-04.jpg", "fb/130526-05.jpg"], nguon:"Facebook",
noiDung:`Nay em làm thử món DƯA CHUỘT TRỘN XÌ DẦU đang nổi trên mạng. Mỗi nhà một khẩu vị, em thấy ăn cũng bình thường, chưa đến mức nức nở như video. Bác nào chưa thử thì cứ làm một lần, biết đâu hợp khẩu vị nhà mình 😂`},

{ngay:"2026-05-11", muc:"ban", tieuDe:"Bếp quay lại, cảm ơn khách vẫn đợi", anh:["fb/110526-01.jpg"], nguon:"Facebook",
noiDung:`🐮 Vừa rồi bếp nghỉ ít hôm để em chăm sức khỏe. Khách vẫn kiên nhẫn đợi và đặt đơn, nên hôm nay em làm một mạch tới giờ mới ngơi tay, không kịp quay video trực tiếp luôn ạ!
❤️ Cảm ơn cả nhà luôn đồng hành, nắng mưa gì cũng đặt món của em. Các bác thích là em sẵn sàng vào việc ạ! 😘`},

{ngay:"2026-04-24", muc:"bep", tieuDe:"Sữa chua nha đam ngập răng – tự chấm 9 điểm", anh:["fb/290426-1-01.jpg", "fb/290426-1-02.jpg", "fb/290426-1-03.jpg", "fb/290426-1-04.jpg"], nguon:"Facebook",
noiDung:`Ăn sữa chua nha đam mà lèo tèo vài hạt thì không bõ hai hàm răng 😂. Nên em làm hẳn một mẻ, tiện tỉa luôn mấy bẹ nha đam đang trĩu cây 😜. Được bữa ngập răng các bác ạ 😂
P/s: Lần trước em làm chưa đạt vì vẫn đắng. Lần này em sửa cách sơ chế, thời gian rút ngắn hẳn mà hết đắng. Tự chấm 9 điểm, lần sau phấn đấu 10 😂`},

{ngay:"2026-04-23", muc:"bep", tieuDe:"Cơm nắm rong biển phô mai", anh:["fb/230426-01.jpg", "fb/230426-02.jpg", "fb/230426-03.jpg"], nguon:"Facebook",
noiDung:`☘️🌹 Lạ miệng nên ăn 3 ngày liền mà bữa nào đĩa này cũng hết sạch 😂. Mỗi người 7 viên thôi, chẳng nhiều đâu 😜`},

{ngay:"2026-04-22", muc:"bep", tieuDe:"Vạc ăn đêm", anh:["fb/220426-01.jpg"], nguon:"Facebook",
noiDung:`Món gì ngon là em ăn liền một đợt cho đã, rồi lâu sau mới làm lại 😜. Bữa đêm nay đây 😂`},

{ngay:"2026-04-21", muc:"bep", tieuDe:"Thèm là triển, phun topping mới chịu", anh:["fb/210426-01.jpg"], nguon:"Facebook",
noiDung:`Cứ thèm là triển ăn cho thoải mái😂😂😂. Phun toping mới chịu 😜😜😜`},

{ngay:"2026-04-06", muc:"bep", tieuDe:"Chuối luộc – món tuổi thơ đi mót chuối sau bão", anh:["fb/060426-2-01.jpg", "fb/060426-2-02.jpg"], nguon:"Facebook",
noiDung:`Chuối luộc, món ăn tuổi thơ: ngày xưa sau bão nhặt chuối đổ về luộc, giờ ăn lại vẫn thấy ngon 😂`},

{ngay:"2026-04-03", muc:"ban", tieuDe:"Kim chi đóng túi, chuẩn bị lên đường", anh:["fb/030426-01.jpg", "fb/030426-02.jpg"], nguon:"Facebook",
noiDung:`Kim chi đóng túi xong, chuẩn bị lên đường tới các bác thôi nào!`},

{ngay:"2026-04-03", muc:"ban", tieuDe:"Sai một ly đi một dặm – thùng kim chi dồn việc", anh:["fb/030426-2-01.jpg"], nguon:"Facebook",
noiDung:`Đúng là sai một ly đi một dặm. Lịch của em việc nào ngày nấy rõ ràng, kim chi để thứ Sáu mới làm, thế mà chỉ vì chị bán rau giao nhầm ngày, việc dồn hết vào hôm nay. Không sao, rau tươi về thì em làm luôn cho kịp 😜`},

{ngay:"2026-04-02", muc:"ban", tieuDe:"Mẻ kim chi làm đến 2 giờ sáng", anh:["fb/020426-01.jpg", "fb/020426-02.jpg", "fb/020426-03.jpg", "fb/020426-04.jpg"], nguon:"Facebook",
noiDung:`Từ sáng đến giờ mắt em chỉ còn ti hí các bác ạ 😜. Mẻ này dự 2 giờ sáng mới xong, nhưng làm là phải làm cho đến nơi 😜`},

{ngay:"2026-03-30", muc:"ban", tieuDe:"Gom đơn kim chi theo dự báo thời tiết", anh:[], nguon:"Facebook",
noiDung:`Dự báo tuần sau trời đẹp các bác ạ 😜. Em gom đơn thêm một mẻ kim chi vào cuối tuần này nhé. Các bác bình luận đặt đơn để em xắn tay áo vào bếp nha 🥰`},

{ngay:"2026-03-28", muc:"ban", tieuDe:"Lên lại mẻ kim chi nhạt hơn", anh:["fb/280326-01.jpg"], nguon:"Facebook",
noiDung:`Các bác ơi, hết kim chi mẻ trước chưa? Em lên mẻ mới nêm nhạt hơn đây ạ 😜`},

{ngay:"2026-03-27", muc:"ban", tieuDe:"Mẻ kim chi mặn – em xin lỗi quý zị", anh:["fb/270326b-01.jpg"], nguon:"Facebook",
noiDung:`Nay em nếm lại mẻ kim chi vừa làm: mặn hơn mức em muốn. Hôm pha sốt em tay mạnh quá, cho mắm quá tay thật 😔
Em nói thẳng để các bác biết: mẻ này mặn. Bác nào đã nhận mà thấy không hợp thì nhắn em, em sẽ xử lý cho phải lẽ. Mẻ sau em nêm lại chuẩn, nhạt hơn. Em xin lỗi quý zị ạ.`},

{ngay:"2026-03-26", muc:"bep", tieuDe:"Làm tất ăn cả: cốc mì với ba em mực", anh:["fb/260326-01.jpg"], nguon:"Facebook",
noiDung:`Làm tất ăn cả là đây các bác ạ: một cốc mì kèm 3 con mực, ngon hết nấc 😜`},

{ngay:"2026-03-26", muc:"ban", tieuDe:"Vừa làm vừa tự đi ship", anh:["fb/260326a-01.jpg", "fb/260326a-02.jpg"], nguon:"Facebook",
noiDung:`Nhiều bác thấy em vừa làm vừa tự đi giao thì hỏi: sao không thuê người giao cho đỡ vất? Vì em thích tự tay làm trọn từ bếp đến tận tay khách, hàng đi đâu em biết đó 😜`},

{ngay:"2026-03-24", muc:"ban", tieuDe:"Hết kim chi rồi nhá các mom", anh:[], nguon:"Facebook",
noiDung:`Em hết kim chi rồi nhé các mom. Hẹn các bác mẻ sau ạ! 🥰`},

{ngay:"2026-03-24", muc:"ban", tieuDe:"1 giờ đêm mới xong thùng kim chi", anh:["fb/240326a-01.jpg", "fb/240326a-02.jpg"], nguon:"Facebook",
noiDung:`1 giờ đêm mới xong thùng kim chi này, dự 2 giờ mới đi ngủ 😜. Sáng mai em trả lời tin nhắn muộn một chút, các bác cứ chốt đơn, em gửi xác nhận sau ạ 😂`},

{ngay:"2026-03-23", muc:"ban", tieuDe:"Lên đơn lại nào các tềnh yêu", anh:["fb/230326-01.jpg"], nguon:"Facebook",
noiDung:`Lên đơn lại cho em nào các tềnh yêu ơi! 🥰`},

{ngay:"2026-03-23", muc:"ban", tieuDe:"Bếp làm gì bán là ăn cái đó luôn", anh:["fb/230326a-01.jpg"], nguon:"Facebook",
noiDung:`Các bác xem tận mắt đây ạ: bếp em làm món gì bán là ăn món đó luôn. Nên các bác yên tâm về chất lượng nhé!
Mời các bác ăn trưa cùng em. Xong bát này em vào việc tiếp, đến 1 giờ đêm mới xong 😂`},

{ngay:"2026-03-23", muc:"ban", tieuDe:"Kim chi gần 40 kg – bảng giá", anh:["fb/230326b-01.jpg", "fb/230326b-02.jpg"], nguon:"Facebook",
noiDung:`Mẻ hôm nay em làm gần 40 kg thôi quý zị ạ, phần còn dư không nhiều. Bác nào thích món này thì gọi em chốt đơn liền nha!
👉 125k/1kg (chỉ tính cải, nước sốt không tính)
👉 120k/1kg từ 2kg
👉 110k/1kg từ 5kg
☘️ Chưa gồm phí giao ạ!`},

{ngay:"2026-03-22", muc:"ban", tieuDe:"Trời nắng đẹp – làm kim chi thôi", anh:["fb/220326-01.jpg"], nguon:"Facebook",
noiDung:`Tuần sau nắng đẹp, đủ điều kiện làm Kim Chi của #BẾP_CÔ_KỸ. Mai em làm một mẻ, ưu tiên các bác cuối năm ngoái đặt mà chưa có hàng. Ai ăn thì gọi em nhé ạ! 🥰`},

{ngay:"2026-03-22", muc:"bep", tieuDe:"Xôi tôm hay tôm xôi thì cũng vào bụng hết", anh:["fb/220326a-01.jpg"], nguon:"Facebook",
noiDung:`Xôi tôm hay tôm xôi thì cũng vào bụng hết😂`},

{ngay:"2026-03-21", muc:"ban", tieuDe:"Hết tháng Giêng, em Kỹ quay lại đảo thịt chưng", anh:["fb/210326-01.jpg"], nguon:"Facebook",
noiDung:`Lại là Bếp Cô Kỹ – thịt chưng mắm tép đây!
Hết tháng Giêng rồi, em quay lại đảo thịt chưng phục vụ các bác. Tủ lạnh nhà ai hết đồ ăn rồi thì lên đơn cho bếp bận rộn nha! 🥰`},

{ngay:"2026-03-21", muc:"bep", tieuDe:"Gà nấu lá giang", anh:["fb/210326a-01.jpg"], nguon:"Facebook",
noiDung:`Gà nấu lá giang`},

{ngay:"2026-02-15", muc:"ban", tieuDe:"Thư cảm ơn khách – Tết Bính Ngọ", anh:[], nguon:"Facebook",
noiDung:`❤️ Thêm một năm nhiều biến động đã qua. Em Kỹ chân thành cảm ơn quý cô bác, anh chị em bạn bè khắp mọi miền đã tin tưởng, đồng hành cùng Bếp Cô Kỹ! Sự kiên nhẫn, thấu hiểu của mọi người là động lực để em giữ vững và nâng chất lượng từng món, từng đơn. Người đặt lần đầu vì tin, quay lại nhiều lần vì ngon.
❤️ Em cảm ơn cả những bác lặng lẽ theo dõi, thả tim, xem hết buổi phát trực tiếp. Một năm đủ để em tin rằng làm nghề bằng cái tâm thì món ăn quê sẽ tự tìm đường đến với người thương nó.
❤️ 3 năm qua, giờ là chặng mới. Em vẫn là Kỹ: thẳng thắn, giữ chữ tín, vẫn đảo thịt chưng mắm tép (món chủ đạo) và thêm những món khác của Bếp Cô Kỹ, làm bằng sự tử tế và lòng biết ơn. Em trân trọng từng đơn hàng, từng phản hồi, từng lời góp ý của mọi người.
Chặng đường tiếp theo, mong #THỊT_CHƯNG_MẮM_TÉP của #BẾP_CÔ_KỸ tiếp tục có mặt trong thật nhiều bữa cơm ấm áp. Em hứa làm tốt hơn nữa để xứng với niềm tin của mọi người! 🥰
Kính chúc quý cô bác, anh chị em đón Tết Bính Ngọ ấm áp, sum vầy, hạnh phúc! 🥰🥰🥰
P/s: Năm qua có điều gì chưa chu đáo, mong mọi người góp ý thẳng để em hoàn thiện trong năm Bính Ngọ. Em cảm ơn cả nhà rất nhiều!
Trân trọng!`},

{ngay:"2026-02-11", muc:"ban", tieuDe:"Mẻ nem cuối vừa khít hộp – em xin nghỉ Tết", anh:["fb/110226-01.jpg"], nguon:"Facebook",
noiDung:`🌹 Theo lịch em ngừng gói nem từ cuối ngày hôm qua, nhưng các bác đặt dễ thương quá nên em làm thêm một mẻ siêu to hôm nay, và cái cuối cùng vừa khít hộp, không dư cái nào 😀. Chuẩn như cậu với mợ 😜. Chính thức hết nem rồi, bếp xin nghỉ Tết nhé! Bác nào báo muộn em xin lỗi, năm sau em phục vụ sớm ạ. Mong các bác hoan hỉ nha 🥰`},

{ngay:"2026-02-11", muc:"ban", tieuDe:"Hộp nem 16 cái nặng tận 1,1 kg", anh:["fb/110226b-01.jpg", "fb/110226b-02.jpg", "fb/110226b-03.jpg"], nguon:"Facebook",
noiDung:`Tận 1,1 kg một hộp 16 cái nhé các mom. Đã chốt sổ rồi mà nay em vẫn nhận thêm mẻ to tướng này mới nghỉ. Lần sau các bác chốt sớm sớm để bếp đón Tết tươi tỉnh nha 😂`},

{ngay:"2026-02-10", muc:"ban", tieuDe:"Hành cứ phải tự phi mới chịu", anh:["fb/100226-01.jpg"], nguon:"Facebook",
noiDung:`Hành phi là em tự phi mới chịu, thơm nức cả ngõ, may hàng xóm không sang hỏi tội 😜. Sáng đến tối được đúng 3 chậu này là chốt sổ rồi nhé các mom! Hẹn các bác sang năm 😂`},

{ngay:"2026-02-09", muc:"ban", tieuDe:"Khách ưng gì là em làm – nốt hôm nay rồi nghỉ Tết", anh:["fb/090226-01.jpg", "fb/090226-02.jpg", "fb/090226-03.jpg"], nguon:"Facebook",
noiDung:`Khách ưng món gì là em làm, nhưng nốt hôm nay thôi nhé. Mai, ngày kia em trả nốt đơn nem là bếp nghỉ Tết các bác ạ 😂`},

{ngay:"2026-02-08", muc:"ban", tieuDe:"Gần 300 cái chả nem trong một ngày", anh:[], nguon:"Facebook",
noiDung:`Gần 300 cái chả nem trong một ngày: sáng mở bếp, đêm mới tắt đèn, chợp mắt một tiếng là lại vào việc 😂. Tay quen rồi, cái nào cũng đều tăm tắp 😜`},

{ngay:"2026-02-08", muc:"ban", tieuDe:"Chả nem thịt: hộp 10 cái, 850–900 g", anh:["fb/080226a-01.jpg"], nguon:"Facebook",
noiDung:`📌 Chả nem thịt 150k/hộp 10 cái (850–900 g). Mời các bác chốt đơn, đủ mẻ là em làm nốt ngày mai thôi nhé ạ!`},

{ngay:"2026-02-06", muc:"ban", tieuDe:"Chả nem tôm: tôm để nguyên con, bánh đa đặt làm riêng", anh:["fb/060226-01.jpg"], nguon:"Facebook",
noiDung:`♻️🌹👉 Chả nem tôm: tôm em để nguyên con, không cắt nhỏ.
📌 Ram tôm vàng: hộp 16 cái = 240k 👉 850 g
📌 Ram tôm trắng: hộp 10 cái = 220k 👉 800 g
📌 Ram thịt: hộp 10 cái = 170k 👉 800 g
👉 Miễn phí giao từ 2 hộp trong bán kính 5 km.
P/s: Nguyên liệu từ gia vị (đúng loại bếp em dùng hằng ngày) đến bánh đa em đều đặt làm riêng, không mua đại trà ngoài chợ, để nem giòn lâu và vị nhạt vừa. Tiền nào của nấy quý zị nhỉ? Bác nào bận thì để em làm, còn rảnh tự gói ở nhà cũng vui lắm ạ! 🥰
Em chỉ làm thêm 1 mẻ cuối vào Chủ nhật tuần này ạ!`},

{ngay:"2026-02-05", muc:"ban", tieuDe:"Nem tôm xếp hình cành đào ngày Tết", anh:["fb/050226-01.jpg", "fb/050226-02.jpg", "fb/050226-03.jpg"], nguon:"Facebook",
noiDung:`Xếp nem thành cành đào ngày Tết, công phu chút nhưng lên mâm là đáng các bác ạ 🤣😜`},

{ngay:"2026-02-05", muc:"ban", tieuDe:"Chả nem bắt đầu gói nha bà con", anh:["fb/050226a-01.jpg", "fb/050226a-02.jpg", "fb/050226a-03.jpg"], nguon:"Facebook",
noiDung:`❤️ Chả nem bắt đầu gói nha bà con❤️`},

{ngay:"2026-02-03", muc:"bep", tieuDe:"Phơi cải muối dưa – ai đưa muối đê", anh:["fb/030226-01.jpg"], nguon:"Facebook",
noiDung:`Đồ chua, đồ lên men là em mê nhất các bác ạ 😜. Cải phơi xong rồi, ai đưa muối đê 🤣`},

{ngay:"2026-01-30", muc:"ban", tieuDe:"Lịch nhận đơn thịt chưng dịp Tết", anh:[], nguon:"Facebook",
noiDung:`Lịch nhận đơn thịt chưng mắm tép dịp Tết:
👉☘️ Đơn gửi miền Nam, miền Trung: nhận đến 16/12 âm lịch.
👉☘️ Đơn gửi các tỉnh lân cận: nhận đến 18/12 âm lịch.
👉☘️ Đơn giao quanh Hải Phòng: nhận đến 23/12 âm lịch.
Em cảm ơn cả nhà nhiều ạ!`},

{ngay:"2026-01-30", muc:"ban", tieuDe:"Kim chi: chỉ cân rau, nước sốt không tính tiền", anh:["fb/300126b-01.jpg"], nguon:"Facebook",
noiDung:`☘️ Lúc nhúc thế này thôi chứ ăn là cuốn lắm nhé các bác. Túi nào hơn cân em tính phần hơn. Em chỉ cân cải, nước sốt thêm không tính tiền nhé!`},

{ngay:"2026-01-29", muc:"ban", tieuDe:"Kim chi: em làm vì đam mê, không theo gram", anh:["fb/290126-01.jpg", "fb/290126-02.jpg"], nguon:"Facebook",
noiDung:`Kim chi em làm theo tay nghề và vị giác, không theo công thức đong từng gram các bác ạ. Em nêm theo khẩu vị bếp em, bác nào ăn thấy hợp là theo em mấy năm nay rồi. Tết đến là tin nhắn hỏi kim chi lại về, nên hôm qua em lên một mẻ gần 50 kg. Bác nào ăn nhắn em để em phần nhé! Mai em đóng hộp gửi.
Cẩn thận từ khâu chọn rau đến sạch sẽ từng công đoạn sơ chế, pha sốt. Ăn là yên tâm!
👉 125k/1kg (chưa gồm phí giao), mời các bác chốt đơn nhé!`},

{ngay:"2026-01-28", muc:"ban", tieuDe:"Đơn tối nay nhẹ nhàng", anh:["fb/280126-01.jpg"], nguon:"Facebook",
noiDung:`Đơn tối nay nhẹ nhàng thế này thôi. Các bác lên đơn sớm để bếp làm sớm, nghỉ Tết sớm nha 😜`},

{ngay:"2026-01-27", muc:"ban", tieuDe:"Tôm phải tươi sống dãy đành đạch", anh:["fb/270126-01.jpg"], nguon:"Facebook",
noiDung:`Tôm phải tươi sống, dãy đành đạch thế này em mới nhận nhé quý zị 🥰`},

{ngay:"2026-01-27", muc:"ban", tieuDe:"Có khi em phải chuyển sang bán nước hoa", anh:["fb/270126a-01.jpg", "fb/270126a-02.jpg"], nguon:"Facebook",
noiDung:`Có khi em phải chuyển nghề bán nước hoa các bác ạ 😂. Ra chợ một lúc, đứng đâu là bà con hít hít: ối, mùi gì mà đậm thế nhỉ? 😂 rồi người nọ nhìn người kia dò xét. Mùi mắm tép đấy ạ, mà các bác ăn thịt chưng mắm tép của em rồi thì lại nghiện đúng cái mùi ấy cho xem 😜. Thích thì gọi hoặc nhắn em ngay nhé ❤️`},

{ngay:"2026-01-26", muc:"ban", tieuDe:"Hơn 10 kg tôm, 4 công đoạn, từ 8 giờ rưỡi đến 4 giờ chiều", anh:["fb/260126-01.jpg", "fb/260126-02.jpg", "fb/260126-03.jpg"], nguon:"Facebook",
noiDung:`Hơn 10 kg tôm sống dãy đành đạch 😜. Em bật bếp từ 8 giờ 30 sáng, qua 4 công đoạn mới ra được rổ thành phẩm (ảnh cuối 😜), đến 4 giờ chiều mới xong.
Nghe thì có người bảo: 10 cân luộc lên bóc tí là xong, làm gì mà cả ngày 😂. Luộc rồi bóc thì nhanh thật. Còn em, tôm nhà ăn hay tôm bán khách đều qua đủ 4 công đoạn, kỹ từng con, rồi mới vào nồi.
Em không cần các bác tin lời em: các bác nhìn cách em làm, nếm món em nấu, rồi tự quyết. Thế là đủ các bác nhỉ? 😂`},

{ngay:"2026-01-23", muc:"ban", tieuDe:"Ăn kim chi Cô Kỹ rồi, mua ngoài không quen", anh:["fb/230126-01.jpg"], nguon:"Facebook",
noiDung:`Nhiều bác ăn kim chi của Bếp Cô Kỹ rồi là khó ăn chỗ khác. Cứ gọi em bảo: làm kim chi đi em, thèm lắm rồi 😂, mua ngoài không quen vị 😂`},

{ngay:"2026-01-15", muc:"bep", tieuDe:"Bánh dày cốm: ngon thật các bác ạ", anh:["fb/150126-01.jpg"], nguon:"Facebook",
noiDung:`Thấy trên mạng rần rần cái bánh này, em lại mê đồ nếp nên đặt một đơn nhỏ về ăn thử. Ngon thật các bác ạ 😂. Một tô bún với một cái bánh dày cốm mà vẫn thòm thèm, ăn hết trước khi kịp chụp ảnh. Bác nào chưa thử thì nghe em thử một lần, ngon thật á 😂`},

{ngay:"", muc:"bep", tieuDe:"Ăn với cơm thôi cũng phải đẹp", anh:["trung-ran-la.jpg"], nguon:"Facebook",
noiDung:`Ăn với cơm thôi cũng phải đẹp 😂`},

{ngay:"", muc:"ban", tieuDe:"Bữa tối muộn: thịt + tôm chưng mắm tép", anh:["bua-toi-muon.jpg"], nguon:"Facebook",
noiDung:`Bữa tối muộn của em: thịt và tôm chưng mắm tép, món bán cho khách cũng là món bếp em ăn 😜`},

{ngay:"", muc:"bep", tieuDe:"Pizza nhà làm, “mix topping” tùy thích", anh:["pizza-1.jpg","pizza-2.jpg"], nguon:"Facebook",
noiDung:`Mua sẵn thì mỗi người được một miếng, người ăn người ngó 😜. Tự mua nguyên liệu về làm thì được ăn thoải mái, ai cũng có phần. Bác nào thích kiểu này không 😜
(Chủ yếu là em thích tự “mix topping” theo khẩu vị của mình thôi 😜)`},

{ngay:"", muc:"ban", tieuDe:"Gần chục cân pate – hết sạch!", anh:["pate-2.jpg","pate-1.jpg"], nguon:"Facebook",
noiDung:`Ninh nấu gần chục cân pate mà hết sạch rồi các bác nhé! Mẻ sau em báo, mọi người ủng hộ em nhé ạ! 🥰`},

{ngay:"", muc:"ban", tieuDe:"Hành phi – thực tế màu đẹp hơn", anh:["hanh-phi-1.jpg","hanh-phi-2.jpg"], nguon:"Facebook",
noiDung:`Ngoài đời màu còn đẹp hơn ảnh các bác ạ. Em hết hành phi rồi nhé, ai ăn báo em gom đơn làm mẻ mới!`},

{ngay:"", muc:"ban", tieuDe:"Em ấy vẫn là bét seo lơ", anh:["thit-chung-3.jpg","thit-chung-1.jpg"], nguon:"Facebook",
noiDung:`☘️🌼 Trời hôm nay không rực rỡ, nhưng bếp em vẫn ấm vì các bác khách trung thành, tin món em làm. Bận từ sáng đến đêm, chưa kịp quay video trực tiếp thì hàng đã đến tay khách vịp rồi ạ 🥰
📌 Em ấy vẫn là bét seo lơ 😜 của #BẾP_CÔ_KỸ ạ! Cần cứ gọi em là có nha! ❤️`},

{ngay:"", muc:"ban", tieuDe:"10 năm trước làm xôi, 10 năm sau làm thịt chưng", anh:["thit-chung-10-nam-sau.jpg","xoi-10-nam-truoc.jpg"], nguon:"Facebook",
noiDung:`10 năm trước em làm xôi, 10 năm sau em làm thịt chưng. Nghề bếp, càng làm càng lên tay 😜`}
];
